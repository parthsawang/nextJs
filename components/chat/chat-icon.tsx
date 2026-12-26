type ChatIconName = "brand" | "plus" | "send" | "sparkles" | "message";

export default function ChatIcon({ name }: { name: ChatIconName }) {
  if (name === "plus") {
    return (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  if (name === "send") {
    return (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="m3.3 9.2 13.1-5-4.9 13.1-2.2-5.8-6-2.3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="m9.3 11.5 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (name === "message") {
    return (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M17 9.6a6.8 6.8 0 0 1-7.1 6.6 7.7 7.7 0 0 1-3-.6L3 17l1.3-3.1a6.3 6.3 0 0 1-1.5-4.1A6.8 6.8 0 0 1 10 3.2a6.8 6.8 0 0 1 7 6.4Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M6.7 9.8h.1m3.2 0h.1m3.2 0h.1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  if (name === "sparkles") {
    return (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="m10 2 1.6 6.2L18 10l-6.4 1.8L10 18l-1.7-6.2L2 10l6.3-1.8L10 2Z" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" />
        <path d="m16 2 .7 1.8 1.8.7-1.8.7L16 7l-.7-1.8-1.8-.7 1.8-.7L16 2Z" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M3 5.2A2.2 2.2 0 0 1 5.2 3h9.6A2.2 2.2 0 0 1 17 5.2v6.2a2.2 2.2 0 0 1-2.2 2.2H8l-4.5 3v-5A2.2 2.2 0 0 1 3 10V5.2Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}
