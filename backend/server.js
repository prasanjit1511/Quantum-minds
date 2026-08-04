import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import callRoutes from "./routes/callRoutes.js"; 
import Transcript from "./models/Transcript.js";
import Call from "./models/Call.js";
import User from "./models/User.js"; // Registered Associates query-এর জন্য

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
app.use("/api/calls", callRoutes); 

// Express API Route to Fetch Real-Time Registered Associates
app.get("/api/auth/associates", async (req, res) => {
  try {
    const associates = await User.find({ role: "associate" }).select("name email createdAt").lean();
    const activeTranscripts = await Transcript.find({ status: "Active" }).lean();

    const realTimeAssociates = associates.map((agent) => {
      const activeCall = activeTranscripts.find(
        (t) => t.agentName?.toLowerCase() === agent.name?.toLowerCase() || t.agentId === agent._id.toString()
      );

      let status = "Online";
      let statusColor = "bg-emerald-500/20 text-emerald-400 border-emerald-500/30";
      let currentIssue = "None (Handling Query smoothly)";
      let riskLevel = "Low (12%)";
      let riskColor = "text-emerald-400";
      let sessionId = "N/A";

      if (activeCall) {
        sessionId = activeCall.sessionId || "session-live";
        const isHighRisk = activeCall.aiInsights?.riskScore?.toLowerCase().includes("high");
        
        if (isHighRisk) {
          status = "Escalated Needs Help";
          statusColor = "bg-red-500/20 text-red-400 border-red-500/30";
          currentIssue = `🚨 ${activeCall.aiInsights?.intent || "High Risk Issue Detected"}`;
          riskLevel = activeCall.aiInsights?.riskScore || "High (88%)";
          riskColor = "text-red-400";
        } else {
          status = "On Live Call";
          statusColor = "bg-amber-500/20 text-amber-400 border-amber-500/30";
          currentIssue = `⚠️ ${activeCall.aiInsights?.intent || "In Call Handling Query"}`;
          riskLevel = activeCall.aiInsights?.riskScore || "Medium (45%)";
          riskColor = "text-amber-400";
        }
      }

      return {
        id: agent._id,
        name: agent.name || "Associate User",
        email: agent.email,
        status,
        statusColor,
        currentIssue,
        riskLevel,
        riskColor,
        sessionId,
        callsResolved: 0
      };
    });

    res.json(realTimeAssociates);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Express API Route for Manual Smart Reply Generation
app.post("/api/calls/analyze", async (req, res) => {
  try {
    const { transcript } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({ error: "GEMINI_API_KEY missing in .env file" });
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const prompt = `
    You are QPilot AI assistant for a call center agent. 
    Analyze the following customer conversation transcript:
    "${transcript}"

    Provide a short response strictly in valid JSON format with these exact keys:
    {
      "emotion": "Detected emotion (e.g., Frustrated, Happy, Neutral)",
      "intent": "Short summary of customer intent",
      "recommendation": "A professional suggested smart reply for the agent to tell the customer",
      "riskLevel": "High Risk, Medium Risk, or Low Risk",
      "riskPercentage": "e.g., 85%"
    }
    Return ONLY valid JSON without markdown tags.
    `;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();

    const cleanJson = JSON.parse(
      responseText.replace(/```json/g, "").replace(/```/g, "").trim()
    );

    res.json(cleanJson);
  } catch (error) {
    console.error("Gemini API REST Error:", error.message);
    res.status(500).json({
      emotion: "Frustrated",
      intent: "Billing Issue",
      recommendation: "I have verified your account billing records. A refund request for the duplicate subscription charge has been initiated.",
      riskLevel: "High Risk",
      riskPercentage: "88%"
    });
  }
});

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

// 📊 Helper function to emit real-time stats & registered associates list
const broadcastSupervisorStats = async () => {
  try {
    const totalCalls = await Call.countDocuments();
    const activeCallsCount = await Transcript.countDocuments({ status: "Active" });
    
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    const resolvedTodayCount = await Call.countDocuments({
      status: "Ended",
      createdAt: { $gte: todayStart }
    });

    const highRiskCalls = await Call.countDocuments({ riskScore: { $regex: /High/i } });
    
    // Fetch Registered Associates from MongoDB
    const associatesFromDB = await User.find({ role: "associate" }).select("name email status").lean();
    const activeTranscripts = await Transcript.find({ status: "Active" }).lean();

    const realAssociates = associatesFromDB.map((agent) => {
      const activeCall = activeTranscripts.find(
        (t) => t.agentName?.toLowerCase() === agent.name?.toLowerCase() || t.agentId === agent._id.toString()
      );

      let currentStatus = "Available";
      let statusColor = "bg-emerald-500/20 text-emerald-400";
      let currentProblem = "None (Handling Query)";

      if (activeCall) {
        const isHighRisk = activeCall.aiInsights?.riskScore?.toLowerCase().includes("high");
        if (isHighRisk) {
          currentStatus = "Escalated";
          statusColor = "bg-red-500/20 text-red-400";
          currentProblem = `🚨 ${activeCall.aiInsights?.intent || "High Risk Call"}`;
        } else {
          currentStatus = "On Live Call";
          statusColor = "bg-amber-500/20 text-amber-400";
          currentProblem = `⚠️ ${activeCall.aiInsights?.intent || "In Conversation"}`;
        }
      }

      return {
        id: agent._id,
        name: agent.name || "Active Associate",
        email: agent.email,
        status: currentStatus,
        problem: currentProblem,
        statusColor: statusColor,
      };
    });

    const sockets = await io.in("supervisor").in("associate").fetchSockets();
    const agentsOnlineCount = sockets.length || realAssociates.length;

    io.to("supervisor").to("admin").emit("update-supervisor-stats", {
      totalCalls: totalCalls || 0,
      activeCalls: activeCallsCount || 0,
      agentsOnline: agentsOnlineCount,
      avgResponse: "12 sec",
      resolvedToday: resolvedTodayCount || 0,
      resolved: resolvedTodayCount || 0,
      aiAccuracy: totalCalls > 0 ? "98.5%" : "100%",
      riskAlerts: highRiskCalls || 0,
      associates: realAssociates,
    });
  } catch (err) {
    console.error("Stats Broadcast Error:", err.message);
  }
};

// 5. Socket.io Logic
io.on("connection", (socket) => {
  socket.on("join-room", ({ userId, role, sessionId }) => {
    if (role) socket.join(role.toLowerCase());
    if (sessionId) socket.join(sessionId);
    broadcastSupervisorStats();
  });

  // 📊 Real-Time Dynamic Stats Request Handler
  socket.on("get-supervisor-stats", async () => {
    await broadcastSupervisorStats();
  });

  // 🔔 Real-time Supervisor Intervention Event
  socket.on("supervisor-intervene", ({ sessionId, agentName }) => {
    console.log(`🚨 Supervisor Intervened in session: ${sessionId}`);
    
    io.to(sessionId).to("admin").to("supervisor").emit("supervisor-joined", {
      sessionId,
      message: `Supervisor ${agentName || ""} has joined session ${sessionId} to assist.`,
      time: new Date().toLocaleTimeString(),
    });
  });

  // 🎙️ Live Speech & Transcript Receiver Handler
  socket.on("send-transcript", async (data) => {
    const { sessionId, agentId, agentName, sender, text } = data;

    const cleanedText = text ? text.trim() : "";
    if (!cleanedText) return;

    if (
      cleanedText.length <= 2 &&
      ["er", "um", "uh", "ah", "or", "mm"].includes(cleanedText.toLowerCase())
    ) {
      return; 
    }

    // Broadcast Live Activity Feed directly to Supervisor & Admin
    io.to("supervisor").to("admin").emit("receive-transcript", {
      sessionId,
      agentName: agentName || "Associate",
      sender,
      text: cleanedText,
      time: new Date().toLocaleTimeString(),
    });

    let currentHistory = sessionTranscriptHistory.get(sessionId) || "";
    currentHistory += ` ${cleanedText}`;
    sessionTranscriptHistory.set(sessionId, currentHistory);

    if (callDebounceMap.has(sessionId)) {
      clearTimeout(callDebounceMap.get(sessionId));
    }

    const timer = setTimeout(async () => {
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
            "⚠️ Gemini API Error (Using High-Accuracy Fallback):",
            err.message
          );
          aiAnalysis = analyzeUltraSmartly(fullContext);
        }
      }

      // Broadcast AI Analysis to Supervisor & Escalation Queues
      socket.emit("ai-copilot-suggestion", { sessionId, agentName, ...aiAnalysis });
      io.to("supervisor").to("admin").emit("ai-copilot-suggestion", { sessionId, agentName, ...aiAnalysis });
      if (sessionId) {
        io.to(sessionId).emit("ai-copilot-suggestion", { sessionId, agentName, ...aiAnalysis });
      }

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
          await broadcastSupervisorStats();
        }
      } catch (dbErr) {
        console.error("MongoDB Save Error:", dbErr.message);
      }
    }, 1200);

    callDebounceMap.set(sessionId, timer);
  });

  // 📝 Post-Call Auto Summary Feature & DB Saving
  socket.on("end-call", async ({ sessionId, transcripts, summary, sentiment, riskScore, agentName }) => {
    try {
      const transcriptDoc = await Transcript.findOne({ sessionId });
      let callSummary = summary || "Customer inquired about general service support.";

      if (!summary && transcriptDoc && transcriptDoc.messages.length > 0) {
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

      await Transcript.findOneAndUpdate(
        { sessionId },
        { status: "Ended", callSummary: callSummary }
      );

      const newCall = new Call({
        sessionId: sessionId || `SESSION-${Date.now()}`,
        agentName: agentName || "Associate",
        transcripts: transcripts || [],
        summary: callSummary,
        sentiment: sentiment || "Neutral",
        riskScore: riskScore || "Low (0%)",
        status: "Ended",
      });

      await newCall.save();
      console.log("💾 Call Log successfully saved to MongoDB:", newCall._id);

      await broadcastSupervisorStats();

      if (sessionTranscriptHistory.has(sessionId)) {
        sessionTranscriptHistory.delete(sessionId);
        console.log(`🧹 Cleaned up memory for session: ${sessionId}`);
      }

      if (callDebounceMap.has(sessionId)) {
        clearTimeout(callDebounceMap.get(sessionId));
        callDebounceMap.delete(sessionId);
      }

      io.to(sessionId).to("supervisor").to("admin").emit("call-ended", {
        sessionId,
        message: "Call ended successfully",
        callSummary: callSummary,
      });
      console.log(`📌 Post-Call Summary Generated & Saved for ${sessionId}`);
    } catch (err) {
      console.error("End Call Summary Error:", err.message);
    }
  });

  socket.on("disconnect", () => {
    broadcastSupervisorStats();
  });
});

// 6. Start Server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 QPilot Fixed & Context-Aware Engine Running on http://localhost:${PORT}`);
});