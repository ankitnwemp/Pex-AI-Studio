import { GoogleGenAI } from "@google/genai";
import { SYSTEM_PROMPTS } from '../constants';

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    // Always use { apiKey: process.env.API_KEY } directly as per guidelines
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  async generateResearch(projectContext: string) {
    const response = await this.ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Project Details: ${projectContext}`,
      config: {
        systemInstruction: SYSTEM_PROMPTS.RESEARCH,
        temperature: 0.7,
      },
    });
    // response.text is a property, not a method
    return response.text;
  }

  async generateStoryline(context: string) {
     const response = await this.ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Context: ${context}`,
      config: {
        systemInstruction: SYSTEM_PROMPTS.STORYLINE,
      },
    });
    return response.text;
  }

  async chat(message: string, history: { role: 'user' | 'model', parts: { text: string }[] }[]) {
    const chat = this.ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: "You are PEx AI, helping a consultant refine a proposal storyline."
      }
    });

    // sendMessage handles the interaction with the selected model
    const response = await chat.sendMessage({ message });
    return response.text;
  }
}

export const gemini = new GeminiService();