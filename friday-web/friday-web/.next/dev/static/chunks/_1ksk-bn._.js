(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/app/MyRuntimeProvider.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MyRuntimeProvider",
    ()=>MyRuntimeProvider,
    "useBusyThread",
    ()=>useBusyThread
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$legacy$2d$runtime$2f$AssistantRuntimeProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@assistant-ui/react/dist/legacy-runtime/AssistantRuntimeProvider.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2d$langgraph$2f$dist$2f$useLangGraphRuntime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@assistant-ui/react-langgraph/dist/useLangGraphRuntime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/chatApi.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$aegraThreadList$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/aegraThreadList.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$livekitVoice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/livekitVoice.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attachments$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/attachments.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
/** The open thread's id while it has a run going on the server that this tab isn't
 *  streaming (started before a reload, in another tab…), else undefined. */ const BusyContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
const useBusyThread = ()=>{
    _s();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(BusyContext);
};
_s(useBusyThread, "gDsCjeeItUuvgOWf1v4qoK9RF6k=");
const titleFrom = (text)=>text.replace(/\s+/g, " ").trim().slice(0, 60) || "New chat";
function MyRuntimeProvider({ user, threadId, onThreadIdChange, onThreadsChanged, onExternalUpdate, children }) {
    _s1();
    // filled after render; only read from voice callbacks, which run on user action
    const runtimeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [busyThread, setBusyThread] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])();
    const busy = threadId && busyThread === threadId ? threadId : undefined;
    // the adapters read the latest profile through a ref, so they're created once:
    // replacing the thread-list adapter (a refreshed user object, a hot reload) makes
    // assistant-ui call onThreadIdChange mid-render ("useEffectEvent cannot be called during render")
    const userRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(user);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MyRuntimeProvider.useEffect": ()=>{
            userRef.current = user;
        }
    }["MyRuntimeProvider.useEffect"], [
        user
    ]);
    // eslint-disable-next-line react-hooks/refs -- read in the adapter's async calls, not during render
    const [threadList] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        "MyRuntimeProvider.useState": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$aegraThreadList$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createAegraThreadListAdapter"])({
                "MyRuntimeProvider.useState": ()=>userRef.current
            }["MyRuntimeProvider.useState"])
    }["MyRuntimeProvider.useState"]);
    const voice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "MyRuntimeProvider.useMemo[voice]": ()=>// eslint-disable-next-line react-hooks/refs -- the refs are read in callbacks, not during render
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$livekitVoice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createLiveKitVoiceAdapter"])({
                getUser: {
                    "MyRuntimeProvider.useMemo[voice]": ()=>userRef.current
                }["MyRuntimeProvider.useMemo[voice]"],
                getThreadId: {
                    "MyRuntimeProvider.useMemo[voice]": async ()=>{
                        const item = runtimeRef.current.threads.mainItem;
                        return item.getState().remoteId ?? (await item.initialize()).remoteId;
                    }
                }["MyRuntimeProvider.useMemo[voice]"],
                // swap the live transcript for what the worker actually saved
                onEnded: {
                    "MyRuntimeProvider.useMemo[voice]": ()=>{
                        onExternalUpdate();
                        onThreadsChanged();
                    }
                }["MyRuntimeProvider.useMemo[voice]"]
            })
    }["MyRuntimeProvider.useMemo[voice]"], [
        onThreadsChanged,
        onExternalUpdate
    ]);
    const runtime = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2d$langgraph$2f$dist$2f$useLangGraphRuntime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLangGraphRuntime"])({
        unstable_allowCancellation: true,
        unstable_threadListAdapter: threadList,
        threadId,
        onThreadIdChange,
        adapters: {
            voice,
            attachments: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$attachments$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fileAttachments"]
        },
        load: {
            "MyRuntimeProvider.useLangGraphRuntime[runtime]": async (externalId)=>{
                const state = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getThreadState"])(externalId);
                return {
                    messages: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forDisplay"])(state.values?.messages ?? []),
                    interrupts: state.tasks?.[0]?.interrupts
                };
            }
        }["MyRuntimeProvider.useLangGraphRuntime[runtime]"],
        // enables Edit (user messages) and Regenerate (assistant messages)
        getCheckpointId: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["checkpointFor"],
        stream: {
            "MyRuntimeProvider.useLangGraphRuntime[runtime]": async function*(messages, { abortSignal, initialize, checkpointId }) {
                if (!user) throw new Error("No profile selected");
                const { externalId, remoteId } = await initialize();
                const id = externalId ?? remoteId;
                // first turn of a fresh thread: name it from what was asked
                if (messages.length === 1) {
                    const first = messages[0];
                    const text = typeof first.content === "string" ? first.content : first.content.map({
                        "MyRuntimeProvider.useLangGraphRuntime[runtime]": (p)=>"text" in p && typeof p.text === "string" ? p.text : ""
                    }["MyRuntimeProvider.useLangGraphRuntime[runtime]"]).join(" ");
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setThreadTitle"])(id, titleFrom(text)).then(onThreadsChanged).catch({
                        "MyRuntimeProvider.useLangGraphRuntime[runtime]": ()=>{}
                    }["MyRuntimeProvider.useLangGraphRuntime[runtime]"]);
                } else {
                    onThreadsChanged();
                }
                for await (const chunk of (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["streamRun"])(id, messages, user, abortSignal, checkpointId)){
                    yield chunk;
                }
            }
        }["MyRuntimeProvider.useLangGraphRuntime[runtime]"]
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MyRuntimeProvider.useEffect": ()=>{
            runtimeRef.current = runtime;
        }
    }["MyRuntimeProvider.useEffect"], [
        runtime
    ]);
    // live refresh: when someone else wrote to the open thread (a schedule, Telegram),
    // load it from scratch. The runtime's in-place reload (reloadMainThread) puts
    // messages it didn't have *before* the ones on screen, so new replies showed up
    // above older messages; a fresh load keeps the server's order.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MyRuntimeProvider.useEffect": ()=>{
            if (!threadId) return;
            let last;
            let steps;
            let ownRun = false;
            const tick = {
                "MyRuntimeProvider.useEffect.tick": async ()=>{
                    if (document.hidden) return;
                    const state = runtime.thread.getState();
                    const inCall = state.voice && state.voice.status.type !== "ended";
                    if (state.isRunning || inCall) {
                        ownRun = true; // our own writes arrive via the stream / onEnded
                        return;
                    }
                    try {
                        const { updated_at, status } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getThread"])(threadId);
                        setBusyThread(status === "busy" ? threadId : undefined);
                        const draft = runtime.thread.composer.getState();
                        const typing = !!(draft.text.trim() || draft.attachments.length); // don't wipe it; retry next tick
                        if (status === "busy") {
                            // a run this tab isn't streaming: show each step as it's saved
                            const n = (await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getThreadState"])(threadId)).values?.messages?.length ?? 0;
                            if (steps !== undefined && n !== steps && !typing) {
                                onExternalUpdate();
                                return;
                            }
                            steps = n;
                        }
                        if (ownRun) {
                            ownRun = false; // the change is our own finished run: just move the baseline
                        } else if (last !== undefined && updated_at !== last) {
                            if (typing) return;
                            onExternalUpdate();
                            onThreadsChanged();
                            return;
                        }
                        last = updated_at;
                    } catch (e) {
                        // deleted elsewhere (e.g. another tab): fall back to a new chat
                        if (e.status === 404) onThreadIdChange(undefined);
                    /* otherwise Aegra is down: try again next tick */ }
                }
            }["MyRuntimeProvider.useEffect.tick"];
            void tick();
            const timer = setInterval(tick, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["POLL_MS"]);
            document.addEventListener("visibilitychange", tick); // catch up after a background tab
            return ({
                "MyRuntimeProvider.useEffect": ()=>{
                    clearInterval(timer);
                    document.removeEventListener("visibilitychange", tick);
                }
            })["MyRuntimeProvider.useEffect"];
        }
    }["MyRuntimeProvider.useEffect"], [
        threadId,
        runtime,
        onThreadsChanged,
        onThreadIdChange,
        onExternalUpdate
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$legacy$2d$runtime$2f$AssistantRuntimeProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssistantRuntimeProvider"], {
        runtime: runtime,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(BusyContext.Provider, {
            value: busy,
            children: children
        }, void 0, false, {
            fileName: "[project]/app/MyRuntimeProvider.tsx",
            lineNumber: 179,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/MyRuntimeProvider.tsx",
        lineNumber: 178,
        columnNumber: 5
    }, this);
}
_s1(MyRuntimeProvider, "DtZl3qPbnVUoVTJxdRY5XcdgLdM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2d$langgraph$2f$dist$2f$useLangGraphRuntime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLangGraphRuntime"]
    ];
});
_c = MyRuntimeProvider;
var _c;
__turbopack_context__.k.register(_c, "MyRuntimeProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Home
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$panel$2d$left$2d$open$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__PanelLeftOpen$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/panel-left-open.mjs [app-client] (ecmascript) <export default as PanelLeftOpen>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2d$pen$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__SquarePen$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/square-pen.mjs [app-client] (ecmascript) <export default as SquarePen>");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$MyRuntimeProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/MyRuntimeProvider.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Thread$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Thread.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ThreadList$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ThreadList.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Schedules$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Schedules.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ConfigEditor$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ConfigEditor.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$AuthScreen$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/AuthScreen.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ProfilesDialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ProfilesDialog.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$UserMenu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/UserMenu.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$useSession$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/useSession.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
;
;
const SIDEBAR_KEY = "friday.sidebar";
const MOBILE = "(max-width: 767px)"; // Tailwind's md breakpoint
const iconBtn = "rounded-lg p-2 text-neutral-600 hover:bg-black/5 dark:text-neutral-300 dark:hover:bg-white/10";
function Home() {
    _s();
    const { ready, user, login, logout } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$useSession$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSession"])();
    if (!ready) return null; // the stored login is read in the browser; avoids a login-screen flash
    if (!user) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$AuthScreen$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AuthScreen"], {
        onLogin: login
    }, void 0, false, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 23,
        columnNumber: 21
    }, this);
    // keyed by profile: logging in as someone else starts from a clean slate
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ChatApp, {
        user: user,
        onLogout: logout
    }, user.id, false, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 25,
        columnNumber: 10
    }, this);
}
_s(Home, "12Bpf6PUPVxWSjLegLMlbRZTlEU=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$useSession$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSession"]
    ];
});
_c = Home;
function ChatApp({ user, onLogout }) {
    _s1();
    const [threadId, setThreadId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])();
    const [refreshKey, setRefreshKey] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [dialog, setDialog] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    // desktop: remembered open/closed; phone: a drawer that starts closed
    const [sidebarOpen, setSidebarOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ChatApp.useEffect": ()=>{
            let open = !matchMedia(MOBILE).matches;
            try {
                if (open && localStorage.getItem(SIDEBAR_KEY) === "closed") open = false;
            } catch  {
            /* no storage: default */ }
            setSidebarOpen(open); // eslint-disable-line react-hooks/set-state-in-effect -- needs window, unknown during SSR
        }
    }["ChatApp.useEffect"], []);
    const setSidebar = (open)=>{
        setSidebarOpen(open);
        if (!matchMedia(MOBILE).matches) {
            try {
                localStorage.setItem(SIDEBAR_KEY, open ? "open" : "closed");
            } catch  {
            /* fine */ }
        }
    };
    // on a phone, picking a conversation closes the drawer
    const select = (id)=>{
        setThreadId(id);
        if (matchMedia(MOBILE).matches) setSidebarOpen(false);
    };
    const refreshThreads = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ChatApp.useCallback[refreshThreads]": ()=>setRefreshKey({
                "ChatApp.useCallback[refreshThreads]": (n)=>n + 1
            }["ChatApp.useCallback[refreshThreads]"])
    }["ChatApp.useCallback[refreshThreads]"], []);
    // bumped when the open thread changed elsewhere: remounts the runtime so it reloads cleanly
    const [runtimeEpoch, setRuntimeEpoch] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const reloadRuntime = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ChatApp.useCallback[reloadRuntime]": ()=>setRuntimeEpoch({
                "ChatApp.useCallback[reloadRuntime]": (n)=>n + 1
            }["ChatApp.useCallback[reloadRuntime]"])
    }["ChatApp.useCallback[reloadRuntime]"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "relative flex h-dvh overflow-hidden bg-background",
        children: [
            sidebarOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 z-30 bg-black/40 md:hidden",
                onClick: ()=>setSidebarOpen(false),
                "aria-hidden": true
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 71,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `fixed inset-y-0 left-0 z-40 transition-transform duration-200 md:static md:z-auto md:transition-[margin] ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:-ml-[260px] md:translate-x-0"}`,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ThreadList$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ThreadList"], {
                    user: user,
                    threadId: threadId,
                    onSelect: select,
                    refreshKey: refreshKey,
                    onCollapse: ()=>setSidebar(false),
                    footer: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$UserMenu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UserMenu"], {
                        user: user,
                        onProfiles: ()=>setDialog("profiles"),
                        onConfig: ()=>setDialog("config"),
                        onLogout: onLogout
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 85,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 78,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 73,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex min-w-0 flex-1 flex-col",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                        className: "flex h-14 shrink-0 items-center gap-1 px-2 sm:px-3",
                        children: [
                            !sidebarOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setSidebar(true),
                                        className: iconBtn,
                                        "aria-label": "Open sidebar",
                                        title: "Open sidebar",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$panel$2d$left$2d$open$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__PanelLeftOpen$3e$__["PanelLeftOpen"], {
                                            size: 20
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 100,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 99,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>select(undefined),
                                        className: iconBtn,
                                        "aria-label": "New chat",
                                        title: "New chat",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2d$pen$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__SquarePen$3e$__["SquarePen"], {
                                            size: 20
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 103,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 102,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 98,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "px-2 text-lg font-medium text-neutral-700 dark:text-neutral-200",
                                children: "Friday"
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 107,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "ml-auto",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Schedules$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Schedules"], {
                                    user: user,
                                    threadId: threadId
                                }, threadId ?? "none", false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 109,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 108,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 96,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$MyRuntimeProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MyRuntimeProvider"], {
                        user: user,
                        threadId: threadId,
                        onThreadIdChange: setThreadId,
                        onThreadsChanged: refreshThreads,
                        onExternalUpdate: reloadRuntime,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Thread$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Thread"], {
                            userName: user.username
                        }, void 0, false, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 121,
                            columnNumber: 11
                        }, this)
                    }, runtimeEpoch, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 113,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 95,
                columnNumber: 7
            }, this),
            dialog === "config" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ConfigEditor$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ConfigEditor"], {
                onClose: ()=>setDialog(null)
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 125,
                columnNumber: 31
            }, this),
            dialog === "profiles" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ProfilesDialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ProfilesDialog"], {
                me: user,
                onClose: ()=>setDialog(null),
                onDeletedSelf: onLogout
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 126,
                columnNumber: 33
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 68,
        columnNumber: 5
    }, this);
}
_s1(ChatApp, "BPojusKLY/MJhdNIbQ+VFpcW3bs=");
_c1 = ChatApp;
var _c, _c1;
__turbopack_context__.k.register(_c, "Home");
__turbopack_context__.k.register(_c1, "ChatApp");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/Activity.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Reasoning",
    ()=>Reasoning,
    "ToolCall",
    ()=>ToolCall,
    "Working",
    ()=>Working
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$store$2f$dist$2f$useAuiState$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@assistant-ui/store/dist/useAuiState.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$MarkdownText$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/MarkdownText.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$subagentProgress$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/subagentProgress.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$MyRuntimeProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/MyRuntimeProvider.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
/* ---------------------------------------------------------------- helpers */ /** Seconds since `active` was first seen true; frozen once it turns false. null if never seen live. */ function useElapsed(active) {
    _s();
    const [span, setSpan] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useElapsed.useEffect": ()=>{
            if (!active) return;
            const tick = {
                "useElapsed.useEffect.tick": ()=>setSpan({
                        "useElapsed.useEffect.tick": (s)=>{
                            const now = Date.now();
                            return {
                                start: s?.start ?? now,
                                now
                            };
                        }
                    }["useElapsed.useEffect.tick"])
            }["useElapsed.useEffect.tick"];
            const first = setTimeout(tick, 0);
            const timer = setInterval(tick, 1000);
            return ({
                "useElapsed.useEffect": ()=>{
                    clearTimeout(first);
                    clearInterval(timer);
                    tick(); // freeze at the final duration
                }
            })["useElapsed.useEffect"];
        }
    }["useElapsed.useEffect"], [
        active
    ]);
    return span && Math.max(0, Math.round((span.now - span.start) / 1000));
}
_s(useElapsed, "qDLv8EVKHsxCVxD23wGzdpHHOns=");
const Spinner = ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "inline-block h-3 w-3 shrink-0 animate-spin rounded-full border-[1.5px] border-current border-t-transparent opacity-70"
    }, void 0, false, {
        fileName: "[project]/components/Activity.tsx",
        lineNumber: 37,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c = Spinner;
const Chevron = ({ open, push = false })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: `${push ? "ml-auto " : ""}shrink-0 opacity-50 transition-transform ${open ? "rotate-90" : ""}`,
        children: "›"
    }, void 0, false, {
        fileName: "[project]/components/Activity.tsx",
        lineNumber: 41,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c1 = Chevron;
const short = (v, max = 600)=>{
    const t = typeof v === "string" ? v : JSON.stringify(v, null, 2);
    return t.length > max ? `${t.slice(0, max)}…` : t;
};
const Reasoning = ({ text, status })=>{
    _s1();
    const live = status.type === "running";
    const [toggled, setToggled] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const open = toggled ?? live;
    const seconds = useElapsed(live);
    const title = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$subagentProgress$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["thoughtTitle"])(text);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "my-1 rounded-lg border border-black/10 text-xs dark:border-white/10",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                onClick: ()=>setToggled(!open),
                className: "flex w-full min-w-0 items-center gap-1.5 px-2 py-1 text-left text-neutral-500 select-none dark:text-neutral-400",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "💭"
                    }, void 0, false, {
                        fileName: "[project]/components/Activity.tsx",
                        lineNumber: 65,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: `shrink-0 font-medium ${live ? "animate-pulse" : ""}`,
                        children: live ? "Thinking" : seconds ? `Thought for ${seconds}s` : "Thoughts"
                    }, void 0, false, {
                        fileName: "[project]/components/Activity.tsx",
                        lineNumber: 66,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    title && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "truncate italic opacity-80",
                        children: [
                            "· ",
                            title
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Activity.tsx",
                        lineNumber: 69,
                        columnNumber: 19
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Chevron, {
                        open: open,
                        push: true
                    }, void 0, false, {
                        fileName: "[project]/components/Activity.tsx",
                        lineNumber: 70,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/components/Activity.tsx",
                lineNumber: 60,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-h-72 overflow-y-auto border-t border-black/10 px-3 py-1.5 text-neutral-600 dark:border-white/10 dark:text-neutral-400",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$MarkdownText$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MarkdownText"], {}, void 0, false, {
                    fileName: "[project]/components/Activity.tsx",
                    lineNumber: 74,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/components/Activity.tsx",
                lineNumber: 73,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/components/Activity.tsx",
        lineNumber: 59,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s1(Reasoning, "1mv1CyNrakwsENGLY/u/rX7Go6c=", false, function() {
    return [
        useElapsed
    ];
});
_c2 = Reasoning;
/* ------------------------------------------------------------- tool calls */ const ICONS = {
    task: "🔬",
    start_async_task: "🛰️",
    check_async_task: "🛰️",
    update_async_task: "🛰️",
    cancel_async_task: "🛰️",
    list_async_tasks: "🛰️",
    schedule: "⏰",
    list_schedules: "⏰",
    cancel_schedule: "⏰",
    remember: "🧠",
    recall: "🧠",
    forget: "🧠",
    weather: "🌤️",
    current_time: "🕒",
    push_on_telegram: "✈️",
    get_device_list: "🏠",
    change_device_states: "🏠"
};
/** One line saying what the call is about, e.g. the research question or the search query. */ const detailOf = (toolName, args)=>{
    if (!args) return "";
    if (toolName === "task" || toolName === "start_async_task") {
        const who = typeof args.subagent_type === "string" ? args.subagent_type : "";
        const what = typeof args.description === "string" ? args.description : "";
        return [
            who,
            what
        ].filter(Boolean).join(": ");
    }
    if (toolName === "schedule") return [
        args.cron,
        args.prompt
    ].filter((v)=>typeof v === "string").join(" · ");
    const label = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$subagentProgress$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["describeCall"])(toolName, args);
    return label === toolName ? "" : label.replace(`${toolName}: `, "");
};
/** The subagent's steps, live: searches, pages read, the latest thought, writing. */ function SubagentSteps({ run, live }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
        className: "space-y-0.5 border-t border-black/10 px-2 py-1.5 text-neutral-600 dark:border-white/10 dark:text-neutral-400",
        children: [
            run.steps.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                    className: "flex min-w-0 items-center gap-1.5",
                    children: [
                        s.state === "running" && live ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Spinner, {}, void 0, false, {
                            fileName: "[project]/components/Activity.tsx",
                            lineNumber: 122,
                            columnNumber: 44
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: s.state === "error" ? "text-red-500" : "text-emerald-600",
                            children: s.state === "error" ? "✕" : "✓"
                        }, void 0, false, {
                            fileName: "[project]/components/Activity.tsx",
                            lineNumber: 122,
                            columnNumber: 58
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "truncate",
                            children: s.label
                        }, void 0, false, {
                            fileName: "[project]/components/Activity.tsx",
                            lineNumber: 123,
                            columnNumber: 11
                        }, this)
                    ]
                }, s.id, true, {
                    fileName: "[project]/components/Activity.tsx",
                    lineNumber: 121,
                    columnNumber: 9
                }, this)),
            live && run.thought && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                className: "flex min-w-0 items-center gap-1.5 italic opacity-80",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "💭"
                    }, void 0, false, {
                        fileName: "[project]/components/Activity.tsx",
                        lineNumber: 128,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "truncate",
                        children: run.thought
                    }, void 0, false, {
                        fileName: "[project]/components/Activity.tsx",
                        lineNumber: 129,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Activity.tsx",
                lineNumber: 127,
                columnNumber: 9
            }, this),
            live && run.writing && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                className: "flex items-center gap-1.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Spinner, {}, void 0, false, {
                        fileName: "[project]/components/Activity.tsx",
                        lineNumber: 134,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "Writing the answer"
                    }, void 0, false, {
                        fileName: "[project]/components/Activity.tsx",
                        lineNumber: 135,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Activity.tsx",
                lineNumber: 133,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Activity.tsx",
        lineNumber: 119,
        columnNumber: 5
    }, this);
}
_c3 = SubagentSteps;
const ToolCall = ({ toolCallId, toolName, args, result, status, isError })=>{
    _s2();
    // running here, or in a run this tab isn't streaming (started before a reload)
    const streaming = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$store$2f$dist$2f$useAuiState$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuiState"])({
        "ToolCall.useAuiState[streaming]": (s)=>s.thread.isRunning
    }["ToolCall.useAuiState[streaming]"]);
    const busyThread = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$MyRuntimeProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useBusyThread"])();
    const threadRunning = streaming || !!busyThread;
    const run = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$subagentProgress$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSubagentRun"])(toolCallId);
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const failed = isError || status.type === "incomplete";
    const state = failed ? "failed" : result !== undefined ? "done" : status.type === "running" || threadRunning ? "running" : "no result"; // the run stopped before the tool answered
    const active = state === "running";
    const seconds = useElapsed(active);
    const detail = detailOf(toolName, args);
    const showSteps = run && (run.steps.length > 0 || run.thought || run.writing) && (active || open);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "my-1 rounded-lg border border-black/10 text-xs dark:border-white/10",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                onClick: ()=>setOpen(!open),
                className: "flex w-full min-w-0 items-center gap-1.5 px-2 py-1 text-left text-neutral-600 select-none dark:text-neutral-400",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: ICONS[toolName] ?? "🔧"
                    }, void 0, false, {
                        fileName: "[project]/components/Activity.tsx",
                        lineNumber: 172,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "shrink-0 font-mono font-medium text-neutral-800 dark:text-neutral-200",
                        children: toolName
                    }, void 0, false, {
                        fileName: "[project]/components/Activity.tsx",
                        lineNumber: 173,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    detail && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "truncate opacity-80",
                        children: [
                            "· ",
                            detail
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Activity.tsx",
                        lineNumber: 174,
                        columnNumber: 20
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "ml-auto flex shrink-0 items-center gap-1.5 pl-1",
                        children: active ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Spinner, {}, void 0, false, {
                                    fileName: "[project]/components/Activity.tsx",
                                    lineNumber: 178,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "tabular-nums",
                                    children: [
                                        seconds ?? 0,
                                        "s"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/Activity.tsx",
                                    lineNumber: 179,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/Activity.tsx",
                            lineNumber: 177,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: failed ? "text-red-500" : state === "no result" ? "opacity-60" : "text-emerald-600",
                            children: failed ? "failed" : state === "no result" ? "no result" : `✓${seconds ? ` ${seconds}s` : ""}`
                        }, void 0, false, {
                            fileName: "[project]/components/Activity.tsx",
                            lineNumber: 182,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/components/Activity.tsx",
                        lineNumber: 175,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Chevron, {
                        open: open
                    }, void 0, false, {
                        fileName: "[project]/components/Activity.tsx",
                        lineNumber: 187,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/components/Activity.tsx",
                lineNumber: 167,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            showSteps && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SubagentSteps, {
                run: run,
                live: active
            }, void 0, false, {
                fileName: "[project]/components/Activity.tsx",
                lineNumber: 189,
                columnNumber: 21
            }, ("TURBOPACK compile-time value", void 0)),
            open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-1.5 border-t border-black/10 px-2 py-1.5 dark:border-white/10",
                children: [
                    args && Object.keys(args).length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("pre", {
                        className: "overflow-x-auto font-mono whitespace-pre-wrap opacity-80",
                        children: short(args)
                    }, void 0, false, {
                        fileName: "[project]/components/Activity.tsx",
                        lineNumber: 193,
                        columnNumber: 13
                    }, ("TURBOPACK compile-time value", void 0)),
                    result !== undefined && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("pre", {
                        className: "max-h-60 overflow-auto font-mono whitespace-pre-wrap",
                        children: short(result, 2000)
                    }, void 0, false, {
                        fileName: "[project]/components/Activity.tsx",
                        lineNumber: 196,
                        columnNumber: 13
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/components/Activity.tsx",
                lineNumber: 191,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/components/Activity.tsx",
        lineNumber: 166,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s2(ToolCall, "ciYy9PIx18wDT1mqR5HlzRk2e8c=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$store$2f$dist$2f$useAuiState$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuiState"],
        __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$MyRuntimeProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useBusyThread"],
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$subagentProgress$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSubagentRun"],
        useElapsed
    ];
});
_c4 = ToolCall;
const Working = ({ status })=>status.type === "running" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-center gap-2 py-0.5 text-xs text-neutral-500",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Spinner, {}, void 0, false, {
                fileName: "[project]/components/Activity.tsx",
                lineNumber: 210,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "animate-pulse",
                children: "Friday is working…"
            }, void 0, false, {
                fileName: "[project]/components/Activity.tsx",
                lineNumber: 211,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/components/Activity.tsx",
        lineNumber: 209,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)) : null;
_c5 = Working;
var _c, _c1, _c2, _c3, _c4, _c5;
__turbopack_context__.k.register(_c, "Spinner");
__turbopack_context__.k.register(_c1, "Chevron");
__turbopack_context__.k.register(_c2, "Reasoning");
__turbopack_context__.k.register(_c3, "SubagentSteps");
__turbopack_context__.k.register(_c4, "ToolCall");
__turbopack_context__.k.register(_c5, "Working");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/AuthScreen.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AuthScreen",
    ()=>AuthScreen
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/chatApi.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ProfileForm$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ProfileForm.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
function AuthScreen({ onLogin }) {
    _s();
    const [hasUsers, setHasUsers] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [offline, setOffline] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const check = ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fetchSetup"])().then((s)=>{
            setOffline(false);
            setHasUsers(s.has_users);
        }, ()=>setOffline(true));
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AuthScreen.useEffect": ()=>{
            void check();
        }
    }["AuthScreen.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "flex min-h-dvh flex-col items-center justify-center bg-background px-4 py-10",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "w-full max-w-sm",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mb-8 flex flex-col items-center gap-4 text-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Logo"], {
                            size: 48
                        }, void 0, false, {
                            fileName: "[project]/components/AuthScreen.tsx",
                            lineNumber: 32,
                            columnNumber: 11
                        }, this),
                        hasUsers === false ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    className: "text-2xl font-semibold tracking-tight",
                                    children: "Welcome to Friday"
                                }, void 0, false, {
                                    fileName: "[project]/components/AuthScreen.tsx",
                                    lineNumber: 35,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-1.5 text-sm text-neutral-500",
                                    children: "Create the first profile to get started."
                                }, void 0, false, {
                                    fileName: "[project]/components/AuthScreen.tsx",
                                    lineNumber: 36,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/AuthScreen.tsx",
                            lineNumber: 34,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            className: "text-2xl font-semibold tracking-tight",
                            children: "Welcome back"
                        }, void 0, false, {
                            fileName: "[project]/components/AuthScreen.tsx",
                            lineNumber: 39,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/AuthScreen.tsx",
                    lineNumber: 31,
                    columnNumber: 9
                }, this),
                offline ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-4 text-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ErrorText"], {
                            children: "Friday's server isn't reachable. Is the bot process running?"
                        }, void 0, false, {
                            fileName: "[project]/components/AuthScreen.tsx",
                            lineNumber: 45,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GhostButton"], {
                            onClick: check,
                            children: "Try again"
                        }, void 0, false, {
                            fileName: "[project]/components/AuthScreen.tsx",
                            lineNumber: 46,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/AuthScreen.tsx",
                    lineNumber: 44,
                    columnNumber: 11
                }, this) : hasUsers === null ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex justify-center py-8",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "h-5 w-5 animate-spin rounded-full border-2 border-neutral-400 border-t-transparent"
                    }, void 0, false, {
                        fileName: "[project]/components/AuthScreen.tsx",
                        lineNumber: 50,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/AuthScreen.tsx",
                    lineNumber: 49,
                    columnNumber: 11
                }, this) : hasUsers ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LoginForm, {
                    onLogin: onLogin
                }, void 0, false, {
                    fileName: "[project]/components/AuthScreen.tsx",
                    lineNumber: 53,
                    columnNumber: 11
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ProfileForm$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ProfileForm"], {
                    first: true,
                    submitLabel: "Create account",
                    onCreated: (_, f)=>onLogin(f.username, f.password)
                }, void 0, false, {
                    fileName: "[project]/components/AuthScreen.tsx",
                    lineNumber: 55,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/AuthScreen.tsx",
            lineNumber: 30,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/AuthScreen.tsx",
        lineNumber: 29,
        columnNumber: 5
    }, this);
}
_s(AuthScreen, "9Fx/mJ9cof2jsffAdaja8mxAekA=");
_c = AuthScreen;
function LoginForm({ onLogin }) {
    _s1();
    const [username, setUsername] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [password, setPassword] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const submit = async (e)=>{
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
        onSubmit: submit,
        className: "space-y-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Field"], {
                label: "Username",
                autoComplete: "username",
                autoFocus: true,
                required: true,
                value: username,
                onChange: (e)=>setUsername(e.target.value)
            }, void 0, false, {
                fileName: "[project]/components/AuthScreen.tsx",
                lineNumber: 82,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Field"], {
                label: "Password",
                type: "password",
                autoComplete: "current-password",
                required: true,
                value: password,
                onChange: (e)=>setPassword(e.target.value)
            }, void 0, false, {
                fileName: "[project]/components/AuthScreen.tsx",
                lineNumber: 83,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ErrorText"], {
                children: error
            }, void 0, false, {
                fileName: "[project]/components/AuthScreen.tsx",
                lineNumber: 84,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PrimaryButton"], {
                type: "submit",
                disabled: busy || !username.trim() || !password,
                children: busy ? "Logging in…" : "Log in"
            }, void 0, false, {
                fileName: "[project]/components/AuthScreen.tsx",
                lineNumber: 85,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-center text-xs text-neutral-500",
                children: "New profiles are created by someone who's already logged in."
            }, void 0, false, {
                fileName: "[project]/components/AuthScreen.tsx",
                lineNumber: 88,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/AuthScreen.tsx",
        lineNumber: 81,
        columnNumber: 5
    }, this);
}
_s1(LoginForm, "WFnxd3HK2yMFnIbaC7BRdVicLO0=");
_c1 = LoginForm;
var _c, _c1;
__turbopack_context__.k.register(_c, "AuthScreen");
__turbopack_context__.k.register(_c1, "LoginForm");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/ConfigEditor.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ConfigEditor",
    ()=>ConfigEditor
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$configSchema$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/configSchema.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$YamlEditor$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/YamlEditor.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
const HEADERS = {
    "content-type": "application/json",
    "x-friday-config": "1"
};
const EXAMPLE = `models:
  primary: google_genai:gemini-flash-latest     # provider:model …
  fallbacks:
    - model: openai:gemma-4-e4b                 # … or an object: init_chat_model kwargs
      base_url: http://localhost:8080/v1        # any OpenAI-compatible server
      api_key: \${LOCAL_LLM_KEY}                # filled from .env
      temperature: 0.3
mcp:
  langchain_docs:
    transport: http
    url: https://docs.langchain.com/mcp`;
