"use client";

import React, { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  MessageSquare,
  X,
  Send,
  Sparkles,
  Maximize2,
  RotateCcw,
  Copy,
  Check,
  ArrowRight,
  ShieldAlert,
  Loader2,
  StopCircle,
} from "lucide-react";
import {
  getLocalChatSessions,
  saveLocalChatSessions,
  createNewChatSession,
  sendChatMessageStream,
} from "@/lib/services/chat";
import { ChatMessage, ChatSession } from "@/types/database";
import { MarkdownContent } from "./MarkdownContent";
import { gsap } from "@/lib/animations/gsap";

const SUGGESTED_QUICK_CHIPS = [
  "Swollen laptop battery safety",
  "How to wipe SSD before giving?",
  "What are the 3 circular pathways?",
  "How does device valuation work?",
  "Can repair shops buy bulk parts?",
];

export function EcoGuideFloatingWidget() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [session, setSession] = useState<ChatSession | null>(null);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [abortController, setAbortController] = useState<AbortController | null>(null);

  const panelRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Do not show floating launcher on full-page /ecoguide
  const isEcoGuidePage = pathname === "/ecoguide";

  // Initialize or load session
  useEffect(() => {
    if (typeof window === "undefined") return;
    const sessions = getLocalChatSessions();
    if (sessions.length > 0) {
      setSession(sessions[0]);
    } else {
      const fresh = createNewChatSession();
      setSession(fresh);
    }
  }, []);

  // GSAP animation for smooth slide-up open/close
  useEffect(() => {
    if (!panelRef.current) return;
    if (isOpen) {
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, y: 30, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "power3.out" }
      );
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen]);

  // Scroll to bottom on new messages
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [session?.messages, isStreaming, isOpen]);

  // Keyboard escape to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  if (isEcoGuidePage) {
    return null;
  }

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || input).trim();
    if (!text || isStreaming || !session) return;

    const userMessage: ChatMessage = {
      id: `msg_u_${Date.now()}`,
      session_id: session.id,
      role: "user",
      content: text,
      created_at: new Date().toISOString(),
    };

    const assistantPlaceholder: ChatMessage = {
      id: `msg_a_${Date.now()}`,
      session_id: session.id,
      role: "assistant",
      content: "",
      created_at: new Date().toISOString(),
    };

    const updatedMessages = [...(session.messages || []), userMessage, assistantPlaceholder];
    const updatedSession: ChatSession = {
      ...session,
      title: session.messages && session.messages.length <= 1 ? text.slice(0, 30) : session.title,
      messages: updatedMessages,
      updated_at: new Date().toISOString(),
    };

    setSession(updatedSession);
    setInput("");
    setIsStreaming(true);

    const controller = new AbortController();
    setAbortController(controller);

    let accumulatedContent = "";
    let capturedAction: { label: string; href: string; icon?: string } | null = null;

    const apiPayload = updatedMessages
      .slice(0, -1) // exclude empty assistant placeholder
      .map((m) => ({ role: m.role, content: m.content }));

    await sendChatMessageStream({
      messages: apiPayload,
      sessionId: session.id,
      abortSignal: controller.signal,
      onChunk: (chunk) => {
        accumulatedContent += chunk;
        setSession((prev) => {
          if (!prev || !prev.messages) return prev;
          const msgs = [...prev.messages];
          const lastIdx = msgs.length - 1;
          if (lastIdx >= 0) {
            msgs[lastIdx] = {
              ...msgs[lastIdx],
              content: accumulatedContent,
              suggested_action: capturedAction,
            };
          }
          return { ...prev, messages: msgs };
        });
      },
      onAction: (action) => {
        capturedAction = action;
        setSession((prev) => {
          if (!prev || !prev.messages) return prev;
          const msgs = [...prev.messages];
          const lastIdx = msgs.length - 1;
          if (lastIdx >= 0) {
            msgs[lastIdx] = { ...msgs[lastIdx], suggested_action: action };
          }
          return { ...prev, messages: msgs };
        });
      },
      onComplete: (fullText) => {
        setIsStreaming(false);
        setAbortController(null);
        // Persist to local storage
        setSession((prev) => {
          if (!prev) return prev;
          const finalSession = {
            ...prev,
            updated_at: new Date().toISOString(),
          };
          const all = getLocalChatSessions();
          const existingIdx = all.findIndex((s) => s.id === finalSession.id);
          if (existingIdx !== -1) {
            all[existingIdx] = finalSession;
          } else {
            all.unshift(finalSession);
          }
          saveLocalChatSessions(all);
          return finalSession;
        });
      },
      onError: (err) => {
        console.error("Stream error:", err);
        setIsStreaming(false);
        setAbortController(null);
        setSession((prev) => {
          if (!prev || !prev.messages) return prev;
          const msgs = [...prev.messages];
          const lastIdx = msgs.length - 1;
          if (lastIdx >= 0) {
            msgs[lastIdx] = {
              ...msgs[lastIdx],
              content:
                accumulatedContent ||
                "Sorry, EcoGuide encountered a network timeout. Please check your connection and try again.",
            };
          }
          return { ...prev, messages: msgs };
        });
      },
    });
  };

  const handleStopStreaming = () => {
    if (abortController) {
      abortController.abort();
      setIsStreaming(false);
      setAbortController(null);
    }
  };

  const handleNewChat = () => {
    if (isStreaming) handleStopStreaming();
    const fresh = createNewChatSession();
    setSession(fresh);
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <>
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-40 group flex items-center gap-3 px-4 py-3 rounded-full bg-forest-900 text-white shadow-xl hover:bg-forest-800 transition-all duration-300 border border-forest-700/60 focus:outline-none focus:ring-2 focus:ring-forest-500 focus:ring-offset-2"
          aria-label="Open EcoGuide AI Assistant"
        >
          <div className="relative">
            <span className="absolute -inset-1 rounded-full bg-signal opacity-30 animate-ping group-hover:opacity-60" />
            <div className="relative w-8 h-8 rounded-full bg-forest-700 flex items-center justify-center text-signal">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>
          <div className="text-left hidden sm:block">
            <div className="text-xs font-display font-bold leading-tight flex items-center gap-1.5">
              <span>Ask EcoGuide</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
            </div>
            <div className="text-[10px] text-sage-300 font-medium">E-Waste AI Advisor</div>
          </div>
        </button>
      )}

      {/* Floating Slide-Up Chat Panel */}
      {isOpen && (
        <div
          ref={panelRef}
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[420px] max-h-[85vh] h-[620px] bg-white rounded-2xl shadow-2xl border border-sage-300 flex flex-col overflow-hidden text-charcoal-900 animate-in fade-in slide-in-from-bottom-6 duration-300"
          role="dialog"
          aria-label="EcoGuide Assistant"
        >
          {/* Panel Header */}
          <div className="px-4 py-3.5 bg-forest-900 text-white flex items-center justify-between border-b border-forest-800">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-forest-800 border border-forest-700 flex items-center justify-center text-signal">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-display font-bold tracking-tight text-white">
                    EcoGuide
                  </span>
                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-mono uppercase font-semibold bg-forest-800 text-emerald-300 border border-emerald-500/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Online
                  </span>
                </div>
                <div className="text-[10px] text-sage-300">Circular Electronics Intelligence</div>
              </div>
            </div>

            <div className="flex items-center gap-1 text-sage-300">
              <button
                onClick={handleNewChat}
                className="p-1.5 rounded-lg hover:text-white hover:bg-forest-800 transition-colors"
                title="New Chat Session"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <Link
                href="/ecoguide"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg hover:text-white hover:bg-forest-800 transition-colors"
                title="Open Full Page View"
              >
                <Maximize2 className="w-4 h-4" />
              </Link>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg hover:text-white hover:bg-forest-800 transition-colors"
                title="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-offwhite/50 text-xs">
            {session?.messages?.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === "user" ? "items-end" : "items-start"
                } space-y-1`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl p-3.5 ${
                    msg.role === "user"
                      ? "bg-forest-700 text-white rounded-br-xs shadow-sm"
                      : "bg-white text-charcoal-900 border border-sage-200 rounded-bl-xs shadow-xs"
                  }`}
                >
                  {msg.role === "assistant" ? (
                    <div>
                      {msg.content ? (
                        <MarkdownContent content={msg.content} />
                      ) : (
                        <div className="flex items-center gap-2 py-1 text-charcoal-500">
                          <Loader2 className="w-4 h-4 animate-spin text-forest-700" />
                          <span className="text-[11px] font-medium">EcoGuide is analyzing...</span>
                        </div>
                      )}

                      {/* Contextual Action Button if available */}
                      {msg.suggested_action && (
                        <div className="mt-3 pt-2.5 border-t border-sage-200">
                          <Link
                            href={msg.suggested_action.href}
                            onClick={() => setIsOpen(false)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-forest-700 text-white text-[11px] font-display font-medium hover:bg-forest-800 transition-colors shadow-xs"
                          >
                            <span>{msg.suggested_action.label}</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>
                      )}
                    </div>
                  ) : (
                    <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                  )}
                </div>

                {/* Footer copy button for assistant */}
                {msg.role === "assistant" && msg.content && (
                  <div className="flex items-center gap-2 px-1 text-[10px] text-charcoal-600">
                    <button
                      onClick={() => handleCopy(msg.id, msg.content)}
                      className="hover:text-forest-700 flex items-center gap-1 transition-colors"
                    >
                      {copiedId === msg.id ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-600" />
                          <span className="text-emerald-700">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions Strip */}
          <div className="px-3 py-2 bg-sage-50/80 border-t border-sage-200 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            <span className="text-[10px] font-bold text-charcoal-600 uppercase tracking-wider shrink-0 flex items-center gap-1">
              <Sparkles className="w-2.5 h-2.5 text-signal" />
              Try:
            </span>
            {SUGGESTED_QUICK_CHIPS.map((chip, idx) => (
              <button
                key={idx}
                disabled={isStreaming}
                onClick={() => handleSendMessage(chip)}
                className="shrink-0 px-2.5 py-1 rounded-full bg-white border border-sage-300 text-[11px] text-charcoal-700 hover:border-forest-700 hover:text-forest-800 transition-colors disabled:opacity-50 whitespace-nowrap"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Input Area */}
          <div className="p-3 bg-white border-t border-sage-200">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about data wiping, batteries, or circular pathways..."
                disabled={isStreaming}
                className="flex-1 px-3 py-2 text-xs rounded-xl border border-sage-300 bg-white placeholder:text-charcoal-500 focus:outline-none focus:ring-1 focus:ring-forest-700 focus:border-forest-700 transition-colors"
              />

              {isStreaming ? (
                <button
                  type="button"
                  onClick={handleStopStreaming}
                  className="p-2 rounded-xl bg-charcoal-800 text-white hover:bg-charcoal-900 transition-colors flex items-center justify-center shrink-0"
                  title="Stop generating"
                >
                  <StopCircle className="w-4 h-4 text-red-400" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="p-2 rounded-xl bg-forest-700 text-white hover:bg-forest-800 transition-colors disabled:opacity-40 disabled:hover:bg-forest-700 flex items-center justify-center shrink-0 shadow-xs"
                  title="Send message"
                >
                  <Send className="w-4 h-4" />
                </button>
              )}
            </form>
            <div className="mt-1.5 flex items-center justify-between text-[10px] text-charcoal-600 px-1">
              <span>NIST 800-88 &amp; CPCB E-Waste Standards</span>
              <Link href="/ecoguide" className="text-forest-700 hover:underline">
                Full-Screen Console →
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

