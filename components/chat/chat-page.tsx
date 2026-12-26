"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { getMockAssistantResponse, type ChatMessage } from "@/lib/chat/mock-assistant";
import ChatComposer from "./chat-composer";
import ChatConversation from "./chat-conversation";
import ChatIcon from "./chat-icon";
import styles from "./chat-page.module.css";

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isResponding, setIsResponding] = useState(false);
  const nextId = useRef(0);
  const responseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messages.length > 0 || isResponding) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, [messages, isResponding]);

  useEffect(() => {
    return () => {
      if (responseTimer.current) clearTimeout(responseTimer.current);
    };
  }, []);

  const startNewChat = useCallback(() => {
    if (responseTimer.current) clearTimeout(responseTimer.current);
    responseTimer.current = null;
    setIsResponding(false);
    setMessages([]);
  }, []);

  const sendMessage = useCallback((content: string) => {
    const message = content.trim();
    if (!message || isResponding) return;

    const userMessage: ChatMessage = { id: nextId.current++, role: "user", content: message };
    setMessages((current) => [...current, userMessage]);
    setIsResponding(true);
    responseTimer.current = setTimeout(() => {
      const assistantMessage: ChatMessage = {
        id: nextId.current++,
        role: "assistant",
        content: getMockAssistantResponse(message),
      };
      setMessages((current) => [...current, assistantMessage]);
      setIsResponding(false);
      responseTimer.current = null;
    }, 650);
  }, [isResponding]);

  return (
    <div className={styles.chatPage}>
      <aside className={styles.sidebar} aria-label="Chat sidebar">
        <Link className={styles.brand} href="/" aria-label="Market Desk home">
          <span className={styles.brandMark}><ChatIcon name="brand" /></span>
          <span>market<span>desk</span></span>
        </Link>

        <button className={styles.newChatButton} type="button" onClick={startNewChat}>
          <ChatIcon name="plus" />
          <span>New chat</span>
        </button>

        <div className={styles.sidebarSection}>
          <p className={styles.sidebarLabel}>WORKSPACE</p>
          <div className={styles.activeNavItem} aria-current="page">
            <ChatIcon name="message" />
            <span>Market assistant</span>
            <i />
          </div>
        </div>

        <div className={styles.sidebarStatus}>
          <span className={styles.statusDot} />
          <div><strong>Demo mode</strong><span>No accounts or live data connected</span></div>
        </div>
      </aside>

      <main className={styles.chatMain}>
        <header className={styles.topbar}>
          <div className={styles.pageTitle}>
            <span className={styles.mobileBrandMark}><ChatIcon name="brand" /></span>
            <span><small>MARKET DESK</small><strong>AI assistant</strong></span>
          </div>
          <div className={styles.topbarActions}>
            <span className={styles.demoBadge}><i /> MOCK AI</span>
            <button className={styles.mobileNewChat} type="button" onClick={startNewChat} aria-label="Start a new chat">
              <ChatIcon name="plus" />
            </button>
          </div>
        </header>

        <section className={styles.conversationViewport} aria-label="AI chat">
          <div className={`${styles.conversationContent} ${messages.length > 0 ? styles.hasMessages : ""}`}>
            <ChatConversation
              bottomRef={bottomRef}
              isResponding={isResponding}
              messages={messages}
              onPromptSelect={sendMessage}
            />
          </div>
        </section>

        <footer className={styles.composerArea}>
          <ChatComposer isResponding={isResponding} onSend={sendMessage} />
          <p className={styles.disclaimer}>
            Demo only. No live market or portfolio data is available. Not financial advice.
          </p>
        </footer>
      </main>
    </div>
  );
}
