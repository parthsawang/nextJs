export type ChatMessage = {
  id: number;
  role: "user" | "assistant";
  content: string;
};

export function getMockAssistantResponse(question: string) {
  return `Mock response: this demo is not connected to an AI service, live market data, or a portfolio. Your message stays in this browser session. Connect a secure server-side AI endpoint to answer “${question}” with grounded information.`;
}
