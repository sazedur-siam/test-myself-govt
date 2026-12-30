import mongoose, { Schema, type Model } from "mongoose";
import type { ExamPattern, TrackSlug } from "@/lib/tracks";

export interface IModelTestSection {
  title: string;
  subjectSlug: string;
  questionIds: mongoose.Types.ObjectId[];
}

export interface IModelTest {
  _id: mongoose.Types.ObjectId;
  slug: string;
  title: string;
  titleBn: string;
  description: string;
  trackSlug: TrackSlug;
  examPattern: ExamPattern;
  examType: "preset_model_test" | "chapter_model_test" | "past_paper" | "subject_final";
  durationMinutes: number;
  totalMarks: number;
  markPerQuestion: number;
  negativeMarkPerWrong: number;
  passPercentage: number;
  shuffleQuestions: boolean;
  sections: IModelTestSection[];
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const SectionSchema = new Schema<IModelTestSection>(
  {
    title: { type: String, required: true },
    subjectSlug: { type: String, required: true },
    questionIds: [{ type: Schema.Types.ObjectId, ref: "Question" }],
  },
  { _id: false }
);

const ModelTestSchema = new Schema<IModelTest>(
  {
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    titleBn: { type: String, default: "" },
    description: { type: String, default: "" },
    trackSlug: {
      type: String,
      enum: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
      required: true,
      index: true,
    },
    examPattern: {
      type: String,
      enum: ["bank", "bcs_bpsc", "buet", "others", "computer_operator", "general_9_11"],
      required: true,
    },
    examType: {
      type: String,
      enum: ["preset_model_test", "chapter_model_test", "past_paper", "subject_final"],
      default: "preset_model_test",
    },
    durationMinutes: { type: Number, required: true, min: 1 },
    totalMarks: { type: Number, required: true, min: 1 },
    markPerQuestion: { type: Number, default: 1 },
    negativeMarkPerWrong: { type: Number, default: 0.25 },
    passPercentage: { type: Number, default: 50 },
    shuffleQuestions: { type: Boolean, default: false },
    sections: { type: [SectionSchema], default: [] },
    isPublished: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

export const ModelTest: Model<IModelTest> =
  mongoose.models.ModelTest || mongoose.model<IModelTest>("ModelTest", ModelTestSchema);
