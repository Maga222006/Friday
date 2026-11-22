"use client";
import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { deleteUser, fetchUsers, purgeUserThreads, type User } from "@/lib/chatApi";
import { ProfileForm } from "./ProfileForm";
import { Avatar, ErrorText, GhostButton, Modal } from "./ui";

/** Everyone who can log in; any logged-in profile can add more, but only delete itself. */
export function ProfilesDialog({ me, onClose, onDeletedSelf }: { me: User; onClose: () => void; onDeletedSelf: () => void }) {
  const [users, setUsers] = useState<User[] | null>(null);
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = () =>
    fetchUsers()
      .then(setUsers)
      .catch((e) => setError(e instanceof Error ? e.message : String(e)));
  useEffect(() => {
    void load();
  }, []);

  const removeSelf = async () => {
    const ok = window.confirm(
      `Delete your profile "${me.username}"?\n\nThis deletes all your conversations, their schedules and everything Friday remembers about you. This can't be undone.`,
    );
    if (!ok) return;
    try {
      await purgeUserThreads(me); // threads first: they can only be reached with this profile's token
      await deleteUser(me.id);
      onDeletedSelf();
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    }
  };

  return (
    <Modal title={adding ? "New profile" : "Profiles"} onClose={onClose} wide={adding}>
      {adding ? (
        <div className="space-y-4">
          <ProfileForm
            onCreated={async () => {
              setAdding(false);
              await load();
            }}
          />
          <GhostButton className="w-full" onClick={() => setAdding(false)}>
            Back
          </GhostButton>
        </div>
      ) : (
        <div className="space-y-4">
          <ul className="divide-y divide-neutral-200 overflow-hidden rounded-2xl border border-neutral-200 dark:divide-neutral-800 dark:border-neutral-800">
            {(users ?? []).map((u) => (
              <li key={u.id} className="flex items-center gap-3 px-4 py-3">
                <Avatar name={u.username} size={36} />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">
                    {u.username}
                    {u.id === me.id && <span className="ml-2 text-xs font-normal text-neutral-500">you</span>}
                  </p>
                  <p className="truncate text-xs text-neutral-500">
                    {[u.location?.name, u.telegram_id && "Telegram"].filter(Boolean).join(" · ") || "No city set"}
                  </p>
                </div>
                {u.id === me.id && (
                  <button
                    onClick={removeSelf}
                    className="rounded-full p-2 text-neutral-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40"
                    title="Delete my profile"
                    aria-label="Delete my profile"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </li>
            ))}
            {users === null && !error && <li className="px-4 py-6 text-center text-sm text-neutral-500">Loading…</li>}
          </ul>
          <ErrorText>{error}</ErrorText>
          <GhostButton className="flex w-full items-center justify-center gap-2" onClick={() => setAdding(true)}>
            <Plus size={16} /> Add profile
          </GhostButton>
        </div>
      )}
    </Modal>
  );
}
