import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

// 🎯 Helper: JWT Token Generator
const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, role: user.role, name: user.name },
    process.env.JWT_SECRET || "fallback_secret_key",
    { expiresIn: "1d" }
  );
};

// 🎯 Register User
export const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!email || !password || !name) {
      return res.status(400).json({ message: "Please fill in all required fields" });
    }

    const cleanEmail = email.trim().toLowerCase();
    const userExists = await User.findOne({ 
      email: { $regex: new RegExp(`^${cleanEmail}$`, "i") } 
    });

    if (userExists) {
      return res.status(400).json({ message: "User already exists with this email" });
    }

    const hashedPassword = await bcrypt.hash(password.trim(), 10);
    const user = await User.create({
      name: name.trim(),
      email: cleanEmail,
      password: hashedPassword,
      role: role || "associate",
    });

    const token = generateToken(user);

    res.status(201).json({
      message: "Registration successful!",
      token,
      user: {
        id: user._id,
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Registration Error:", error.message);
    res.status(500).json({ message: error.message });
  }
};

// 🎯 Login User (Robust Handling with Bcrypt & Plain Password Fallback)
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    // 🎯 Case-Insensitive & Trimmed Search
    const cleanEmail = email.trim().toLowerCase();
    const user = await User.findOne({ 
      email: { $regex: new RegExp(`^${cleanEmail}$`, "i") } 
    });

    if (!user) {
      return res.status(404).json({ message: "Invalid email or password" });
    }

    // 🎯 Hybrid Password Checking (Handles Bcrypt Hash & Fallback Plaintext Seeder Passwords)
    let isMatch = false;
    const cleanPassword = password.trim();

    if (user.password.startsWith("$2a$") || user.password.startsWith("$2b$") || user.password.startsWith("$2y$")) {
      isMatch = await bcrypt.compare(cleanPassword, user.password);
    } else {
      isMatch = cleanPassword === user.password.trim();
    }

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // Generate Genuine Signed JWT Token
    const token = generateToken(user);

    // 🎯 Return standard response matching both `user` object and top-level fields for frontend compatibility
    res.json({
      token,
      _id: user._id,
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      user: { 
        id: user._id, 
        _id: user._id, 
        name: user.name, 
        email: user.email, 
        role: user.role 
      },
    });
  } catch (error) {
    console.error("Login Controller Error:", error.message);
    res.status(500).json({ message: "Server error during login process" });
  }
};

// 🎯 Forgot Password (Send OTP)
export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const cleanEmail = email.trim().toLowerCase();
    const user = await User.findOne({ 
      email: { $regex: new RegExp(`^${cleanEmail}$`, "i") } 
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Generate 6 digit demo OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    user.resetCode = otp;
    user.resetCodeExpire = Date.now() + 10 * 60 * 1000; // 10 minutes validity
    await user.save();

    res.json({ message: "OTP generated successfully!", otpDemo: otp });
  } catch (error) {
    console.error("Forgot Password Error:", error.message);
    res.status(500).json({ message: error.message });
  }
};

// 🎯 Reset Password
export const resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    if (!email || !otp || !newPassword) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const cleanEmail = email.trim().toLowerCase();
    const user = await User.findOne({
      email: { $regex: new RegExp(`^${cleanEmail}$`, "i") },
      resetCode: otp.trim(),
      resetCodeExpire: { $gt: Date.now() },
    });

    if (!user) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    const hashedPassword = await bcrypt.hash(newPassword.trim(), 10);
    user.password = hashedPassword;
    user.resetCode = undefined;
    user.resetCodeExpire = undefined;
    await user.save();

    res.json({ message: "Password reset successful!" });
  } catch (error) {
    console.error("Reset Password Error:", error.message);
    res.status(500).json({ message: error.message });
  }
};