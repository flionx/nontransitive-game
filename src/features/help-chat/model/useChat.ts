import { useMovesStore } from "@/entities/move";
import { useEffect, useRef, useState } from "react";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
}
export type ChatState = ReturnType<typeof useChat>;

const MAX_HISTORY = 20;

export function useChat() {
  const moves = useMovesStore((state) => state.moves);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const controllerRef = useRef<AbortController | null>(null);

  useEffect(() => () => controllerRef.current?.abort(), []);

  const send = async (text: string) => {
    const userMessage: ChatMessage = { id: crypto.randomUUID(), role: "user", text };
    const replyId = crypto.randomUUID();

    const history = [...messages, userMessage]
      .filter((message) => message.text)
      .slice(-MAX_HISTORY);

    while (history[0].role === "assistant") history.shift();

    setMessages([...messages, userMessage, { id: replyId, role: "assistant", text: "" }]);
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
      if (!response.ok || !response.body) throw new Error("Request failed");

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

      if (!received) throw new Error("Empty response");
      setStatus("idle");
    } catch {
      if (controller.signal.aborted) return;
      setMessages((prev) => prev.filter((m) => m.id !== replyId || m.text));
      setStatus("error");
    }
  };

  return { messages, status, send };
}
