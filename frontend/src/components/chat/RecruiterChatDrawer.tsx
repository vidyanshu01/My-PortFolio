"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ChatArchitectureDiagram } from "@/components/chat/ChatArchitectureDiagram";
import { useChatDrawer } from "@/components/chat/ChatContext";
import { AiSparkIcon } from "@/components/ui/SocialIcons";
import { SUGGESTED_RECRUITER_QUESTIONS } from "@/data/portfolio";
import {
  checkBackendHealth,
  fetchChatSessionHistory,
  streamRecruiterChat,
  type ChatArchitectureDiagram as ChatDiagramType,
} from "@/lib/api";

interface ChatMessageItem {
  id: string;
  role: "user" | "assistant";
  content: string;
  grounded?: boolean;
  diagram?: ChatDiagramType | null;
  isStreaming?: boolean;
}

const SESSION_STORAGE_KEY = "vidyanshu_chat_session_id";

const WELCOME_MESSAGE: ChatMessageItem = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi! I am Vidyanshu's AI Recruiter Assistant. Ask me about his B.Tech Data Science background, technical skills, AgentX, ReviewIQ, CloudImage, or Machine Learning projects.",
};

export function RecruiterChatDrawer() {
  const { isOpen, draftInput, setDraftInput, openChat, closeChat } =
    useChatDrawer();
  const [messages, setMessages] = useState<ChatMessageItem[]>([WELCOME_MESSAGE]);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [backendStatus, setBackendStatus] = useState<
    "checking" | "online" | "offline"
  >("checking");
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);

  const bottomRef = useRef<HTMLDivElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const initializedRef = useRef(false);
  const msgCounterRef = useRef(0);

  function nextId(prefix: string): string {
    msgCounterRef.current += 1;
    return `${prefix}-${msgCounterRef.current}`;
  }

  useEffect(() => {
    if (!isOpen || initializedRef.current) return;
    initializedRef.current = true;

    const controller = new AbortController();

    async function initDrawer() {
      try {
        const health = await checkBackendHealth(controller.signal);
        setBackendStatus(health?.status === "ok" ? "online" : "offline");

        const savedSession =
          typeof window !== "undefined"
            ? window.localStorage.getItem(SESSION_STORAGE_KEY)
            : null;

        if (savedSession && health?.status === "ok") {
          const history = await fetchChatSessionHistory(savedSession);
          if (history && history.messages.length > 0) {
            setSessionId(history.session_id);
            setMessages([
              WELCOME_MESSAGE,
              ...history.messages.map((m) => ({
                id: m.id,
                role: m.role,
                content: m.content,
                diagram: m.diagram ?? null,
              })),
            ]);
          } else {
            window.localStorage.removeItem(SESSION_STORAGE_KEY);
          }
        }
      } catch {
        setBackendStatus("offline");
      }
    }

    void initDrawer();

    return () => {
      controller.abort();
    };
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  function handleNewChat() {
    abortRef.current?.abort();
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(SESSION_STORAGE_KEY);
    }
    setSessionId(null);
    setMessages([WELCOME_MESSAGE]);
    setErrorBanner(null);
    setIsSending(false);
  }

  async function sendQuestion(text: string) {
    const trimmed = text.trim();
    if (!trimmed || isSending) return;

    setErrorBanner(null);
    const userMsg: ChatMessageItem = {
      id: nextId("user"),
      role: "user",
      content: trimmed,
    };
    const assistantMsgId = nextId("assistant");
    const placeholderAssistant: ChatMessageItem = {
      id: assistantMsgId,
      role: "assistant",
      content: "",
      isStreaming: true,
    };

    setMessages((prev) => [...prev, userMsg, placeholderAssistant]);
    setDraftInput("");
    setIsSending(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      await streamRecruiterChat({
        message: trimmed,
        sessionId,
        signal: controller.signal,
        onSession: (newSessionId) => {
          setSessionId(newSessionId);
          if (typeof window !== "undefined") {
            window.localStorage.setItem(SESSION_STORAGE_KEY, newSessionId);
          }
          setBackendStatus("online");
        },
        onToken: (token) => {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantMsgId
                ? { ...m, content: m.content + token }
                : m
            )
          );
        },
        onDone: ({ grounded, diagram }) => {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantMsgId
                ? {
                    ...m,
                    grounded,
                    diagram: diagram ?? null,
                    isStreaming: false,
                  }
                : m
            )
          );
        },
      });
    } catch (err) {
      const errorText =
        err instanceof Error
          ? err.message
          : "Unable to reach the AI Recruiter backend.";
      setErrorBanner(errorText);
      setBackendStatus("offline");
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantMsgId
            ? {
                ...m,
                content:
                  m.content ||
                  "I could not reach the RAG backend right now. Please check that the FastAPI server is running or email Vidyanshu at vidy0nshu@gmail.com.",
                isStreaming: false,
              }
            : m
        )
      );
    } finally {
      setIsSending(false);
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void sendQuestion(draftInput);
  }

  const statusDotClass =
    backendStatus === "online"
      ? "bg-emerald-500"
      : backendStatus === "checking"
        ? "bg-amber-400 animate-pulse"
        : "bg-slate-400";

  const statusLabel =
    backendStatus === "online"
      ? "RAG Online"
      : backendStatus === "checking"
        ? "Connecting..."
        : "Backend Offline";

  return (
    <>
      {!isOpen ? (
        <button
          type="button"
          onClick={() => openChat()}
          aria-label="Open AI Recruiter Assistant"
          className="no-print fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-sky-400/40 bg-gradient-to-r from-slate-950 to-slate-900 px-4 py-3 text-sm font-medium text-white shadow-lg transition-transform hover:scale-[1.03] dark:from-sky-500 dark:to-indigo-500 dark:text-slate-950"
        >
          <AiSparkIcon className="h-4 w-4" />
          <span>Vidyanshu AI</span>
        </button>
      ) : null}

      <AnimatePresence>
        {isOpen ? (
          <div className="no-print fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeChat}
              className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#0b1120]"
            >
              <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/15 text-sky-600 dark:text-sky-400">
                    <AiSparkIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        Vidyanshu AI
                      </h2>
                      <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:border-slate-700 dark:text-slate-300">
                        <span className={`h-1.5 w-1.5 rounded-full ${statusDotClass}`} />
                        {statusLabel}
                      </span>
                    </div>
                    <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      RAG · pgvector · LangGraph · Gemini
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={handleNewChat}
                    title="Start new conversation"
                    aria-label="Start new conversation"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-slate-100"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={closeChat}
                    aria-label="Close AI Recruiter Assistant"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-slate-100"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 space-y-4 overflow-y-auto p-4">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900/60">
                  <p className="mb-2 flex items-center gap-1.5 font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    <Sparkles className="h-3 w-3 text-sky-500" />
                    SUGGESTED RECRUITER PROMPTS
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {SUGGESTED_RECRUITER_QUESTIONS.slice(0, 5).map((q) => (
                      <button
                        key={q}
                        type="button"
                        disabled={isSending}
                        onClick={() => void sendQuestion(q)}
                        className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-left text-[11px] text-slate-700 transition-colors hover:border-sky-500/40 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>

                {errorBanner ? (
                  <div className="flex items-start gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-800 dark:text-amber-300">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{errorBanner}</span>
                  </div>
                ) : null}

                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.role === "user" ? "items-end" : "items-start"
                    }`}
                  >
                    <div
                      className={`max-w-[88%] break-words rounded-2xl px-4 py-2.5 text-sm leading-relaxed sm:max-w-[85%] ${
                        msg.role === "user"
                          ? "bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950"
                          : "border border-slate-200 bg-slate-50 text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
                      }`}
                    >
                      <p className="whitespace-pre-wrap">
                        {msg.content || (msg.isStreaming ? "Retrieving verified context..." : "")}
                        {msg.isStreaming && msg.content ? (
                          <span className="ml-1 inline-block h-3.5 w-1.5 animate-pulse bg-sky-500 align-middle" />
                        ) : null}
                      </p>

                      {msg.diagram ? (
                        <ChatArchitectureDiagram diagram={msg.diagram} />
                      ) : null}
                    </div>
                  </div>
                ))}

                <div ref={bottomRef} />
              </div>

              <form
                onSubmit={handleSubmit}
                className="border-t border-slate-200 p-4 dark:border-slate-800"
              >
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={draftInput}
                    onChange={(e) => setDraftInput(e.target.value)}
                    placeholder="Ask about Vidyanshu's skills or projects..."
                    maxLength={500}
                    className="flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                  <button
                    type="submit"
                    disabled={isSending || !draftInput.trim()}
                    aria-label="Send question"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-600 text-white transition-colors hover:bg-sky-500 disabled:opacity-50 dark:bg-sky-500 dark:text-slate-950"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </form>
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
