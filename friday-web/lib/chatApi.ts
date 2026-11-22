import { Client, type Cron, type Thread } from "@langchain/langgraph-sdk";
import type { LangChainMessage } from "@assistant-ui/react-langgraph";
import { withSubagentProgress } from "./subagentProgress";
import { authHeader, handleUnauthorized } from "./session";

export type Location = { name: string | null; timezone: string | null };
export type User = {
  id: number;
  username: string;
  telegram_id: string | null;
  location: Location | null;
};
export type Channel = "web" | "telegram" | "voice";

export const CHANNEL = "web";
const ASSISTANT = process.env.NEXT_PUBLIC_ASSISTANT_ID ?? "friday";

// Aegra and the bot API are reached through this app (next.config.ts forwards
// /aegra and /friday), so the UI works from any device that can open the page.
// The SDK needs an absolute URL; during server rendering nothing is fetched.
const ORIGIN = typeof window === "undefined" ? "http://localhost:3000" : window.location.origin;
const FRIDAY_API = `${ORIGIN}/friday`;

/** How often the UI re-checks Aegra for writes made elsewhere (Telegram,
 *  schedules, pushes). Aegra has no thread-level stream, so we poll. */
export const POLL_MS = 3000;

/** Every Aegra request carries the logged-in profile's token; Aegra's auth turns it into the user. */
export const client = new Client({
  apiUrl: `${ORIGIN}/aegra`,
  apiKey: null,
  onRequest: (_url, init) => {
    const headers = new Headers(init.headers);
    for (const [k, v] of Object.entries(authHeader())) headers.set(k, v);
    return { ...init, headers };
  },
});

/** The Ctx the agent expects — same shape bridge.py sends. */
export const contextFor = (user: User, channel: string = CHANNEL) => ({ user, channel });

/* ---------------------------------------------------------------- threads */

export const createThread = (user: User) =>
  client.threads.create({ graphId: ASSISTANT, metadata: { user_id: user.id, channel: CHANNEL } });

export const getThread = (threadId: string) => client.threads.get(threadId);

/** Every thread of the user, whatever channel it came from. */
export const listThreads = (user: User): Promise<Thread[]> =>
  client.threads.search({
    metadata: { user_id: user.id },
    limit: 100,
    sortBy: "updated_at",
    sortOrder: "desc",
  });

export const getThreadState = (threadId: string) =>
  client.threads.getState<{ messages: LangChainMessage[] }>(threadId);

type Block = Record<string, unknown>;

/** The Telegram bot stores media as LangChain v1 blocks (`{type, base64,
 *  mime_type}`), which assistant-ui can't render. Rewrite them into the
 *  legacy shapes it understands. Display only — nothing is written back. */
const legacyBlock = (b: Block): Block => {
  if (typeof b.base64 !== "string") return b;
  const mime = String(b.mime_type ?? "application/octet-stream");
  // photos sent as Telegram documents arrive as `file` blocks: show them as images too
  if (b.type === "image" || mime.startsWith("image/")) {
    return { type: "image_url", image_url: { url: `data:${mime};base64,${b.base64}` } };
  }
  if (b.type === "file" || b.type === "audio" || b.type === "video") {
    const filename = (b.extras as Block | undefined)?.filename ?? (b.metadata as Block | undefined)?.filename;
    return {
      type: "file",
      source_type: "base64",
      data: b.base64,
      mime_type: mime,
      metadata: { filename: typeof filename === "string" ? filename : `${b.type}.${mime.split("/")[1] ?? "bin"}` },
    };
  }
  return b;
};

export const forDisplay = (messages: LangChainMessage[]): LangChainMessage[] =>
  messages.map((m) =>
    Array.isArray(m.content)
      ? ({ ...m, content: (m.content as unknown as Block[]).map(legacyBlock) } as unknown as LangChainMessage)
      : m,
  );

export const setThreadTitle = (threadId: string, title: string) =>
  client.threads.update(threadId, { metadata: { title } });

/** Idempotent: a thread that's already gone (deleted twice, or from another tab) counts as deleted. */
export const deleteThread = async (threadId: string): Promise<void> => {
  try {
    await client.threads.delete(threadId);
  } catch (e) {
    if ((e as { status?: number })?.status !== 404) throw e;
  }
};

