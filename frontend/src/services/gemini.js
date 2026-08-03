import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(
  import.meta.env.VITE_GEMINI_API_KEY
);

const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
});

export async function analyzeConversation(transcript) {
  try {
    const prompt = `
You are an AI Customer Support Assistant.

Analyze the following customer conversation.

Transcript:
${transcript}

Return ONLY valid JSON.

{
  "emotion":"",
  "intent":"",
  "risk":"",
  "reply":""
}
`;

    const result = await model.generateContent(prompt);

    const response = await result.response.text();

    return JSON.parse(response.replace(/```json|```/g, "").trim());

  } catch (error) {
    console.log(error);

    return {
      emotion: "Unknown",
      intent: "Unknown",
      risk: "Low",
      reply: "Sorry, AI response unavailable."
    };
  }
}