"use client";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import type { Thread } from "@langchain/langgraph-sdk";
import { MessageCircle, Mic, PanelLeftClose, Send, SquarePen, Trash2 } from "lucide-react";
import {
  countCrons,
  deleteThread,
  listThreads,
  POLL_MS,
  threadChannel,
  threadTitle,
  type User,
} from "@/lib/chatApi";
import { handleUnauthorized } from "@/lib/session";
import { Logo } from "./ui";

// where a conversation came from (web chats get no icon)
const ORIGIN_ICON = { telegram: Send, voice: Mic } as const;

const signature = (ts: Thread[]) =>
  ts.map((t) => `${t.thread_id}|${t.updated_at}|${threadTitle(t)}`).join("\n");

export function ThreadList({
  user,
  threadId,
  onSelect,
  refreshKey,
  onCollapse,
  footer,
}: {
  user: User | null;
  threadId: string | undefined;
  onSelect: (id: string | undefined) => void;
  refreshKey: number;
  onCollapse: () => void;
  /** pinned under the list (profile, settings) */
  footer?: ReactNode;
}) {
  const [threads, setThreads] = useState<Thread[]>([]);
  const inFlight = useRef(false);
  const queued = useRef(false);
  // ids being deleted: a poll that started before the delete finished mustn't bring the row back
  const deleting = useRef(new Set<string>());

  // one request at a time; a refresh asked for while busy runs once, after
  const load = useCallback(async () => {
    if (!user) return setThreads([]);
    if (inFlight.current) {
      queued.current = true;
      return;
    }
    inFlight.current = true;
    try {
      const next = (await listThreads(user)).filter((t) => !deleting.current.has(t.thread_id));
      // re-render only when something visible changed
      setThreads((prev) => (signature(prev) === signature(next) ? prev : next));
    } catch (e) {
      handleUnauthorized(e); // an expired login: back to the login screen
      /* otherwise keep the previous list rather than blanking the sidebar */
    } finally {
      inFlight.current = false;
      if (queued.current) {
        queued.current = false;
        void load();
      }
    }
  }, [user]);

  useEffect(() => {
    void load();
  }, [load, refreshKey]);

  // live: threads created/deleted elsewhere (Telegram bot, schedules, other tabs)
  useEffect(() => {
    const timer = setInterval(() => {
      if (!document.hidden) void load();
    }, POLL_MS);
    const onVisible = () => !document.hidden && void load(); // catch up after a background tab
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [load]);

  const remove = async (t: Thread) => {
    if (deleting.current.has(t.thread_id)) return; // already on its way out
    const schedules = await countCrons(t.thread_id).catch(() => 0);
    const lines = [`Delete "${threadTitle(t)}"?`];
    if (schedules) lines.push(`Its ${schedules} schedule${schedules === 1 ? "" : "s"} will be deleted too.`);
    if (threadChannel(t) === "telegram") lines.push("The bot starts a fresh one on your next Telegram message.");
    if (!window.confirm(lines.join("\n\n"))) return;

    deleting.current.add(t.thread_id);
    setThreads((ts) => ts.filter((x) => x.thread_id !== t.thread_id)); // optimistic
    if (t.thread_id === threadId) onSelect(undefined);
    try {
      await deleteThread(t.thread_id);
    } catch (e) {
      if (!handleUnauthorized(e)) window.alert(`Couldn't delete: ${e instanceof Error ? e.message : e}`);
    } finally {
      deleting.current.delete(t.thread_id);
      void load();
    }
  };

  const row = "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm";

  return (
    <aside className="flex h-full w-[260px] flex-col bg-sidebar">
      <div className="flex items-center justify-between px-3 pt-3 pb-2">
        <div className="flex items-center gap-2 px-1">
          <Logo size={26} />
          <span className="font-semibold tracking-tight">Friday</span>
        </div>
        <button
          onClick={onCollapse}
          className="rounded-lg p-1.5 text-neutral-500 hover:bg-black/5 dark:text-neutral-400 dark:hover:bg-white/10"
          aria-label="Close sidebar"
          title="Close sidebar"
        >
          <PanelLeftClose size={20} />
        </button>
      </div>

      <div className="px-2">
        <button onClick={() => onSelect(undefined)} className={`${row} hover:bg-black/5 dark:hover:bg-white/10`}>
          <SquarePen size={18} />
          New chat
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-2 pt-4 pb-2">
        <p className="px-2.5 pb-1 text-xs font-medium text-neutral-500">Chats</p>
        {threads.length === 0 && (
          <p className="flex items-center gap-2 px-2.5 py-2 text-sm text-neutral-400">
            <MessageCircle size={16} /> No conversations yet
          </p>
        )}
        {threads.map((t) => {
          const active = t.thread_id === threadId;
          const Origin = ORIGIN_ICON[threadChannel(t) as keyof typeof ORIGIN_ICON];
          return (
            <div
              key={t.thread_id}
              className={`group relative flex items-center rounded-lg ${
                active ? "bg-black/[.07] dark:bg-white/10" : "hover:bg-black/5 dark:hover:bg-white/5"
              }`}
            >
              <button
                onClick={() => onSelect(t.thread_id)}
                className="flex min-w-0 flex-1 items-center gap-2 px-2.5 py-2 text-left text-sm"
                title={threadTitle(t)}
              >
                {Origin && <Origin size={14} className="shrink-0 text-neutral-400" aria-label={threadChannel(t)} />}
                <span className="truncate">{threadTitle(t)}</span>
              </button>
              <button
                onClick={() => remove(t)}
                className="mr-1 rounded-md p-1.5 text-neutral-400 hover:text-red-500 sm:hidden sm:group-hover:block"
                aria-label="Delete conversation"
                title="Delete"
              >
                <Trash2 size={15} />
              </button>
            </div>
          );
        })}
      </div>
      {footer && <div className="p-2">{footer}</div>}
    </aside>
  );
}