const meta = (t: Thread) => (t.metadata ?? {}) as Record<string, unknown>;

export const threadChannel = (t: Thread): Channel => {
  const c = meta(t).channel;
  return c === "telegram" || c === "voice" ? c : "web";
};

/** Best-effort label for a thread in the sidebar. */
export const threadTitle = (t: Thread): string => {
  if (threadChannel(t) === "telegram") return "Telegram";
  for (const key of ["title", "thread_name"]) {
    const v = meta(t)[key];
    if (typeof v === "string" && v.trim()) return v;
  }
  return "New chat";
};

/* ------------------------------------------------------------------- runs */

// Set by the Stop button right before the runtime drops the stream (see Thread.tsx).
let stopRequested = false;
export const requestStop = () => {
  stopRequested = true;
};

/** Cancels the run, or (without an id) whatever is running on the thread. */
export const cancelRuns = async (threadId: string, runId?: string) => {
  const ids = runId
    ? [runId]
    : (await client.runs.list(threadId, { limit: 10 }))
        .filter((r) => r.status === "pending" || r.status === "running")
        .map((r) => r.run_id);
  await Promise.all(ids.map((id) => client.runs.cancel(threadId, id)));
};

/**
 * Starts a run and streams it. The run keeps going on the server when this stream
 * goes away (thread switched, page closed or reloaded): only the Stop button cancels it.
 * `checkpointId` forks the run from an earlier point (edit / regenerate).
 */
export async function* streamRun(
  threadId: string,
  messages: LangChainMessage[],
  user: User,
  signal: AbortSignal,
  checkpointId?: string,
) {
  let runId: string | undefined;
  let failure: string | undefined;
  stopRequested = false;
  const onAbort = () => {
    if (!stopRequested) return; // just leaving: let it finish in the background
    stopRequested = false;
    void cancelRuns(threadId, runId).catch(() => {});
  };
  signal.addEventListener("abort", onAbort, { once: true });
  try {
    // subgraph events show what a subagent is doing inside its tool card (see subagentProgress.ts)
    for await (const ev of withSubagentProgress(
      client.runs.stream(threadId, ASSISTANT, {
        input: { messages },
        context: contextFor(user),
        streamMode: ["messages", "updates"],
        streamSubgraphs: true,
        onDisconnect: "continue",
        signal,
        ...(checkpointId && { checkpointId }),
      }),
    )) {
      // Aegra's 10 s keep-alive pings come through as a nameless event with data null
      // (the SDK keeps the last event id after a ping); nothing to show
      if (!ev.event) continue;
      if (ev.event === "metadata") runId = (ev.data as { run_id?: string }).run_id ?? runId;
      // a failed run sends `error`, then `end {status: "error"}`; the runtime shows neither, so surface the reason
      if (ev.event === "error") failure = (ev.data as { message?: string } | undefined)?.message ?? failure;
      if ((ev.event as string) === "end" && (ev.data as { status?: string } | undefined)?.status === "error") {
        throw new Error(await runError(threadId, runId, failure));
      }
      // Aegra's own end-of-run marker; the runtime doesn't know it and would log "Unhandled event"
      if ((ev.event as string) === "end") continue;
      yield ev;
    }
  } finally {
    signal.removeEventListener("abort", onAbort);
  }
}

/** Aegra's error for a failed run, shortened for the chat (the full trace is in Aegra's log). */
async function runError(threadId: string, runId?: string, fallback?: string): Promise<string> {
  try {
    const run = runId ? ((await client.runs.get(threadId, runId)) as { error_message?: string | null }) : null;
    const msg = run?.error_message?.trim();
    if (msg) return `Friday couldn't answer: ${msg.length > 300 ? `${msg.slice(0, 300)}…` : msg}`;
  } catch {
    /* fall through */
  }
  return `Friday couldn't answer: ${fallback ?? "the run failed"}. Details are in the Aegra log.`;
}

