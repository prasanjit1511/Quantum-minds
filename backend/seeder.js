import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import User from "./models/User.js";
import connectDB from "./config/db.js";

dotenv.config();

const seedUsers = async () => {
  try {
    await connectDB();

    // Clear existing users
    await User.deleteMany();
    console.log("🧹 DB Cleared...");

    const hashedPassword = await bcrypt.hash("password123", 10);

    const users = [
      { name: "Admin User", email: "admin@qpilot.ai", password: hashedPassword, role: "admin" },
      { name: "Supervisor User", email: "supervisor@qpilot.ai", password: hashedPassword, role: "supervisor" },
      { name: "Agent User", email: "agent@qpilot.ai", password: hashedPassword, role: "associate" },
    ];

    await User.insertMany(users);
    console.log("✅ Default Users Seeded! Password: password123");
    process.exit();
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    process.exit(1);
  }
};

seedUsers();