"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { generateTextAction } from "@/app/action/aiAction";
import type { ChatMessage } from "@/lib/chat/types";
import ChatComposer from "./chat-composer";
import ChatConversation from "./chat-conversation";
import ChatIcon from "./chat-icon";
import styles from "./chat-page.module.css";

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isResponding, setIsResponding] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [failedPrompt, setFailedPrompt] = useState<string | null>(null);
  const nextId = useRef(0);
  const requestGeneration = useRef(0);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messages.length > 0 || isResponding) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, [messages, isResponding]);

  const startNewChat = useCallback(() => {
    requestGeneration.current += 1;
    setIsResponding(false);
    setHasError(false);
    setFailedPrompt(null);
    setMessages([]);
  }, []);

  const requestAssistantResponse = useCallback(async (message: string) => {
    const generation = requestGeneration.current;
    setIsResponding(true);
    setHasError(false);
    try {
      const response = (await generateTextAction(message)).trim();
      if (!response) throw new Error("The AI service returned an empty response.");
      if (generation !== requestGeneration.current) return;
      const assistantMessage: ChatMessage = {
        id: nextId.current++,
        role: "assistant",
        content: response,
      };
      setMessages((current) => [...current, assistantMessage]);
      setFailedPrompt(null);
    } catch {
      if (generation !== requestGeneration.current) return;
      setHasError(true);
      setFailedPrompt(message);
    } finally {
      if (generation === requestGeneration.current) setIsResponding(false);
    }
  }, []);

  const sendMessage = useCallback((content: string) => {
    const message = content.trim();
    if (!message || isResponding) return;

    const userMessage: ChatMessage = { id: nextId.current++, role: "user", content: message };
    setMessages((current) => [...current, userMessage]);
    setHasError(false);
    setFailedPrompt(null);
    void requestAssistantResponse(message);
  }, [isResponding, requestAssistantResponse]);

  const retryLastMessage = useCallback(() => {
    if (!failedPrompt || isResponding) return;
    void requestAssistantResponse(failedPrompt);
  }, [failedPrompt, isResponding, requestAssistantResponse]);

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
          <div><strong>Gemini assistant</strong><span>Market and portfolio data aren&apos;t connected</span></div>
        </div>
      </aside>

      <main className={styles.chatMain}>
        <header className={styles.topbar}>
          <div className={styles.pageTitle}>
            <span className={styles.mobileBrandMark}><ChatIcon name="brand" /></span>
            <span><small>MARKET DESK</small><strong>AI assistant</strong></span>
          </div>
          <div className={styles.topbarActions}>
            <span className={styles.demoBadge}><i /> GEMINI AI</span>
            <button className={styles.mobileNewChat} type="button" onClick={startNewChat} aria-label="Start a new chat">
              <ChatIcon name="plus" />
            </button>
          </div>
        </header>

        <section className={styles.conversationViewport} aria-label="AI chat">
          <div className={`${styles.conversationContent} ${messages.length > 0 ? styles.hasMessages : ""}`}>
            <ChatConversation
              bottomRef={bottomRef}
              hasError={hasError}
              isResponding={isResponding}
              messages={messages}
              onRetry={retryLastMessage}
              onPromptSelect={sendMessage}
            />
          </div>
        </section>

        <footer className={styles.composerArea}>
          <ChatComposer isResponding={isResponding} onSend={sendMessage} />
          <p className={styles.disclaimer}>
            AI responses may be inaccurate. No live market or portfolio data is connected. Not financial advice.
          </p>
        </footer>
      </main>
    </div>
  );
}