function ConfigEditor({ onClose }) {
    _s();
    const [loaded, setLoaded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [text, setText] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [status, setStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [serverErrors, setServerErrors] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [conflict, setConflict] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // nothing to validate until the file has loaded (a failed load shouldn't look like a YAML error)
    const check = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ConfigEditor.useMemo[check]": ()=>loaded ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$configSchema$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["checkConfig"])(text) : {
                errors: [],
                warnings: []
            }
    }["ConfigEditor.useMemo[check]"], [
        loaded,
        text
    ]);
    const dirty = loaded !== null && text !== loaded.text;
    const load = async ()=>{
        setBusy(true);
        setStatus(null);
        setConflict(false);
        try {
            const r = await fetch("/api/config", {
                headers: HEADERS,
                cache: "no-store"
            });
            const j = await r.json();
            if (!r.ok) throw new Error(j.error ?? `HTTP ${r.status}`);
            setLoaded(j);
            setText(j.text);
        } catch (e) {
            setStatus({
                kind: "error",
                msg: e.message
            });
        } finally{
            setBusy(false);
        }
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ConfigEditor.useEffect": ()=>{
            void load(); // eslint-disable-line react-hooks/set-state-in-effect -- initial fetch
        }
    }["ConfigEditor.useEffect"], []);
    const save = async (force = false)=>{
        if (!loaded || check.errors.length || busy) return;
        setBusy(true);
        setStatus(null);
        setServerErrors([]);
        try {
            const r = await fetch("/api/config", {
                method: "PUT",
                headers: HEADERS,
                body: JSON.stringify({
                    text,
                    baseMtime: loaded.mtime,
                    force
                })
            });
            const j = await r.json();
            if (r.status === 409) {
                setConflict(true);
                throw new Error(j.error);
            }
            if (!r.ok) {
                setServerErrors(j.errors ?? []);
                throw new Error(j.error ?? `HTTP ${r.status}`);
            }
            setLoaded({
                ...loaded,
                text,
                mtime: j.mtime
            });
            setConflict(false);
            setStatus({
                kind: "ok",
                msg: `Saved${j.backedUp ? " (previous version in config.yaml.bak)" : ""}. Friday restarts with it in a few seconds (with Docker; otherwise restart Aegra).`
            });
        } catch (e) {
            setStatus({
                kind: "error",
                msg: e.message
            });
        } finally{
            setBusy(false);
        }
    };
    const close = ()=>{
        if (dirty && !window.confirm("Discard unsaved changes to config.yaml?")) return;
        onClose();
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 z-50 flex items-stretch justify-center bg-black/40 p-0 sm:items-center sm:p-6",
        onClick: close,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex h-full w-full max-w-3xl flex-col bg-white shadow-xl sm:h-[85vh] sm:rounded-2xl dark:bg-neutral-950",
            onClick: (e)=>e.stopPropagation(),
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-2 border-b border-neutral-200 px-4 py-3 dark:border-neutral-800",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "min-w-0",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "font-semibold",
                                    children: "Configuration"
                                }, void 0, false, {
                                    fileName: "[project]/components/ConfigEditor.tsx",
                                    lineNumber: 102,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "truncate font-mono text-xs text-neutral-400",
                                    title: loaded?.path,
                                    children: loaded?.path ?? "config.yaml"
                                }, void 0, false, {
                                    fileName: "[project]/components/ConfigEditor.tsx",
                                    lineNumber: 103,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/ConfigEditor.tsx",
                            lineNumber: 101,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: close,
                            className: "ml-auto rounded-lg px-2 py-1 text-neutral-500 hover:bg-black/5 dark:hover:bg-white/10",
                            "aria-label": "Close",
                            children: "✕"
                        }, void 0, false, {
                            fileName: "[project]/components/ConfigEditor.tsx",
                            lineNumber: 107,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/ConfigEditor.tsx",
                    lineNumber: 100,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex min-h-0 flex-1 flex-col bg-neutral-50 dark:bg-[#282c34]",
                    children: loaded && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$YamlEditor$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["YamlEditor"], {
                        value: text,
                        onChange: setText,
                        onSave: ()=>void save(),
                        onEscape: close
                    }, void 0, false, {
                        fileName: "[project]/components/ConfigEditor.tsx",
                        lineNumber: 113,
                        columnNumber: 22
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/ConfigEditor.tsx",
                    lineNumber: 112,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-h-40 space-y-1 overflow-y-auto border-t border-neutral-200 px-4 py-2 text-xs empty:hidden dark:border-neutral-800",
                    children: [
                        [
                            ...check.errors,
                            ...serverErrors
                        ].map((m)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-red-500",
                                children: [
                                    "✕ ",
                                    m
                                ]
                            }, `e${m}`, true, {
                                fileName: "[project]/components/ConfigEditor.tsx",
                                lineNumber: 118,
                                columnNumber: 13
                            }, this)),
                        check.warnings.map((m)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-amber-600 dark:text-amber-400",
                                children: [
                                    "! ",
                                    m
                                ]
                            }, `w${m}`, true, {
                                fileName: "[project]/components/ConfigEditor.tsx",
                                lineNumber: 121,
                                columnNumber: 13
                            }, this)),
                        status && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: status.kind === "ok" ? "text-emerald-600 dark:text-emerald-400" : "text-red-500",
                            children: status.msg
                        }, void 0, false, {
                            fileName: "[project]/components/ConfigEditor.tsx",
                            lineNumber: 123,
                            columnNumber: 22
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/ConfigEditor.tsx",
                    lineNumber: 116,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-wrap items-center gap-2 border-t border-neutral-200 px-4 py-3 dark:border-neutral-800",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
                            className: "mr-auto text-xs text-neutral-500",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                                    className: "cursor-pointer select-none",
                                    children: "Example"
                                }, void 0, false, {
                                    fileName: "[project]/components/ConfigEditor.tsx",
                                    lineNumber: 128,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("pre", {
                                    className: "mt-2 max-w-[80vw] overflow-x-auto rounded-lg bg-neutral-100 p-2 font-mono dark:bg-neutral-900",
                                    children: EXAMPLE
                                }, void 0, false, {
                                    fileName: "[project]/components/ConfigEditor.tsx",
                                    lineNumber: 129,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/ConfigEditor.tsx",
                            lineNumber: 127,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: load,
                            disabled: busy,
                            className: "rounded-lg border border-neutral-300 px-3 py-1.5 text-sm disabled:opacity-40 dark:border-neutral-700",
                            children: "Reload"
                        }, void 0, false, {
                            fileName: "[project]/components/ConfigEditor.tsx",
                            lineNumber: 131,
                            columnNumber: 11
                        }, this),
                        conflict && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>save(true),
                            disabled: busy,
                            className: "rounded-lg border border-red-400 px-3 py-1.5 text-sm text-red-500",
                            children: "Overwrite anyway"
                        }, void 0, false, {
                            fileName: "[project]/components/ConfigEditor.tsx",
                            lineNumber: 139,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>save(),
                            disabled: busy || !dirty || check.errors.length > 0,
                            className: "rounded-lg bg-neutral-900 px-3 py-1.5 text-sm text-white disabled:opacity-40 dark:bg-neutral-100 dark:text-neutral-900",
                            title: "⌘/Ctrl + S",
                            children: busy ? "…" : "Save"
                        }, void 0, false, {
                            fileName: "[project]/components/ConfigEditor.tsx",
                            lineNumber: 143,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/ConfigEditor.tsx",
                    lineNumber: 126,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/ConfigEditor.tsx",
            lineNumber: 96,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/ConfigEditor.tsx",
        lineNumber: 95,
        columnNumber: 5
    }, this);
}
_s(ConfigEditor, "bQ3Dugtj/R/8RLPvwrlh/psqFuQ=");
_c = ConfigEditor;
var _c;
__turbopack_context__.k.register(_c, "ConfigEditor");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/MarkdownText.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CopyButton",
    ()=>CopyButton,
    "MarkdownText",
    ()=>MarkdownText
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2d$markdown$2f$dist$2f$primitives$2f$MarkdownText$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@assistant-ui/react-markdown/dist/primitives/MarkdownText.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2d$markdown$2f$dist$2f$preprocess$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@assistant-ui/react-markdown/dist/preprocess.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$highlight$2e$js$2f$es$2f$common$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/highlight.js/es/common.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$remark$2d$gfm$2f$lib$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/remark-gfm/lib/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$remark$2d$math$2f$lib$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/remark-math/lib/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$rehype$2d$katex$2f$lib$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/rehype-katex/lib/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
// Gemini mixes $…$, \(…\) and \[…\]; turn them all into $-math, but keep "$5" as money
const preprocess = (text)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2d$markdown$2f$dist$2f$preprocess$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["escapeCurrencyDollars"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2d$markdown$2f$dist$2f$preprocess$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["normalizeMathDelimiters"])(text));
/** navigator.clipboard only exists on HTTPS/localhost; over plain-HTTP LAN fall back to execCommand. */ async function copyText(text) {
    if (navigator.clipboard) return navigator.clipboard.writeText(text);
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    area.remove();
}
function CopyButton({ text, className = "" }) {
    _s();
    const [copied, setCopied] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        onClick: ()=>{
            void copyText(text).then(()=>{
                setCopied(true);
                setTimeout(()=>setCopied(false), 1500);
            });
        },
        className: `text-xs text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 ${className}`,
        children: copied ? "Copied" : "Copy"
    }, void 0, false, {
        fileName: "[project]/components/MarkdownText.tsx",
        lineNumber: 33,
        columnNumber: 5
    }, this);
}
_s(CopyButton, "NE86rL3vg4NVcTTWDavsT0hUBJs=");
_c = CopyButton;
/** Header + highlighted body in one bordered block. The library renders its
 *  CodeHeader as a sibling, so that slot is emptied and the header lives here. */ function SyntaxHighlighter({ language, code }) {
    const lang = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$highlight$2e$js$2f$es$2f$common$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].getLanguage(language) ? language : undefined;
    // highlight.js output is escaped HTML, so injecting it is safe
    const html = lang ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$highlight$2e$js$2f$es$2f$common$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].highlight(code, {
        language: lang,
        ignoreIllegals: true
    }).value : __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$highlight$2e$js$2f$es$2f$common$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].highlightAuto(code).value;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "code-block",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between border-b border-black/5 px-3 py-1 text-xs dark:border-white/5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "font-mono text-neutral-500",
                        children: lang ?? (language || "text")
                    }, void 0, false, {
                        fileName: "[project]/components/MarkdownText.tsx",
                        lineNumber: 59,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CopyButton, {
                        text: code
                    }, void 0, false, {
                        fileName: "[project]/components/MarkdownText.tsx",
                        lineNumber: 60,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/MarkdownText.tsx",
                lineNumber: 58,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("pre", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                    className: "hljs",
                    dangerouslySetInnerHTML: {
                        __html: html
                    }
                }, void 0, false, {
                    fileName: "[project]/components/MarkdownText.tsx",
                    lineNumber: 63,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/MarkdownText.tsx",
                lineNumber: 62,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/MarkdownText.tsx",
        lineNumber: 57,
        columnNumber: 5
    }, this);
}
_c1 = SyntaxHighlighter;
const components = {
    CodeHeader: ()=>null,
    SyntaxHighlighter,
    a: ({ href, children })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
            href: href,
            target: "_blank",
            rel: "noreferrer",
            children: children
        }, void 0, false, {
            fileName: "[project]/components/MarkdownText.tsx",
            lineNumber: 73,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0))
};
function MarkdownText() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2d$markdown$2f$dist$2f$primitives$2f$MarkdownText$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MarkdownTextPrimitive"], {
        className: "md",
        preprocess: preprocess,
        remarkPlugins: [
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$remark$2d$gfm$2f$lib$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$remark$2d$math$2f$lib$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
        ],
        rehypePlugins: [
            [
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$rehype$2d$katex$2f$lib$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
                {
                    throwOnError: false
                }
            ]
        ],
        components: components
    }, void 0, false, {
        fileName: "[project]/components/MarkdownText.tsx",
        lineNumber: 82,
        columnNumber: 5
    }, this);
}
_c2 = MarkdownText;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "CopyButton");
__turbopack_context__.k.register(_c1, "SyntaxHighlighter");
__turbopack_context__.k.register(_c2, "MarkdownText");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/ProfileForm.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProfileForm",
    ()=>ProfileForm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/chatApi.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function ProfileForm({ first = false, submitLabel = "Create profile", onCreated }) {
    _s();
    const [form, setForm] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        username: "",
        password: "",
        confirm: "",
        location: "",
        telegram_id: ""
    });
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const set = (k)=>(e)=>setForm({
                ...form,
                [k]: e.target.value
            });
    const submit = async (e)=>{
        e.preventDefault();
        if (form.password !== form.confirm) return setError("The passwords don't match.");
        setBusy(true);
        setError(null);
        try {
            const profile = {
                username: form.username.trim(),
                password: form.password,
                location: form.location.trim() || undefined,
                telegram_id: form.telegram_id.trim() || undefined
            };
            await onCreated(await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createUser"])(profile, {
                first
            }), profile);
        } catch (err) {
            setError(err instanceof Error ? err.message : String(err));
        } finally{
            setBusy(false);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
        onSubmit: submit,
        className: "space-y-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Field"], {
                label: "Username",
                autoComplete: "username",
                required: true,
                value: form.username,
                onChange: set("username")
            }, void 0, false, {
                fileName: "[project]/components/ProfileForm.tsx",
                lineNumber: 43,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid gap-4 sm:grid-cols-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Field"], {
                        label: "Password",
                        type: "password",
                        autoComplete: "new-password",
                        required: true,
                        minLength: 4,
                        value: form.password,
                        onChange: set("password")
                    }, void 0, false, {
                        fileName: "[project]/components/ProfileForm.tsx",
                        lineNumber: 45,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Field"], {
                        label: "Repeat password",
                        type: "password",
                        autoComplete: "new-password",
                        required: true,
                        value: form.confirm,
                        onChange: set("confirm")
                    }, void 0, false, {
                        fileName: "[project]/components/ProfileForm.tsx",
                        lineNumber: 46,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ProfileForm.tsx",
                lineNumber: 44,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Field"], {
                label: "City",
                placeholder: "e.g. Linz",
                value: form.location,
                onChange: set("location"),
                hint: "For the time, weather and schedules. Optional."
            }, void 0, false, {
                fileName: "[project]/components/ProfileForm.tsx",
                lineNumber: 48,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Field"], {
                label: "Telegram ID",
                inputMode: "numeric",
                value: form.telegram_id,
                onChange: set("telegram_id"),
                hint: "To chat with Friday on Telegram: send /start to the bot to see it. Optional."
            }, void 0, false, {
                fileName: "[project]/components/ProfileForm.tsx",
                lineNumber: 49,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ErrorText"], {
                children: error
            }, void 0, false, {
                fileName: "[project]/components/ProfileForm.tsx",
                lineNumber: 56,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PrimaryButton"], {
                type: "submit",
                disabled: busy || !form.username.trim() || !form.password,
                children: busy ? "Creating…" : submitLabel
            }, void 0, false, {
                fileName: "[project]/components/ProfileForm.tsx",
                lineNumber: 57,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ProfileForm.tsx",
        lineNumber: 42,
        columnNumber: 5
    }, this);
}
_s(ProfileForm, "DuuVYK99hmMR3ZSReFzhwzWHAEM=");
_c = ProfileForm;
var _c;
__turbopack_context__.k.register(_c, "ProfileForm");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/ProfilesDialog.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProfilesDialog",
    ()=>ProfilesDialog
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/plus.mjs [app-client] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trash.mjs [app-client] (ecmascript) <export default as Trash2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/chatApi.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ProfileForm$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ProfileForm.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
function ProfilesDialog({ me, onClose, onDeletedSelf }) {
    _s();
    const [users, setUsers] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [adding, setAdding] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const load = ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fetchUsers"])().then(setUsers).catch((e)=>setError(e instanceof Error ? e.message : String(e)));
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ProfilesDialog.useEffect": ()=>{
            void load();
        }
    }["ProfilesDialog.useEffect"], []);
    const removeSelf = async ()=>{
        const ok = window.confirm(`Delete your profile "${me.username}"?\n\nThis deletes all your conversations, their schedules and everything Friday remembers about you. This can't be undone.`);
        if (!ok) return;
        try {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["purgeUserThreads"])(me); // threads first: they can only be reached with this profile's token
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deleteUser"])(me.id);
            onDeletedSelf();
        } catch (e) {
            setError(e instanceof Error ? e.message : String(e));
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Modal"], {
        title: adding ? "New profile" : "Profiles",
        onClose: onClose,
        wide: adding,
        children: adding ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "space-y-4",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ProfileForm$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ProfileForm"], {
                    onCreated: async ()=>{
                        setAdding(false);
                        await load();
                    }
                }, void 0, false, {
                    fileName: "[project]/components/ProfilesDialog.tsx",
                    lineNumber: 40,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GhostButton"], {
                    className: "w-full",
                    onClick: ()=>setAdding(false),
                    children: "Back"
                }, void 0, false, {
                    fileName: "[project]/components/ProfilesDialog.tsx",
                    lineNumber: 46,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/ProfilesDialog.tsx",
            lineNumber: 39,
            columnNumber: 9
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "space-y-4",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                    className: "divide-y divide-neutral-200 overflow-hidden rounded-2xl border border-neutral-200 dark:divide-neutral-800 dark:border-neutral-800",
                    children: [
                        (users ?? []).map((u)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                className: "flex items-center gap-3 px-4 py-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Avatar"], {
                                        name: u.username,
                                        size: 36
                                    }, void 0, false, {
                                        fileName: "[project]/components/ProfilesDialog.tsx",
                                        lineNumber: 55,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "min-w-0 flex-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "truncate font-medium",
                                                children: [
                                                    u.username,
                                                    u.id === me.id && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "ml-2 text-xs font-normal text-neutral-500",
                                                        children: "you"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/ProfilesDialog.tsx",
                                                        lineNumber: 59,
                                                        columnNumber: 40
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/ProfilesDialog.tsx",
                                                lineNumber: 57,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "truncate text-xs text-neutral-500",
                                                children: [
                                                    u.location?.name,
                                                    u.telegram_id && "Telegram"
                                                ].filter(Boolean).join(" · ") || "No city set"
                                            }, void 0, false, {
                                                fileName: "[project]/components/ProfilesDialog.tsx",
                                                lineNumber: 61,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/ProfilesDialog.tsx",
                                        lineNumber: 56,
                                        columnNumber: 17
                                    }, this),
                                    u.id === me.id && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: removeSelf,
                                        className: "rounded-full p-2 text-neutral-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40",
                                        title: "Delete my profile",
                                        "aria-label": "Delete my profile",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                                            size: 16
                                        }, void 0, false, {
                                            fileName: "[project]/components/ProfilesDialog.tsx",
                                            lineNumber: 72,
                                            columnNumber: 21
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/ProfilesDialog.tsx",
                                        lineNumber: 66,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, u.id, true, {
                                fileName: "[project]/components/ProfilesDialog.tsx",
                                lineNumber: 54,
                                columnNumber: 15
                            }, this)),
                        users === null && !error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            className: "px-4 py-6 text-center text-sm text-neutral-500",
                            children: "Loading…"
                        }, void 0, false, {
                            fileName: "[project]/components/ProfilesDialog.tsx",
                            lineNumber: 77,
                            columnNumber: 42
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/ProfilesDialog.tsx",
                    lineNumber: 52,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ErrorText"], {
                    children: error
                }, void 0, false, {
                    fileName: "[project]/components/ProfilesDialog.tsx",
                    lineNumber: 79,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GhostButton"], {
                    className: "flex w-full items-center justify-center gap-2",
                    onClick: ()=>setAdding(true),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                            size: 16
                        }, void 0, false, {
                            fileName: "[project]/components/ProfilesDialog.tsx",
                            lineNumber: 81,
                            columnNumber: 13
                        }, this),
                        " Add profile"
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/ProfilesDialog.tsx",
                    lineNumber: 80,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/ProfilesDialog.tsx",
            lineNumber: 51,
            columnNumber: 9
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/ProfilesDialog.tsx",
        lineNumber: 37,
        columnNumber: 5
    }, this);
}
_s(ProfilesDialog, "GjlFpKDO2bTQsWKz/5E1wKhvTfs=");
_c = ProfilesDialog;
var _c;
__turbopack_context__.k.register(_c, "ProfilesDialog");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/Schedules.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Schedules",
    ()=>Schedules
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$clock$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarClock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/calendar-clock.mjs [app-client] (ecmascript) <export default as CalendarClock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/chatApi.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
// cron day-of-week numbers, Monday first
const DAYS = [
    [
        "Mon",
        1
    ],
    [
        "Tue",
        2
    ],
    [
        "Wed",
        3
    ],
    [
        "Thu",
        4
    ],
    [
        "Fri",
        5
    ],
    [
        "Sat",
        6
    ],
    [
        "Sun",
        0
    ]
];
const DAY_NAME = Object.fromEntries(_c1 = DAYS.map(_c = ([n, d])=>[
        d,
        n
    ]));
