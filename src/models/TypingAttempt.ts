import mongoose, { Schema, type Model } from "mongoose";

export interface ITypingAttempt {
  _id: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  language: "en" | "bn";
  layout: "qwerty" | "unicode" | "bijoy";
  benchmarkId: string;
  strictNoBackspace: boolean;
  durationSec: number;
  grossWpm: number;
  netWpm: number;
  accuracyPercent: number;
  targetWpm: number;
  minAccuracy: number;
  totalChars: number;
  errorChars: number;
  passed: boolean;
  createdAt: Date;
}

const TypingAttemptSchema = new Schema<ITypingAttempt>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    language: { type: String, enum: ["en", "bn"], required: true },
    layout: { type: String, enum: ["qwerty", "unicode", "bijoy"], default: "qwerty" },
    benchmarkId: { type: String, required: true },
    strictNoBackspace: { type: Boolean, default: false },
    durationSec: { type: Number, required: true },
    grossWpm: { type: Number, required: true },
    netWpm: { type: Number, required: true },
    accuracyPercent: { type: Number, required: true },
    targetWpm: { type: Number, required: true },
    minAccuracy: { type: Number, default: 90 },
    totalChars: { type: Number, default: 0 },
    errorChars: { type: Number, default: 0 },
    passed: { type: Boolean, required: true },
  },
  { timestamps: true }
);

TypingAttemptSchema.index({ userId: 1, createdAt: -1 });

export const TypingAttempt: Model<ITypingAttempt> =
  mongoose.models.TypingAttempt ||
  mongoose.model<ITypingAttempt>("TypingAttempt", TypingAttemptSchema);
