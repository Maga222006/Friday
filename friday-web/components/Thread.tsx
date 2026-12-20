"use client";
import {
  ActionBarPrimitive,
  AttachmentPrimitive,
  ComposerPrimitive,
  ErrorPrimitive,
  MessagePrimitive,
  ThreadPrimitive,
  type FileMessagePartComponent,
  type ImageMessagePartComponent,
  getExternalStoreMessages,
  useAuiState,
} from "@assistant-ui/react";
import type { LangChainMessage } from "@assistant-ui/react-langgraph";
import { ArrowUp, Check, Copy, Paperclip, Pencil, RefreshCw, Square, Volume2, X } from "lucide-react";
import { VoiceButton } from "./VoiceButton";
import { MarkdownText } from "./MarkdownText";
import { Reasoning, ToolCall, Working } from "./Activity";
import { useBusyThread, useCallStats } from "@/app/MyRuntimeProvider";
import { cancelRuns, requestStop } from "@/lib/chatApi";

/* --------------------------------------------------------- files in chat */

const ImagePart: ImageMessagePartComponent = ({ image, filename }) => (
  // eslint-disable-next-line @next/next/no-img-element -- data URLs, nothing to optimize
  <img src={image} alt={filename ?? "image"} className="my-1 max-h-64 rounded-lg" />
);

const FilePart: FileMessagePartComponent = ({ filename, mimeType }) => (
  <span className="my-1 inline-flex items-center gap-1.5 rounded-lg bg-black/10 px-2 py-1 text-xs dark:bg-white/10">
    📎 {filename ?? "file"} <span className="opacity-60">{mimeType}</span>
  </span>
);

// thinking and tool calls (live while running): see Activity.tsx
const parts = { Image: ImagePart, File: FilePart, Reasoning, tools: { Fallback: ToolCall } };
const DONE = { type: "complete" } as const;

/* ------------------------------------------------------- message actions */

const actionBtn =
  "rounded-lg p-1.5 text-neutral-500 hover:bg-black/5 hover:text-neutral-900 disabled:opacity-40 dark:text-neutral-400 dark:hover:bg-white/10 dark:hover:text-neutral-100";

function CopyAction() {
  return (
    <ActionBarPrimitive.Copy className={actionBtn} title="Copy">
      <MessagePrimitive.If copied>
        <Check size={16} />
      </MessagePrimitive.If>
      <MessagePrimitive.If copied={false}>
        <Copy size={16} />
      </MessagePrimitive.If>
    </ActionBarPrimitive.Copy>
  );
}

/** Read the reply aloud; Stop while it's loading or playing. */
function SpeakAction() {
  return (
    <>
      <MessagePrimitive.If speaking={false}>
        <ActionBarPrimitive.Speak className={actionBtn} title="Read aloud">
          <Volume2 size={16} />
        </ActionBarPrimitive.Speak>
      </MessagePrimitive.If>
      <MessagePrimitive.If speaking>
        <ActionBarPrimitive.StopSpeaking className={actionBtn} title="Stop reading">
          <Square size={14} fill="currentColor" />
        </ActionBarPrimitive.StopSpeaking>
      </MessagePrimitive.If>
    </>
  );
}

const fmtTokens = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n));

/** This reply's tokens: context of its last LLM call, output of all its calls, and speed. */
function UsageLine() {
  const message = useAuiState((s) => s.message);
  const stats = useCallStats();
  const calls = getExternalStoreMessages<LangChainMessage>(message).flatMap((m) =>
    m.type === "ai" && m.id && stats.has(m.id) ? [stats.get(m.id)!] : [],
  );
  if (!calls.length) return null;
  const sum = (f: (c: (typeof calls)[number]) => number | undefined) => calls.reduce((n, c) => n + (f(c) ?? 0), 0);
  const out = sum((c) => c.output);
  const ms = calls.every((c) => c.ms) ? sum((c) => c.ms) : 0;
  // Ollama reports pure generation time; otherwise all we have is the whole call (incl. reading the prompt)
  const ollama = calls.every((c) => c.genMs);
  const tps = ollama ? sum((c) => c.genTokens) / (sum((c) => c.genMs) / 1000) : ms ? out / (ms / 1000) : 0;
  const promptS = sum((c) => c.promptMs) / 1000;
  return (
    <span
      className="ml-1.5 self-center text-xs text-neutral-500 tabular-nums"
      title={[
        `${calls.length} LLM call${calls.length > 1 ? "s" : ""}; context = input tokens of the last call`,
        ollama ? "tok/s = generation only (Ollama)" : "tok/s = output / whole call time (includes reading the prompt)",
        promptS ? `reading the prompt took ${promptS.toFixed(1)}s` : "",
      ].filter(Boolean).join("\n")}
    >
      ctx {fmtTokens(calls.at(-1)!.input)} · out {fmtTokens(out)}
      {tps > 0 && ` · ${tps < 10 ? tps.toFixed(1) : Math.round(tps)} tok/s`}
      {ms > 0 && ` · ${(ms / 1000).toFixed(1)}s`}
    </span>
  );
}

