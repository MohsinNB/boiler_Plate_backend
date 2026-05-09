import { Document } from "mongoose";

export enum role {
  ADMIN = "admin",
  USER = "user",
}

export enum authProvider {
  GOOGLE = "google",
  APPLE = "apple",
  LOCAL = "local",
}

export enum status {
  ACTIVE = "active",
  INACTIVE = "inactive",
  BLOCKED = "blocked",
  BANNED = "banned",
}

export enum updateStatus {
  ACTIVE = "active",
  INACTIVE = "inactive",
  BLOCKED = "blocked",
  BANNED = "banned",
}

export interface IUser extends Document {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  provider: authProvider;
  password?: string;
  role: role;
  profession?: string;
  profileImage?: {
    public_id: string;
    secure_url: string;
  };
  status: status;
  selfIntroduction?: string;
  address?: string;
  location?: {
    type: string;
    coordinates: number[];
    address?: string;
  };
  company?: string;
  website?: string;
  isVerified: boolean;
  verificationOtp: string | null;
  verificationOtpExpire: Date | null;
  refreshToken: string | null;
  resetPassword: {
    otp: string | null;
    otpExpire: Date | null;
    token: string | null;
    tokenExpire: Date | null;
  };
  rememberMe: boolean;
  comparePassword: (password: string) => Promise<boolean>;
  createAccessToken: () => string;
  createRefreshToken: () => string;
  generateResetPasswordToken(): string;
  verifyResetPasswordToken(token: string): unknown;
  updatePassword(
    currentPassword: string,
    newPassword: string,
  ): Promise<boolean>;
}

export interface UpdateUserPayload {
  firstName?: string;
  lastName?: string;
  phone?: string;
  address?: string;
  company?: string;
  website?: string;
  profession?: string;
  selfIntroduction?: string;
  status?: status;
  latitude?: number;
  longitude?: number;
  locationAddress?: string;
}
