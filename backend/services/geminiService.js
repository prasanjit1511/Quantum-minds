import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const genAI = process.env.GEMINI_API_KEY
  ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
  : null;

export const analyzeTranscriptWithGemini = async (text, sender = "Customer") => {
  if (!genAI) {
    return {
      sentiment: "Neutral",
      intent: "General Query",
      suggestedReply: "Thank you for reaching out. How can I assist you today?",
      riskScore: "Low",
    };
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const prompt = `Act as QPilot AI - an Agentic AI Customer Support Co-Pilot. Analyze this call audio/transcript segment (Sender: ${sender}): "${text}".
    
    Respond strictly in valid JSON format with no markdown wrappers:
    {
      "sentiment": "Positive" or "Neutral" or "Frustrated",
      "intent": "Short summary of customer intent",
      "suggestedReply": "A short, professional, highly relevant response for the agent to speak",
      "riskScore": "Low" or "High"
    }`;

    const result = await model.generateContent(prompt);
    const rawText = result.response.text();
    const cleanJson = rawText.replace(/```json|```/g, "").trim();

    return JSON.parse(cleanJson);
  } catch (error) {
    console.error("Gemini AI Analysis Error:", error.message);
    return {
      sentiment: "Neutral",
      intent: "Customer Assistance",
      suggestedReply: "I understand your request. Let me assist you with that.",
      riskScore: "Low",
    };
  }
};