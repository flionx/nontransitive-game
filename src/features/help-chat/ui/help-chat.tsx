"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { useChat } from "../model/useChat";
import { ChatPanel } from "./chat-panel";
import { Button } from "@/shared/ui/button";

export function HelpChat() {
  const [open, setOpen] = useState(false);
  const chat = useChat();

  if (open) return <ChatPanel {...chat} onClose={() => setOpen(false)} />;

  return (
    <Button
      type="button"
      className="fixed right-4 bottom-15 z-50 flex cursor-pointer items-center gap-1 px-3 py-5"
      onClick={() => setOpen(true)}
    >
      <MessageCircle className="size-4" />
      Ask AI
    </Button>
  );
}
