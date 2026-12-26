"use server";

import { GoogleGenAI } from "@google/genai";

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
    });

    const response = interaction.output_text?.trim();
    if (!response) {
        throw new Error("The AI service returned an empty response.");
    }

    return response;
}