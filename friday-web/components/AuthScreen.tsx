"use client";
import { useEffect, useState } from "react";
import { fetchSetup } from "@/lib/chatApi";
import { ProfileForm } from "./ProfileForm";
import { ErrorText, Field, GhostButton, Logo, PrimaryButton } from "./ui";

/**
 * The first screen. With no profiles yet, the first visitor creates the owner account
 * (like Home Assistant's onboarding); after that it's username + password only, and
 * further profiles are added from inside the app.
 */
export function AuthScreen({ onLogin }: { onLogin: (username: string, password: string) => Promise<void> }) {
  const [hasUsers, setHasUsers] = useState<boolean | null>(null);
  const [offline, setOffline] = useState(false);

  const check = () =>
    fetchSetup().then(
      (s) => {
        setOffline(false);
        setHasUsers(s.has_users);
      },
      () => setOffline(true),
    );
  useEffect(() => {
    void check();
  }, []);

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-background px-4 py-10">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center gap-4 text-center">
          <Logo size={48} />
          {hasUsers === false ? (
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">Welcome to Friday</h1>
              <p className="mt-1.5 text-sm text-neutral-500">Create the first profile to get started.</p>
            </div>
          ) : (
            <h1 className="text-2xl font-semibold tracking-tight">Welcome back</h1>
          )}
        </div>

        {offline ? (
          <div className="space-y-4 text-center">
            <ErrorText>Friday&apos;s server isn&apos;t reachable. Is the bot process running?</ErrorText>
            <GhostButton onClick={check}>Try again</GhostButton>
          </div>
        ) : hasUsers === null ? (
          <div className="flex justify-center py-8">
            <span className="h-5 w-5 animate-spin rounded-full border-2 border-neutral-400 border-t-transparent" />
          </div>
        ) : hasUsers ? (
          <LoginForm onLogin={onLogin} />
        ) : (
          <ProfileForm first submitLabel="Create account" onCreated={(_, f) => onLogin(f.username, f.password)} />
        )}
      </div>
    </main>
  );
}

function LoginForm({ onLogin }: { onLogin: (username: string, password: string) => Promise<void> }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await onLogin(username.trim(), password);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <Field label="Username" autoComplete="username" autoFocus required value={username} onChange={(e) => setUsername(e.target.value)} />
      <Field label="Password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
      <ErrorText>{error}</ErrorText>
      <PrimaryButton type="submit" disabled={busy || !username.trim() || !password}>
        {busy ? "Logging in…" : "Log in"}
      </PrimaryButton>
      <p className="text-center text-xs text-neutral-500">New profiles are created by someone who&apos;s already logged in.</p>
    </form>
  );
}
