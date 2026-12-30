import mongoose, { Schema, type Model } from "mongoose";
import type { ExamPattern, SourceCategory, TrackSlug } from "@/lib/tracks";

export interface IQuestionOption {
  key: "A" | "B" | "C" | "D";
  markdown: string;
  imageUrl?: string | null;
}

export interface IExamTag {
  org: string;
  post?: string;
  year?: number | null;
  raw: string;
}

export interface IQuestion {
  _id: mongoose.Types.ObjectId;
  questionType: "mcq" | "short_written" | "coding" | "sql";
  language: "bn" | "en" | "mixed";
  sourceCategory: SourceCategory;
  examPattern?: ExamPattern | null;
  stem: {
    markdown: string;
    code?: string | null;
    codeLang?: string | null;
    imageUrl?: string | null;
    hasMath: boolean;
  };
  options: IQuestionOption[];
  correctKey: "A" | "B" | "C" | "D";
  explanation: {
    markdown: string;
    imageUrl?: string | null;
  };
  subjectSlug: string;
  topicSlugs: string[];
  applicableTracks: TrackSlug[];
  difficulty: "easy" | "medium" | "hard";
  examTags: IExamTag[];
  bookSource?: {
    bookTitle?: string;
    chapter?: string;
    section?: string;
    page?: number | null;
    questionNo?: number | null;
  };
  contentHash: string;
  reviewStatus: "verified" | "needs_review";
  reviewNote?: string | null;
  status: "published" | "draft" | "flagged";
  stats: {
    attempts: number;
    correct: number;
  };
  createdBy?: mongoose.Types.ObjectId | null;
  createdAt: Date;
  updatedAt: Date;
}

const OptionSchema = new Schema<IQuestionOption>(
  {
    key: { type: String, enum: ["A", "B", "C", "D"], required: true },
    markdown: { type: String, required: true },
    imageUrl: { type: String, default: null },
  },
  { _id: false }
);

const ExamTagSchema = new Schema<IExamTag>(
  {
    org: { type: String, required: true },
    post: { type: String, default: "" },
    year: { type: Number, default: null },
    raw: { type: String, required: true },
  },
  { _id: false }
);

const QuestionSchema = new Schema<IQuestion>(
  {
    questionType: {
      type: String,
      enum: ["mcq", "short_written", "coding", "sql"],
      default: "mcq",
    },
    language: { type: String, enum: ["bn", "en", "mixed"], default: "en" },
    sourceCategory: {
      type: String,
      enum: [
        "previous_year",
        "practice_mcq",
        "chapter_model_test",
        "website_practice_mcq",
        "past_paper_set",
        "custom",
      ],
      default: "custom",
      index: true,
    },
    examPattern: {
      type: String,
      enum: ["bank", "bcs_bpsc", "buet", "others", "computer_operator", "general_9_11", null],
      default: null,
      index: true,
    },
    stem: {
      markdown: { type: String, required: true },
      code: { type: String, default: null },
      codeLang: { type: String, default: null },
      imageUrl: { type: String, default: null },
      hasMath: { type: Boolean, default: false },
    },
    options: { type: [OptionSchema], required: true },
    correctKey: { type: String, enum: ["A", "B", "C", "D"], required: true },
    explanation: {
      markdown: { type: String, default: "" },
      imageUrl: { type: String, default: null },
    },
    subjectSlug: { type: String, required: true, index: true },
    topicSlugs: { type: [String], default: [], index: true },
    applicableTracks: {
      type: [String],
      enum: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
      required: true,
      index: true,
    },
    difficulty: { type: String, enum: ["easy", "medium", "hard"], default: "medium" },
    examTags: { type: [ExamTagSchema], default: [] },
    bookSource: {
      bookTitle: { type: String, default: "" },
      chapter: { type: String, default: "" },
      section: { type: String, default: "" },
      page: { type: Number, default: null },
      questionNo: { type: Number, default: null },
    },
    contentHash: { type: String, required: true, unique: true, index: true },
    reviewStatus: {
      type: String,
      enum: ["verified", "needs_review"],
      default: "verified",
      index: true,
    },
    reviewNote: { type: String, default: null },
    status: {
      type: String,
      enum: ["published", "draft", "flagged"],
      default: "published",
      index: true,
    },
    stats: {
      attempts: { type: Number, default: 0 },
      correct: { type: Number, default: 0 },
    },
    createdBy: { type: Schema.Types.ObjectId, ref: "User", default: null },
  },
  { timestamps: true }
);

QuestionSchema.index({ subjectSlug: 1, status: 1, sourceCategory: 1 });
QuestionSchema.index({ applicableTracks: 1, status: 1 });
QuestionSchema.index(
  { "stem.markdown": "text", "explanation.markdown": "text" },
  { default_language: "none", language_override: "textSearchLang" }
);

export const Question: Model<IQuestion> =
  mongoose.models.Question || mongoose.model<IQuestion>("Question", QuestionSchema);
