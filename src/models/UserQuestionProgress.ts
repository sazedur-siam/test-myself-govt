import mongoose, { Schema, type Model } from "mongoose";

export interface IUserQuestionProgress {
  _id: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  questionId: mongoose.Types.ObjectId;
  subjectSlug: string;
  topicSlugs: string[];
  inMistakeBank: boolean;
  bookmarked: boolean;
  personalNote: string;
  timesAttempted: number;
  timesCorrect: number;
  timesWrong: number;
  consecutiveCorrect: number;
  lastAttemptedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const UserQuestionProgressSchema = new Schema<IUserQuestionProgress>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    questionId: { type: Schema.Types.ObjectId, ref: "Question", required: true },
    subjectSlug: { type: String, required: true, index: true },
    topicSlugs: { type: [String], default: [] },
    inMistakeBank: { type: Boolean, default: false },
    bookmarked: { type: Boolean, default: false },
    personalNote: { type: String, default: "", maxlength: 1000 },
    timesAttempted: { type: Number, default: 0 },
    timesCorrect: { type: Number, default: 0 },
    timesWrong: { type: Number, default: 0 },
    consecutiveCorrect: { type: Number, default: 0 },
    lastAttemptedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

UserQuestionProgressSchema.index({ userId: 1, questionId: 1 }, { unique: true });
UserQuestionProgressSchema.index({ userId: 1, inMistakeBank: 1 });
UserQuestionProgressSchema.index({ userId: 1, bookmarked: 1 });

export const UserQuestionProgress: Model<IUserQuestionProgress> =
  mongoose.models.UserQuestionProgress ||
  mongoose.model<IUserQuestionProgress>("UserQuestionProgress", UserQuestionProgressSchema);
