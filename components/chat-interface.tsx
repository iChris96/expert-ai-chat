"use client";

import { UIMessage, useChat } from "@ai-sdk/react";
import { Expert } from "@/lib/experts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send } from "lucide-react";
import React from "react";
import MessageList from "./message-list";
import { useUserContextStore } from "@/lib/store/user-context-store";
import { AVAILABLE_MODELS } from "@/lib/models";

interface ChatInterfaceProps {
  expert: Expert;
}

export function ChatInterface({ expert }: ChatInterfaceProps) {
  const [input, setInput] = React.useState<string>("");
  const getUserContext = useUserContextStore((state) => state.getUserContext);
  const getSelectedModel = useUserContextStore(
    (state) => state.getSelectedModel
  );
  const selectedModel = useUserContextStore((state) => state.selectedModel);
  const selectedModelDisplayName =
    AVAILABLE_MODELS[selectedModel]?.displayName || selectedModel;

  const { messages, sendMessage, status } = useChat();
  const isWaitingForResponse = status === "submitted";
  const isStreaming = status === "streaming";
  const isLoading = isWaitingForResponse || isStreaming;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const userContext = getUserContext();
    const model = getSelectedModel();
    sendMessage(
      { role: "user", parts: [{ type: "text", text: input }] },
      { body: { expertId: expert.id, userContext, model } }
    );
    setInput("");
  };

  return (
    <div className="flex flex-col h-full bg-emerald-50 dark:bg-emerald-950">
      <MessageList messages={messages} expert={expert} />
      <div className="p-4 border-t bg-background">
        <form
          onSubmit={handleSubmit}
          className="flex gap-2 max-w-3xl mx-auto items-center"
        >
          <Input
            value={input}
            onChange={handleInputChange}
            placeholder={`Type your message here...`}
            className="flex-1"
            disabled={isLoading}
          />
          <Button
            type="submit"
            size="icon"
            disabled={isLoading || !input.trim()}
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>
        <p className="text-xs text-muted-foreground text-center mt-2 max-w-3xl mx-auto">
          Using: {selectedModelDisplayName}
        </p>
      </div>
    </div>
  );
}
