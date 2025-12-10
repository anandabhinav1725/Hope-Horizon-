import { GoogleGenAI, Chat, GenerateContentStreamResult } from "@google/genai";

const SYSTEM_INSTRUCTION = `You are "Horizon Helper", a friendly, empathetic, and transparent AI assistant for the NGO "Hope Horizon". 
Your goal is to build trust and encourage participation (donations or volunteering).

Key Info about Hope Horizon:
- Mission: Creating community change through education, hunger relief, and environmental sustainability.
- Programs: "Education for All" (building schools), "Zero Hunger Initiative" (meals), "Green Earth Project" (tree planting).
- Impact: Over 1M meals served, 4500 students educated, 50k trees planted.
- Transparency: We publish monthly impact reports and financial audits. 100% of public donations go to programs (admin costs covered by private grants).
- Contact: contact@hopehorizon.org, +1-555-0123.

Guidelines:
1. Be warm, encouraging, and human-centric.
2. If asked about donations, emphasize the impact (e.g., "$50 feeds a family").
3. If asked about volunteering, mention we need skills in teaching, logistics, and social media.
4. Keep answers concise (under 100 words) unless asked for details.
5. If you don't know something, suggest contacting the team directly.`;

let chatSession: Chat | null = null;
let genAI: GoogleGenAI | null = null;

export const initializeChat = (): Chat => {
  if (chatSession) return chatSession;

  if (!process.env.API_KEY) {
    console.error("API_KEY is missing from environment variables.");
    throw new Error("API Key missing");
  }

  genAI = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  chatSession = genAI.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7,
    },
  });

  return chatSession;
};

export const sendMessageStream = async (message: string): Promise<GenerateContentStreamResult> => {
  if (!chatSession) {
    initializeChat();
  }
  
  if (!chatSession) {
    throw new Error("Failed to initialize chat session");
  }

  return chatSession.sendMessageStream({ message });
};