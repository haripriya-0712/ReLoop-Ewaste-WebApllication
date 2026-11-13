"use client";

import React, { useState, useEffect, useRef, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Sparkles,
  MessageSquare,
  Plus,
  Trash2,
  Download,
  Copy,
  Check,
  Send,
  StopCircle,
  RotateCcw,
  ShieldCheck,
  ExternalLink,
  ChevronRight,
  Flame,
  HardDrive,
  Recycle,
  DollarSign,
  Layers,
  ArrowRight,
  Loader2,
} from "lucide-react";
import { Button, DemoBadge, DataCard, StatusPill, useToast } from "@/components/ui";
import { MarkdownContent } from "@/components/features/chat/MarkdownContent";
import {
  getLocalChatSessions,
  saveLocalChatSessions,
  createNewChatSession,
  deleteChatSession,
  sendChatMessageStream,
} from "@/lib/services/chat";
import { ChatMessage, ChatSession } from "@/types/database";
import { ECO_GUIDE_SAMPLE_PROMPTS, type PromptTemplate } from "@/lib/ai/systemPrompt";

function EcoGuidePageContent() {
  const searchParams = useSearchParams();
  const toast = useToast();

  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string>("");
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [abortController, setAbortController] = useState<AbortController | null>(null);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>("All");

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const hasHandledQueryRef = useRef(false);

  // Load sessions from storage
  useEffect(() => {
    const stored = getLocalChatSessions();
    if (stored.length > 0) {
      setSessions(stored);
      setActiveSessionId(stored[0].id);
    } else {
      const fresh = createNewChatSession();
      setSessions([fresh]);
      setActiveSessionId(fresh.id);
    }
  }, []);

  const activeSession = sessions.find((s) => s.id === activeSessionId) || sessions[0];

  // Auto-fill or send query from URL param ?q=... (once only)
  useEffect(() => {
    const q = searchParams.get("q");
    if (q && activeSession && !isStreaming && !hasHandledQueryRef.current) {
      hasHandledQueryRef.current = true;
      handleSendMessage(q);
      if (typeof window !== "undefined") {
        window.history.replaceState({}, "", window.location.pathname);
      }
    }
  }, [searchParams, activeSession, isStreaming]);

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeSession?.messages, isStreaming]);

  const handleSendMessage = async (queryText?: string) => {
    const text = (queryText || input).trim();
    if (!text || isStreaming || !activeSession) return;

    const userMessage: ChatMessage = {
      id: `msg_u_${Date.now()}`,
      session_id: activeSession.id,
      role: "user",
      content: text,
      created_at: new Date().toISOString(),
    };

    const assistantPlaceholder: ChatMessage = {
      id: `msg_a_${Date.now()}`,
      session_id: activeSession.id,
      role: "assistant",
      content: "",
      created_at: new Date().toISOString(),
    };

    const updatedMessages = [...(activeSession.messages || []), userMessage, assistantPlaceholder];
    const newTitle =
      activeSession.messages && activeSession.messages.length <= 1
        ? text.slice(0, 32)
        : activeSession.title;

    const updatedSession: ChatSession = {
      ...activeSession,
      title: newTitle,
      messages: updatedMessages,
      updated_at: new Date().toISOString(),
    };

    const nextSessions = sessions.map((s) => (s.id === updatedSession.id ? updatedSession : s));
    setSessions(nextSessions);
    saveLocalChatSessions(nextSessions);
    setInput("");
    setIsStreaming(true);

    const controller = new AbortController();
    setAbortController(controller);

    let accumulated = "";
    let capturedAction: { label: string; href: string; icon?: string } | null = null;

    const apiPayload = updatedMessages
      .slice(0, -1)
      .map((m) => ({ role: m.role, content: m.content }));

    await sendChatMessageStream({
      messages: apiPayload,
      sessionId: activeSession.id,
      abortSignal: controller.signal,
      onChunk: (chunk) => {
        accumulated += chunk;
        setSessions((prev) =>
          prev.map((s) => {
            if (s.id !== activeSession.id) return s;
            const msgs = [...(s.messages || [])];
            const last = msgs.length - 1;
            if (last >= 0) {
              msgs[last] = { ...msgs[last], content: accumulated, suggested_action: capturedAction };
            }
            return { ...s, messages: msgs };
          })
        );
      },
      onAction: (action) => {
        capturedAction = action;
        setSessions((prev) =>
          prev.map((s) => {
            if (s.id !== activeSession.id) return s;
            const msgs = [...(s.messages || [])];
            const last = msgs.length - 1;
            if (last >= 0) {
              msgs[last] = { ...msgs[last], suggested_action: action };
            }
            return { ...s, messages: msgs };
          })
        );
      },
      onComplete: () => {
        setIsStreaming(false);
        setAbortController(null);
        setSessions((prev) => {
          saveLocalChatSessions(prev);
          return prev;
        });
      },
      onError: (err) => {
        console.error("Chat error:", err);
        setIsStreaming(false);
        setAbortController(null);
        setSessions((prev) =>
          prev.map((s) => {
            if (s.id !== activeSession.id) return s;
            const msgs = [...(s.messages || [])];
            const last = msgs.length - 1;
            if (last >= 0) {
              msgs[last] = {
                ...msgs[last],
                content:
                  accumulated ||
                  "EcoGuide timed out. Please try again or rephrase your e-waste inquiry.",
              };
            }
            return { ...s, messages: msgs };
          })
        );
      },
    });
  };

  const handleStop = () => {
    if (abortController) {
      abortController.abort();
      setIsStreaming(false);
      setAbortController(null);
    }
  };

  const handleNewConversation = () => {
    if (isStreaming) handleStop();
    const fresh = createNewChatSession();
    setSessions([fresh, ...sessions]);
    setActiveSessionId(fresh.id);
  };

  const handleDeleteSession = (sessionId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    deleteChatSession(sessionId);
    const remaining = sessions.filter((s) => s.id !== sessionId);
    if (remaining.length > 0) {
      setSessions(remaining);
      if (activeSessionId === sessionId) {
        setActiveSessionId(remaining[0].id);
      }
    } else {
      const fresh = createNewChatSession();
      setSessions([fresh]);
      setActiveSessionId(fresh.id);
    }
    toast.info("Conversation Removed", "Chat history updated.");
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
    toast.success("Copied to Clipboard", "Response text saved.");
  };

  const handleExportTranscript = () => {
    if (!activeSession) return;
    const lines = [
      `# ReLoop EcoGuide Transcript: ${activeSession.title}`,
      `Date: ${new Date(activeSession.created_at).toLocaleString()}`,
      `Platform: ReLoop Circular Electronics (is_demo=true)`,
      `------------------------------------------------------------\n`,
    ];

    activeSession.messages?.forEach((m) => {
      lines.push(`[${m.role.toUpperCase()}] (${new Date(m.created_at).toLocaleTimeString()}):`);
      lines.push(`${m.content}\n`);
    });

    const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `reloop-ecoguide-${activeSession.id.slice(0, 8)}.md`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success("Transcript Downloaded", "Full conversation saved as Markdown.");
  };

  const categories = ["All", "Battery & Safety", "Data & Privacy", "Circular Pathways", "Device Value & Trade-in"];

  const filteredPrompts =
    activeCategoryFilter === "All"
      ? ECO_GUIDE_SAMPLE_PROMPTS
      : ECO_GUIDE_SAMPLE_PROMPTS.filter((p) => p.category === activeCategoryFilter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Top Breadcrumb & Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-sage-200 gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-display uppercase tracking-widest text-signal font-bold">
              Autonomous Assistant
            </span>
            <DemoBadge />
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-forest-100 text-forest-800 border border-forest-200">
              NIST 800-88 &bull; CPCB Verified
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-charcoal-900 flex items-center gap-2">
            Ask EcoGuide
            <Sparkles className="w-5 h-5 text-signal" />
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-600 mt-1 max-w-2xl">
            Real-time advisory on safe electronics decommissioning, lithium-ion battery fire prevention,
            certified cryptographic data destruction, and ReLoop&apos;s three circular pathways.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleExportTranscript}
            leftIcon={<Download className="w-3.5 h-3.5" />}
          >
            Export Chat
          </Button>
          <Link href="/">
            <Button variant="ghost" size="sm" leftIcon={<ArrowLeft className="w-4 h-4" />}>
              Overview
            </Button>
          </Link>
        </div>
      </div>

      {/* Main Console Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Sidebar: Conversations & Prompt Starters */}
        <div className="lg:col-span-4 space-y-6">
          {/* New Chat & History Card */}
          <DataCard className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-display font-bold uppercase tracking-wider text-charcoal-500">
                Chat Sessions
              </h3>
              <Button
                variant="primary"
                size="sm"
                onClick={handleNewConversation}
                leftIcon={<Plus className="w-3.5 h-3.5" />}
              >
                New Chat
              </Button>
            </div>

            <div className="space-y-1.5 max-h-[220px] overflow-y-auto pr-1">
              {sessions.map((s) => {
                const isActive = s.id === activeSessionId;
                return (
                  <div
                    key={s.id}
                    onClick={() => setActiveSessionId(s.id)}
                    className={`group flex items-center justify-between p-2.5 rounded-lg cursor-pointer transition-colors text-xs ${
                      isActive
                        ? "bg-forest-900 text-white font-medium"
                        : "bg-sage-50 hover:bg-sage-100 text-charcoal-800"
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate">
                      <MessageSquare className={`w-3.5 h-3.5 shrink-0 ${isActive ? "text-signal" : "text-charcoal-400"}`} />
                      <span className="truncate">{s.title || "New Conversation"}</span>
                    </div>
                    <button
                      onClick={(e) => handleDeleteSession(s.id, e)}
                      className={`opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-white/20 transition-opacity ${
                        isActive ? "text-white" : "text-charcoal-500 hover:text-red-600"
                      }`}
                      title="Delete chat"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                );
              })}
            </div>
          </DataCard>

          {/* Prompt Starters Card */}
          <DataCard className="space-y-4">
            <div className="space-y-2">
              <h3 className="text-xs font-display font-bold uppercase tracking-wider text-charcoal-500">
                Verified Circular Topics
              </h3>
              {/* Category Filter Pills */}
              <div className="flex flex-wrap gap-1">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategoryFilter(cat)}
                    className={`px-2 py-0.5 rounded text-[11px] font-medium transition-colors ${
                      activeCategoryFilter === cat
                        ? "bg-forest-700 text-white font-bold"
                        : "bg-sage-100 text-charcoal-700 hover:bg-sage-200"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 max-h-[360px] overflow-y-auto pr-1">
              {filteredPrompts.map((p, idx) => (
                <div
                  key={idx}
                  onClick={() => handleSendMessage(p.query)}
                  className="p-3 rounded-lg border border-sage-200 bg-white hover:border-forest-600 hover:shadow-xs transition-all cursor-pointer group"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[11px] font-bold text-forest-800 font-display">
                      {p.title}
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 text-charcoal-400 group-hover:text-forest-700 group-hover:translate-x-0.5 transition-all shrink-0 mt-0.5" />
                  </div>
                  <p className="text-[11px] text-charcoal-600 line-clamp-2 mt-1">
                    {p.query}
                  </p>
                </div>
              ))}
            </div>
          </DataCard>

          {/* Trust Guarantees */}
          <div className="p-4 rounded-xl border border-sage-300 bg-sage-50/60 space-y-2 text-xs text-charcoal-700">
            <div className="flex items-center gap-2 font-display font-bold text-charcoal-900">
              <ShieldCheck className="w-4 h-4 text-forest-700" />
              <span>Strict Transparency Rules</span>
            </div>
            <p className="text-[11px] text-charcoal-600 leading-relaxed">
              EcoGuide never outputs simulated or fabricated environmental statistics. All valuation algorithms operate in demonstration mode with explicit logging.
            </p>
          </div>
        </div>

        {/* Right Main Column: Chat Thread & Input */}
        <div className="lg:col-span-8 flex flex-col h-[750px] bg-white rounded-2xl border border-sage-300 shadow-xs overflow-hidden">
          {/* Active Chat Header */}
          <div className="px-6 py-4 bg-forest-900 text-white flex items-center justify-between border-b border-forest-800 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-forest-800 border border-forest-700 flex items-center justify-center text-signal">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-sm font-display font-bold tracking-tight text-white flex items-center gap-2">
                  <span>{activeSession?.title || "New Conversation"}</span>
                </h2>
                <div className="flex items-center gap-2 text-[11px] text-sage-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>EcoGuide v1.0 &bull; Circular Electronics Model</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleNewConversation}
                className="text-sage-300 hover:text-white hover:bg-forest-800 text-xs"
                leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
              >
                Reset
              </Button>
            </div>
          </div>

          {/* Conversation Stream Scroll Area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-offwhite/30 text-xs">
            {activeSession?.messages?.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === "user" ? "items-end" : "items-start"
                } space-y-1.5`}
              >
                <div className="flex items-center gap-2 text-[10px] text-charcoal-600 px-1 font-mono">
                  <span>{msg.role === "user" ? "You" : "EcoGuide"}</span>
                  <span>&bull;</span>
                  <span>{new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>

                <div
                  className={`max-w-[85%] rounded-2xl p-5 ${
                    msg.role === "user"
                      ? "bg-forest-700 text-white rounded-br-xs shadow-sm text-xs leading-relaxed"
                      : "bg-white text-charcoal-900 border border-sage-200 rounded-bl-xs shadow-xs"
                  }`}
                >
                  {msg.role === "assistant" ? (
                    <div>
                      {msg.content ? (
                        <MarkdownContent content={msg.content} />
                      ) : (
                        <div className="flex items-center gap-3 py-2 text-charcoal-500">
                          <Loader2 className="w-4 h-4 animate-spin text-forest-700" />
                          <span className="text-xs font-medium">EcoGuide is analyzing circular parameters...</span>
                        </div>
                      )}

                      {/* Contextual Action Button */}
                      {msg.suggested_action && (
                        <div className="mt-4 pt-3 border-t border-sage-200">
                          <Link
                            href={msg.suggested_action.href}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-forest-700 text-white text-xs font-display font-medium hover:bg-forest-800 transition-colors shadow-xs"
                          >
                            <span>{msg.suggested_action.label}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      )}
                    </div>
                  ) : (
                    <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                  )}
                </div>

                {/* Assistant footer actions */}
                {msg.role === "assistant" && msg.content && (
                  <div className="flex items-center gap-3 px-1 text-[11px] text-charcoal-600">
                    <button
                      onClick={() => handleCopy(msg.id, msg.content)}
                      className="hover:text-forest-700 flex items-center gap-1.5 transition-colors"
                    >
                      {copiedId === msg.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-700 font-medium">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Response</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Interactive Input Form */}
          <div className="p-4 bg-white border-t border-sage-200 shrink-0">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="space-y-3"
            >
              <div className="relative">
                <textarea
                  ref={textareaRef}
                  rows={2}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                  placeholder="Ask EcoGuide anything about e-waste disposal, data wiping, or ReLoop pathways (Press Enter to send)..."
                  disabled={isStreaming}
                  className="w-full px-4 py-3 text-xs sm:text-sm rounded-xl border border-sage-300 bg-white placeholder:text-charcoal-500 focus:outline-none focus:ring-1 focus:ring-forest-700 focus:border-forest-700 transition-colors resize-none pr-14"
                />

                <div className="absolute right-3 bottom-3 flex items-center gap-2">
                  {isStreaming ? (
                    <Button
                      type="button"
                      size="sm"
                      variant="danger"
                      onClick={handleStop}
                      className="h-8 px-3"
                      leftIcon={<StopCircle className="w-3.5 h-3.5" />}
                    >
                      Stop
                    </Button>
                  ) : (
                    <Button
                      type="submit"
                      size="sm"
                      variant="primary"
                      disabled={!input.trim()}
                      className="h-8 px-3"
                      leftIcon={<Send className="w-3.5 h-3.5" />}
                    >
                      Send
                    </Button>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] text-charcoal-600 px-1">
                <span>Certified e-waste guidance strictly compliant with NIST SP 800-88 &amp; CPCB 2022 guidelines.</span>
                <span>{input.length}/2,000</span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function EcoGuidePage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-3">
          <Loader2 className="w-8 h-8 animate-spin mx-auto text-forest-700" />
          <p className="text-sm text-charcoal-600">Loading EcoGuide console...</p>
        </div>
      }
    >
      <EcoGuidePageContent />
    </Suspense>
  );
}