/** Pending file in the composer, before Send. */
function ComposerAttachment() {
  return (
    <AttachmentPrimitive.Root className="flex items-center gap-2 rounded-xl border border-neutral-200 bg-background py-1.5 pr-1.5 pl-3 text-xs dark:border-neutral-700">
      <Paperclip size={13} className="text-neutral-400" />
      <span className="max-w-40 truncate">
        <AttachmentPrimitive.Name />
      </span>
      <AttachmentPrimitive.Remove className="rounded-full p-0.5 text-neutral-400 hover:bg-black/5 hover:text-red-500 dark:hover:bg-white/10" aria-label="Remove file">
        <X size={14} />
      </AttachmentPrimitive.Remove>
    </AttachmentPrimitive.Root>
  );
}

function UserMessage() {
  return (
    <MessagePrimitive.Root className="group flex flex-col items-end px-4 pt-6">
      <div className="flex max-w-[85%] flex-col items-start rounded-3xl bg-bubble px-5 py-2.5 text-[15px] leading-relaxed whitespace-pre-wrap sm:max-w-[70%]">
        {/* files sent in this session; after a reload they come back as parts */}
        <MessagePrimitive.Attachments>
          {({ attachment }) =>
            attachment.content.map((c, i) =>
              c.type === "image" ? (
                <ImagePart key={i} {...c} status={DONE} />
              ) : c.type === "file" ? (
                <FilePart key={i} {...c} status={DONE} />
              ) : null,
            )
          }
        </MessagePrimitive.Attachments>
        <MessagePrimitive.Parts components={parts} />
      </div>
      {/* fixed-height slot so hover-only actions don't make the list jump */}
      <div className="h-8">
        <ActionBarPrimitive.Root hideWhenRunning autohide="always" className="mt-1 flex gap-0.5">
          <CopyAction />
          <ActionBarPrimitive.Edit className={actionBtn} title="Edit">
            <Pencil size={16} />
          </ActionBarPrimitive.Edit>
        </ActionBarPrimitive.Root>
      </div>
    </MessagePrimitive.Root>
  );
}

/** Replaces a user message while it's being edited; Send forks the thread from there. */
function EditComposer() {
  return (
    <ComposerPrimitive.Root className="mx-4 mt-6 flex flex-col gap-2 rounded-3xl bg-bubble p-3">
      <ComposerPrimitive.Input autoFocus className="w-full resize-none bg-transparent px-2 py-1 text-[15px] outline-none" />
      <div className="flex justify-end gap-2">
        <ComposerPrimitive.Cancel className="rounded-full border border-neutral-300 bg-background px-3.5 py-1.5 text-sm dark:border-neutral-600">
          Cancel
        </ComposerPrimitive.Cancel>
        <ComposerPrimitive.Send className="rounded-full bg-neutral-900 px-3.5 py-1.5 text-sm text-white dark:bg-white dark:text-neutral-900">
          Send
        </ComposerPrimitive.Send>
      </div>
    </ComposerPrimitive.Root>
  );
}

function AssistantMessage() {
  return (
    <MessagePrimitive.Root className="group flex flex-col items-start px-4 pt-6">
      <div className="w-full min-w-0 text-[15px] leading-7">
        <MessagePrimitive.Parts components={{ ...parts, Text: MarkdownText, Empty: Working }} />
        <MessagePrimitive.Error>
          <ErrorPrimitive.Root className="mt-1 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-600 dark:bg-red-950/40 dark:text-red-400">
            <ErrorPrimitive.Message />
          </ErrorPrimitive.Root>
        </MessagePrimitive.Error>
      </div>
      <div className="h-8">
        <ActionBarPrimitive.Root hideWhenRunning autohide="not-last" className="mt-1 -ml-1.5 flex gap-0.5">
          <CopyAction />
          <SpeakAction />
          <ActionBarPrimitive.Reload className={actionBtn} title="Regenerate">
            <RefreshCw size={16} />
          </ActionBarPrimitive.Reload>
          <UsageLine />
        </ActionBarPrimitive.Root>
      </div>
    </MessagePrimitive.Root>
  );
}

