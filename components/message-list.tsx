import ReactMarkdown from "react-markdown";
import remarkBreaks from "remark-breaks";
import { ScrollArea } from "@/components/ui/scroll-area";
import { UIMessage } from "@ai-sdk/react";
import { Expert } from "@/lib/experts";
import { User } from "lucide-react";

interface MessageListProps {
  messages: UIMessage[];
  expert: Expert;
}

export function MessageList({ messages, expert }: MessageListProps) {
  return (
    <ScrollArea className="flex-1 p-4">
      <div className="flex flex-col gap-4 max-w-3xl mx-auto">
        {/* welcome message (hardcoded visually) */}
        {messages.length === 0 && (
          <MessageListEmpty>
            <p>Start talking with {expert.name}...</p>
          </MessageListEmpty>
        )}

        {/* messages */}
        {messages.map((message) => (
          <MessageListItem key={message.id} message={message} expert={expert} />
        ))}
        <div />
      </div>
    </ScrollArea>
  );
}

export default MessageList;

function MessageListItem({
  message,
  expert,
}: {
  message: UIMessage;
  expert: Expert;
}) {
  return (
    <div
      className={`flex gap-3 ${
        message.role === "user" ? "flex-row-reverse" : "flex-row"
      }`}
    >
      <span className="h-8 w-8 flex items-center justify-center">
        {message.role === "user" ? (
          <User className="h-4 w-4" />
        ) : (
          <span className="bg-primary/10 text-xl">{expert.avatar}</span>
        )}
      </span>
      <div className="rounded-lg p-3 text-sm max-w-[80%] shadow-sm border">
        {message.parts.map((part, idx) => {
          const key = `${message.id}-part-${idx}`;

          switch (part.type) {
            case "text":
              return (
                <ReactMarkdown key={key} remarkPlugins={[remarkBreaks]}>
                  {part.text}
                </ReactMarkdown>
              );
            case "reasoning":
              return (
                <div key={key} className="flex items-center gap-2 my-2">
                  <span className="px-2 py-0.5 rounded bg-accent text-accent-foreground text-xs font-medium">
                    Reasoning
                  </span>
                  <span className="italic text-muted-foreground">
                    {part.text}
                  </span>
                </div>
              );
            default:
              return null;
          }
        })}
      </div>
    </div>
  );
}

function MessageListEmpty({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-center text-muted-foreground mt-10">{children}</div>
  );
}
