"use client";
import type { User } from "./chatApi";

/** Who is logged in on this browser: the bot API's JWT (POST /login) and its user. */
export type Session = { token: string; user: User };

const KEY = "friday.session";
const listeners = new Set<() => void>();
let current: Session | null | undefined; // undefined: not read from storage yet

/** The JWT's `exp` (seconds), read without verifying: only to drop a stale session early. */
const expiresAt = (token: string): number | null => {
  try {
    const payload = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
    return typeof payload.exp === "number" ? payload.exp : null;
  } catch {
    return null;
  }
};

const valid = (s: Session | null): s is Session => {
  if (!s?.token || !s.user) return false;
  const exp = expiresAt(s.token);
  return exp === null || exp * 1000 > Date.now();
};

export function getSession(): Session | null {
  if (current === undefined) {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? "null") as Session | null;
      current = valid(saved) ? saved : null;
    } catch {
      current = null;
    }
  }
  return current && valid(current) ? current : null;
}

export function setSession(next: Session | null) {
  current = next;
  try {
    if (next) localStorage.setItem(KEY, JSON.stringify(next));
    else localStorage.removeItem(KEY);
  } catch {
    /* private mode: the session lasts until the tab closes */
  }
  listeners.forEach((fn) => fn());
}

export function subscribeSession(fn: () => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export const authHeader = (): Record<string, string> => {
  const s = getSession();
  return s ? { Authorization: `Bearer ${s.token}` } : {};
};

/** A request was refused with 401: the token expired, was revoked or the profile is gone. */
export function handleUnauthorized(e: unknown): boolean {
  const status = (e as { status?: number })?.status;
  if (status === 401) {
    setSession(null);
    return true;
  }
  return false;
}
