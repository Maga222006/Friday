"use client";
import { useState } from "react";
import { createUser, type NewProfile, type User } from "@/lib/chatApi";
import { ErrorText, Field, PrimaryButton } from "./ui";

/** Creates a profile (POST /users). `first`: the owner account, made before anyone can log in. */
export function ProfileForm({
  first = false,
  submitLabel = "Create profile",
  onCreated,
}: {
  first?: boolean;
  submitLabel?: string;
  onCreated: (user: User, form: NewProfile) => void | Promise<void>;
}) {
  const [form, setForm] = useState({ username: "", password: "", confirm: "", location: "", telegram_id: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.confirm) return setError("The passwords don't match.");
    setBusy(true);
    setError(null);
    try {
      const profile: NewProfile = {
        username: form.username.trim(),
        password: form.password,
        location: form.location.trim() || undefined,
        telegram_id: form.telegram_id.trim() || undefined,
      };
      await onCreated(await createUser(profile, { first }), profile);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <Field label="Username" autoComplete="username" required value={form.username} onChange={set("username")} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Password" type="password" autoComplete="new-password" required minLength={4} value={form.password} onChange={set("password")} />
        <Field label="Repeat password" type="password" autoComplete="new-password" required value={form.confirm} onChange={set("confirm")} />
      </div>
      <Field label="City" placeholder="e.g. Linz" value={form.location} onChange={set("location")} hint="For the time, weather and schedules. Optional." />
      <Field
        label="Telegram ID"
        inputMode="numeric"
        value={form.telegram_id}
        onChange={set("telegram_id")}
        hint="To chat with Friday on Telegram: send /start to the bot to see it. Optional."
      />
      <ErrorText>{error}</ErrorText>
      <PrimaryButton type="submit" disabled={busy || !form.username.trim() || !form.password}>
        {busy ? "Creating…" : submitLabel}
      </PrimaryButton>
    </form>
  );
}