_c2 = DAY_NAME;
const describe = (c)=>{
    const m = c.schedule.match(/^(\d+) (\d+) \* \* (\S+)$/);
    if (!m) return c.schedule;
    const time = `${m[2].padStart(2, "0")}:${m[1].padStart(2, "0")}`;
    const days = m[3] === "*" ? "daily" : m[3].split(",").map((d)=>DAY_NAME[Number(d)] ?? d).join(" ");
    return `${time} · ${days}`;
};
const promptOf = (c)=>{
    const input = c.payload?.input;
    const content = input?.messages?.[0]?.content;
    return typeof content === "string" ? content : "";
};
function Schedules({ user, threadId }) {
    _s();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [crons, setCrons] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [time, setTime] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("08:00");
    const [days, setDays] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(DAYS.map({
        "Schedules.useState": ([, d])=>d
    }["Schedules.useState"]));
    const [prompt, setPrompt] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const timezone = user?.location?.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone;
    const [version, setVersion] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const reload = ()=>setVersion((v)=>v + 1);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Schedules.useEffect": ()=>{
            if (!threadId) return;
            let stale = false;
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["listCrons"])(threadId).then({
                "Schedules.useEffect": (cs)=>!stale && setCrons(cs)
            }["Schedules.useEffect"]).catch({
                "Schedules.useEffect": ()=>{}
            }["Schedules.useEffect"]); // keep what we had
            return ({
                "Schedules.useEffect": ()=>{
                    stale = true;
                }
            })["Schedules.useEffect"];
        }
    }["Schedules.useEffect"], [
        threadId,
        version
    ]);
    if (!threadId || !user) return null;
    const add = async ()=>{
        if (!prompt.trim() || days.length === 0) return;
        setBusy(true);
        setError(null);
        try {
            const [h, m] = time.split(":").map(Number);
            const dow = days.length === 7 ? "*" : [
                ...days
            ].sort().join(",");
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createCron"])(await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getThread"])(threadId), user, {
                schedule: `${m} ${h} * * ${dow}`,
                prompt: prompt.trim(),
                timezone
            });
            setPrompt("");
            reload();
        } catch (e) {
            setError(e instanceof Error ? e.message : String(e));
        } finally{
            setBusy(false);
        }
    };
    const remove = async (id)=>{
        setCrons((cs)=>cs.filter((c)=>c.cron_id !== id));
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deleteCron"])(id).catch(()=>{});
        reload();
    };
    const toggleDay = (d)=>setDays((ds)=>ds.includes(d) ? ds.filter((x)=>x !== d) : [
                ...ds,
                d
            ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: ()=>setOpen((o)=>!o),
                className: "flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm text-neutral-600 hover:bg-black/5 dark:text-neutral-300 dark:hover:bg-white/10",
                title: "Schedules for this conversation",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$clock$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarClock$3e$__["CalendarClock"], {
                        size: 18
                    }, void 0, false, {
                        fileName: "[project]/components/Schedules.tsx",
                        lineNumber: 92,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "hidden sm:inline",
                        children: "Schedules"
                    }, void 0, false, {
                        fileName: "[project]/components/Schedules.tsx",
                        lineNumber: 93,
                        columnNumber: 9
                    }, this),
                    crons.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "rounded-full bg-neutral-900 px-1.5 text-[11px] leading-[18px] text-white dark:bg-white dark:text-neutral-900",
                        children: crons.length
                    }, void 0, false, {
                        fileName: "[project]/components/Schedules.tsx",
                        lineNumber: 95,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Schedules.tsx",
                lineNumber: 87,
                columnNumber: 7
            }, this),
            open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute right-0 top-full z-20 mt-2 w-80 rounded-xl border border-neutral-200 bg-white p-3 text-sm shadow-lg dark:border-neutral-700 dark:bg-neutral-900",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mb-2 text-xs text-neutral-400",
                        children: [
                            "Runs on this thread · ",
                            timezone
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Schedules.tsx",
                        lineNumber: 103,
                        columnNumber: 11
                    }, this),
                    crons.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mb-2 text-xs text-neutral-400",
                        children: "Nothing scheduled."
                    }, void 0, false, {
                        fileName: "[project]/components/Schedules.tsx",
                        lineNumber: 107,
                        columnNumber: 34
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "mb-3 space-y-1",
                        children: crons.map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                className: "group flex items-start gap-2 rounded-lg px-1 py-1 hover:bg-neutral-50 dark:hover:bg-neutral-900",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "min-w-0 flex-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "font-medium",
                                                children: describe(c)
                                            }, void 0, false, {
                                                fileName: "[project]/components/Schedules.tsx",
                                                lineNumber: 112,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "truncate text-xs text-neutral-500",
                                                title: promptOf(c),
                                                children: promptOf(c)
                                            }, void 0, false, {
                                                fileName: "[project]/components/Schedules.tsx",
                                                lineNumber: 113,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/Schedules.tsx",
                                        lineNumber: 111,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>remove(c.cron_id),
                                        className: "invisible px-1 text-neutral-400 group-hover:visible hover:text-red-500",
                                        "aria-label": "Delete schedule",
                                        children: "x"
                                    }, void 0, false, {
                                        fileName: "[project]/components/Schedules.tsx",
                                        lineNumber: 117,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, c.cron_id, true, {
                                fileName: "[project]/components/Schedules.tsx",
                                lineNumber: 110,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/Schedules.tsx",
                        lineNumber: 108,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-2 border-t border-neutral-200 pt-3 dark:border-neutral-800",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "time",
                                        value: time,
                                        onChange: (e)=>setTime(e.target.value || "08:00"),
                                        className: "rounded-lg border border-neutral-300 bg-transparent px-2 py-1 dark:border-neutral-700"
                                    }, void 0, false, {
                                        fileName: "[project]/components/Schedules.tsx",
                                        lineNumber: 130,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex gap-0.5",
                                        children: DAYS.map(([name, d])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: ()=>toggleDay(d),
                                                className: `w-7 rounded py-1 text-[10px] ${days.includes(d) ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900" : "text-neutral-400"}`,
                                                children: name.slice(0, 2)
                                            }, d, false, {
                                                fileName: "[project]/components/Schedules.tsx",
                                                lineNumber: 138,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/components/Schedules.tsx",
                                        lineNumber: 136,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/Schedules.tsx",
                                lineNumber: 129,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                value: prompt,
                                onChange: (e)=>setPrompt(e.target.value),
                                placeholder: "What should Friday do? e.g. Brief me on today's weather",
                                rows: 2,
                                className: "w-full resize-none rounded-lg border border-neutral-300 bg-transparent px-2 py-1 dark:border-neutral-700"
                            }, void 0, false, {
                                fileName: "[project]/components/Schedules.tsx",
                                lineNumber: 152,
                                columnNumber: 13
                            }, this),
                            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs text-red-500",
                                children: error
                            }, void 0, false, {
                                fileName: "[project]/components/Schedules.tsx",
                                lineNumber: 159,
                                columnNumber: 23
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: add,
                                disabled: busy || !prompt.trim() || days.length === 0,
                                className: "w-full rounded-lg bg-neutral-900 py-1.5 text-white disabled:opacity-40 dark:bg-neutral-100 dark:text-neutral-900",
                                children: busy ? "Adding…" : "Add schedule"
                            }, void 0, false, {
                                fileName: "[project]/components/Schedules.tsx",
                                lineNumber: 160,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Schedules.tsx",
                        lineNumber: 128,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Schedules.tsx",
                lineNumber: 102,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Schedules.tsx",
        lineNumber: 86,
        columnNumber: 5
    }, this);
}
_s(Schedules, "fQs0PreDxTdglWFSoux0qvdkdYE=");
_c3 = Schedules;
var _c, _c1, _c2, _c3;
__turbopack_context__.k.register(_c, "DAY_NAME$Object.fromEntries$DAYS.map");
__turbopack_context__.k.register(_c1, "DAY_NAME$Object.fromEntries");
__turbopack_context__.k.register(_c2, "DAY_NAME");
__turbopack_context__.k.register(_c3, "Schedules");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/Thread.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Thread",
    ()=>Thread
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$primitives$2f$actionBar$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__actionBar_exports__as__ActionBarPrimitive$3e$__ = __turbopack_context__.i("[project]/node_modules/@assistant-ui/react/dist/primitives/actionBar.js [app-client] (ecmascript) <locals> <export actionBar_exports as ActionBarPrimitive>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$primitives$2f$attachment$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__attachment_exports__as__AttachmentPrimitive$3e$__ = __turbopack_context__.i("[project]/node_modules/@assistant-ui/react/dist/primitives/attachment.js [app-client] (ecmascript) <locals> <export attachment_exports as AttachmentPrimitive>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$primitives$2f$composer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__composer_exports__as__ComposerPrimitive$3e$__ = __turbopack_context__.i("[project]/node_modules/@assistant-ui/react/dist/primitives/composer.js [app-client] (ecmascript) <locals> <export composer_exports as ComposerPrimitive>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$primitives$2f$error$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__error_exports__as__ErrorPrimitive$3e$__ = __turbopack_context__.i("[project]/node_modules/@assistant-ui/react/dist/primitives/error.js [app-client] (ecmascript) <locals> <export error_exports as ErrorPrimitive>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$primitives$2f$message$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__message_exports__as__MessagePrimitive$3e$__ = __turbopack_context__.i("[project]/node_modules/@assistant-ui/react/dist/primitives/message.js [app-client] (ecmascript) <locals> <export message_exports as MessagePrimitive>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$primitives$2f$thread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__thread_exports__as__ThreadPrimitive$3e$__ = __turbopack_context__.i("[project]/node_modules/@assistant-ui/react/dist/primitives/thread.js [app-client] (ecmascript) <locals> <export thread_exports as ThreadPrimitive>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUp$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up.mjs [app-client] (ecmascript) <export default as ArrowUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.mjs [app-client] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/copy.mjs [app-client] (ecmascript) <export default as Copy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$paperclip$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Paperclip$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/paperclip.mjs [app-client] (ecmascript) <export default as Paperclip>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pencil$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pencil$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/pencil.mjs [app-client] (ecmascript) <export default as Pencil>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs [app-client] (ecmascript) <export default as RefreshCw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Square$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/square.mjs [app-client] (ecmascript) <export default as Square>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$VoiceButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/VoiceButton.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$MarkdownText$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/MarkdownText.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Activity$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Activity.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$MyRuntimeProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/MyRuntimeProvider.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/chatApi.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
/* --------------------------------------------------------- files in chat */ const ImagePart = ({ image, filename })=>// eslint-disable-next-line @next/next/no-img-element -- data URLs, nothing to optimize
    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
        src: image,
        alt: filename ?? "image",
        className: "my-1 max-h-64 rounded-lg"
    }, void 0, false, {
        fileName: "[project]/components/Thread.tsx",
        lineNumber: 23,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c = ImagePart;
const FilePart = ({ filename, mimeType })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "my-1 inline-flex items-center gap-1.5 rounded-lg bg-black/10 px-2 py-1 text-xs dark:bg-white/10",
        children: [
            "📎 ",
            filename ?? "file",
            " ",
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "opacity-60",
                children: mimeType
            }, void 0, false, {
                fileName: "[project]/components/Thread.tsx",
                lineNumber: 28,
                columnNumber: 29
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/components/Thread.tsx",
        lineNumber: 27,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c1 = FilePart;
// thinking and tool calls (live while running): see Activity.tsx
const parts = {
    Image: ImagePart,
    File: FilePart,
    Reasoning: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Activity$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Reasoning"],
    tools: {
        Fallback: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Activity$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ToolCall"]
    }
};
const DONE = {
    type: "complete"
};
/* ------------------------------------------------------- message actions */ const actionBtn = "rounded-lg p-1.5 text-neutral-500 hover:bg-black/5 hover:text-neutral-900 disabled:opacity-40 dark:text-neutral-400 dark:hover:bg-white/10 dark:hover:text-neutral-100";
function CopyAction() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$primitives$2f$actionBar$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__actionBar_exports__as__ActionBarPrimitive$3e$__["ActionBarPrimitive"].Copy, {
        className: actionBtn,
        title: "Copy",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$primitives$2f$message$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__message_exports__as__MessagePrimitive$3e$__["MessagePrimitive"].If, {
                copied: true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                    size: 16
                }, void 0, false, {
                    fileName: "[project]/components/Thread.tsx",
                    lineNumber: 45,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/Thread.tsx",
                lineNumber: 44,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$primitives$2f$message$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__message_exports__as__MessagePrimitive$3e$__["MessagePrimitive"].If, {
                copied: false,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__["Copy"], {
                    size: 16
                }, void 0, false, {
                    fileName: "[project]/components/Thread.tsx",
                    lineNumber: 48,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/Thread.tsx",
                lineNumber: 47,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Thread.tsx",
        lineNumber: 43,
        columnNumber: 5
    }, this);
}
_c2 = CopyAction;
/** Pending file in the composer, before Send. */ function ComposerAttachment() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$primitives$2f$attachment$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__attachment_exports__as__AttachmentPrimitive$3e$__["AttachmentPrimitive"].Root, {
        className: "flex items-center gap-2 rounded-xl border border-neutral-200 bg-background py-1.5 pr-1.5 pl-3 text-xs dark:border-neutral-700",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$paperclip$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Paperclip$3e$__["Paperclip"], {
                size: 13,
                className: "text-neutral-400"
            }, void 0, false, {
                fileName: "[project]/components/Thread.tsx",
                lineNumber: 58,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "max-w-40 truncate",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$primitives$2f$attachment$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__attachment_exports__as__AttachmentPrimitive$3e$__["AttachmentPrimitive"].Name, {}, void 0, false, {
                    fileName: "[project]/components/Thread.tsx",
                    lineNumber: 60,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/Thread.tsx",
                lineNumber: 59,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$primitives$2f$attachment$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__attachment_exports__as__AttachmentPrimitive$3e$__["AttachmentPrimitive"].Remove, {
                className: "rounded-full p-0.5 text-neutral-400 hover:bg-black/5 hover:text-red-500 dark:hover:bg-white/10",
                "aria-label": "Remove file",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                    size: 14
                }, void 0, false, {
                    fileName: "[project]/components/Thread.tsx",
                    lineNumber: 63,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/Thread.tsx",
                lineNumber: 62,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Thread.tsx",
        lineNumber: 57,
        columnNumber: 5
    }, this);
}
_c3 = ComposerAttachment;
function UserMessage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$primitives$2f$message$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__message_exports__as__MessagePrimitive$3e$__["MessagePrimitive"].Root, {
        className: "group flex flex-col items-end px-4 pt-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex max-w-[85%] flex-col items-start rounded-3xl bg-bubble px-5 py-2.5 text-[15px] leading-relaxed whitespace-pre-wrap sm:max-w-[70%]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$primitives$2f$message$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__message_exports__as__MessagePrimitive$3e$__["MessagePrimitive"].Attachments, {
                        children: ({ attachment })=>attachment.content.map((c, i)=>c.type === "image" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ImagePart, {
                                    ...c,
                                    status: DONE
                                }, i, false, {
                                    fileName: "[project]/components/Thread.tsx",
                                    lineNumber: 78,
                                    columnNumber: 17
                                }, this) : c.type === "file" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(FilePart, {
                                    ...c,
                                    status: DONE
                                }, i, false, {
                                    fileName: "[project]/components/Thread.tsx",
                                    lineNumber: 80,
                                    columnNumber: 17
                                }, this) : null)
                    }, void 0, false, {
                        fileName: "[project]/components/Thread.tsx",
                        lineNumber: 74,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$primitives$2f$message$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__message_exports__as__MessagePrimitive$3e$__["MessagePrimitive"].Parts, {
                        components: parts
                    }, void 0, false, {
                        fileName: "[project]/components/Thread.tsx",
                        lineNumber: 85,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Thread.tsx",
                lineNumber: 72,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "h-8",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$primitives$2f$actionBar$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__actionBar_exports__as__ActionBarPrimitive$3e$__["ActionBarPrimitive"].Root, {
                    hideWhenRunning: true,
                    autohide: "always",
                    className: "mt-1 flex gap-0.5",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CopyAction, {}, void 0, false, {
                            fileName: "[project]/components/Thread.tsx",
                            lineNumber: 90,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$primitives$2f$actionBar$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__actionBar_exports__as__ActionBarPrimitive$3e$__["ActionBarPrimitive"].Edit, {
                            className: actionBtn,
                            title: "Edit",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pencil$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pencil$3e$__["Pencil"], {
                                size: 16
                            }, void 0, false, {
                                fileName: "[project]/components/Thread.tsx",
                                lineNumber: 92,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/Thread.tsx",
                            lineNumber: 91,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/Thread.tsx",
                    lineNumber: 89,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/Thread.tsx",
                lineNumber: 88,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Thread.tsx",
        lineNumber: 71,
        columnNumber: 5
    }, this);
}
_c4 = UserMessage;
/** Replaces a user message while it's being edited; Send forks the thread from there. */ function EditComposer() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$primitives$2f$composer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__composer_exports__as__ComposerPrimitive$3e$__["ComposerPrimitive"].Root, {
        className: "mx-4 mt-6 flex flex-col gap-2 rounded-3xl bg-bubble p-3",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$primitives$2f$composer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__composer_exports__as__ComposerPrimitive$3e$__["ComposerPrimitive"].Input, {
                autoFocus: true,
                className: "w-full resize-none bg-transparent px-2 py-1 text-[15px] outline-none"
            }, void 0, false, {
                fileName: "[project]/components/Thread.tsx",
                lineNumber: 104,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex justify-end gap-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$primitives$2f$composer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__composer_exports__as__ComposerPrimitive$3e$__["ComposerPrimitive"].Cancel, {
                        className: "rounded-full border border-neutral-300 bg-background px-3.5 py-1.5 text-sm dark:border-neutral-600",
                        children: "Cancel"
                    }, void 0, false, {
                        fileName: "[project]/components/Thread.tsx",
                        lineNumber: 106,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$primitives$2f$composer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__composer_exports__as__ComposerPrimitive$3e$__["ComposerPrimitive"].Send, {
                        className: "rounded-full bg-neutral-900 px-3.5 py-1.5 text-sm text-white dark:bg-white dark:text-neutral-900",
                        children: "Send"
                    }, void 0, false, {
                        fileName: "[project]/components/Thread.tsx",
                        lineNumber: 109,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Thread.tsx",
                lineNumber: 105,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Thread.tsx",
        lineNumber: 103,
        columnNumber: 5
    }, this);
}
_c5 = EditComposer;
function AssistantMessage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$primitives$2f$message$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__message_exports__as__MessagePrimitive$3e$__["MessagePrimitive"].Root, {
        className: "group flex flex-col items-start px-4 pt-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-full min-w-0 text-[15px] leading-7",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$primitives$2f$message$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__message_exports__as__MessagePrimitive$3e$__["MessagePrimitive"].Parts, {
                        components: {
                            ...parts,
                            Text: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$MarkdownText$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MarkdownText"],
                            Empty: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Activity$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Working"]
                        }
                    }, void 0, false, {
                        fileName: "[project]/components/Thread.tsx",
                        lineNumber: 121,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$primitives$2f$message$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__message_exports__as__MessagePrimitive$3e$__["MessagePrimitive"].Error, {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$primitives$2f$error$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__error_exports__as__ErrorPrimitive$3e$__["ErrorPrimitive"].Root, {
                            className: "mt-1 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-600 dark:bg-red-950/40 dark:text-red-400",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$primitives$2f$error$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__error_exports__as__ErrorPrimitive$3e$__["ErrorPrimitive"].Message, {}, void 0, false, {
                                fileName: "[project]/components/Thread.tsx",
                                lineNumber: 124,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/Thread.tsx",
                            lineNumber: 123,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/Thread.tsx",
                        lineNumber: 122,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Thread.tsx",
                lineNumber: 120,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "h-8",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$primitives$2f$actionBar$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__actionBar_exports__as__ActionBarPrimitive$3e$__["ActionBarPrimitive"].Root, {
                    hideWhenRunning: true,
                    autohide: "not-last",
                    className: "mt-1 -ml-1.5 flex gap-0.5",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CopyAction, {}, void 0, false, {
                            fileName: "[project]/components/Thread.tsx",
                            lineNumber: 130,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$primitives$2f$actionBar$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__actionBar_exports__as__ActionBarPrimitive$3e$__["ActionBarPrimitive"].Reload, {
                            className: actionBtn,
                            title: "Regenerate",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__["RefreshCw"], {
                                size: 16
                            }, void 0, false, {
                                fileName: "[project]/components/Thread.tsx",
                                lineNumber: 132,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/Thread.tsx",
                            lineNumber: 131,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/Thread.tsx",
                    lineNumber: 129,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/Thread.tsx",
                lineNumber: 128,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Thread.tsx",
        lineNumber: 119,
        columnNumber: 5
    }, this);
}
_c6 = AssistantMessage;
const roundBtn = "flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition";
const sendBtn = `${roundBtn} bg-neutral-900 text-white hover:bg-neutral-700 disabled:bg-neutral-300 disabled:text-white dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200 dark:disabled:bg-neutral-600 dark:disabled:text-neutral-400`;
/** The message box: rounded, files above the text, attach on the left, voice and send on the right. */ function Composer({ busyThread }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$primitives$2f$composer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__composer_exports__as__ComposerPrimitive$3e$__["ComposerPrimitive"].Root, {
        className: "w-full",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$primitives$2f$composer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__composer_exports__as__ComposerPrimitive$3e$__["ComposerPrimitive"].AttachmentDropzone, {
            className: "flex flex-col gap-2 rounded-[28px] border border-neutral-200 bg-composer p-2.5 shadow-[0_2px_12px_rgba(0,0,0,0.06)] transition data-[dragging=true]:border-sky-400 data-[dragging=true]:bg-sky-50 dark:border-transparent dark:shadow-none dark:data-[dragging=true]:bg-sky-950/40",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-wrap gap-1.5 px-1 empty:hidden",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$primitives$2f$composer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__composer_exports__as__ComposerPrimitive$3e$__["ComposerPrimitive"].Attachments, {
                        children: ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ComposerAttachment, {}, void 0, false, {
                                fileName: "[project]/components/Thread.tsx",
                                lineNumber: 149,
                                columnNumber: 49
                            }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/Thread.tsx",
                        lineNumber: 149,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/Thread.tsx",
                    lineNumber: 148,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$primitives$2f$composer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__composer_exports__as__ComposerPrimitive$3e$__["ComposerPrimitive"].Input, {
                    rows: 1,
                    autoFocus: true,
                    submitOnEnter: !busyThread,
                    placeholder: "Ask anything",
                    className: "max-h-52 min-h-10 w-full resize-none bg-transparent px-3 py-1.5 text-[15px] outline-none placeholder:text-neutral-400"
                }, void 0, false, {
                    fileName: "[project]/components/Thread.tsx",
                    lineNumber: 151,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-1",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$primitives$2f$composer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__composer_exports__as__ComposerPrimitive$3e$__["ComposerPrimitive"].AddAttachment, {
                            multiple: true,
                            className: "flex h-9 w-9 items-center justify-center rounded-full text-neutral-600 hover:bg-black/5 dark:text-neutral-300 dark:hover:bg-white/10",
                            title: "Attach files (or drop them here)",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$paperclip$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Paperclip$3e$__["Paperclip"], {
                                size: 18
                            }, void 0, false, {
                                fileName: "[project]/components/Thread.tsx",
                                lineNumber: 164,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/Thread.tsx",
                            lineNumber: 159,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "ml-auto flex items-center gap-1.5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$VoiceButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VoiceButton"], {}, void 0, false, {
                                    fileName: "[project]/components/Thread.tsx",
                                    lineNumber: 167,
                                    columnNumber: 13
                                }, this),
                                busyThread ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>void (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cancelRuns"])(busyThread),
                                    className: sendBtn,
                                    title: "Stop",
                                    "aria-label": "Stop",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Square$3e$__["Square"], {
                                        size: 13,
                                        fill: "currentColor"
                                    }, void 0, false, {
                                        fileName: "[project]/components/Thread.tsx",
                                        lineNumber: 170,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/Thread.tsx",
                                    lineNumber: 169,
                                    columnNumber: 15
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$primitives$2f$thread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__thread_exports__as__ThreadPrimitive$3e$__["ThreadPrimitive"].If, {
                                            running: false,
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$primitives$2f$composer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__composer_exports__as__ComposerPrimitive$3e$__["ComposerPrimitive"].Send, {
                                                className: sendBtn,
                                                title: "Send",
                                                "aria-label": "Send",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUp$3e$__["ArrowUp"], {
                                                    size: 18,
                                                    strokeWidth: 2.5
                                                }, void 0, false, {
                                                    fileName: "[project]/components/Thread.tsx",
                                                    lineNumber: 176,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/Thread.tsx",
                                                lineNumber: 175,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/Thread.tsx",
                                            lineNumber: 174,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$primitives$2f$thread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__thread_exports__as__ThreadPrimitive$3e$__["ThreadPrimitive"].If, {
                                            running: true,
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$primitives$2f$composer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__composer_exports__as__ComposerPrimitive$3e$__["ComposerPrimitive"].Cancel, {
                                                onClick: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["requestStop"],
                                                className: sendBtn,
                                                title: "Stop",
                                                "aria-label": "Stop",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Square$3e$__["Square"], {
                                                    size: 13,
                                                    fill: "currentColor"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/Thread.tsx",
                                                    lineNumber: 182,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/Thread.tsx",
                                                lineNumber: 181,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/Thread.tsx",
                                            lineNumber: 179,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/Thread.tsx",
                                    lineNumber: 173,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/Thread.tsx",
                            lineNumber: 166,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/Thread.tsx",
                    lineNumber: 158,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/Thread.tsx",
            lineNumber: 147,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/Thread.tsx",
        lineNumber: 146,
        columnNumber: 5
    }, this);
}
_c7 = Composer;
function Thread({ userName }) {
    _s();
    // a run started before this page was (re)opened: it keeps going; wait for it rather than starting a second one
    const busyThread = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$MyRuntimeProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useBusyThread"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$primitives$2f$thread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__thread_exports__as__ThreadPrimitive$3e$__["ThreadPrimitive"].Root, {
        className: "flex min-h-0 flex-1 flex-col",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$primitives$2f$thread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__thread_exports__as__ThreadPrimitive$3e$__["ThreadPrimitive"].If, {
                empty: true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-1 flex-col items-center justify-center gap-7 px-4 pb-[12vh]",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            className: "text-center text-[28px] font-medium tracking-tight",
                            children: [
                                "What can I help with, ",
                                userName,
                                "?"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/Thread.tsx",
                            lineNumber: 202,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-full max-w-3xl",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Composer, {
                                busyThread: busyThread
                            }, void 0, false, {
                                fileName: "[project]/components/Thread.tsx",
                                lineNumber: 206,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/Thread.tsx",
                            lineNumber: 205,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/Thread.tsx",
                    lineNumber: 201,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/Thread.tsx",
                lineNumber: 200,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$primitives$2f$thread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__thread_exports__as__ThreadPrimitive$3e$__["ThreadPrimitive"].If, {
                empty: false,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$primitives$2f$thread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__thread_exports__as__ThreadPrimitive$3e$__["ThreadPrimitive"].Viewport, {
                        className: "flex-1 overflow-y-auto pb-6",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mx-auto w-full max-w-3xl",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$react$2f$dist$2f$primitives$2f$thread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__$3c$export__thread_exports__as__ThreadPrimitive$3e$__["ThreadPrimitive"].Messages, {
                                components: {
                                    UserMessage,
                                    AssistantMessage,
                                    EditComposer
                                }
                            }, void 0, false, {
                                fileName: "[project]/components/Thread.tsx",
                                lineNumber: 214,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/Thread.tsx",
                            lineNumber: 213,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/Thread.tsx",
                        lineNumber: 212,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mx-auto w-full max-w-3xl px-3 pb-3 sm:px-4",
                        children: [
                            busyThread && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2 px-3 pb-2 text-xs text-neutral-500",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "inline-block h-3 w-3 animate-spin rounded-full border-[1.5px] border-current border-t-transparent opacity-70"
                                    }, void 0, false, {
                                        fileName: "[project]/components/Thread.tsx",
                                        lineNumber: 221,
                                        columnNumber: 15
                                    }, this),
                                    "Friday is still working on this. New steps show up here as they finish."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/Thread.tsx",
                                lineNumber: 220,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Composer, {
                                busyThread: busyThread
                            }, void 0, false, {
                                fileName: "[project]/components/Thread.tsx",
                                lineNumber: 225,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "pt-2 text-center text-xs text-neutral-500",
                                children: "Friday can make mistakes. Check important info."
                            }, void 0, false, {
                                fileName: "[project]/components/Thread.tsx",
                                lineNumber: 226,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Thread.tsx",
                        lineNumber: 218,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Thread.tsx",
                lineNumber: 211,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Thread.tsx",
        lineNumber: 198,
        columnNumber: 5
    }, this);
}
_s(Thread, "5AXuOAWQRvrrjDVD4To+PnqNHZY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$MyRuntimeProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useBusyThread"]
    ];
});
_c8 = Thread;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8;
__turbopack_context__.k.register(_c, "ImagePart");
__turbopack_context__.k.register(_c1, "FilePart");
__turbopack_context__.k.register(_c2, "CopyAction");
__turbopack_context__.k.register(_c3, "ComposerAttachment");
__turbopack_context__.k.register(_c4, "UserMessage");
__turbopack_context__.k.register(_c5, "EditComposer");
__turbopack_context__.k.register(_c6, "AssistantMessage");
__turbopack_context__.k.register(_c7, "Composer");
__turbopack_context__.k.register(_c8, "Thread");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/ThreadList.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ThreadList",
    ()=>ThreadList
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/message-circle.mjs [app-client] (ecmascript) <export default as MessageCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mic$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mic$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/mic.mjs [app-client] (ecmascript) <export default as Mic>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$panel$2d$left$2d$close$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__PanelLeftClose$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/panel-left-close.mjs [app-client] (ecmascript) <export default as PanelLeftClose>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/send.mjs [app-client] (ecmascript) <export default as Send>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2d$pen$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__SquarePen$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/square-pen.mjs [app-client] (ecmascript) <export default as SquarePen>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trash.mjs [app-client] (ecmascript) <export default as Trash2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/chatApi.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/session.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
// where a conversation came from (web chats get no icon)
const ORIGIN_ICON = {
    telegram: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__["Send"],
    voice: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mic$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mic$3e$__["Mic"]
};
const signature = (ts)=>ts.map((t)=>`${t.thread_id}|${t.updated_at}|${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["threadTitle"])(t)}`).join("\n");
function ThreadList({ user, threadId, onSelect, refreshKey, onCollapse, footer }) {
    _s();
    const [threads, setThreads] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const inFlight = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const queued = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    // ids being deleted: a poll that started before the delete finished mustn't bring the row back
    const deleting = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new Set());
    // one request at a time; a refresh asked for while busy runs once, after
    const load = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ThreadList.useCallback[load]": async ()=>{
            if (!user) return setThreads([]);
            if (inFlight.current) {
                queued.current = true;
                return;
            }
            inFlight.current = true;
            try {
                const next = (await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["listThreads"])(user)).filter({
                    "ThreadList.useCallback[load].next": (t)=>!deleting.current.has(t.thread_id)
                }["ThreadList.useCallback[load].next"]);
                // re-render only when something visible changed
                setThreads({
                    "ThreadList.useCallback[load]": (prev)=>signature(prev) === signature(next) ? prev : next
                }["ThreadList.useCallback[load]"]);
            } catch (e) {
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["handleUnauthorized"])(e); // an expired login: back to the login screen
            /* otherwise keep the previous list rather than blanking the sidebar */ } finally{
                inFlight.current = false;
                if (queued.current) {
                    queued.current = false;
                    void load();
                }
            }
        }
    }["ThreadList.useCallback[load]"], [
        user
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ThreadList.useEffect": ()=>{
            void load();
        }
    }["ThreadList.useEffect"], [
        load,
        refreshKey
    ]);
    // live: threads created/deleted elsewhere (Telegram bot, schedules, other tabs)
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ThreadList.useEffect": ()=>{
            const timer = setInterval({
                "ThreadList.useEffect.timer": ()=>{
                    if (!document.hidden) void load();
                }
            }["ThreadList.useEffect.timer"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["POLL_MS"]);
            const onVisible = {
                "ThreadList.useEffect.onVisible": ()=>!document.hidden && void load()
            }["ThreadList.useEffect.onVisible"]; // catch up after a background tab
            document.addEventListener("visibilitychange", onVisible);
            return ({
                "ThreadList.useEffect": ()=>{
                    clearInterval(timer);
                    document.removeEventListener("visibilitychange", onVisible);
                }
            })["ThreadList.useEffect"];
        }
    }["ThreadList.useEffect"], [
        load
    ]);
    const remove = async (t)=>{
        if (deleting.current.has(t.thread_id)) return; // already on its way out
        const schedules = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["countCrons"])(t.thread_id).catch(()=>0);
        const lines = [
            `Delete "${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["threadTitle"])(t)}"?`
        ];
        if (schedules) lines.push(`Its ${schedules} schedule${schedules === 1 ? "" : "s"} will be deleted too.`);
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["threadChannel"])(t) === "telegram") lines.push("The bot starts a fresh one on your next Telegram message.");
        if (!window.confirm(lines.join("\n\n"))) return;
        deleting.current.add(t.thread_id);
        setThreads((ts)=>ts.filter((x)=>x.thread_id !== t.thread_id)); // optimistic
        if (t.thread_id === threadId) onSelect(undefined);
        try {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deleteThread"])(t.thread_id);
        } catch (e) {
            if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["handleUnauthorized"])(e)) window.alert(`Couldn't delete: ${e instanceof Error ? e.message : e}`);
        } finally{
            deleting.current.delete(t.thread_id);
            void load();
        }
    };
    const row = "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
        className: "flex h-full w-[260px] flex-col bg-sidebar",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between px-3 pt-3 pb-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2 px-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Logo"], {
                                size: 26
                            }, void 0, false, {
                                fileName: "[project]/components/ThreadList.tsx",
                                lineNumber: 113,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-semibold tracking-tight",
                                children: "Friday"
                            }, void 0, false, {
                                fileName: "[project]/components/ThreadList.tsx",
                                lineNumber: 114,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ThreadList.tsx",
                        lineNumber: 112,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: onCollapse,
                        className: "rounded-lg p-1.5 text-neutral-500 hover:bg-black/5 dark:text-neutral-400 dark:hover:bg-white/10",
                        "aria-label": "Close sidebar",
                        title: "Close sidebar",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$panel$2d$left$2d$close$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__PanelLeftClose$3e$__["PanelLeftClose"], {
                            size: 20
                        }, void 0, false, {
                            fileName: "[project]/components/ThreadList.tsx",
                            lineNumber: 122,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/ThreadList.tsx",
                        lineNumber: 116,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ThreadList.tsx",
                lineNumber: 111,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "px-2",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: ()=>onSelect(undefined),
                    className: `${row} hover:bg-black/5 dark:hover:bg-white/10`,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2d$pen$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__SquarePen$3e$__["SquarePen"], {
                            size: 18
                        }, void 0, false, {
                            fileName: "[project]/components/ThreadList.tsx",
                            lineNumber: 128,
                            columnNumber: 11
                        }, this),
                        "New chat"
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/ThreadList.tsx",
                    lineNumber: 127,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/ThreadList.tsx",
                lineNumber: 126,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "min-h-0 flex-1 overflow-y-auto px-2 pt-4 pb-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "px-2.5 pb-1 text-xs font-medium text-neutral-500",
                        children: "Chats"
                    }, void 0, false, {
                        fileName: "[project]/components/ThreadList.tsx",
                        lineNumber: 134,
                        columnNumber: 9
                    }, this),
                    threads.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "flex items-center gap-2 px-2.5 py-2 text-sm text-neutral-400",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__["MessageCircle"], {
                                size: 16
                            }, void 0, false, {
                                fileName: "[project]/components/ThreadList.tsx",
                                lineNumber: 137,
                                columnNumber: 13
                            }, this),
                            " No conversations yet"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ThreadList.tsx",
                        lineNumber: 136,
                        columnNumber: 11
                    }, this),
                    threads.map((t)=>{
                        const active = t.thread_id === threadId;
                        const Origin = ORIGIN_ICON[(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["threadChannel"])(t)];
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: `group relative flex items-center rounded-lg ${active ? "bg-black/[.07] dark:bg-white/10" : "hover:bg-black/5 dark:hover:bg-white/5"}`,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>onSelect(t.thread_id),
                                    className: "flex min-w-0 flex-1 items-center gap-2 px-2.5 py-2 text-left text-sm",
                                    title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["threadTitle"])(t),
                                    children: [
                                        Origin && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Origin, {
                                            size: 14,
                                            className: "shrink-0 text-neutral-400",
                                            "aria-label": (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["threadChannel"])(t)
                                        }, void 0, false, {
                                            fileName: "[project]/components/ThreadList.tsx",
                                            lineNumber: 155,
                                            columnNumber: 28
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "truncate",
                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["threadTitle"])(t)
                                        }, void 0, false, {
                                            fileName: "[project]/components/ThreadList.tsx",
                                            lineNumber: 156,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/ThreadList.tsx",
                                    lineNumber: 150,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>remove(t),
                                    className: "mr-1 rounded-md p-1.5 text-neutral-400 hover:text-red-500 sm:hidden sm:group-hover:block",
                                    "aria-label": "Delete conversation",
                                    title: "Delete",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                                        size: 15
                                    }, void 0, false, {
                                        fileName: "[project]/components/ThreadList.tsx",
                                        lineNumber: 164,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/ThreadList.tsx",
                                    lineNumber: 158,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, t.thread_id, true, {
                            fileName: "[project]/components/ThreadList.tsx",
                            lineNumber: 144,
                            columnNumber: 13
                        }, this);
                    })
                ]
            }, void 0, true, {
                fileName: "[project]/components/ThreadList.tsx",
                lineNumber: 133,
                columnNumber: 7
            }, this),
            footer && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "p-2",
                children: footer
            }, void 0, false, {
                fileName: "[project]/components/ThreadList.tsx",
                lineNumber: 170,
                columnNumber: 18
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ThreadList.tsx",
        lineNumber: 110,
        columnNumber: 5
    }, this);
}
_s(ThreadList, "fQIGf6KgPt1LrDiKQyp9471RxhM=");
_c = ThreadList;
var _c;
__turbopack_context__.k.register(_c, "ThreadList");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/UserMenu.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "UserMenu",
    ()=>UserMenu
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/log-out.mjs [app-client] (ecmascript) <export default as LogOut>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$monitor$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Monitor$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/monitor.mjs [app-client] (ecmascript) <export default as Monitor>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/moon.mjs [app-client] (ecmascript) <export default as Moon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2d$2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/settings-2.mjs [app-client] (ecmascript) <export default as Settings2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sun$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sun.mjs [app-client] (ecmascript) <export default as Sun>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/users.mjs [app-client] (ecmascript) <export default as Users>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$useTheme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/useTheme.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const THEME = {
    system: {
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$monitor$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Monitor$3e$__["Monitor"],
        label: "Theme: system"
    },
    light: {
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sun$3e$__["Sun"],
        label: "Theme: light"
    },
    dark: {
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__["Moon"],
        label: "Theme: dark"
    }
};
function UserMenu({ user, onProfiles, onConfig, onLogout }) {
    _s();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const { theme, cycle } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$useTheme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useTheme"])();
    const root = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "UserMenu.useEffect": ()=>{
            if (!open) return;
            const close = {
                "UserMenu.useEffect.close": (e)=>!root.current?.contains(e.target) && setOpen(false)
            }["UserMenu.useEffect.close"];
            const esc = {
                "UserMenu.useEffect.esc": (e)=>e.key === "Escape" && setOpen(false)
            }["UserMenu.useEffect.esc"];
            document.addEventListener("mousedown", close);
            document.addEventListener("keydown", esc);
            return ({
                "UserMenu.useEffect": ()=>{
                    document.removeEventListener("mousedown", close);
                    document.removeEventListener("keydown", esc);
                }
            })["UserMenu.useEffect"];
        }
    }["UserMenu.useEffect"], [
        open
    ]);
    const item = "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm hover:bg-black/5 dark:hover:bg-white/10";
    const act = (fn)=>()=>{
            setOpen(false);
            fn();
        };
    const ThemeIcon = THEME[theme].icon;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: root,
        className: "relative",
        children: [
            open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute bottom-full left-0 right-0 z-20 mb-2 rounded-2xl border border-neutral-200 bg-white p-1.5 shadow-xl dark:border-neutral-700 dark:bg-neutral-800",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "truncate px-3 pt-1.5 pb-2 text-xs text-neutral-500",
                        children: user.location?.name ?? "No city set"
                    }, void 0, false, {
                        fileName: "[project]/components/UserMenu.tsx",
                        lineNumber: 53,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: item,
                        onClick: act(onProfiles),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"], {
                                size: 16
                            }, void 0, false, {
                                fileName: "[project]/components/UserMenu.tsx",
                                lineNumber: 55,
                                columnNumber: 13
                            }, this),
                            " Profiles"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/UserMenu.tsx",
                        lineNumber: 54,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: item,
                        onClick: cycle,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ThemeIcon, {
                                size: 16
                            }, void 0, false, {
                                fileName: "[project]/components/UserMenu.tsx",
                                lineNumber: 58,
                                columnNumber: 13
                            }, this),
                            " ",
                            THEME[theme].label
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/UserMenu.tsx",
                        lineNumber: 57,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: item,
                        onClick: act(onConfig),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2d$2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings2$3e$__["Settings2"], {
                                size: 16
                            }, void 0, false, {
                                fileName: "[project]/components/UserMenu.tsx",
                                lineNumber: 61,
                                columnNumber: 13
                            }, this),
                            " Configuration"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/UserMenu.tsx",
                        lineNumber: 60,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "my-1 h-px bg-neutral-200 dark:bg-neutral-700"
                    }, void 0, false, {
                        fileName: "[project]/components/UserMenu.tsx",
                        lineNumber: 63,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: item,
                        onClick: act(onLogout),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__["LogOut"], {
                                size: 16
                            }, void 0, false, {
                                fileName: "[project]/components/UserMenu.tsx",
                                lineNumber: 65,
                                columnNumber: 13
                            }, this),
                            " Log out"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/UserMenu.tsx",
                        lineNumber: 64,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/UserMenu.tsx",
                lineNumber: 52,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: ()=>setOpen((o)=>!o),
                className: "flex w-full items-center gap-2.5 rounded-lg px-2 py-2 text-left hover:bg-black/5 dark:hover:bg-white/10",
                "aria-expanded": open,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Avatar"], {
                        name: user.username,
                        size: 30
                    }, void 0, false, {
                        fileName: "[project]/components/UserMenu.tsx",
                        lineNumber: 74,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "min-w-0 flex-1 truncate text-sm font-medium",
                        children: user.username
                    }, void 0, false, {
                        fileName: "[project]/components/UserMenu.tsx",
                        lineNumber: 75,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/UserMenu.tsx",
                lineNumber: 69,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/UserMenu.tsx",
        lineNumber: 50,
        columnNumber: 5
    }, this);
}
_s(UserMenu, "4el02stsOCplKD0yVUbX+SXA8d0=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$useTheme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useTheme"]
    ];
});
_c = UserMenu;
var _c;
__turbopack_context__.k.register(_c, "UserMenu");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/VoiceButton.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "VoiceButton",
    ()=>VoiceButton
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$core$2f$dist$2f$react$2f$primitive$2d$hooks$2f$useVoice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@assistant-ui/core/dist/react/primitive-hooks/useVoice.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$audio$2d$lines$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AudioLines$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/audio-lines.mjs [app-client] (ecmascript) <export default as AudioLines>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mic$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mic$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/mic.mjs [app-client] (ecmascript) <export default as Mic>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mic$2d$off$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MicOff$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/mic-off.mjs [app-client] (ecmascript) <export default as MicOff>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2d$off$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__PhoneOff$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/phone-off.mjs [app-client] (ecmascript) <export default as PhoneOff>");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
const round = "flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition";
function VoiceButton() {
    _s();
    const state = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$core$2f$dist$2f$react$2f$primitive$2d$hooks$2f$useVoice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useVoiceState"])();
    const { connect, disconnect, mute, unmute } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$core$2f$dist$2f$react$2f$primitive$2d$hooks$2f$useVoice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useVoiceControls"])();
    const volume = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$core$2f$dist$2f$react$2f$primitive$2d$hooks$2f$useVoice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useVoiceVolume"])();
    const status = state?.status.type;
    const live = status === "running" || status === "starting";
    if (!live) {
        // why the last call ended, if it failed (e.g. no microphone on a plain-http page)
        const error = state?.status.type === "ended" && state.status.reason === "error" ? state.status.error instanceof Error ? state.status.error.message : "Voice mode couldn't start" : null;
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-2",
            children: [
                error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "max-w-48 truncate text-xs text-red-500",
                    title: error,
                    children: error
                }, void 0, false, {
                    fileName: "[project]/components/VoiceButton.tsx",
                    lineNumber: 25,
                    columnNumber: 19
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: connect,
                    className: `${round} text-neutral-600 hover:bg-black/5 dark:text-neutral-300 dark:hover:bg-white/10`,
                    title: "Voice mode",
                    "aria-label": "Start voice mode",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$audio$2d$lines$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AudioLines$3e$__["AudioLines"], {
                        size: 19
                    }, void 0, false, {
                        fileName: "[project]/components/VoiceButton.tsx",
                        lineNumber: 32,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/VoiceButton.tsx",
                    lineNumber: 26,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/VoiceButton.tsx",
            lineNumber: 24,
            columnNumber: 7
        }, this);
    }
    const speaking = state?.mode === "speaking";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-center gap-1.5 rounded-full bg-black/5 py-1 pr-1 pl-3 dark:bg-white/10",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: `h-2 w-2 rounded-full transition-transform ${speaking ? "bg-sky-500" : "bg-emerald-500"}`,
                style: {
                    transform: `scale(${1 + Math.min(volume, 1) * 1.6})`
                }
            }, void 0, false, {
                fileName: "[project]/components/VoiceButton.tsx",
                lineNumber: 41,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "w-20 text-xs text-neutral-600 dark:text-neutral-300",
                children: status === "starting" ? "Connecting…" : speaking ? "Speaking" : "Listening"
            }, void 0, false, {
                fileName: "[project]/components/VoiceButton.tsx",
                lineNumber: 45,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: ()=>state?.isMuted ? unmute() : mute(),
                className: `${round} h-7 w-7 text-neutral-600 hover:bg-black/5 dark:text-neutral-300 dark:hover:bg-white/10`,
                title: state?.isMuted ? "Unmute" : "Mute",
                children: state?.isMuted ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mic$2d$off$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MicOff$3e$__["MicOff"], {
                    size: 15
                }, void 0, false, {
                    fileName: "[project]/components/VoiceButton.tsx",
                    lineNumber: 53,
                    columnNumber: 27
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mic$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mic$3e$__["Mic"], {
                    size: 15
                }, void 0, false, {
                    fileName: "[project]/components/VoiceButton.tsx",
                    lineNumber: 53,
                    columnNumber: 50
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/VoiceButton.tsx",
                lineNumber: 48,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: disconnect,
                className: `${round} h-7 w-7 bg-red-500 text-white hover:bg-red-600`,
                title: "End call",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2d$off$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__PhoneOff$3e$__["PhoneOff"], {
                    size: 14
                }, void 0, false, {
                    fileName: "[project]/components/VoiceButton.tsx",
                    lineNumber: 56,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/VoiceButton.tsx",
                lineNumber: 55,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/VoiceButton.tsx",
        lineNumber: 40,
        columnNumber: 5
    }, this);
}
_s(VoiceButton, "E3gWoICmVQbHjfIcKTfdERuJDkU=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$core$2f$dist$2f$react$2f$primitive$2d$hooks$2f$useVoice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useVoiceState"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$core$2f$dist$2f$react$2f$primitive$2d$hooks$2f$useVoice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useVoiceControls"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$core$2f$dist$2f$react$2f$primitive$2d$hooks$2f$useVoice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useVoiceVolume"]
    ];
});
_c = VoiceButton;
var _c;
__turbopack_context__.k.register(_c, "VoiceButton");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/YamlEditor.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "YamlEditor",
    ()=>YamlEditor
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$codemirror$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/codemirror/dist/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$state$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@codemirror/state/dist/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$view$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@codemirror/view/dist/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$commands$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@codemirror/commands/dist/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$language$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@codemirror/language/dist/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$lang$2d$yaml$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@codemirror/lang-yaml/dist/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$lint$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@codemirror/lint/dist/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$theme$2d$one$2d$dark$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@codemirror/theme-one-dark/dist/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$yaml$2f$browser$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/yaml/browser/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$yaml$2f$browser$2f$dist$2f$public$2d$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/yaml/browser/dist/public-api.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
;
const UNIT = "  "; // YAML forbids tabs; two spaces per level
/**
 * Enter the way YAML wants it:
 *   "- item"          → next line "- " at the same indent
 *   "- "  (empty)     → ends the list (drops the marker)
 *   "- key: value"    → continues that mapping, aligned under "key"
 *   "key:" / "- key:" → one level deeper
 *   anything else     → keeps the current indent
 */ function yamlEnter(view) {
    const { state } = view;
    const sel = state.selection.main;
    if (!sel.empty || state.selection.ranges.length > 1) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$commands$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["insertNewlineAndIndent"])(view);
    const line = state.doc.lineAt(sel.head);
    const before = line.text.slice(0, sel.head - line.from);
    const code = before.replace(/\s+#.*$/, ""); // ignore a trailing comment
    const indent = /^\s*/.exec(before)[0];
    const item = /^(\s*)-(\s+)(.*)$/.exec(code);
    let insert;
    if (item && item[3].trim() === "" && sel.head === line.to) {
        // empty "- " → leave the list
        view.dispatch({
            changes: {
                from: line.from,
                to: line.to,
                insert: item[1]
            },
            selection: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$state$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorSelection"].cursor(line.from + item[1].length),
            userEvent: "input"
        });
        return true;
    } else if (item) {
        const content = item[1] + " ".repeat(1 + item[2].length); // column after "- "
        if (/[:|>]\s*$/.test(item[3])) insert = content + UNIT; // "- key:" opens a block
        else if (/^[^\s"'][^:]*:\s/.test(item[3])) insert = content; // "- key: value" → sibling key
        else insert = `${item[1]}-${item[2]}`; // plain item → next item
    } else if (/[:|>]\s*$/.test(code) && code.trim() !== "") {
        insert = indent + UNIT;
    } else {
        insert = indent;
    }
    view.dispatch(state.replaceSelection(`\n${insert}`), {
        scrollIntoView: true,
        userEvent: "input"
    });
    return true;
}
/** YAML syntax errors, underlined where they are. */ const yamlLint = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$lint$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["linter"])((view)=>{
    const doc = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$yaml$2f$browser$2f$dist$2f$public$2d$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parseDocument"])(view.state.doc.toString());
    const len = view.state.doc.length;
    return [
        ...doc.errors,
        ...doc.warnings
    ].map((e)=>({
            from: Math.min(e.pos[0], len),
            to: Math.min(Math.max(e.pos[1], e.pos[0] + 1), len),
            severity: doc.errors.includes(e) ? "error" : "warning",
            message: e.message.split("\n")[0]
        }));
});
const baseTheme = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$view$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorView"].theme({
    "&": {
        height: "100%",
        fontSize: "13px"
    },
    ".cm-scroller": {
        fontFamily: "var(--font-geist-mono), ui-monospace, monospace",
        lineHeight: "1.6"
    },
    "&.cm-focused": {
        outline: "none"
    }
});
const isDark = ()=>document.documentElement.classList.contains("dark");
function YamlEditor({ value, onChange, onSave, onEscape, readOnly = false }) {
    _s();
    const host = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const view = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // latest callbacks, so the editor is created once
    const handlers = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({
        onChange,
        onSave,
        onEscape
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "YamlEditor.useEffect": ()=>{
            handlers.current = {
                onChange,
                onSave,
                onEscape
            };
        }
    }["YamlEditor.useEffect"]);
    const theme = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$state$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Compartment"]());
    const editable = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$state$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Compartment"]());
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "YamlEditor.useEffect": ()=>{
            const v = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$view$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorView"]({
                parent: host.current,
                state: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$state$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorState"].create({
                    doc: value,
                    extensions: [
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$codemirror$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["basicSetup"],
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$lang$2d$yaml$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["yaml"])(),
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$language$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["indentUnit"].of(UNIT),
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$state$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorState"].tabSize.of(2),
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$state$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Prec"].highest(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$view$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["keymap"].of([
                            {
                                key: "Enter",
                                run: yamlEnter
                            },
                            {
                                key: "Mod-s",
                                preventDefault: true,
                                run: {
                                    "YamlEditor.useEffect": ()=>(handlers.current.onSave(), true)
                                }["YamlEditor.useEffect"]
                            }
                        ])),
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$view$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["keymap"].of([
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$commands$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["indentWithTab"],
                            {
                                key: "Escape",
                                run: {
                                    "YamlEditor.useEffect": ()=>(handlers.current.onEscape(), true)
                                }["YamlEditor.useEffect"]
                            }
                        ]),
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$lint$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["lintGutter"])(),
                        yamlLint,
                        baseTheme,
                        theme.current.of(isDark() ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$theme$2d$one$2d$dark$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["oneDark"] : []),
                        editable.current.of(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$view$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorView"].editable.of(!readOnly)),
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$view$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorView"].updateListener.of({
                            "YamlEditor.useEffect": (u)=>{
                                if (u.docChanged) handlers.current.onChange(u.state.doc.toString());
                            }
                        }["YamlEditor.useEffect"])
                    ]
                })
            });
            view.current = v;
            v.focus();
            // follow the app's light/dark toggle while open
            const mo = new MutationObserver({
                "YamlEditor.useEffect": ()=>v.dispatch({
                        effects: theme.current.reconfigure(isDark() ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$theme$2d$one$2d$dark$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["oneDark"] : [])
                    })
            }["YamlEditor.useEffect"]);
            mo.observe(document.documentElement, {
                attributes: true,
                attributeFilter: [
                    "class"
                ]
            });
            return ({
                "YamlEditor.useEffect": ()=>{
                    mo.disconnect();
                    v.destroy();
                    view.current = null;
                }
            })["YamlEditor.useEffect"];
        // created once; later `value` changes are synced below
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }
    }["YamlEditor.useEffect"], []);
    // outside changes (initial load, Reload) replace the document
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "YamlEditor.useEffect": ()=>{
            const v = view.current;
            if (v && value !== v.state.doc.toString()) {
                v.dispatch({
                    changes: {
                        from: 0,
                        to: v.state.doc.length,
                        insert: value
                    }
                });
            }
        }
    }["YamlEditor.useEffect"], [
        value
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "YamlEditor.useEffect": ()=>{
            view.current?.dispatch({
                effects: editable.current.reconfigure(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$view$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorView"].editable.of(!readOnly))
            });
        }
    }["YamlEditor.useEffect"], [
        readOnly
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: host,
        className: "min-h-0 flex-1 overflow-hidden"
    }, void 0, false, {
        fileName: "[project]/components/YamlEditor.tsx",
        lineNumber: 158,
        columnNumber: 10
    }, this);
}
_s(YamlEditor, "Sv9UIOfVoki5A0vSlILMKnYGzUI=");
_c = YamlEditor;
var _c;
__turbopack_context__.k.register(_c, "YamlEditor");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/ui.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Avatar",
    ()=>Avatar,
    "ErrorText",
    ()=>ErrorText,
    "Field",
    ()=>Field,
    "GhostButton",
    ()=>GhostButton,
    "Logo",
    ()=>Logo,
    "Modal",
    ()=>Modal,
    "PrimaryButton",
    ()=>PrimaryButton
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
const Field = ({ label, hint, ...props })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
        className: "block",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "mb-1.5 block text-sm font-medium text-neutral-700 dark:text-neutral-300",
                children: label
            }, void 0, false, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 8,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                ...props,
                className: "w-full rounded-xl border border-neutral-300 bg-transparent px-3.5 py-2.5 text-[15px] outline-none transition placeholder:text-neutral-400 focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900 dark:border-neutral-700 dark:focus:border-neutral-200 dark:focus:ring-neutral-200"
            }, void 0, false, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 9,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            hint && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "mt-1 block text-xs text-neutral-500",
                children: hint
            }, void 0, false, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 13,
                columnNumber: 14
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/components/ui.tsx",
        lineNumber: 7,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c = Field;
