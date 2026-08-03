import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import Transcript from "./models/Transcript.js";

// 1. App Configuration
dotenv.config();
connectDB();

const app = express();
const server = http.createServer(app);

// 2. Middlewares
app.use(cors({ origin: "*" }));
app.use(express.json());

// 3. Socket.io Setup
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

// 4. API Routes
app.use("/api/auth", authRoutes);

// Store full call transcript text per session in memory for context-aware analysis
const sessionTranscriptHistory = new Map();

// 🧠 Master Ultra-Smart Analyzer (Context-Aware Fallback Engine)
const analyzeUltraSmartly = (text) => {
  const lower = text.toLowerCase();

  // 1. Extreme Angry / Fraud / Cancel Threat
  if (
    lower.includes("cancel") ||
    lower.includes("lawyer") ||
    lower.includes("legal") ||
    lower.includes("fraud") ||
    lower.includes("scam") ||
    lower.includes("cheat")
  ) {
    return {
      sentiment: "🤬 Enraged",
      intent: "Churn Risk & Legal Threat",
      suggestedReply:
        "I completely understand your frustration and deeply apologize. I am escalating this to our senior manager immediately to stop your cancellation.",
      riskScore: "High (98%)",
      actionButton: "Escalate to Senior Manager",
    };
  }

  // 2. High Frustration / Payment Failure / Double Charge / Charged
  if (
    lower.includes("angry") ||
    lower.includes("terrible") ||
    lower.includes("worst") ||
    lower.includes("double charged") ||
    lower.includes("money deducted") ||
    lower.includes("charged") ||
    lower.includes("refund")
  ) {
    return {
      sentiment: "😡 Extremely Frustrated",
      intent: "Billing Dispute & Refund Request",
      suggestedReply:
        "I sincerely apologize for the payment discrepancy. I am initiating a priority refund trace right now.",
      riskScore: "High (88%)",
      actionButton: "Initiate Refund Tracker",
    };
  }

  // 3. Annoyed / Delay Issue
  if (
    lower.includes("waiting") ||
    lower.includes("slow") ||
    lower.includes("late") ||
    lower.includes("not working") ||
    lower.includes("delay")
  ) {
    return {
      sentiment: "😤 Annoyed",
      intent: "Service Delay & Technical Bug",
      suggestedReply:
        "Thank you for your patience. I am checking the current status of your request to expedite the resolution.",
      riskScore: "High (72%)",
      actionButton: "Check Server Status",
    };
  }

  // 4. Account Security / Password / Login
  if (
    lower.includes("password") ||
    lower.includes("login") ||
    lower.includes("reset") ||
    lower.includes("account locked") ||
    lower.includes("blocked")
  ) {
    return {
      sentiment: "😟 Anxious",
      intent: "Account Security & Access Recovery",
      suggestedReply:
        "For your security, I can trigger an instant password reset email to your registered email address.",
      riskScore: "Low (50%)",
      actionButton: "Send Password Reset Link",
    };
  }

  // 5. Confused / Need Assistance
  if (
    lower.includes("how to") ||
    lower.includes("don't understand") ||
    lower.includes("confused") ||
    lower.includes("where is") ||
    lower.includes("help")
  ) {
    return {
      sentiment: "😕 Confused",
      intent: "Product Guidance & Setup Help",
      suggestedReply:
        "I am happy to guide you step-by-step. Let me walk you through the process right now.",
      riskScore: "Low (45%)",
      actionButton: "Open Product Guide",
    };
  }

  // 6. Price / Billing Inquiry
  if (
    lower.includes("price") ||
    lower.includes("cost") ||
    lower.includes("discount") ||
    lower.includes("plan")
  ) {
    return {
      sentiment: "🤔 Curious",
      intent: "Pricing Inquiry & Subscription Upgrade",
      suggestedReply:
        "I can definitely explain our pricing plans and find the best tier that suits your business needs.",
      riskScore: "Low (30%)",
      actionButton: "Send Pricing Plan",
    };
  }

  // 7. Happy / Positive Experience
  if (
    lower.includes("great") ||
    lower.includes("awesome") ||
    lower.includes("good job") ||
    lower.includes("perfect") ||
    lower.includes("fast")
  ) {
    return {
      sentiment: "😃 Happy",
      intent: "Service Satisfaction & Positive Feedback",
      suggestedReply:
        "Thank you so much for the kind words! We are thrilled to know you had a great experience.",
      riskScore: "Low (10%)",
      actionButton: "Send Thank You Note",
    };
  }

  // 8. Very Delighted / High Praise
  if (
    lower.includes("love") ||
    lower.includes("excellent") ||
    lower.includes("amazing") ||
    lower.includes("wonderful") ||
    lower.includes("best service")
  ) {
    return {
      sentiment: "😍 Delighted",
      intent: "Brand Advocacy & High Satisfaction",
      suggestedReply:
        "We truly appreciate your feedback! It means a lot to our team to serve customers like you.",
      riskScore: "Low (5%)",
      actionButton: "Request Review / Rating",
    };
  }

  // 9. Polite Thank You
  if (
    lower.includes("thank") ||
    lower.includes("thanks") ||
    lower.includes("appraise") ||
    lower.includes("welcome")
  ) {
    return {
      sentiment: "😊 Grateful",
      intent: "Appreciation & Issue Resolution",
      suggestedReply:
        "It was my absolute pleasure to assist you! Have a wonderful day ahead.",
      riskScore: "Low (8%)",
      actionButton: "Mark Call Solved",
    };
  }

  // 10. Default Neutral Conversation
  return {
    sentiment: "😐 Neutral",
    intent: "General Customer Inquiry",
    suggestedReply: `Thank you for bringing this up. I am assisting you regarding your query.`,
    riskScore: "Low (20%)",
    actionButton: "Log Customer Note",
  };
};

