"use client";
import { createVoiceSession, type RealtimeVoiceAdapter } from "@assistant-ui/react";
import { Room, RoomEvent, Track, type RemoteTrack, type TranscriptionSegment, type Participant } from "livekit-client";
import { fetchVoiceToken, type User } from "./chatApi";

// the call in progress, so the buttons can share video in it
let call: Room | undefined;
const listeners = new Set<() => void>();
const changed = () => listeners.forEach((f) => f());

export type Source = "camera" | "screen";

/** What the user is sharing with Friday. One source at a time: she only sees one. */
export const sharing = {
  subscribe(f: () => void) {
    listeners.add(f);
    return () => void listeners.delete(f);
  },
  current(): Source | null {
    const me = call?.localParticipant;
    return me?.isScreenShareEnabled ? "screen" : me?.isCameraEnabled ? "camera" : null;
  },
  async toggle(source: Source) {
    const me = call?.localParticipant;
    if (!me) return;
    const on = sharing.current() !== source;
    // the new source first: browsers only open the screen picker right after a click
    if (source === "screen") {
      await me.setScreenShareEnabled(on);
      if (on) await me.setCameraEnabled(false);
    } else {
      await me.setCameraEnabled(on);
      if (on) await me.setScreenShareEnabled(false);
    }
  },
};

/**
 * Bridges assistant-ui's voice adapter to the LiveKit room your Python worker
 * joins. The worker holds the agent; this side only carries audio and
 * transcripts. The call runs on the thread that's open in the UI.
 */
export function createLiveKitVoiceAdapter({
  getUser,
  getThreadId,
  onEnded,
}: {
  getUser: () => User | null;
  /** remote id of the open thread, creating it first if it's still a draft */
  getThreadId: () => Promise<string>;
  onEnded?: () => void;
}): RealtimeVoiceAdapter {
  return {
    connect: ({ abortSignal }) =>
      createVoiceSession({ abortSignal }, async (h) => {
        const user = getUser();
        if (!user) throw new Error("No profile selected");

        // browsers only offer the microphone on https or localhost: say so instead of failing silently
        if (!navigator.mediaDevices?.getUserMedia) {
          throw new Error(`Voice needs the secure address: open https://${location.hostname}`);
        }

        h.setStatus({ type: "starting" });

        const threadId = await getThreadId();
        const { url, token } = await fetchVoiceToken(threadId);
        const room = new Room({ adaptiveStream: true, dynacast: true });
        const audioEls: HTMLAudioElement[] = [];

        // also fires when sharing is stopped from the browser's own bar
        for (const e of [
          RoomEvent.LocalTrackPublished,
          RoomEvent.LocalTrackUnpublished,
          RoomEvent.TrackMuted,
          RoomEvent.TrackUnmuted,
        ] as const) {
          room.on(e, changed);
        }

        room.on(RoomEvent.TrackSubscribed, (track: RemoteTrack) => {
          if (track.kind !== Track.Kind.Audio) return;
          const el = track.attach() as HTMLAudioElement;
          el.style.display = "none";
          document.body.appendChild(el);
          audioEls.push(el);
        });

        // browsers may block playback that didn't start inside a click: resume on the next one
        const unlock = () => void room.startAudio();
        room.on(RoomEvent.AudioPlaybackStatusChanged, () => {
          if (!room.canPlaybackAudio) document.addEventListener("click", unlock, { once: true });
        });

        room.on(
          RoomEvent.TranscriptionReceived,
          (segments: TranscriptionSegment[], participant?: Participant) => {
            const isLocal = participant?.identity === room.localParticipant.identity;
            for (const s of segments) {
              if (!s.text) continue;
              h.emitTranscript({
                role: isLocal ? "user" : "assistant",
                text: s.text,
                isFinal: s.final,
              });
            }
          },
        );

        room.on(RoomEvent.ActiveSpeakersChanged, (speakers) => {
          const agentSpeaking = speakers.some(
            (p) => p.identity !== room.localParticipant.identity,
          );
          h.emitMode(agentSpeaking ? "speaking" : "listening");
        });

        let ended = false;
        // cheap mic level meter for the UI
        const meter = setInterval(() => {
          if (h.isDisposed()) return;
          h.emitVolume(room.localParticipant.audioLevel ?? 0);
        }, 120);
        const teardown = () => {
          if (ended) return;
          ended = true;
          clearInterval(meter);
          document.removeEventListener("click", unlock);
          for (const el of audioEls) {
            el.remove();
          }
          audioEls.length = 0;
          void room.disconnect();
          call = undefined;
          changed();
          onEnded?.();
        };

        room.on(RoomEvent.Disconnected, () => {
          teardown();
          if (!h.isDisposed()) h.end("finished");
        });

        await room.connect(url, token);
        try {
          await room.localParticipant.setMicrophoneEnabled(true);
        } catch (e) {
          room.removeAllListeners(RoomEvent.Disconnected); // end as "error" below, not "finished"
          teardown();
          const denied = e instanceof Error && /NotAllowed|Permission|denied/i.test(`${e.name} ${e.message}`);
          throw new Error(
            denied
              ? "Microphone access is blocked: allow it in the browser's site settings and try again"
              : `Couldn't start the microphone: ${e instanceof Error ? e.message : e}`,
          );
        }
        await room.startAudio().catch(() => {});
        call = room;
        changed();

        h.setStatus({ type: "running" });
        h.emitMode("listening");

        return {
          disconnect: () => {
            teardown();
            if (!h.isDisposed()) h.end("cancelled");
          },
          mute: () => void room.localParticipant.setMicrophoneEnabled(false),
          unmute: () => void room.localParticipant.setMicrophoneEnabled(true),
        };
      }),
  };
}