const PrimaryButton = ({ children, className = "", ...props })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        ...props,
        className: `w-full rounded-full bg-neutral-900 px-4 py-2.5 text-[15px] font-medium text-white transition hover:bg-neutral-700 disabled:opacity-40 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200 ${className}`,
        children: children
    }, void 0, false, {
        fileName: "[project]/components/ui.tsx",
        lineNumber: 18,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c1 = PrimaryButton;
const GhostButton = ({ children, className = "", ...props })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        ...props,
        className: `rounded-full border border-neutral-300 px-4 py-2 text-sm transition hover:bg-black/5 disabled:opacity-40 dark:border-neutral-700 dark:hover:bg-white/10 ${className}`,
        children: children
    }, void 0, false, {
        fileName: "[project]/components/ui.tsx",
        lineNumber: 27,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c2 = GhostButton;
const ErrorText = ({ children })=>children ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
        className: "rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600 dark:bg-red-950/40 dark:text-red-400",
        children: children
    }, void 0, false, {
        fileName: "[project]/components/ui.tsx",
        lineNumber: 36,
        columnNumber: 14
    }, ("TURBOPACK compile-time value", void 0)) : null;
_c3 = ErrorText;
function Avatar({ name, size = 32 }) {
    const hue = [
        ...name
    ].reduce((h, c)=>(h * 31 + c.charCodeAt(0)) % 360, 7);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "inline-flex shrink-0 items-center justify-center rounded-full font-medium text-white select-none",
        style: {
            width: size,
            height: size,
            fontSize: size * 0.42,
            background: `hsl(${hue} 45% 45%)`
        },
        "aria-hidden": true,
        children: name.slice(0, 1).toUpperCase()
    }, void 0, false, {
        fileName: "[project]/components/ui.tsx",
        lineNumber: 42,
        columnNumber: 5
    }, this);
}
_c4 = Avatar;
const Logo = ({ size = 40 })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "inline-flex items-center justify-center rounded-2xl bg-neutral-900 font-semibold text-white dark:bg-white dark:text-neutral-900",
        style: {
            width: size,
            height: size,
            fontSize: size * 0.45
        },
        "aria-hidden": true,
        children: "F"
    }, void 0, false, {
        fileName: "[project]/components/ui.tsx",
        lineNumber: 53,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c5 = Logo;
function Modal({ title, onClose, children, wide = false }) {
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Modal.useEffect": ()=>{
            const esc = {
                "Modal.useEffect.esc": (e)=>e.key === "Escape" && onClose()
            }["Modal.useEffect.esc"];
            document.addEventListener("keydown", esc);
            return ({
                "Modal.useEffect": ()=>document.removeEventListener("keydown", esc)
            })["Modal.useEffect"];
        }
    }["Modal.useEffect"], [
        onClose
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-6",
        onClick: onClose,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            role: "dialog",
            "aria-label": title,
            onClick: (e)=>e.stopPropagation(),
            className: `max-h-[92dvh] w-full overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-3xl dark:bg-neutral-900 ${wide ? "sm:max-w-xl" : "sm:max-w-md"}`,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mb-5 flex items-center justify-between",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-lg font-semibold",
                            children: title
                        }, void 0, false, {
                            fileName: "[project]/components/ui.tsx",
                            lineNumber: 78,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: onClose,
                            className: "rounded-full p-1.5 text-neutral-500 hover:bg-black/5 dark:hover:bg-white/10",
                            "aria-label": "Close",
                            children: "✕"
                        }, void 0, false, {
                            fileName: "[project]/components/ui.tsx",
                            lineNumber: 79,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/ui.tsx",
                    lineNumber: 77,
                    columnNumber: 9
                }, this),
                children
            ]
        }, void 0, true, {
            fileName: "[project]/components/ui.tsx",
            lineNumber: 71,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/ui.tsx",
        lineNumber: 70,
        columnNumber: 5
    }, this);
}
_s(Modal, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c6 = Modal;
var _c, _c1, _c2, _c3, _c4, _c5, _c6;
__turbopack_context__.k.register(_c, "Field");
__turbopack_context__.k.register(_c1, "PrimaryButton");
__turbopack_context__.k.register(_c2, "GhostButton");
__turbopack_context__.k.register(_c3, "ErrorText");
__turbopack_context__.k.register(_c4, "Avatar");
__turbopack_context__.k.register(_c5, "Logo");
__turbopack_context__.k.register(_c6, "Modal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/aegraThreadList.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createAegraThreadListAdapter",
    ()=>createAegraThreadListAdapter
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/chatApi.ts [app-client] (ecmascript)");
;
const toMeta = (t)=>({
        status: "regular",
        remoteId: t.thread_id,
        externalId: t.thread_id,
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["threadTitle"])(t),
        lastMessageAt: new Date(t.updated_at)
    });
function createAegraThreadListAdapter(getUser) {
    return {
        list: async ()=>{
            const user = getUser();
            return {
                threads: user ? (await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["listThreads"])(user)).map(toMeta) : []
            };
        },
        fetch: async (threadId)=>toMeta(await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getThread"])(threadId)),
        initialize: async ()=>{
            const user = getUser();
            if (!user) throw new Error("No profile selected");
            const { thread_id } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createThread"])(user);
            return {
                remoteId: thread_id,
                externalId: thread_id
            };
        },
        rename: async (remoteId, title)=>void await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setThreadTitle"])(remoteId, title),
        delete: async (remoteId)=>void await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deleteThread"])(remoteId),
        archive: async ()=>{},
        unarchive: async ()=>{},
        // titles are set from the first message in MyRuntimeProvider.stream
        generateTitle: async ()=>new ReadableStream({
                start: (c)=>c.close()
            })
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/attachments.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "fileAttachments",
    ()=>fileAttachments
]);
/** Gemini caps an inline request at ~20 MB; base64 adds a third on top. */ const MAX_BYTES = 14 * 1024 * 1024;
const dataUrl = (file)=>new Promise((resolve, reject)=>{
        const r = new FileReader();
        r.onload = ()=>resolve(r.result);
        r.onerror = ()=>reject(r.error);
        r.readAsDataURL(file);
    });
const fileAttachments = {
    accept: "image/*,audio/*,video/*,application/pdf,text/*,application/json",
    async add ({ file }) {
        if (file.size > MAX_BYTES) {
            throw new Error(`${file.name} is too big (max ${MAX_BYTES / 1024 / 1024} MB)`);
        }
        return {
            // randomUUID only exists on HTTPS/localhost; plain-HTTP LAN access needs the fallback
            id: crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`,
            type: file.type.startsWith("image/") ? "image" : "file",
            name: file.name,
            contentType: file.type || "application/octet-stream",
            file,
            status: {
                type: "requires-action",
                reason: "composer-send"
            }
        };
    },
    async send (attachment) {
        const data = await dataUrl(attachment.file);
        return {
            ...attachment,
            status: {
                type: "complete"
            },
            content: attachment.type === "image" ? [
                {
                    type: "image",
                    image: data,
                    filename: attachment.name
                }
            ] : [
                {
                    type: "file",
                    data,
                    mimeType: attachment.contentType,
                    filename: attachment.name
                }
            ]
        };
    },
    async remove () {}
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/chatApi.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CHANNEL",
    ()=>CHANNEL,
    "POLL_MS",
    ()=>POLL_MS,
    "cancelRuns",
    ()=>cancelRuns,
    "checkpointFor",
    ()=>checkpointFor,
    "client",
    ()=>client,
    "contextFor",
    ()=>contextFor,
    "countCrons",
    ()=>countCrons,
    "createCron",
    ()=>createCron,
    "createThread",
    ()=>createThread,
    "createUser",
    ()=>createUser,
    "deleteCron",
    ()=>deleteCron,
    "deleteThread",
    ()=>deleteThread,
    "deleteUser",
    ()=>deleteUser,
    "fetchSetup",
    ()=>fetchSetup,
    "fetchUsers",
    ()=>fetchUsers,
    "fetchVoiceToken",
    ()=>fetchVoiceToken,
    "forDisplay",
    ()=>forDisplay,
    "getThread",
    ()=>getThread,
    "getThreadState",
    ()=>getThreadState,
    "listCrons",
    ()=>listCrons,
    "listThreads",
    ()=>listThreads,
    "login",
    ()=>login,
    "purgeUserThreads",
    ()=>purgeUserThreads,
    "requestStop",
    ()=>requestStop,
    "setThreadTitle",
    ()=>setThreadTitle,
    "streamRun",
    ()=>streamRun,
    "threadChannel",
    ()=>threadChannel,
    "threadTitle",
    ()=>threadTitle
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$langchain$2f$langgraph$2d$sdk$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@langchain/langgraph-sdk/dist/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$langchain$2f$langgraph$2d$sdk$2f$dist$2f$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@langchain/langgraph-sdk/dist/client/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$subagentProgress$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/subagentProgress.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/session.ts [app-client] (ecmascript)");
;
;
;
const CHANNEL = "web";
const ASSISTANT = ("TURBOPACK compile-time value", "friday") ?? "friday";
// Aegra and the bot API are reached through this app (next.config.ts forwards
// /aegra and /friday), so the UI works from any device that can open the page.
// The SDK needs an absolute URL; during server rendering nothing is fetched.
const ORIGIN = ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : window.location.origin;
const FRIDAY_API = `${ORIGIN}/friday`;
const POLL_MS = 3000;
const client = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$langchain$2f$langgraph$2d$sdk$2f$dist$2f$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Client"]({
    apiUrl: `${ORIGIN}/aegra`,
    apiKey: null,
    onRequest: (_url, init)=>{
        const headers = new Headers(init.headers);
        for (const [k, v] of Object.entries((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["authHeader"])()))headers.set(k, v);
        return {
            ...init,
            headers
        };
    }
});
const contextFor = (user, channel = CHANNEL)=>({
        user,
        channel
    });
const createThread = (user)=>client.threads.create({
        graphId: ASSISTANT,
        metadata: {
            user_id: user.id,
            channel: CHANNEL
        }
    });
const getThread = (threadId)=>client.threads.get(threadId);
const listThreads = (user)=>client.threads.search({
        metadata: {
            user_id: user.id
        },
        limit: 100,
        sortBy: "updated_at",
        sortOrder: "desc"
    });
const getThreadState = (threadId)=>client.threads.getState(threadId);
/** The Telegram bot stores media as LangChain v1 blocks (`{type, base64,
 *  mime_type}`), which assistant-ui can't render. Rewrite them into the
 *  legacy shapes it understands. Display only — nothing is written back. */ const legacyBlock = (b)=>{
    if (typeof b.base64 !== "string") return b;
    const mime = String(b.mime_type ?? "application/octet-stream");
    // photos sent as Telegram documents arrive as `file` blocks: show them as images too
    if (b.type === "image" || mime.startsWith("image/")) {
        return {
            type: "image_url",
            image_url: {
                url: `data:${mime};base64,${b.base64}`
            }
        };
    }
    if (b.type === "file" || b.type === "audio" || b.type === "video") {
        const filename = b.extras?.filename ?? b.metadata?.filename;
        return {
            type: "file",
            source_type: "base64",
            data: b.base64,
            mime_type: mime,
            metadata: {
                filename: typeof filename === "string" ? filename : `${b.type}.${mime.split("/")[1] ?? "bin"}`
            }
        };
    }
    return b;
};
const forDisplay = (messages)=>messages.map((m)=>Array.isArray(m.content) ? {
            ...m,
            content: m.content.map(legacyBlock)
        } : m);
const setThreadTitle = (threadId, title)=>client.threads.update(threadId, {
        metadata: {
            title
        }
    });
const deleteThread = async (threadId)=>{
    try {
        await client.threads.delete(threadId);
    } catch (e) {
        if (e?.status !== 404) throw e;
    }
};
const meta = (t)=>t.metadata ?? {};
const threadChannel = (t)=>{
    const c = meta(t).channel;
    return c === "telegram" || c === "voice" ? c : "web";
};
const threadTitle = (t)=>{
    if (threadChannel(t) === "telegram") return "Telegram";
    for (const key of [
        "title",
        "thread_name"
    ]){
        const v = meta(t)[key];
        if (typeof v === "string" && v.trim()) return v;
    }
    return "New chat";
};
/* ------------------------------------------------------------------- runs */ // Set by the Stop button right before the runtime drops the stream (see Thread.tsx).
let stopRequested = false;
const requestStop = ()=>{
    stopRequested = true;
};
const cancelRuns = async (threadId, runId)=>{
    const ids = runId ? [
        runId
    ] : (await client.runs.list(threadId, {
        limit: 10
    })).filter((r)=>r.status === "pending" || r.status === "running").map((r)=>r.run_id);
    await Promise.all(ids.map((id)=>client.runs.cancel(threadId, id)));
};
async function* streamRun(threadId, messages, user, signal, checkpointId) {
    let runId;
    let failure;
    stopRequested = false;
    const onAbort = ()=>{
        if (!stopRequested) return; // just leaving: let it finish in the background
        stopRequested = false;
        void cancelRuns(threadId, runId).catch(()=>{});
    };
    signal.addEventListener("abort", onAbort, {
        once: true
    });
    try {
        // subgraph events show what a subagent is doing inside its tool card (see subagentProgress.ts)
        for await (const ev of (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$subagentProgress$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["withSubagentProgress"])(client.runs.stream(threadId, ASSISTANT, {
            input: {
                messages
            },
            context: contextFor(user),
            streamMode: [
                "messages",
                "updates"
            ],
            streamSubgraphs: true,
            onDisconnect: "continue",
            signal,
            ...checkpointId && {
                checkpointId
            }
        }))){
            // Aegra's 10 s keep-alive pings come through as a nameless event with data null
            // (the SDK keeps the last event id after a ping); nothing to show
            if (!ev.event) continue;
            if (ev.event === "metadata") runId = ev.data.run_id ?? runId;
            // a failed run sends `error`, then `end {status: "error"}`; the runtime shows neither, so surface the reason
            if (ev.event === "error") failure = ev.data?.message ?? failure;
            if (ev.event === "end" && ev.data?.status === "error") {
                throw new Error(await runError(threadId, runId, failure));
            }
            // Aegra's own end-of-run marker; the runtime doesn't know it and would log "Unhandled event"
            if (ev.event === "end") continue;
            yield ev;
        }
    } finally{
        signal.removeEventListener("abort", onAbort);
    }
}
/** Aegra's error for a failed run, shortened for the chat (the full trace is in Aegra's log). */ async function runError(threadId, runId, fallback) {
    try {
        const run = runId ? await client.runs.get(threadId, runId) : null;
        const msg = run?.error_message?.trim();
        if (msg) return `Friday couldn't answer: ${msg.length > 300 ? `${msg.slice(0, 300)}…` : msg}`;
    } catch  {
    /* fall through */ }
    return `Friday couldn't answer: ${fallback ?? "the run failed"}. Details are in the Aegra log.`;
}
const checkpointFor = async (threadId, parent)=>{
    const ids = parent.map((m)=>m.id);
    const history = await client.threads.getHistory(threadId, {
        limit: 500
    });
    const same = history.filter((s)=>{
        const msgs = s.values?.messages ?? [];
        return msgs.length === ids.length && msgs.every((m, i)=>m.id === ids[i]);
    });
    const finished = same.find((s)=>s.next.length === 0);
    return (finished ?? same.at(-1))?.checkpoint.checkpoint_id ?? null;
};
const listCrons = (threadId)=>client.crons.search({
        threadId,
        limit: 100
    });
const countCrons = (threadId)=>client.crons.count({
        threadId
    });
const createCron = async (thread, user, { schedule, prompt, timezone })=>{
    const cron = await client.crons.createForThread(thread.thread_id, ASSISTANT, {
        schedule,
        timezone,
        enabled: false,
        input: {
            messages: [
                {
                    role: "human",
                    content: prompt
                }
            ]
        },
        context: contextFor(user, threadChannel(thread) === "telegram" ? "telegram" : CHANNEL)
    });
    return client.crons.update(cron.cron_id, {
        enabled: true
    });
};
const deleteCron = (cronId)=>client.crons.delete(cronId);
/* ------------------------------------------------------------ friday api */ class ApiError extends Error {
    status;
    constructor(message, status){
        super(message), this.status = status;
    }
}
/** Bot API call with the session token; a 401 logs out, other errors carry the server's message. */ async function friday(path, init = {}, { auth = true } = {}) {
    const r = await fetch(`${FRIDAY_API}${path}`, {
        ...init,
        headers: {
            "content-type": "application/json",
            ...auth ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["authHeader"])() : {},
            ...init.headers
        }
    });
    if (!r.ok) {
        const detail = await r.json().then((j)=>j.detail, ()=>null);
        const err = new ApiError(typeof detail === "string" ? detail : `${init.method ?? "GET"} ${path} -> ${r.status}`, r.status);
        if (auth) (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["handleUnauthorized"])(err);
        throw err;
    }
    return r.json();
}
const fetchSetup = ()=>friday("/setup", {}, {
        auth: false
    });
const login = (username, password)=>friday("/login", {
        method: "POST",
        body: JSON.stringify({
            username,
            password
        })
    }, {
        auth: false
    });
const fetchUsers = ()=>friday("/users");
const createUser = (form, { first = false } = {})=>friday("/users", {
        method: "POST",
        body: JSON.stringify(form)
    }, {
        auth: !first
    });
const deleteUser = (userId)=>friday(`/users/${userId}`, {
        method: "DELETE"
    });
const purgeUserThreads = async (user)=>{
    await Promise.all((await listThreads(user)).map((t)=>deleteThread(t.thread_id)));
};
const fetchVoiceToken = (threadId)=>friday(`/voice/token?${new URLSearchParams({
        thread_id: threadId
    })}`);
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/configSchema.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "checkConfig",
    ()=>checkConfig
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$yaml$2f$browser$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/yaml/browser/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$yaml$2f$browser$2f$dist$2f$public$2d$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/yaml/browser/dist/public-api.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$yaml$2f$browser$2f$dist$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/yaml/browser/dist/errors.js [app-client] (ecmascript)");
;
const KNOWN_TOP = new Set([
    "models",
    "mcp"
]);
const MCP_TRANSPORTS = new Set([
    "http",
    "streamable_http",
    "sse",
    "stdio",
    "websocket"
]);
const SECRET_KEY = /(token|secret|password|api[_-]?key|authorization)/i;
const isObj = (v)=>typeof v === "object" && v !== null && !Array.isArray(v);
function checkModel(v, where, errors) {
    if (typeof v === "string") {
        if (!v.includes(":")) errors.push(`${where}: "${v}" should look like provider:model, e.g. google_genai:gemini-flash-latest`);
        return;
    }
    if (isObj(v)) {
        if (typeof v.model !== "string" || !v.model) errors.push(`${where}: object form needs a "model" string`);
        if (v.base_url !== undefined && typeof v.base_url !== "string") errors.push(`${where}.base_url must be a string`);
        return;
    }
    errors.push(`${where}: expected "provider:model" or an object with "model"`);
}
/** plain-text secrets end up in the browser and in git; ${ENV_VAR} keeps them in .env */ function findSecrets(v, path, out) {
    if (isObj(v)) {
        for (const [k, child] of Object.entries(v)){
            const p = path ? `${path}.${k}` : k;
            if (SECRET_KEY.test(k) && typeof child === "string" && child && !/\$\{\w+\}/.test(child)) out.push(p);
            else findSecrets(child, p, out);
        }
    } else if (Array.isArray(v)) v.forEach((c, i)=>findSecrets(c, `${path}[${i}]`, out));
}
function checkConfig(text) {
    const errors = [];
    const warnings = [];
    let doc;
    try {
        doc = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$yaml$2f$browser$2f$dist$2f$public$2d$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parse"])(text, {
            prettyErrors: true
        });
    } catch (e) {
        const msg = e instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$yaml$2f$browser$2f$dist$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["YAMLParseError"] ? e.message.split("\n")[0] : String(e);
        return {
            errors: [
                `YAML: ${msg}`
            ],
            warnings
        };
    }
    if (!isObj(doc)) return {
        errors: [
            "The file must be a mapping (key: value) at the top level."
        ],
        warnings
    };
    for (const k of Object.keys(doc))if (!KNOWN_TOP.has(k)) warnings.push(`"${k}" isn't read by config.py yet`);
    const models = doc.models;
    if (!isObj(models)) errors.push('"models" is required, with at least "primary"');
    else {
        if (models.primary === undefined) errors.push('"models.primary" is required');
        else checkModel(models.primary, "models.primary", errors);
        if (models.fallbacks !== undefined && models.fallbacks !== null) {
            if (!Array.isArray(models.fallbacks)) errors.push('"models.fallbacks" must be a list');
            else models.fallbacks.forEach((m, i)=>checkModel(m, `models.fallbacks[${i}]`, errors));
        }
    }
    if (doc.mcp !== undefined && doc.mcp !== null) {
        if (!isObj(doc.mcp)) errors.push('"mcp" must map server names to their settings');
        else for (const [name, srv] of Object.entries(doc.mcp)){
            if (!isObj(srv)) {
                errors.push(`mcp.${name}: expected settings (transport, url / command)`);
                continue;
            }
            const t = srv.transport;
            if (typeof t !== "string" || !MCP_TRANSPORTS.has(t)) {
                errors.push(`mcp.${name}.transport must be one of ${[
                    ...MCP_TRANSPORTS
                ].join(", ")}`);
            } else if (t === "stdio" ? typeof srv.command !== "string" : typeof srv.url !== "string") {
                errors.push(`mcp.${name}: ${t === "stdio" ? '"command"' : '"url"'} is required for ${t}`);
            }
        }
    }
    const secrets = [];
    findSecrets(doc, "", secrets);
    for (const s of secrets)warnings.push(`${s} is a plain-text secret; consider \${ENV_VAR} and keeping it in .env`);
    return {
        errors,
        warnings
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/livekitVoice.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createLiveKitVoiceAdapter",
    ()=>createLiveKitVoiceAdapter
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$core$2f$dist$2f$adapters$2f$voice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@assistant-ui/core/dist/adapters/voice.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/livekit-client/dist/livekit-client.esm.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/chatApi.ts [app-client] (ecmascript)");
"use client";
;
;
;
function createLiveKitVoiceAdapter({ getUser, getThreadId, onEnded }) {
    return {
        connect: ({ abortSignal })=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$assistant$2d$ui$2f$core$2f$dist$2f$adapters$2f$voice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createVoiceSession"])({
                abortSignal
            }, async (h)=>{
                const user = getUser();
                if (!user) throw new Error("No profile selected");
                // browsers only offer the microphone on https or localhost: say so instead of failing silently
                if (!navigator.mediaDevices?.getUserMedia) {
                    throw new Error(`Voice needs the secure address: open https://${location.hostname}`);
                }
                h.setStatus({
                    type: "starting"
                });
                const threadId = await getThreadId();
                const { url, token } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fetchVoiceToken"])(threadId);
                const room = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Room"]({
                    adaptiveStream: true,
                    dynacast: true
                });
                const audioEls = [];
                room.on(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoomEvent"].TrackSubscribed, (track)=>{
                    if (track.kind !== __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Track"].Kind.Audio) return;
                    const el = track.attach();
                    el.style.display = "none";
                    document.body.appendChild(el);
                    audioEls.push(el);
                });
                // browsers may block playback that didn't start inside a click: resume on the next one
                const unlock = ()=>void room.startAudio();
                room.on(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoomEvent"].AudioPlaybackStatusChanged, ()=>{
                    if (!room.canPlaybackAudio) document.addEventListener("click", unlock, {
                        once: true
                    });
                });
                room.on(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoomEvent"].TranscriptionReceived, (segments, participant)=>{
                    const isLocal = participant?.identity === room.localParticipant.identity;
                    for (const s of segments){
                        if (!s.text) continue;
                        h.emitTranscript({
                            role: isLocal ? "user" : "assistant",
                            text: s.text,
                            isFinal: s.final
                        });
                    }
                });
                room.on(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoomEvent"].ActiveSpeakersChanged, (speakers)=>{
                    const agentSpeaking = speakers.some((p)=>p.identity !== room.localParticipant.identity);
                    h.emitMode(agentSpeaking ? "speaking" : "listening");
                });
                let ended = false;
                // cheap mic level meter for the UI
                const meter = setInterval(()=>{
                    if (h.isDisposed()) return;
                    h.emitVolume(room.localParticipant.audioLevel ?? 0);
                }, 120);
                const teardown = ()=>{
                    if (ended) return;
                    ended = true;
                    clearInterval(meter);
                    document.removeEventListener("click", unlock);
                    for (const el of audioEls){
                        el.remove();
                    }
                    audioEls.length = 0;
                    void room.disconnect();
                    onEnded?.();
                };
                room.on(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoomEvent"].Disconnected, ()=>{
                    teardown();
                    if (!h.isDisposed()) h.end("finished");
                });
                await room.connect(url, token);
                try {
                    await room.localParticipant.setMicrophoneEnabled(true);
                } catch (e) {
                    room.removeAllListeners(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoomEvent"].Disconnected); // end as "error" below, not "finished"
                    teardown();
                    const denied = e instanceof Error && /NotAllowed|Permission|denied/i.test(`${e.name} ${e.message}`);
                    throw new Error(denied ? "Microphone access is blocked: allow it in the browser's site settings and try again" : `Couldn't start the microphone: ${e instanceof Error ? e.message : e}`);
                }
                await room.startAudio().catch(()=>{});
                h.setStatus({
                    type: "running"
                });
                h.emitMode("listening");
                return {
                    disconnect: ()=>{
                        teardown();
                        if (!h.isDisposed()) h.end("cancelled");
                    },
                    mute: ()=>void room.localParticipant.setMicrophoneEnabled(false),
                    unmute: ()=>void room.localParticipant.setMicrophoneEnabled(true)
                };
            })
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/session.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "authHeader",
    ()=>authHeader,
    "getSession",
    ()=>getSession,
    "handleUnauthorized",
    ()=>handleUnauthorized,
    "setSession",
    ()=>setSession,
    "subscribeSession",
    ()=>subscribeSession
]);
"use client";
const KEY = "friday.session";
const listeners = new Set();
let current; // undefined: not read from storage yet
/** The JWT's `exp` (seconds), read without verifying: only to drop a stale session early. */ const expiresAt = (token)=>{
    try {
        const payload = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
        return typeof payload.exp === "number" ? payload.exp : null;
    } catch  {
        return null;
    }
};
const valid = (s)=>{
    if (!s?.token || !s.user) return false;
    const exp = expiresAt(s.token);
    return exp === null || exp * 1000 > Date.now();
};
function getSession() {
    if (current === undefined) {
        try {
            const saved = JSON.parse(localStorage.getItem(KEY) ?? "null");
            current = valid(saved) ? saved : null;
        } catch  {
            current = null;
        }
    }
    return current && valid(current) ? current : null;
}
function setSession(next) {
    current = next;
    try {
        if (next) localStorage.setItem(KEY, JSON.stringify(next));
        else localStorage.removeItem(KEY);
    } catch  {
    /* private mode: the session lasts until the tab closes */ }
    listeners.forEach((fn)=>fn());
}
function subscribeSession(fn) {
    listeners.add(fn);
    return ()=>listeners.delete(fn);
}
const authHeader = ()=>{
    const s = getSession();
    return s ? {
        Authorization: `Bearer ${s.token}`
    } : {};
};
function handleUnauthorized(e) {
    const status = e?.status;
    if (status === 401) {
        setSession(null);
        return true;
    }
    return false;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/subagentProgress.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "describeCall",
    ()=>describeCall,
    "thoughtTitle",
    ()=>thoughtTitle,
    "useSubagentRun",
    ()=>useSubagentRun,
    "withSubagentProgress",
    ()=>withSubagentProgress
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
/* ------------------------------------------------------------------ store */ const runs = new Map();
const listeners = new Set();
const update = (callId, fn)=>{
    runs.set(callId, fn(runs.get(callId) ?? {
        steps: [],
        writing: false
    }));
    listeners.forEach((l)=>l());
};
const subscribe = (l)=>{
    listeners.add(l);
    return ()=>listeners.delete(l);
};
const useSubagentRun = (toolCallId)=>{
    _s();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(subscribe, {
        "useSubagentRun.useSyncExternalStore": ()=>runs.get(toolCallId)
    }["useSubagentRun.useSyncExternalStore"], {
        "useSubagentRun.useSyncExternalStore": ()=>undefined
    }["useSubagentRun.useSyncExternalStore"]);
};
_s(useSubagentRun, "FpwL93IKMLJZuQQXefVtWynbBPQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"]
    ];
});
/* ------------------------------------------------------------- formatting */ const str = (v)=>typeof v === "string" ? v : "";
const host = (u)=>{
    try {
        return new URL(str(u)).hostname.replace(/^www\./, "");
    } catch  {
        return str(u);
    }
};
const describeCall = (name, args = {})=>{
    switch(name){
        case "tavily_search":
            return `Searching ${/["“]/.test(str(args.query)) ? str(args.query) : `“${str(args.query)}”`}`;
        case "tavily_extract":
            {
                const urls = Array.isArray(args.urls) ? args.urls : [];
                return `Reading ${urls.slice(0, 3).map(host).join(", ")}${urls.length > 3 ? ` +${urls.length - 3}` : ""}`;
            }
        case "yahoo_finance_news":
            return `Finance news for ${str(args.query)}`;
        case "task":
            return `Asking ${str(args.subagent_type) || "a subagent"}`;
        default:
            {
                const first = Object.values(args).find((v)=>typeof v === "string");
                return first ? `${name}: ${str(first)}` : name;
            }
    }
};
const thoughtTitle = (text)=>{
    const titles = [
        ...text.matchAll(/\*\*(.+?)\*\*/g)
    ];
    return titles.at(-1)?.[1] ?? text.trim().split("\n")[0]?.slice(0, 80);
};
const blocks = (content)=>Array.isArray(content) ? content.filter((b)=>b && typeof b === "object") : [];
/* ----------------------------------------------------------------- stream */ const messagesOf = (data)=>{
    if (!data || typeof data !== "object") return [];
    return Object.values(data).flatMap((u)=>u && Array.isArray(u.messages) ? u.messages : []);
};
/** Steps from one subagent `updates` event: its tool calls, their results, its answer. */ const onSubUpdate = (callId, data)=>{
    for (const m of messagesOf(data)){
        if (m.type === "ai" && m.tool_calls?.length) {
            const calls = m.tool_calls;
            update(callId, (r)=>({
                    ...r,
                    writing: false,
                    steps: [
                        ...r.steps,
                        ...calls.filter((c)=>!r.steps.some((s)=>s.id === c.id)).map((c)=>({
                                id: c.id ?? crypto.randomUUID?.() ?? String(Math.random()),
                                label: describeCall(c.name, c.args),
                                state: "running"
                            }))
                    ]
                }));
        } else if (m.type === "tool") {
            update(callId, (r)=>({
                    ...r,
                    steps: r.steps.map((s)=>s.id === m.tool_call_id ? {
                            ...s,
                            state: m.status === "error" ? "error" : "done"
                        } : s)
                }));
        }
    }
};
/** A subagent message still streaming: its latest thought, or that it's writing the answer. */ const onSubPartial = (callId, m)=>{
    if (m.type !== "ai") return; // its tool results arrive through updates
    const parts = blocks(m.content);
    const thinking = parts.filter((b)=>b.type === "thinking" || b.type === "reasoning").map((b)=>str(b.thinking) || str(b.reasoning)).join("\n");
    const writing = !m.tool_calls?.length && (typeof m.content === "string" ? m.content.length > 0 : parts.some((b)=>b.type === "text" && str(b.text)));
    update(callId, (r)=>({
            ...r,
            thought: thinking ? thoughtTitle(thinking) : r.thought,
            writing
        }));
};
async function* withSubagentProgress(events) {
    const subMessages = new Map(); // message id → subagent namespace
    const resultNs = new Map(); // main tool result message id → its namespace
    const waiting = []; // task calls that no subagent run has claimed yet
    const seen = new Set();
    const nsCall = new Map(); // "tools:<task>" → tool_call_id
    const callFor = (ns)=>{
        let id = nsCall.get(ns);
        if (!id && waiting.length) {
            id = waiting.shift();
            nsCall.set(ns, id);
        }
        return id;
    };
    const confirm = (ns, callId)=>{
        const was = nsCall.get(ns);
        if (!was || was === callId) return;
        // swap the two runs that were matched the wrong way round
        const a = runs.get(was);
        const b = runs.get(callId);
        if (b) runs.set(was, b);
        else runs.delete(was);
        if (a) runs.set(callId, a);
        for (const [k, v] of nsCall)if (v === callId) nsCall.set(k, was);
        nsCall.set(ns, callId);
        listeners.forEach((l)=>l());
    };
    for await (const ev of events){
        const bar = ev.event.indexOf("|");
        if (bar >= 0) {
            // "updates|tools:<task>|…": a subagent step (nested subagents count as the outer one)
            const ns = ev.event.slice(bar + 1).split("|")[0];
            const callId = callFor(ns);
            if (callId && ev.event.startsWith("updates")) onSubUpdate(callId, ev.data);
            continue;
        }
        if (ev.event === "messages/metadata") {
            for (const [id, v] of Object.entries(ev.data ?? {})){
                const md = v?.metadata ?? {};
                const ns = str(md.langgraph_checkpoint_ns);
                if (ns.includes("|")) {
                    const top = ns.split("|")[0];
                    subMessages.set(id, top);
                    const callId = callFor(top);
                    if (callId && md.lc_agent_name) update(callId, (r)=>r.agent ? r : {
                            ...r,
                            agent: str(md.lc_agent_name)
                        });
                } else if (ns.startsWith("tools:")) {
                    resultNs.set(id, ns);
                }
            }
            continue; // react-langgraph has no use for these
        }
        if (ev.event === "messages/partial" || ev.event === "messages/complete") {
            const own = [];
            for (const m of Array.isArray(ev.data) ? ev.data : []){
                const ns = m.id ? subMessages.get(m.id) : undefined;
                if (ns) {
                    const callId = callFor(ns);
                    if (callId) onSubPartial(callId, m);
                    continue;
                }
                if (m.type === "tool" && m.id && m.tool_call_id && resultNs.has(m.id)) confirm(resultNs.get(m.id), m.tool_call_id);
                own.push(m);
            }
            if (own.length) yield {
                ...ev,
                data: own
            };
            continue;
        }
        if (ev.event === "updates") {
            for (const m of messagesOf(ev.data)){
                for (const c of m.type === "ai" ? m.tool_calls ?? [] : []){
                    if (c.name === "task" && c.id && !seen.has(c.id)) {
                        seen.add(c.id);
                        waiting.push(c.id);
                    }
                }
                if (m.type === "tool" && m.tool_call_id && runs.has(m.tool_call_id)) {
                    update(m.tool_call_id, (r)=>({
                            ...r,
                            writing: false
                        }));
                }
            }
        }
        yield ev;
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/theme.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Shared by layout.tsx (server, pre-paint script) and useTheme (client). */ __turbopack_context__.s([
    "THEME_KEY",
    ()=>THEME_KEY
]);
const THEME_KEY = "friday.theme";
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/useSession.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useSession",
    ()=>useSession
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/chatApi.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/session.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function useSession() {
    _s();
    const session = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["subscribeSession"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getSession"], {
        "useSession.useSyncExternalStore[session]": ()=>null
    }["useSession.useSyncExternalStore[session]"]);
    const [ready, setReady] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useSession.useEffect": ()=>setReady(true)
    }["useSession.useEffect"], []); // eslint-disable-line react-hooks/set-state-in-effect -- storage exists only in the browser
    // on start, check the stored token is still accepted and refresh the profile (city may have changed)
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useSession.useEffect": ()=>{
            if (!session) return;
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fetchUsers"])().then({
                "useSession.useEffect": (all)=>{
                    const me = all.find({
                        "useSession.useEffect.me": (u)=>u.id === session.user.id
                    }["useSession.useEffect.me"]);
                    if (!me) (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setSession"])(null);
                    else if (JSON.stringify(me) !== JSON.stringify(session.user)) (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setSession"])({
                        ...session,
                        user: me
                    });
                }
            }["useSession.useEffect"]).catch({
                "useSession.useEffect": ()=>{}
            }["useSession.useEffect"]); // a 401 already logged out; anything else: keep the session, retry next load
        // only when the logged-in profile changes
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }
    }["useSession.useEffect"], [
        session?.user.id
    ]);
    const login = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useSession.useCallback[login]": async (username, password)=>{
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setSession"])(await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["login"])(username, password));
        }
    }["useSession.useCallback[login]"], []);
    const logout = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useSession.useCallback[logout]": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setSession"])(null)
    }["useSession.useCallback[logout]"], []);
    const updateUser = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useSession.useCallback[updateUser]": (user)=>{
            const s = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getSession"])();
            if (s) (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setSession"])({
                ...s,
                user
            });
        }
    }["useSession.useCallback[updateUser]"], []);
    return {
        ready,
        session,
        user: session?.user ?? null,
        login,
        logout,
        updateUser
    };
}
_s(useSession, "UphDujHi2bPPA3nkRhv/P3pvQSY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/useTheme.ts [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useTheme",
    ()=>useTheme
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/theme.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
const read = ()=>{
    try {
        const t = localStorage.getItem(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["THEME_KEY"]);
        return t === "light" || t === "dark" ? t : "system";
    } catch  {
        return "system";
    }
};
const apply = (theme)=>{
    const dark = theme === "dark" || theme === "system" && matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.classList.toggle("dark", dark);
};
function useTheme() {
    _s();
    const [theme, setTheme] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("system");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useTheme.useEffect": ()=>{
            setTheme(read()); // eslint-disable-line react-hooks/set-state-in-effect -- localStorage isn't available during SSR
        }
    }["useTheme.useEffect"], []);
    // while on "system", follow the OS switching between light and dark
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useTheme.useEffect": ()=>{
            if (theme !== "system") return;
            const mq = matchMedia("(prefers-color-scheme: dark)");
            const onChange = {
                "useTheme.useEffect.onChange": ()=>apply("system")
            }["useTheme.useEffect.onChange"];
            mq.addEventListener("change", onChange);
            return ({
                "useTheme.useEffect": ()=>mq.removeEventListener("change", onChange)
            })["useTheme.useEffect"];
        }
    }["useTheme.useEffect"], [
        theme
    ]);
    const cycle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useTheme.useCallback[cycle]": ()=>{
            setTheme({
                "useTheme.useCallback[cycle]": (t)=>{
                    const next = t === "system" ? "light" : t === "light" ? "dark" : "system";
                    try {
                        if (next === "system") localStorage.removeItem(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["THEME_KEY"]);
                        else localStorage.setItem(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["THEME_KEY"], next);
                    } catch  {
                    /* private mode: still switch for this page */ }
                    apply(next);
                    return next;
                }
            }["useTheme.useCallback[cycle]"]);
        }
    }["useTheme.useCallback[cycle]"], []);
    return {
        theme,
        cycle
    };
}
_s(useTheme, "4zkaHqZ4kBJ8dRys+UBUXqwmkGo=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_1ksk-bn._.js.map