"use client";
import { useEffect, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode } from "react";

/* Small shared building blocks so screens look alike (ChatGPT-ish: soft greys, rounded, quiet). */

export const Field = ({ label, hint, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string }) => (
  <label className="block">
    <span className="mb-1.5 block text-sm font-medium text-neutral-700 dark:text-neutral-300">{label}</span>
    <input
      {...props}
      className="w-full rounded-xl border border-neutral-300 bg-transparent px-3.5 py-2.5 text-[15px] outline-none transition placeholder:text-neutral-400 focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900 dark:border-neutral-700 dark:focus:border-neutral-200 dark:focus:ring-neutral-200"
    />
    {hint && <span className="mt-1 block text-xs text-neutral-500">{hint}</span>}
  </label>
);

export const PrimaryButton = ({ children, className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button
    {...props}
    className={`w-full rounded-full bg-neutral-900 px-4 py-2.5 text-[15px] font-medium text-white transition hover:bg-neutral-700 disabled:opacity-40 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200 ${className}`}
  >
    {children}
  </button>
);

export const GhostButton = ({ children, className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button
    {...props}
    className={`rounded-full border border-neutral-300 px-4 py-2 text-sm transition hover:bg-black/5 disabled:opacity-40 dark:border-neutral-700 dark:hover:bg-white/10 ${className}`}
  >
    {children}
  </button>
);

export const ErrorText = ({ children }: { children: ReactNode }) =>
  children ? <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600 dark:bg-red-950/40 dark:text-red-400">{children}</p> : null;

/** Coloured circle with the profile's initial; the colour is stable per name. */
export function Avatar({ name, size = 32 }: { name: string; size?: number }) {
  const hue = [...name].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7);
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-full font-medium text-white select-none"
      style={{ width: size, height: size, fontSize: size * 0.42, background: `hsl(${hue} 45% 45%)` }}
      aria-hidden
    >
      {name.slice(0, 1).toUpperCase()}
    </span>
  );
}

export const Logo = ({ size = 40 }: { size?: number }) => (
  <span
    className="inline-flex items-center justify-center rounded-2xl bg-neutral-900 font-semibold text-white dark:bg-white dark:text-neutral-900"
    style={{ width: size, height: size, fontSize: size * 0.45 }}
    aria-hidden
  >
    F
  </span>
);

/** Centered dialog over a dimmed page; closes on backdrop click or Escape. */
export function Modal({ title, onClose, children, wide = false }: { title: string; onClose: () => void; children: ReactNode; wide?: boolean }) {
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-6" onClick={onClose}>
      <div
        role="dialog"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        className={`max-h-[92dvh] w-full overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-3xl dark:bg-neutral-900 ${wide ? "sm:max-w-xl" : "sm:max-w-md"}`}
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-semibold">{title}</h2>
          <button onClick={onClose} className="rounded-full p-1.5 text-neutral-500 hover:bg-black/5 dark:hover:bg-white/10" aria-label="Close">
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
