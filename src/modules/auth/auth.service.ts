import prisma from "../../config/db";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import jwt from "jsonwebtoken";
import { sendEmail } from "../../utils/mailer";
import {
  generateAccessToken,
  generateRefreshToken,
} from "./auth.utils";

const hashToken = async (token: string) => {
  return bcrypt.hash(token, 10);
};

const compareToken = async (token: string, hash: string) => {
  return bcrypt.compare(token, hash);
};

export const signupUser = async (
  name: string,
  email: string,
  password: string
) => {
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) throw new Error("User already exists");

  const hashedPassword = await bcrypt.hash(password, 10);
  const verificationToken = crypto.randomBytes(32).toString("hex");

  await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
      verificationToken,
    },
  });

  const verifyLink = `${process.env.BASE_URL}/api/auth/verify-email?token=${verificationToken}`;

  await sendEmail(
    email,
    "Verify Your Email - Task Manager",
    `
    <div style="font-family: Arial; line-height: 1.6;">
      <h2>Welcome to Task Manager 👋</h2>
      <p>Hi ${name},</p>

      <p>Thank you for signing up. Please verify your email.</p>

      <p><b>Your Verification Token:</b></p>
      <div style="background:#f4f4f4;padding:10px;border-radius:5px;">
        ${verificationToken}
      </div>

      <br/>

      <a href="${verifyLink}" 
         style="padding:10px 20px;background:#4CAF50;color:white;text-decoration:none;border-radius:5px;">
         Verify Email
      </a>

      <p>If you didn’t create this account, ignore this email.</p>

      <br/>
      <p>— Task Manager Team</p>
    </div>
    `
  );

  return {
    message: "User registered successfully. Please verify your email.",
  };
};

export const verifyEmail = async (token: string) => {
  if (!token) throw new Error("Token is required");

  const user = await prisma.user.findFirst({
    where: { verificationToken: token },
  });

  if (!user) throw new Error("Invalid or expired token");

  await prisma.user.update({
    where: { id: user.id },
    data: {
      isVerified: true,
      verificationToken: null,
    },
  });

  return {
    message: "Email verified successfully. You can now login.",
  };
};

export const loginUser = async (email: string, password: string) => {
  const user = await prisma.user.findUnique({ where: { email } });

  if (!user) throw new Error("User not found");
  if (!user.isVerified) throw new Error("Please verify your email first");
  if (!user.password) throw new Error("Use Google login");

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new Error("Invalid credentials");

  const accessToken = generateAccessToken(user.id);
  const refreshToken = generateRefreshToken(user.id);

  const hashedRefreshToken = await hashToken(refreshToken);

  await prisma.user.update({
    where: { id: user.id },
    data: { refreshToken: hashedRefreshToken },
  });

  return {
    message: "Login successful",
    accessToken,
    refreshToken,
  };
};

export const refreshAccessToken = async (token: string) => {
  if (!token) throw new Error("No refresh token provided");

  let decoded: any;

  try {
    decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET!);
  } catch {
    throw new Error("Invalid or expired refresh token");
  }

  const user = await prisma.user.findUnique({
    where: { id: decoded.userId },
  });

  if (!user || !user.refreshToken) {
    throw new Error("Invalid refresh token");
  }

  const isValid = await compareToken(token, user.refreshToken);
  if (!isValid) throw new Error("Invalid refresh token");

  return {
    accessToken: generateAccessToken(user.id),
  };
};

export const logoutUser = async (userId: string) => {
  await prisma.user.update({
    where: { id: userId },
    data: { refreshToken: null },
  });

  return {
    message: "Logged out successfully",
  };
};

export const forgotPassword = async (email: string) => {
  const user = await prisma.user.findUnique({ where: { email } });

  if (!user) throw new Error("User not found");

  const resetToken = crypto.randomBytes(32).toString("hex");
  const expiry = new Date(Date.now() + 60 * 60 * 1000); 

  await prisma.user.update({
    where: { id: user.id },
    data: {
      resetPasswordToken: resetToken,
      resetPasswordExpiry: expiry,
    },
  });

  const resetLink = `${process.env.BASE_URL}/api/auth/reset-password?token=${resetToken}`;

  await sendEmail(
    email,
    "Reset Your Password - Task Manager",
    `
    <div style="font-family: Arial; line-height: 1.6;">
      <h2>Password Reset Request 🔐</h2>

      <p>We received a request to reset your password.</p>

      <p><b>Your Reset Token:</b></p>
      <div style="background:#f4f4f4;padding:10px;border-radius:5px;">
        ${resetToken}
      </div>

      <p>This link will expire in <b>1 hour</b>.</p>

      <br/>

      <a href="${resetLink}" 
         style="padding:10px 20px;background:#f44336;color:white;text-decoration:none;border-radius:5px;">
         Reset Password
      </a>

      <p>If you didn’t request this, ignore this email.</p>

      <br/>
      <p>— Task Manager Team</p>
    </div>
    `
  );

  return {
    message: "Reset password link sent to email",
  };
};

export const resetPassword = async (
  token: string,
  newPassword: string
) => {
  if (!token) throw new Error("Token is required");

  const user = await prisma.user.findFirst({
    where: {
      resetPasswordToken: token,
      resetPasswordExpiry: {
        gte: new Date(),
      },
    },
  });

  if (!user) throw new Error("Invalid or expired token");

  const hashedPassword = await bcrypt.hash(newPassword, 10);

  await prisma.user.update({
    where: { id: user.id },
    data: {
      password: hashedPassword,
      resetPasswordToken: null,
      resetPasswordExpiry: null,
    },
  });

  return {
    message: "Password reset successful",
  };
};