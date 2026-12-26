import type { ChatMessage } from "@/lib/chat/mock-assistant";
import ChatIcon from "./chat-icon";
import styles from "./chat-page.module.css";

const suggestedPrompts = [
  "Analyze today's market trends.",
  "Explain NVIDIA stock fundamentals.",
  "Compare Apple and Microsoft stocks.",
  "Explain technical indicators.",
  "Portfolio diversification.",
];

type ChatConversationProps = {
  messages: ChatMessage[];
  isResponding: boolean;
  onPromptSelect: (prompt: string) => void;
  bottomRef: React.RefObject<HTMLDivElement | null>;
};

export default function ChatConversation({
  messages,
  isResponding,
  onPromptSelect,
  bottomRef,
}: ChatConversationProps) {
  if (messages.length === 0) {
    return (
      <div className={styles.welcome}>
        <span className={styles.welcomeIcon}><ChatIcon name="sparkles" /></span>
        <h1>How can I help you today?</h1>
        <p>Your market research companion for clearer questions and better-informed decisions.</p>
        <div className={styles.promptGrid} aria-label="Suggested prompts">
          {suggestedPrompts.map((prompt) => (
            <button
              className={styles.promptChip}
              key={prompt}
              type="button"
              onClick={() => onPromptSelect(prompt)}
              disabled={isResponding}
            >
              <span>{prompt}</span>
            </button>
          ))}
        </div>
        <p className={styles.dataNotice}>Demo only — no live market or portfolio data is connected.</p>
      </div>
    );
  }

  return (
    <div className={styles.messageList} aria-label="Conversation">
      {messages.map((message) => (
        <article
          className={message.role === "user" ? styles.userMessage : styles.assistantMessage}
          key={message.id}
        >
          {message.role === "assistant" && (
            <span className={styles.messageAvatar}><ChatIcon name="sparkles" /></span>
          )}
          <div className={styles.messageContent}>
            {message.role === "assistant" && <p className={styles.messageLabel}>MARKET DESK <span>MOCK RESPONSE</span></p>}
            <p className={styles.messageText}>{message.content}</p>
          </div>
        </article>
      ))}
      {isResponding && (
        <div className={styles.assistantMessage} role="status" aria-label="Preparing a mock response">
          <span className={styles.messageAvatar}><ChatIcon name="sparkles" /></span>
          <div className={styles.thinking}>
            <span /><span /><span />
            <span className={styles.thinkingLabel}>Preparing a demo response</span>
          </div>
        </div>
      )}
      <div ref={bottomRef} />
    </div>
  );
}
