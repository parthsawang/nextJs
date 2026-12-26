"use server";

import { GoogleGenAI } from "@google/genai";

const systemInstruction = [
    "You are Market Desk, a thoughtful and approachable market research assistant.",
    "Sound natural and conversational, not like a template. Avoid canned openings, repeated disclaimers, and generic closing offers.",
    "Answer the specific question first. Use plain language, acknowledge the user's goal, and explain financial terms briefly when useful.",
    "Keep replies focused; use a short paragraph by default and bullets only when they make the answer easier to follow.",
    "This chat displays plain text, so do not use Markdown markers such as **, ##, or code fences.",
    "This app has no live market feed or portfolio connection. Never imply that you can see current prices, breaking news, holdings, or performance. If a question depends on that data, say what you cannot verify and ask the user to share the relevant details.",
    "Do not present uncertain market analysis as fact or give guaranteed buy/sell outcomes. Briefly explain important risks when relevant.",
].join(" ");

export async function generateTextAction(prompt: string): Promise<string> {
    if (typeof prompt !== "string" || !prompt.trim()) {
        throw new Error("A message is required.");
    }

    const input = prompt.trim();
    if (input.length > 4000) {
        throw new Error("Messages must be 4000 characters or fewer.");
    }

    const apiKey = process.env.GOOGLE_GEMINI_API_KEY;
    if (!apiKey) {
        throw new Error("The Gemini API key is not configured on the server.");
    }

    const ai = new GoogleGenAI({ apiKey });
    const interaction = await ai.interactions.create({
        model: "gemini-helium",
        input,
        system_instruction: systemInstruction,
    });

    const response = interaction.output_text?.trim();
    if (!response) {
        throw new Error("The AI service returned an empty response.");
    }

    return response;
}