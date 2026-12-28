"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useVoiceControls, useVoiceState, useVoiceVolume } from "@assistant-ui/react";
import type { WakeWordModel } from "@livekit/wakeword/web";
import { AudioLines, Mic, MicOff, MonitorUp, PhoneOff, Video } from "lucide-react";
import { sharing, type Source } from "@/lib/livekitVoice";

const round = "flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition";

const WAKE_WORD = "friday"; // its model: public/models/friday.onnx
const WAKE_THRESHOLD = 0.5; // higher = fewer false starts, lower = easier to wake

// kept outside the component: it remounts when a chat gets its first message
const saved: { armed: boolean; audio?: AudioContext; model?: WakeWordModel } = { armed: false };

async function loadListener() {
  const { WakeWordListener, WakeWordModel } = await import("@livekit/wakeword/web");
  if (!saved.model) {
    const url = `/models/${WAKE_WORD}.onnx`;
    if (!(await fetch(url, { method: "HEAD" })).ok) throw new Error(`No wake word model: add public${url}`);
    saved.model = await WakeWordModel.create([url]);
  }
  return new WakeWordListener(saved.model, { threshold: WAKE_THRESHOLD });
}

/** Camera and screen share, during a call. Blue = Friday sees it. */
function ShareButtons() {
  const shared = useSyncExternalStore(sharing.subscribe, sharing.current, () => null);
  const [error, setError] = useState<string>();

  const toggle = async (source: Source) => {
    setError(undefined);
    try {
      await sharing.toggle(source);
    } catch (e) {
      // closing the screen picker isn't an error
      if (source === "screen" && e instanceof Error && e.name === "NotAllowedError") return;
      setError(`Couldn't share your ${source}: ${e instanceof Error ? e.message : e}`);
    }
  };
  const button = (source: Source, label: string, icon: React.ReactNode) => (
    <button
      type="button"
      onClick={() => void toggle(source)}
      className={`${round} h-7 w-7 ${shared === source ? "bg-sky-500 text-white" : "text-neutral-600 hover:bg-black/5 dark:text-neutral-300 dark:hover:bg-white/10"}`}
      title={shared === source ? `Stop ${label}` : `Start ${label}`}
      aria-pressed={shared === source}
    >
      {icon}
    </button>
  );

  return (
    <>
      {error && <span className="max-w-40 truncate text-xs text-red-500" title={error}>{error}</span>}
      {button("camera", "camera", <Video size={15} />)}
      {/* phones can't share their screen */}
      {"getDisplayMedia" in navigator.mediaDevices && button("screen", "screen share", <MonitorUp size={15} />)}
    </>
  );
}

/**
 * Voice mode. The first click starts a call; when Friday falls asleep (the worker
 * ends the call) the browser listens for the wake word and calls again. The red
 * button turns everything off.
 */
export function VoiceButton() {
  const state = useVoiceState();
  const { connect, disconnect, mute, unmute } = useVoiceControls();
  const volume = useVoiceVolume();

  const status = state?.status.type;
  const live = status === "running" || status === "starting";

  const [armed, setArmed] = useState(saved.armed); // voice mode is on: in a call, or asleep
  const [listening, setListening] = useState(false);
  const [wakeError, setWakeError] = useState<string>();
  const connectRef = useRef(connect);
  useEffect(() => {
    connectRef.current = connect;
  }, [connect]);

  useEffect(() => {
    saved.armed = armed;
  }, [armed]);

  // asleep: listen for the wake word, on this device only
  useEffect(() => {
    if (!armed || live) return;
    let active = true;
    let stop = () => {};
    void (async () => {
      try {
        const listener = await loadListener();
        if (!active) return;
        stop = () => void listener.stop();
        await listener.start({ audioContext: saved.audio });
        if (!active) return stop();
        setListening(true);
        await listener.waitForDetection();
        if (active) connectRef.current();
      } catch (e) {
        if (!active) return; // stopped on purpose
        setWakeError(e instanceof Error ? e.message : String(e));
        setArmed(false);
      }
    })();
    return () => {
      active = false;
      stop();
      setListening(false);
    };
  }, [armed, live]);

  const start = () => {
    saved.audio ??= new AudioContext(); // browsers only allow this inside a click
    setWakeError(undefined);
    setArmed(true);
    connect();
  };
  const turnOff = () => {
    setArmed(false);
    if (live) disconnect();
  };

  if (!live) {
    // why the last call ended, if it failed (e.g. no microphone on a plain-http page)
    const error =
      state?.status.type === "ended" && state.status.reason === "error"
        ? state.status.error instanceof Error
          ? state.status.error.message
          : "Voice mode couldn't start"
        : wakeError;
    return (
      <div className="flex items-center gap-2">
        {error && <span className="max-w-48 truncate text-xs text-red-500" title={error}>{error}</span>}
        {armed && (
          <>
            <span className="text-xs text-neutral-500">{listening ? `Asleep: say “${WAKE_WORD}”` : "Falling asleep…"}</span>
            <button
              onClick={turnOff}
              className={`${round} text-neutral-600 hover:bg-black/5 dark:text-neutral-300 dark:hover:bg-white/10`}
              title="Stop listening for the wake word"
              aria-label="Stop listening for the wake word"
            >
              <MicOff size={17} />
            </button>
          </>
        )}
        <button
          onClick={start}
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
      {status === "running" && <ShareButtons />}
      <button onClick={turnOff} className={`${round} h-7 w-7 bg-red-500 text-white hover:bg-red-600`} title="End call">
        <PhoneOff size={14} />
      </button>
    </div>
  );
}
