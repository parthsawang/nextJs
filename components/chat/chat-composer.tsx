"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import ChatIcon from "./chat-icon";
import styles from "./chat-page.module.css";

type ChatComposerProps = {
  isResponding: boolean;
  onSend: (message: string) => void;
};

export default function ChatComposer({ isResponding, onSend }: ChatComposerProps) {
  const [value, setValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const canSend = value.trim().length > 0 && !isResponding;

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(textarea.scrollHeight, 180)}px`;
  }, [value]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = value.trim();
    if (!message || isResponding) return;
    onSend(message);
    setValue("");
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    }
  }

  return (
    <form className={styles.composerForm} onSubmit={handleSubmit}>
      <div className={styles.composerBox}>
        <textarea
          aria-label="Message"
          autoComplete="off"
          maxLength={4000}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask anything..."
          ref={textareaRef}
          rows={1}
          value={value}
        />
        <div className={styles.composerControls}>
          <span className={styles.composerHint}>{isResponding ? "Preparing a mock response..." : "Enter to send · Shift + Enter for a new line"}</span>
          <button
            aria-label="Send message"
            className={styles.sendButton}
            disabled={!canSend}
            type="submit"
          >
            <ChatIcon name="send" />
          </button>
        </div>
      </div>
    </form>
  );
}