const roundBtn = "flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition";
const sendBtn = `${roundBtn} bg-neutral-900 text-white hover:bg-neutral-700 disabled:bg-neutral-300 disabled:text-white dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200 dark:disabled:bg-neutral-600 dark:disabled:text-neutral-400`;

/** The message box: rounded, files above the text, attach on the left, voice and send on the right. */
function Composer({ busyThread }: { busyThread?: string }) {
  return (
    <ComposerPrimitive.Root className="w-full">
      <ComposerPrimitive.AttachmentDropzone className="flex flex-col gap-2 rounded-[28px] border border-neutral-200 bg-composer p-2.5 shadow-[0_2px_12px_rgba(0,0,0,0.06)] transition data-[dragging=true]:border-sky-400 data-[dragging=true]:bg-sky-50 dark:border-transparent dark:shadow-none dark:data-[dragging=true]:bg-sky-950/40">
        <div className="flex flex-wrap gap-1.5 px-1 empty:hidden">
          <ComposerPrimitive.Attachments>{() => <ComposerAttachment />}</ComposerPrimitive.Attachments>
        </div>
        <ComposerPrimitive.Input
          rows={1}
          autoFocus
          submitOnEnter={!busyThread}
          placeholder="Ask anything"
          className="max-h-52 min-h-10 w-full resize-none bg-transparent px-3 py-1.5 text-[15px] outline-none placeholder:text-neutral-400"
        />
        <div className="flex items-center gap-1">
          <ComposerPrimitive.AddAttachment
            multiple
            className="flex h-9 w-9 items-center justify-center rounded-full text-neutral-600 hover:bg-black/5 dark:text-neutral-300 dark:hover:bg-white/10"
            title="Attach files (or drop them here)"
          >
            <Paperclip size={18} />
          </ComposerPrimitive.AddAttachment>
          <div className="ml-auto flex items-center gap-1.5">
            <VoiceButton />
            {busyThread ? (
              <button type="button" onClick={() => void cancelRuns(busyThread)} className={sendBtn} title="Stop" aria-label="Stop">
                <Square size={13} fill="currentColor" />
              </button>
            ) : (
              <>
                <ThreadPrimitive.If running={false}>
                  <ComposerPrimitive.Send className={sendBtn} title="Send" aria-label="Send">
                    <ArrowUp size={18} strokeWidth={2.5} />
                  </ComposerPrimitive.Send>
                </ThreadPrimitive.If>
                <ThreadPrimitive.If running>
                  {/* only Stop cancels the run; leaving the page lets it finish */}
                  <ComposerPrimitive.Cancel onClick={requestStop} className={sendBtn} title="Stop" aria-label="Stop">
                    <Square size={13} fill="currentColor" />
                  </ComposerPrimitive.Cancel>
                </ThreadPrimitive.If>
              </>
            )}
          </div>
        </div>
      </ComposerPrimitive.AttachmentDropzone>
    </ComposerPrimitive.Root>
  );
}

export function Thread({ userName }: { userName: string }) {
  // a run started before this page was (re)opened: it keeps going; wait for it rather than starting a second one
  const busyThread = useBusyThread();
  return (
    <ThreadPrimitive.Root className="flex min-h-0 flex-1 flex-col">
      {/* a new chat: greeting and message box in the middle of the page */}
      <ThreadPrimitive.If empty>
        <div className="flex flex-1 flex-col items-center justify-center gap-7 px-4 pb-[12vh]">
          <h1 className="text-center text-[28px] font-medium tracking-tight">
            What can I help with, {userName}?
          </h1>
          <div className="w-full max-w-3xl">
            <Composer busyThread={busyThread} />
          </div>
        </div>
      </ThreadPrimitive.If>

      <ThreadPrimitive.If empty={false}>
        <ThreadPrimitive.Viewport className="flex-1 overflow-y-auto pb-6">
          <div className="mx-auto w-full max-w-3xl">
            <ThreadPrimitive.Messages components={{ UserMessage, AssistantMessage, EditComposer }} />
          </div>
        </ThreadPrimitive.Viewport>

        <div className="mx-auto w-full max-w-3xl px-3 pb-3 sm:px-4">
          {busyThread && (
            <div className="flex items-center gap-2 px-3 pb-2 text-xs text-neutral-500">
              <span className="inline-block h-3 w-3 animate-spin rounded-full border-[1.5px] border-current border-t-transparent opacity-70" />
              Friday is still working on this. New steps show up here as they finish.
            </div>
          )}
          <Composer busyThread={busyThread} />
          <p className="pt-2 text-center text-xs text-neutral-500">Friday can make mistakes. Check important info.</p>
        </div>
      </ThreadPrimitive.If>
    </ThreadPrimitive.Root>
  );
}
