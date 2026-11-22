"use client";
import { useVoiceControls, useVoiceState, useVoiceVolume } from "@assistant-ui/react";
import { AudioLines, Mic, MicOff, PhoneOff } from "lucide-react";

const round = "flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition";

export function VoiceButton() {
  const state = useVoiceState();
  const { connect, disconnect, mute, unmute } = useVoiceControls();
  const volume = useVoiceVolume();

  const status = state?.status.type;
  const live = status === "running" || status === "starting";

  if (!live) {
    // why the last call ended, if it failed (e.g. no microphone on a plain-http page)
    const error =
      state?.status.type === "ended" && state.status.reason === "error"
        ? state.status.error instanceof Error
          ? state.status.error.message
          : "Voice mode couldn't start"
        : null;
    return (
      <div className="flex items-center gap-2">
        {error && <span className="max-w-48 truncate text-xs text-red-500" title={error}>{error}</span>}
        <button
          onClick={connect}
          className={`${round} text-neutral-600 hover:bg-black/5 dark:text-neutral-300 dark:hover:bg-white/10`}
          title="Voice mode"
          aria-label="Start voice mode"
        >
          <AudioLines size={19} />
        </button>
      </div>
    );
  }

  const speaking = state?.mode === "speaking";
  return (
    <div className="flex items-center gap-1.5 rounded-full bg-black/5 py-1 pr-1 pl-3 dark:bg-white/10">
      <span
        className={`h-2 w-2 rounded-full transition-transform ${speaking ? "bg-sky-500" : "bg-emerald-500"}`}
        style={{ transform: `scale(${1 + Math.min(volume, 1) * 1.6})` }}
      />
      <span className="w-20 text-xs text-neutral-600 dark:text-neutral-300">
        {status === "starting" ? "Connecting…" : speaking ? "Speaking" : "Listening"}
      </span>
      <button
        onClick={() => (state?.isMuted ? unmute() : mute())}
        className={`${round} h-7 w-7 text-neutral-600 hover:bg-black/5 dark:text-neutral-300 dark:hover:bg-white/10`}
        title={state?.isMuted ? "Unmute" : "Mute"}
      >
        {state?.isMuted ? <MicOff size={15} /> : <Mic size={15} />}
      </button>
      <button onClick={disconnect} className={`${round} h-7 w-7 bg-red-500 text-white hover:bg-red-600`} title="End call">
        <PhoneOff size={14} />
      </button>
    </div>
  );
}
