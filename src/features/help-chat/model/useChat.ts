"use client";

import { useEffect, useRef, useState } from "react";
import { useMovesStore } from "@/entities/move";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
}
export type ChatState = ReturnType<typeof useChat>;

const MAX_HISTORY = 20;
const SERVER_ERROR = "Something went wrong. Try again later";

class ChatError extends Error {}

export function useChat() {
  const moves = useMovesStore((state) => state.moves);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState(SERVER_ERROR);
  const controllerRef = useRef<AbortController | null>(null);

  useEffect(() => () => controllerRef.current?.abort(), []);

  const send = async (text: string, base: ChatMessage[]) => {
    const userMessage: ChatMessage = { id: crypto.randomUUID(), role: "user", text };
    const replyId = crypto.randomUUID();

    const history = [...base, userMessage].filter((message) => message.text).slice(-MAX_HISTORY);
    while (history[0].role === "assistant") history.shift();

    setMessages([...base, userMessage, { id: replyId, role: "assistant", text: "" }]);
    setStatus("loading");

    const controller = new AbortController();
    controllerRef.current = controller;

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          moves: moves.map((move) => move.title),
          messages: history.map(({ role, text }) => ({ role, text }))
        }),
        signal: controller.signal
      });

      if (response.status === 429) {
        throw new ChatError("Too many questions. Please wait a minute");
      }
      if (!response.ok || !response.body) throw new ChatError(SERVER_ERROR);

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let received = false;

      let chunk = await reader.read();
      while (!chunk.done) {
        const piece = decoder.decode(chunk.value, { stream: true });
        if (piece) {
          received = true;
          setMessages((prev) =>
            prev.map((m) => (m.id === replyId ? { ...m, text: m.text + piece } : m))
          );
        }
        chunk = await reader.read();
      }

      if (!received) throw new ChatError(SERVER_ERROR);
      setStatus("idle");
    } catch (err) {
      if (controller.signal.aborted) return;
      setMessages((prev) => prev.filter((m) => m.id !== replyId || m.text));
      setErrorMessage(err instanceof ChatError ? err.message : SERVER_ERROR);
      setStatus("error");
    }
  };

  const retry = () => {
    const last = messages.at(-1);
    if (last?.role === "user") send(last.text, messages.slice(0, -1));
  };

  return { messages, status, errorMessage, send, retry };
}