const callDebounceMap = new Map();

// 5. Socket.io Logic
io.on("connection", (socket) => {
  socket.on("join-room", ({ userId, role, sessionId }) => {
    if (role) socket.join(role.toLowerCase());
    if (sessionId) socket.join(sessionId);
  });

  socket.on("send-transcript", async (data) => {
    const { sessionId, agentId, agentName, sender, text } = data;

    const cleanedText = text ? text.trim() : "";
    
    // 🛑 1. Filter Filler Noises like "er", "um", "uh" so they don't break the state
    if (
      cleanedText.length <= 2 &&
      ["er", "um", "uh", "ah", "or", "mm"].includes(cleanedText.toLowerCase())
    ) {
      return; 
    }

    // 🧠 2. Accumulate Full Conversation Context in Memory
    let currentHistory = sessionTranscriptHistory.get(sessionId) || "";
    currentHistory += ` ${cleanedText}`;
    sessionTranscriptHistory.set(sessionId, currentHistory);

    // Instant Broadcast to UI
    io.to("supervisor").to("admin").emit("receive-transcript", {
      sessionId,
      agentName,
      sender,
      text: cleanedText,
      time: new Date().toLocaleTimeString(),
    });

    if (callDebounceMap.has(sessionId)) {
      clearTimeout(callDebounceMap.get(sessionId));
    }

    // 1.5s Debounce for Real-Time Accuracy
    const timer = setTimeout(async () => {
      // Analyze using BOTH full call context and latest sentence
      const fullContext = sessionTranscriptHistory.get(sessionId) || cleanedText;
      let aiAnalysis = analyzeUltraSmartly(fullContext);

      const apiKey = process.env.GEMINI_API_KEY;

      if (apiKey) {
        try {
          const genAI = new GoogleGenerativeAI(apiKey);
          const model = genAI.getGenerativeModel({
            model: "gemini-2.0-flash",
            generationConfig: { responseMimeType: "application/json" },
          });

          const prompt = `You are QPilot AI - Real-Time Call Center Copilot.
Analyze this entire call history context spoken by '${sender}': "${fullContext}".

Choose sentiment strictly from one of these 10 categories with Emoji:
["🤬 Enraged", "😡 Extremely Frustrated", "😤 Annoyed", "😟 Anxious", "😕 Confused", "🤔 Curious", "😐 Neutral", "😃 Happy", "😍 Delighted", "😊 Grateful"]

Output strictly a JSON object:
{
  "sentiment": "Selected Sentiment with Emoji",
  "intent": "3-5 word concise customer intent",
  "suggestedReply": "1 empathetic and highly smart response sentence for agent",
  "riskScore": "High (XX%)" or "Low (XX%)",
  "actionButton": "Short 2-4 word actionable task button label"
}`;

          const result = await model.generateContent(prompt);
          const responseText = result.response.text().trim();

          const cleanJson = responseText
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim();

          aiAnalysis = JSON.parse(cleanJson);
          console.log("✨ Live Gemini AI Response:", aiAnalysis);
        } catch (err) {
          console.error(
            "⚠️ Gemini API Rate Limit / Error (Using High-Accuracy Fallback):",
            err.message
          );
          aiAnalysis = analyzeUltraSmartly(fullContext);
        }
      }

      // Broadcast Copilot Suggestion & Action Button to Frontend
      socket.emit("ai-copilot-suggestion", { sessionId, ...aiAnalysis });
      io.to("supervisor").to("admin").emit("ai-copilot-suggestion", { sessionId, ...aiAnalysis });
      if (sessionId) {
        io.to(sessionId).emit("ai-copilot-suggestion", { sessionId, ...aiAnalysis });
      }

      // Save Transcript Entry in DB
      try {
        if (sessionId) {
          await Transcript.findOneAndUpdate(
            { sessionId },
            {
              $setOnInsert: {
                agentId: agentId || "agent-1",
                agentName: agentName || "Agent",
                customerName: "Customer",
              },
              $push: { messages: { sender, text: cleanedText, timestamp: new Date() } },
              $set: { aiInsights: aiAnalysis, status: "Active" },
            },
            { upsert: true, new: true }
          );
        }
      } catch (dbErr) {
        console.error("MongoDB Save Error:", dbErr.message);
      }
    }, 1500);

    callDebounceMap.set(sessionId, timer);
  });

  // 📝 Post-Call Auto Summary Feature (Gemini Generated)
  socket.on("end-call", async ({ sessionId }) => {
    try {
      const transcriptDoc = await Transcript.findOne({ sessionId });
      let callSummary = "Customer inquired about general service support.";

      if (transcriptDoc && transcriptDoc.messages.length > 0) {
        const fullConversation = transcriptDoc.messages
          .map((m) => `${m.sender}: ${m.text}`)
          .join("\n");

        const apiKey = process.env.GEMINI_API_KEY;
        if (apiKey) {
          try {
            const genAI = new GoogleGenerativeAI(apiKey);
            const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
            const summaryPrompt = `Summarize this call in 2-3 key takeaways for CRM notes:\n${fullConversation}`;

            const result = await model.generateContent(summaryPrompt);
            callSummary = result.response.text().trim();
          } catch (e) {
            callSummary = `Summary: Discussion regarding ${
              transcriptDoc.messages[transcriptDoc.messages.length - 1].text
            }`;
          }
        }
      }

      // Save Summary & Close Call
      await Transcript.findOneAndUpdate(
        { sessionId },
        { status: "Ended", callSummary: callSummary }
      );

      // Clear Memory for this session
      sessionTranscriptHistory.delete(sessionId);

      io.to(sessionId).emit("call-ended", { sessionId, callSummary });
      console.log(`📌 Post-Call Summary Generated for ${sessionId}`);
    } catch (err) {
      console.error("End Call Summary Error:", err.message);
    }
  });

  socket.on("disconnect", () => {});
});

// 6. Start Server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 QPilot Fixed & Context-Aware Engine Running on http://localhost:${PORT}`);
});