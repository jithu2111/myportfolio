import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { SYSTEM_INSTRUCTION } from '../constants';

// Initialize the client
const ai = new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_API_KEY });

export const streamGeminiResponse = async (
  history: { role: string; parts: { text: string }[] }[],
  userMessage: string
): Promise<AsyncGenerator<string, void, unknown>> => {

  try {
    const model = 'gemini-2.5-flash';

    // Convert simplified history to Gemini format if needed,
    // but for simple chat generation, we can use the chat API
    const chat = ai.chats.create({
      model: model,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
      history: history.map(h => ({
        role: h.role,
        parts: h.parts
      }))
    });

    const resultStream = await chat.sendMessageStream({
        message: userMessage
    });

    // Create a generator to yield text chunks
    async function* generator() {
      for await (const chunk of resultStream) {
        const responseChunk = chunk as GenerateContentResponse;
        if (responseChunk.text) {
            yield responseChunk.text;
        }
      }
    }

    return generator();

  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    throw error;
  }
};