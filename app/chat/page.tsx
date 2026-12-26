import type { Metadata } from "next";
import ChatPage from "@/components/chat/chat-page";

export const metadata: Metadata = {
  title: "Market Desk — AI Chat",
  description: "A private, local demo of the Market Desk AI chat experience.",
};

export default function Page() {
  return <ChatPage />;
}
