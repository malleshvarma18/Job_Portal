import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import usermodel from "../Models/usermodel.js";
import { sendEmail } from "../nodemailer.js";
import asyncHandler from "express-async-handler";

// ================= REGISTER =================
export const register = asyncHandler(async (req, res) => {
  console.log(req.body);
  const { username, email, password, role } = req.body;

  // Check missing fields
  if (!username || !email || !password || !role) {
    return res.json({
      success: false,
      message: "All fields are required",
    });
  }

  try {
    // Check existing user
    const existingUser = await usermodel.findOne({
      email: email.toLowerCase(),
    });

    if (existingUser) {
      return res.json({
        success: false,
        message: "User already exists",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await usermodel.create({
      name:username,
      email: email.toLowerCase(),
      password: hashedPassword,
    });

    // Generate token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    // Set cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    // Send welcome email
    await sendEmail({
      to: email,
      subject: "Welcome to Varworld!",
      text: `Hello ${username}, welcome to Varworld!`,
    });

    console.log(user)

    return res.json({
      success: true,
      message: "Registered successfully",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.log(error)
    return res.json({
      success: false,
      message: error.message,
    });
  }
});

// ================= LOGIN =================
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check missing fields
    if (!email || !password) {
      return res.json({
        success: false,
        message: "Email and password are required",
      });
    }

    // Find user
    const user = await usermodel.findOne({
      email: email.toLowerCase(),
    });

    if (!user) {
      return res.json({
        success: false,
        message: "User not found",
      });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.json({
        success: false,
        message: "Invalid credentials",
      });
    }

    // Generate token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    // Set cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.json({
      success: true,
      message: "Login successful",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.log(error);

    return res.json({
      success: false,
      message: error.message,
    });
  }
};

// ================= LOGOUT =================
export const logout = async (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
    });

    return res.json({
      success: true,
      message: "Logged out successfully",
    });
  } catch (error) {
    return res.json({
      success: false,
      message: error.message,
    });
  }
};

// ================= SEND VERIFY OTP =================
export const sendVerifyOtp = async (req, res) => {
  try {
    const { userId } = req.body;

    // Find user
    const user = await usermodel.findById(userId);

    if (!user) {
      return res.json({
        success: false,
        message: "User not found",
      });
    }

    // Already verified
    if (user.isAccountVerified) {
      return res.json({
        success: false,
        message: "Account already verified",
      });
    }

    // Generate OTP
    const otp = String(Math.floor(100000 + Math.random() * 900000));

    // Save OTP
    user.verifyOtp = otp;
    user.verifyOtpExpireAt = Date.now() + 24 * 60 * 60 * 1000;

    await user.save();

    // Send email
    await sendEmail({
      to: user.email,
      subject: "Account Verification OTP",
      text: `Your OTP is ${otp}. Verify your account using this OTP.`,
    });

    return res.json({
      success: true,
      message: "Verification OTP sent successfully",
    });
  } catch (error) {
    return res.json({
      success: false,
      message: error.message,
    });
  }
};

// ================= VERIFY EMAIL =================
export const verifyEmail = async (req, res) => {
  try {
    const { userId, otp } = req.body;

    // Missing details
    if (!userId || !otp) {
      return res.json({
        success: false,
        message: "Missing details",
      });
    }

    // Find user
    const user = await usermodel.findById(userId);

    if (!user) {
      return res.json({
        success: false,
        message: "User not found",
      });
    }

    // Invalid OTP
    if (!user.verifyOtp || user.verifyOtp !== String(otp)) {
      return res.json({
        success: false,
        message: "Invalid OTP",
      });
    }

    // OTP expired
    if (user.verifyOtpExpireAt < Date.now()) {
      return res.json({
        success: false,
        message: "OTP expired",
      });
    }

    // Verify account
    user.isAccountVerified = true;

    // Clear OTP
    user.verifyOtp = "";
    user.verifyOtpExpireAt = 0;

    await user.save();

    return res.json({
      success: true,
      message: "Email verified successfully",
    });
  } catch (error) {
    return res.json({
      success: false,
      message: error.message,
    });
  }
};

// ================= IS AUTHENTICATED =================
export const isAuthenticated = async (req, res) => {
  try {
    return res.json({
      success: true,
      user: req.user,
    });
  } catch (error) {
    return res.json({
      success: false,
      message: error.message,
    });
  }
};

// ================= SEND RESET OTP =================
export const sendResetOtp = async (req, res) => {
  try {
    const { email } = req.body;

    // Check email
    if (!email) {
      return res.json({
        success: false,
        message: "Email is required",
      });
    }

    // Find user
    const user = await usermodel.findOne({
      email: email.toLowerCase(),
    });

    if (!user) {
      return res.json({
        success: false,
        message: "User not found",
      });
    }

    // Generate OTP
    const otp = String(Math.floor(100000 + Math.random() * 900000));

    // Save OTP
    user.resetOtp = otp;
    user.resetOtpExpireAt = Date.now() + 15 * 60 * 1000;

    await user.save();

    // Send email
    await sendEmail({
      to: user.email,
      subject: "Password Reset OTP",
      text: `Your OTP for resetting password is ${otp}.`,
    });

    return res.json({
      success: true,
      message: "Reset OTP sent to email",
    });
  } catch (error) {
    return res.json({
      success: false,
      message: error.message,
    });
  }
};

// ================= RESET PASSWORD =================
export const resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    // Missing fields
    if (!email || !otp || !newPassword) {
      return res.json({
        success: false,
        message: "Email, OTP and new password are required",
      });
    }

    // Find user
    const user = await usermodel.findOne({
      email: email.toLowerCase(),
    });

    if (!user) {
      return res.json({
        success: false,
        message: "User not found",
      });
    }

    // Invalid OTP
    if (!user.resetOtp || user.resetOtp !== String(otp)) {
      return res.json({
        success: false,
        message: "Invalid OTP",
      });
    }

    // OTP expired
    if (user.resetOtpExpireAt < Date.now()) {
      return res.json({
        success: false,
        message: "OTP expired",
      });
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Save password
    user.password = hashedPassword;

    // Clear OTP
    user.resetOtp = "";
    user.resetOtpExpireAt = 0;

    await user.save();

    return res.json({
      success: true,
      message: "Password reset successful",
    });
  } catch (error) {
    return res.json({
      success: false,
      message: error.message,
    });
  }
};
