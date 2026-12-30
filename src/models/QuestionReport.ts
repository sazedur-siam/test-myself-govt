import mongoose, { Schema, type Model } from "mongoose";

export type ReportIssueType =
  | "wrong_answer"
  | "typo"
  | "unclear_explanation"
  | "duplicate"
  | "other";

export interface IQuestionReport {
  _id: mongoose.Types.ObjectId;
  questionId: mongoose.Types.ObjectId;
  reportedBy: mongoose.Types.ObjectId;
  issueType: ReportIssueType;
  description: string;
  suggestedCorrectKey?: "A" | "B" | "C" | "D" | null;
  status: "open" | "resolved" | "dismissed";
  resolutionNote?: string;
  resolvedBy?: mongoose.Types.ObjectId | null;
  resolvedAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const QuestionReportSchema = new Schema<IQuestionReport>(
  {
    questionId: {
      type: Schema.Types.ObjectId,
      ref: "Question",
      required: true,
      index: true,
    },
    reportedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    issueType: {
      type: String,
      enum: ["wrong_answer", "typo", "unclear_explanation", "duplicate", "other"],
      required: true,
    },
    description: { type: String, required: true, trim: true, maxlength: 1000 },
    suggestedCorrectKey: {
      type: String,
      enum: ["A", "B", "C", "D", null],
      default: null,
    },
    status: {
      type: String,
      enum: ["open", "resolved", "dismissed"],
      default: "open",
      index: true,
    },
    resolutionNote: { type: String, default: "", maxlength: 1000 },
    resolvedBy: { type: Schema.Types.ObjectId, ref: "User", default: null },
    resolvedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

QuestionReportSchema.index({ status: 1, createdAt: -1 });

export const QuestionReport: Model<IQuestionReport> =
  mongoose.models.QuestionReport ||
  mongoose.model<IQuestionReport>("QuestionReport", QuestionReportSchema);
