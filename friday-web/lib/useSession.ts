"use client";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { fetchUsers, login as apiLogin, type User } from "./chatApi";
import { getSession, setSession, subscribeSession, type Session } from "./session";

/** The logged-in profile (null: show the login screen). `ready` is false until storage is read. */
export function useSession() {
  const session = useSyncExternalStore<Session | null>(subscribeSession, getSession, () => null);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []); // eslint-disable-line react-hooks/set-state-in-effect -- storage exists only in the browser

  // on start, check the stored token is still accepted and refresh the profile (city may have changed)
  useEffect(() => {
    if (!session) return;
    fetchUsers()
      .then((all) => {
        const me = all.find((u) => u.id === session.user.id);
        if (!me) setSession(null);
        else if (JSON.stringify(me) !== JSON.stringify(session.user)) setSession({ ...session, user: me });
      })
      .catch(() => {}); // a 401 already logged out; anything else: keep the session, retry next load
    // only when the logged-in profile changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session?.user.id]);

  const login = useCallback(async (username: string, password: string) => {
    setSession(await apiLogin(username, password));
  }, []);
  const logout = useCallback(() => setSession(null), []);
  const updateUser = useCallback((user: User) => {
    const s = getSession();
    if (s) setSession({ ...s, user });
  }, []);

  return { ready, session, user: session?.user ?? null, login, logout, updateUser };
}
