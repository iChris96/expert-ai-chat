import { getExpertById } from "@/lib/experts";
 import { ChatInterface } from "@/components/chat-interface";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ id: string }>; // In Next.js 16, params is a Promise
}

export default async function ChatPage({ params }: PageProps) {
  const { id } = await params;

  const expert = getExpertById(id);

  if (!expert) {
    notFound();
  }

   return <ChatInterface expert={expert} />;
}