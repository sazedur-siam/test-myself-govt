import mongoose, { Schema, type Model } from "mongoose";
import type { TrackSlug } from "@/lib/tracks";

export interface ITopic {
  slug: string;
  nameEn: string;
  nameBn?: string;
}

export interface ISubject {
  _id: mongoose.Types.ObjectId;
  slug: string;
  nameEn: string;
  nameBn: string;
  category: "general" | "ict_basic" | "cse_core";
  applicableTracks: TrackSlug[];
  order: number;
  topics: ITopic[];
  createdAt: Date;
  updatedAt: Date;
}

const TopicSchema = new Schema<ITopic>(
  {
    slug: { type: String, required: true, trim: true },
    nameEn: { type: String, required: true, trim: true },
    nameBn: { type: String, default: "" },
  },
  { _id: false }
);

const SubjectSchema = new Schema<ISubject>(
  {
    slug: { type: String, required: true, unique: true, index: true },
    nameEn: { type: String, required: true, trim: true },
    nameBn: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ["general", "ict_basic", "cse_core"],
      required: true,
      index: true,
    },
    applicableTracks: {
      type: [String],
      enum: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
      required: true,
    },
    order: { type: Number, default: 100 },
    topics: { type: [TopicSchema], default: [] },
  },
  { timestamps: true }
);

export const Subject: Model<ISubject> =
  mongoose.models.Subject || mongoose.model<ISubject>("Subject", SubjectSchema);
