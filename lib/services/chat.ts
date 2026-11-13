/**
 * ReLoop EcoGuide Client Chat Service
 * Handles session storage (local storage + optional Supabase sync)
 * and streaming communication with POST /api/chat.
 */

import { ChatMessage, ChatSession } from "@/types/database";

const CHAT_STORAGE_KEY = "reloop_ecoguide_sessions";

export function getLocalChatSessions(): ChatSession[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(CHAT_STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveLocalChatSessions(sessions: ChatSession[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(sessions));
  } catch (err) {
    console.error("Failed to save chat sessions to local storage", err);
  }
}

export function createNewChatSession(initialTitle = "New Conversation"): ChatSession {
  const newSession: ChatSession = {
    id: typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `sess_${Date.now()}`,
    title: initialTitle,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    messages: [
      {
        id: `msg_welcome_${Date.now()}`,
        session_id: "",
        role: "assistant",
        content: `Hello! I am **EcoGuide**, ReLoop's circular electronics assistant.

Ask me anything about safe e-waste disposal, lithium battery hazards, NIST 800-88 data wiping, or our three circular pathways (Refurbishment, Wholesale Bulk Lots, and Zero-Landfill Recycling).`,
        created_at: new Date().toISOString(),
      },
    ],
  };

  newSession.messages![0].session_id = newSession.id;

  const existing = getLocalChatSessions();
  saveLocalChatSessions([newSession, ...existing]);
  return newSession;
}

export function updateChatSession(updated: ChatSession): void {
  const existing = getLocalChatSessions();
  const idx = existing.findIndex((s) => s.id === updated.id);
  if (idx !== -1) {
    existing[idx] = updated;
  } else {
    existing.unshift(updated);
  }
  saveLocalChatSessions(existing);
}

export function deleteChatSession(sessionId: string): void {
  const existing = getLocalChatSessions();
  const filtered = existing.filter((s) => s.id !== sessionId);
  saveLocalChatSessions(filtered);
}

export interface StreamChatOptions {
  messages: { role: "user" | "assistant" | "system"; content: string }[];
  sessionId?: string;
  onChunk: (chunk: string) => void;
  onAction?: (action: { label: string; href: string; icon?: string }) => void;
  onComplete: (fullText: string) => void;
  onError: (error: Error) => void;
  abortSignal?: AbortSignal;
}

export async function sendChatMessageStream({
  messages,
  sessionId,
  onChunk,
  onAction,
  onComplete,
  onError,
  abortSignal,
}: StreamChatOptions): Promise<void> {
  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messages,
        sessionId,
      }),
      signal: abortSignal,
    });

    if (!res.ok) {
      const errorJson = await res.json().catch(() => ({}));
      throw new Error(errorJson.error || `Server responded with ${res.status}: ${res.statusText}`);
    }

    // Check if server sent a suggested action header
    const actionHeader = res.headers.get("X-Suggested-Action");
    if (actionHeader && onAction) {
      try {
        const parsedAction = JSON.parse(actionHeader);
        onAction(parsedAction);
      } catch {
        // ignore json parse error
      }
    }

    if (!res.body) {
      throw new Error("Response body is empty.");
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let accumulated = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value, { stream: true });
      accumulated += chunk;
      onChunk(chunk);
    }

    onComplete(accumulated);
  } catch (err: any) {
    if (err.name === "AbortError") {
      return;
    }
    onError(err);
  }
}