/**
 * The checkpoint whose messages are exactly `parent` — where an edited message
 * or a regenerated reply branches off. Several checkpoints can hold the same
 * messages (one per graph step); prefer the one where the turn had finished,
 * else the earliest. History is newest-first.
 */
export const checkpointFor = async (threadId: string, parent: LangChainMessage[]): Promise<string | null> => {
  const ids = parent.map((m) => m.id);
  const history = await client.threads.getHistory<{ messages?: LangChainMessage[] }>(threadId, { limit: 500 });
  const same = history.filter((s) => {
    const msgs = s.values?.messages ?? [];
    return msgs.length === ids.length && msgs.every((m, i) => m.id === ids[i]);
  });
  const finished = same.find((s) => s.next.length === 0);
  return (finished ?? same.at(-1))?.checkpoint.checkpoint_id ?? null;
};

/* -------------------------------------------------------------- schedules */

export const listCrons = (threadId: string): Promise<Cron[]> =>
  client.crons.search({ threadId, limit: 100 });

export const countCrons = (threadId: string): Promise<number> =>
  client.crons.count({ threadId });

/** Bound to the thread: each run appends to it. A Telegram thread keeps the
 *  telegram channel so the agent can still `notify`; anything else is web.
 *  Aegra fires a new cron once right away unless it's created disabled, so
 *  create it disabled and switch it on: the first run is then the scheduled one. */
export const createCron = async (
  thread: Thread,
  user: User,
  { schedule, prompt, timezone }: { schedule: string; prompt: string; timezone: string },
) => {
  const cron = (await client.crons.createForThread(thread.thread_id, ASSISTANT, {
    schedule,
    timezone,
    enabled: false,
    input: { messages: [{ role: "human", content: prompt }] },
    context: contextFor(user, threadChannel(thread) === "telegram" ? "telegram" : CHANNEL),
  })) as unknown as Cron;
  return client.crons.update(cron.cron_id, { enabled: true });
};

export const deleteCron = (cronId: string) => client.crons.delete(cronId);

/* ------------------------------------------------------------ friday api */

class ApiError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

/** Bot API call with the session token; a 401 logs out, other errors carry the server's message. */
async function friday<T>(path: string, init: RequestInit = {}, { auth = true } = {}): Promise<T> {
  const r = await fetch(`${FRIDAY_API}${path}`, {
    ...init,
    headers: { "content-type": "application/json", ...(auth ? authHeader() : {}), ...init.headers },
  });
  if (!r.ok) {
    const detail = await r.json().then((j) => j.detail, () => null);
    const err = new ApiError(typeof detail === "string" ? detail : `${init.method ?? "GET"} ${path} -> ${r.status}`, r.status);
    if (auth) handleUnauthorized(err);
    throw err;
  }
  return r.json();
}

/** Whether any profile exists yet: if not, the first visitor creates the owner account. */
export const fetchSetup = () => friday<{ has_users: boolean }>("/setup", {}, { auth: false });

export const login = (username: string, password: string) =>
  friday<{ token: string; user: User }>("/login", { method: "POST", body: JSON.stringify({ username, password }) }, { auth: false });

export const fetchUsers = () => friday<User[]>("/users");

export type NewProfile = { username: string; password: string; telegram_id?: string; location?: string };

/** The very first profile is created without a token; every later one needs a logged-in user. */
export const createUser = (form: NewProfile, { first = false } = {}) =>
  friday<User>("/users", { method: "POST", body: JSON.stringify(form) }, { auth: !first });

export const deleteUser = (userId: number) => friday<User>(`/users/${userId}`, { method: "DELETE" });

/** Threads of the user (their schedules cascade). Memories live in the
 *  agent's store, which Aegra's HTTP store API can't reach (it scopes every
 *  namespace under the caller) — DELETE /users purges those server-side. */
export const purgeUserThreads = async (user: User): Promise<void> => {
  await Promise.all((await listThreads(user)).map((t) => deleteThread(t.thread_id)));
};

/** The bot API reads the user from the token; the call joins `threadId`. */
export const fetchVoiceToken = (threadId: string) =>
  friday<{ url: string; token: string }>(`/voice/token?${new URLSearchParams({ thread_id: threadId })}`);
