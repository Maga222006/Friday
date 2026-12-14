import type { SpeechSynthesisAdapter } from "@assistant-ui/react";

type Status = SpeechSynthesisAdapter.Utterance["status"];

/** Reads a message aloud in Friday's voice: app/api/tts turns the text into audio. */
export const ttsSpeech: SpeechSynthesisAdapter = {
  speak(text) {
    const listeners = new Set<() => void>();
    const audio = new Audio();
    const abort = new AbortController();
    let url: string | undefined;

    const utterance: SpeechSynthesisAdapter.Utterance = {
      status: { type: "starting" },
      cancel: () => end({ type: "ended", reason: "cancelled" }),
      subscribe: (fn) => {
        listeners.add(fn);
        return () => listeners.delete(fn);
      },
    };
    const set = (status: Status) => {
      utterance.status = status;
      listeners.forEach((fn) => fn());
    };
    const end = (status: Extract<Status, { type: "ended" }>) => {
      if (utterance.status.type === "ended") return;
      abort.abort();
      audio.pause();
      if (url) URL.revokeObjectURL(url);
      set(status);
    };

    audio.onended = () => end({ type: "ended", reason: "finished" });
    fetch("/api/tts", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ text }),
      signal: abort.signal,
    })
      .then(async (res) => {
        if (!res.ok) throw new Error((await res.json().catch(() => null))?.error ?? `Read aloud failed (${res.status})`);
        return res.blob();
      })
      .then((blob) => {
        if (utterance.status.type === "ended") return;
        url = URL.createObjectURL(blob);
        audio.src = url;
        set({ type: "running" });
        return audio.play();
      })
      .catch((error: unknown) => {
        if (!abort.signal.aborted) console.error(error);
        end({ type: "ended", reason: abort.signal.aborted ? "cancelled" : "error", error });
      });

    return utterance;
  },
};
