"use client";
import { useCallback, useEffect, useState } from "react";
import { PanelLeftOpen, SquarePen } from "lucide-react";
import { MyRuntimeProvider } from "./MyRuntimeProvider";
import { Thread } from "@/components/Thread";
import { ThreadList } from "@/components/ThreadList";
import { Schedules } from "@/components/Schedules";
import { ConfigEditor } from "@/components/ConfigEditor";
import { AuthScreen } from "@/components/AuthScreen";
import { ProfilesDialog } from "@/components/ProfilesDialog";
import { UserMenu } from "@/components/UserMenu";
import type { User } from "@/lib/chatApi";
import { useSession } from "@/lib/useSession";

const SIDEBAR_KEY = "friday.sidebar";
const MOBILE = "(max-width: 767px)"; // Tailwind's md breakpoint

const iconBtn = "rounded-lg p-2 text-neutral-600 hover:bg-black/5 dark:text-neutral-300 dark:hover:bg-white/10";

export default function Home() {
  const { ready, user, login, logout } = useSession();
  if (!ready) return null; // the stored login is read in the browser; avoids a login-screen flash
  if (!user) return <AuthScreen onLogin={login} />;
  // keyed by profile: logging in as someone else starts from a clean slate
  return <ChatApp key={user.id} user={user} onLogout={logout} />;
}

function ChatApp({ user, onLogout }: { user: User; onLogout: () => void }) {
  const [threadId, setThreadId] = useState<string | undefined>();
  const [refreshKey, setRefreshKey] = useState(0);
  const [dialog, setDialog] = useState<"profiles" | "config" | null>(null);
  // desktop: remembered open/closed; phone: a drawer that starts closed
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    let open = !matchMedia(MOBILE).matches;
    try {
      if (open && localStorage.getItem(SIDEBAR_KEY) === "closed") open = false;
    } catch {
      /* no storage: default */
    }
    setSidebarOpen(open); // eslint-disable-line react-hooks/set-state-in-effect -- needs window, unknown during SSR
  }, []);

  const setSidebar = (open: boolean) => {
    setSidebarOpen(open);
    if (!matchMedia(MOBILE).matches) {
      try {
        localStorage.setItem(SIDEBAR_KEY, open ? "open" : "closed");
      } catch {
        /* fine */
      }
    }
  };

  // on a phone, picking a conversation closes the drawer
  const select = (id: string | undefined) => {
    setThreadId(id);
    if (matchMedia(MOBILE).matches) setSidebarOpen(false);
  };

  const refreshThreads = useCallback(() => setRefreshKey((n) => n + 1), []);
  // bumped when the open thread changed elsewhere: remounts the runtime so it reloads cleanly
  const [runtimeEpoch, setRuntimeEpoch] = useState(0);
  const reloadRuntime = useCallback(() => setRuntimeEpoch((n) => n + 1), []);

  return (
    <main className="relative flex h-dvh overflow-hidden bg-background">
      {/* phone: dim the chat behind the open drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-30 bg-black/40 md:hidden" onClick={() => setSidebarOpen(false)} aria-hidden />
      )}
      <div
        className={`fixed inset-y-0 left-0 z-40 transition-transform duration-200 md:static md:z-auto md:transition-[margin] ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:-ml-[260px] md:translate-x-0"
        }`}
      >
        <ThreadList
          user={user}
          threadId={threadId}
          onSelect={select}
          refreshKey={refreshKey}
          onCollapse={() => setSidebar(false)}
          footer={
            <UserMenu
              user={user}
              onProfiles={() => setDialog("profiles")}
              onConfig={() => setDialog("config")}
              onLogout={onLogout}
            />
          }
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center gap-1 px-2 sm:px-3">
          {!sidebarOpen && (
            <>
              <button onClick={() => setSidebar(true)} className={iconBtn} aria-label="Open sidebar" title="Open sidebar">
                <PanelLeftOpen size={20} />
              </button>
              <button onClick={() => select(undefined)} className={iconBtn} aria-label="New chat" title="New chat">
                <SquarePen size={20} />
              </button>
            </>
          )}
          <span className="px-2 text-lg font-medium text-neutral-700 dark:text-neutral-200">Friday</span>
          <div className="ml-auto">
            <Schedules key={threadId ?? "none"} user={user} threadId={threadId} />
          </div>
        </header>

        <MyRuntimeProvider
          key={runtimeEpoch}
          user={user}
          threadId={threadId}
          onThreadIdChange={setThreadId}
          onThreadsChanged={refreshThreads}
          onExternalUpdate={reloadRuntime}
        >
          <Thread userName={user.username} />
        </MyRuntimeProvider>
      </div>

      {dialog === "config" && <ConfigEditor onClose={() => setDialog(null)} />}
      {dialog === "profiles" && <ProfilesDialog me={user} onClose={() => setDialog(null)} onDeletedSelf={onLogout} />}
    </main>
  );
}
