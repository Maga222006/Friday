import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { parse } from "yaml";
import { NextResponse, type NextRequest } from "next/server";
import { isTrustedHost } from "@/lib/trustedHost";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// same file as app/api/config: next to friday-web/ locally, mounted in Docker
const CONFIG_PATH = process.env.CONFIG_PATH ?? path.resolve(/* turbopackIgnore: true */ process.cwd(), "..", "config.yaml");
const MAX_CHARS = 4096; // tts-server refuses longer input
const IN_DOCKER = existsSync("/.dockerenv");

/** In Docker, config's localhost is the container itself: point it at the Mac (Docker Desktop's host.docker.internal). */
function reachable(baseUrl: string): string {
  const url = new URL(baseUrl);
  if (IN_DOCKER && ["localhost", "127.0.0.1"].includes(url.hostname)) url.hostname = "host.docker.internal";
  return url.toString().replace(/\/$/, "");
}

type Speech = { base_url: string; model: string; voice?: string; api_key?: string };

/** ${VAR} placeholders come from the environment, as in config.py. */
const expand = (s: string) => s.replace(/\$\{(\w+)\}/g, (m, k: string) => process.env[k] ?? m);

/** Markdown → what should be heard: no code, URLs or formatting marks. */
function plain(md: string): string {
  return md
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`]*)`/g, "$1")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/https?:\/\/\S+/g, "")
    .replace(/^\s*\|?[\s:|-]+\|[\s:|-]*$/gm, "") // table separator rows
    .replace(/\|/g, " ")
    .replace(/^\s{0,3}(#{1,6}|>|[-*+]|\d+\.)\s+/gm, "")
    .replace(/[*~]+|(^|\s)_+|_+(?=\s|$)/g, "$1")
    .replace(/[ \t]+/g, " ")
    .trim();
}

/** Reads a message aloud with config.yaml's voice.tts (an OpenAI-compatible /audio/speech server). */
export async function POST(req: NextRequest) {
  const host = (req.headers.get("host") ?? "").replace(/:\d+$/, "");
  if (!isTrustedHost(host)) {
    return NextResponse.json({ error: "Read aloud only works from this machine or your home network." }, { status: 403 });
  }

  const body = (await req.json().catch(() => null)) as { text?: unknown } | null;
  const text = typeof body?.text === "string" ? plain(body.text).slice(0, MAX_CHARS) : "";
  if (!text) return NextResponse.json({ error: "Nothing to read." }, { status: 400 });

  let tts: unknown;
  try {
    tts = parse(expand(await readFile(CONFIG_PATH, "utf8")))?.voice?.tts;
  } catch (e) {
    return NextResponse.json({ error: `Can't read ${CONFIG_PATH}: ${(e as Error).message}` }, { status: 500 });
  }
  if (!tts || typeof tts !== "object") {
    return NextResponse.json({ error: "voice.tts in config.yaml needs base_url and model." }, { status: 501 });
  }
  const { base_url, model, voice, api_key = "none" } = tts as Speech;

  const base = reachable(base_url);
  const res = await fetch(`${base}/audio/speech`, {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${api_key}` },
    // stream: false, because the server can only stream raw PCM
    body: JSON.stringify({ model, input: text, response_format: "mp3", stream: false, ...(voice ? { voice } : {}) }),
    signal: req.signal,
  }).catch((e: Error) => e);
  if (res instanceof Error || !res.ok) {
    const detail = res instanceof Error ? res.message : `${res.status} ${await res.text()}`;
    return NextResponse.json({ error: `TTS server (${base}): ${detail}` }, { status: 502 });
  }
  return new Response(res.body, { headers: { "content-type": res.headers.get("content-type") ?? "audio/mpeg" } });
}
