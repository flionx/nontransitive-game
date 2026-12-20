"use client";

import { SubmitEventHandler, useEffect, useRef, useState } from "react";
import { cn } from "cn";
import { RotateCw, Send, X } from "lucide-react";
import { useMovesStore } from "@/entities/move";
import { ChatState } from "../model/useChat";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";

type ChatPanelProps = ChatState & { onClose: () => void };

export function ChatPanel({
  messages,
  status,
  errorMessage,
  send,
  retry,
  onClose
}: ChatPanelProps) {
  const moves = useMovesStore((s) => s.moves);
  const [text, setText] = useState("");
  const endRef = useRef<HTMLDivElement>(null);
  const loading = status === "loading";

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const suggestions = [
    `What beats ${moves[0].title}?`,
    `Does ${moves[1].title} beats ${moves[0].title}?`,
    `What is the best strategy?`
  ];

  const submit: SubmitEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();
    const value = text.trim();
    if (!value || loading) return;
    setText("");
    send(value, messages);
  };

  return (
    <section className="bg-popover fixed inset-0 z-50 flex flex-col sm:inset-auto sm:right-4 sm:bottom-4 sm:h-130 sm:w-96 sm:rounded-2xl sm:border sm:shadow-2xl">
      <header className="flex items-center justify-between border-b p-3">
        <h2 className="font-display text-sm">Ask AI</h2>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X />
        </Button>
      </header>

      <div className="scrollbar-thumb-accent flex-1 scrollbar-track-transparent space-y-3 overflow-y-auto p-3">
        {messages.length === 0 && (
          <div className="flex h-full flex-col justify-end gap-2">
            <p className="text-muted-foreground text-sm">
              Ask me about the rules or the best strategy
            </p>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((suggestion) => (
                <Button
                  key={suggestion}
                  size="sm"
                  variant="secondary"
                  disabled={loading}
                  onClick={() => send(suggestion, messages)}
                >
                  {suggestion}
                </Button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m) => (
          <div
            key={m.id}
            className={cn(
              "max-w-[85%] rounded-2xl px-3 py-2 text-sm whitespace-pre-wrap",
              m.role === "user"
                ? "bg-primary text-primary-foreground ml-auto rounded-br-xs"
                : "bg-accent rounded-bl-xs"
            )}
          >
            {m.text || <span className="animate-pulse">...</span>}
          </div>
        ))}

        {status === "error" && (
          <div className="text-destructive flex flex-wrap items-center gap-2 text-sm">
            <span>{errorMessage}</span>
            {messages.at(-1)?.role === "user" && (
              <Button size="icon" variant="secondary" onClick={retry}>
                <RotateCw />
              </Button>
            )}
          </div>
        )}
        <div ref={endRef} />
      </div>

      <form onSubmit={submit} className="flex gap-2 p-3">
        <Input
          value={text}
          maxLength={500}
          placeholder="Ask about the rules"
          onChange={(e) => setText(e.target.value)}
        />
        <Button type="submit" size="icon" disabled={!text.trim() || loading}>
          <Send />
        </Button>
      </form>
    </section>
  );
}
