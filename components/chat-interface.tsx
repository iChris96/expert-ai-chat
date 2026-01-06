"use client";

// import { useChat } from "@ai-sdk/react";
import { Expert } from "@/lib/experts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send, User } from "lucide-react";
import React from "react";
    
interface ChatInterfaceProps {
  expert: Expert;
}

export function ChatInterface({ expert }: ChatInterfaceProps) {

const [input, setInput] = React.useState<string>("");
const [messages, setMessages] = React.useState<{id: string, role: string, content: string}[]>([
    {id: "user", role: "user", content: "Hola, ¿en qué puedo ayudarte?"},
    {id: "expert", role: "assistant", content: "Hola, ¿en qué puedo ayudarte?"},
]);
const [isLoading, setIsLoading] = React.useState<boolean>(false);

const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
};

const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
};



  return (
    <div className="flex flex-col h-full bg-background">

      {/* messages area */}
      <ScrollArea className="flex-1 p-4">
        <div className="flex flex-col gap-4 max-w-3xl mx-auto">
          {/* welcome message (hardcoded visually) */}
          {messages.length === 0 && (
            <div className="text-center text-muted-foreground mt-10">
              <p>Start talking with {expert.name}...</p>
            </div>
          )}

          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex gap-3 ${
                m.role === "user" ? "flex-row-reverse" : "flex-row"
              }`}
            >
              {/* avatar */}
              <span className="h-8 w-8">
                {m.role === "user" ? (
                 <User className="h-4 w-4" />
                ) : (
                  <span className="bg-primary/10 text-xl">{expert.avatar}</span>
                )}
              </span>

              {/* message bubble */}
              <div
                className={`rounded-lg p-3 text-sm max-w-[80%] ${
                  m.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-foreground"
                }`}
              >
                {m.content}
              </div>
            </div>
          ))}
          
          {/* invisible element for the scroll */}
          <div />
        </div>
      </ScrollArea>

      {/* input area */}
      <div className="p-4 border-t bg-background">
        <form
          onSubmit={handleSubmit}
          className="flex gap-2 max-w-3xl mx-auto items-center"
        >
          <Input
            value={input}
            onChange={handleInputChange}
            placeholder={`Pregúntale a ${expert.name}...`}
            className="flex-1"
            disabled={isLoading}
          />
          <Button type="submit" size="icon" disabled={isLoading || !input.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}