"use client";
import { useEffect, useRef, useState } from "react";
import { LogOut, Monitor, Moon, Settings2, Sun, Users } from "lucide-react";
import type { User } from "@/lib/chatApi";
import { useTheme } from "@/lib/useTheme";
import { Avatar } from "./ui";

const THEME = {
  system: { icon: Monitor, label: "Theme: system" },
  light: { icon: Sun, label: "Theme: light" },
  dark: { icon: Moon, label: "Theme: dark" },
} as const;

/** The profile button at the bottom of the sidebar, with a menu that opens upwards. */
export function UserMenu({
  user,
  onProfiles,
  onConfig,
  onLogout,
}: {
  user: User;
  onProfiles: () => void;
  onConfig: () => void;
  onLogout: () => void;
}) {
  const [open, setOpen] = useState(false);
  const { theme, cycle } = useTheme();
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  const item = "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm hover:bg-black/5 dark:hover:bg-white/10";
  const act = (fn: () => void) => () => {
    setOpen(false);
    fn();
  };
  const ThemeIcon = THEME[theme].icon;

  return (
    <div ref={root} className="relative">
      {open && (
        <div className="absolute bottom-full left-0 right-0 z-20 mb-2 rounded-2xl border border-neutral-200 bg-white p-1.5 shadow-xl dark:border-neutral-700 dark:bg-neutral-800">
          <p className="truncate px-3 pt-1.5 pb-2 text-xs text-neutral-500">{user.location?.name ?? "No city set"}</p>
          <button className={item} onClick={act(onProfiles)}>
            <Users size={16} /> Profiles
          </button>
          <button className={item} onClick={cycle}>
            <ThemeIcon size={16} /> {THEME[theme].label}
          </button>
          <button className={item} onClick={act(onConfig)}>
            <Settings2 size={16} /> Configuration
          </button>
          <div className="my-1 h-px bg-neutral-200 dark:bg-neutral-700" />
          <button className={item} onClick={act(onLogout)}>
            <LogOut size={16} /> Log out
          </button>
        </div>
      )}
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center gap-2.5 rounded-lg px-2 py-2 text-left hover:bg-black/5 dark:hover:bg-white/10"
        aria-expanded={open}
      >
        <Avatar name={user.username} size={30} />
        <span className="min-w-0 flex-1 truncate text-sm font-medium">{user.username}</span>
      </button>
    </div>
  );
}
