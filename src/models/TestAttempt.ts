import mongoose, { Schema, type Model } from "mongoose";
import type { AttemptScoreSummary } from "@/lib/scoring";
import type { TrackSlug } from "@/lib/tracks";

export interface IAttemptAnswer {
  questionId: mongoose.Types.ObjectId;
  selectedKey: "A" | "B" | "C" | "D" | null;
  flagged: boolean;
  timeSpentSec: number;
}

export interface ITestAttempt {
  _id: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  modelTestId?: mongoose.Types.ObjectId | null;
  title: string;
  trackSlug?: TrackSlug | null;
  mode: "exam" | "practice";
  markPerQuestion: number;
  negativeMarkPerWrong: number;
  passPercentage: number;
  durationMinutes: number;
  questionOrder: mongoose.Types.ObjectId[];
  optionOrders?: Record<string, ("A" | "B" | "C" | "D")[]>;
  answers: IAttemptAnswer[];
  status: "in_progress" | "submitted" | "expired_auto_submitted";
  startedAt: Date;
  expiresAt: Date;
  submittedAt?: Date | null;
  summary?: AttemptScoreSummary | null;
  createdAt: Date;
  updatedAt: Date;
}

const AttemptAnswerSchema = new Schema<IAttemptAnswer>(
  {
    questionId: { type: Schema.Types.ObjectId, ref: "Question", required: true },
    selectedKey: { type: String, enum: ["A", "B", "C", "D", null], default: null },
    flagged: { type: Boolean, default: false },
    timeSpentSec: { type: Number, default: 0 },
  },
  { _id: false }
);

const TestAttemptSchema = new Schema<ITestAttempt>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    modelTestId: { type: Schema.Types.ObjectId, ref: "ModelTest", default: null },
    title: { type: String, required: true },
    trackSlug: {
      type: String,
      enum: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11", null],
      default: null,
    },
    mode: { type: String, enum: ["exam", "practice"], default: "exam" },
    markPerQuestion: { type: Number, default: 1 },
    negativeMarkPerWrong: { type: Number, default: 0.25 },
    passPercentage: { type: Number, default: 50 },
    durationMinutes: { type: Number, required: true },
    questionOrder: [{ type: Schema.Types.ObjectId, ref: "Question" }],
    optionOrders: { type: Schema.Types.Mixed, default: {} },
    answers: { type: [AttemptAnswerSchema], default: [] },
    status: {
      type: String,
      enum: ["in_progress", "submitted", "expired_auto_submitted"],
      default: "in_progress",
      index: true,
    },
    startedAt: { type: Date, required: true },
    expiresAt: { type: Date, required: true },
    submittedAt: { type: Date, default: null },
    summary: { type: Schema.Types.Mixed, default: null },
  },
  { timestamps: true }
);

TestAttemptSchema.index({ userId: 1, createdAt: -1 });
TestAttemptSchema.index({ modelTestId: 1, "summary.netScore": -1 });

export const TestAttempt: Model<ITestAttempt> =
  mongoose.models.TestAttempt ||
  mongoose.model<ITestAttempt>("TestAttempt", TestAttemptSchema);
