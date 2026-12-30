import mongoose, { Schema, type Model } from "mongoose";
import type { TrackSlug } from "@/lib/tracks";

export type UserRole = "super_admin" | "admin" | "student";

export interface IUser {
  _id: mongoose.Types.ObjectId;
  name: string;
  mobile: string; // +8801XXXXXXXXX
  mobileLocal: string; // 01XXXXXXXXX
  passwordHash: string;
  recoveryPinHash?: string | null;
  role: UserRole;
  isActive: boolean;
  targetTracks: TrackSlug[];
  typingTargets: {
    enWpm: number;
    bnWpm: number;
  };
  failedLoginAttempts: number;
  lockUntil?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    mobile: { type: String, required: true, unique: true, index: true },
    mobileLocal: { type: String, required: true, unique: true, index: true },
    passwordHash: { type: String, required: true, select: false },
    recoveryPinHash: { type: String, default: null, select: false },
    role: {
      type: String,
      enum: ["super_admin", "admin", "student"],
      default: "student",
      index: true,
    },
    isActive: { type: Boolean, default: true, index: true },
    targetTracks: {
      type: [String],
      enum: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
      default: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    },
    typingTargets: {
      enWpm: { type: Number, default: 30 },
      bnWpm: { type: Number, default: 25 },
    },
    failedLoginAttempts: { type: Number, default: 0 },
    lockUntil: { type: Date, default: null },
  },
  { timestamps: true }
);

export const User: Model<IUser> =
  mongoose.models.User || mongoose.model<IUser>("User", UserSchema);
