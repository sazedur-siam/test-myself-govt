import mongoose, { Schema, type Model } from "mongoose";

export interface IStudyNote {
  _id: mongoose.Types.ObjectId;
  slug: string;
  subjectSlug: string;
  title: string;
  markdown: string;
  bookSource?: {
    bookTitle?: string;
    page?: number | null;
  };
  createdAt: Date;
  updatedAt: Date;
}

const StudyNoteSchema = new Schema<IStudyNote>(
  {
    slug: { type: String, required: true, unique: true },
    subjectSlug: { type: String, required: true, index: true },
    title: { type: String, required: true },
    markdown: { type: String, required: true },
    bookSource: {
      bookTitle: { type: String, default: "" },
      page: { type: Number, default: null },
    },
  },
  { timestamps: true }
);

export const StudyNote: Model<IStudyNote> =
  mongoose.models.StudyNote || mongoose.model<IStudyNote>("StudyNote", StudyNoteSchema);
