import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { Question } from "@/models/Question";
import { UserQuestionProgress } from "@/models/UserQuestionProgress";

const bookmarkPayloadSchema = z.object({
  questionId: z.string().min(1),
  bookmarked: z.boolean().optional(),
  inMistakeBank: z.boolean().optional(),
  personalNote: z.string().max(1000).optional(),
});

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    const parsed = bookmarkPayloadSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid payload" },
        { status: 400 }
      );
    }

    if (!mongoose.isValidObjectId(parsed.data.questionId)) {
      return NextResponse.json({ error: "Invalid question ID" }, { status: 400 });
    }

    await connectDB();
    const q = await Question.findById(parsed.data.questionId)
      .select("subjectSlug topicSlugs")
      .lean();
    if (!q) {
      return NextResponse.json({ error: "Question not found" }, { status: 404 });
    }

    const updateFields: Record<string, unknown> = {};
    if (parsed.data.bookmarked !== undefined) updateFields.bookmarked = parsed.data.bookmarked;
    if (parsed.data.inMistakeBank !== undefined) {
      updateFields.inMistakeBank = parsed.data.inMistakeBank;
    }
    if (parsed.data.personalNote !== undefined) {
      updateFields.personalNote = parsed.data.personalNote;
    }

    const doc = await UserQuestionProgress.findOneAndUpdate(
      { userId: user._id, questionId: q._id },
      {
        $set: updateFields,
        $setOnInsert: {
          userId: user._id,
          questionId: q._id,
          subjectSlug: q.subjectSlug,
          topicSlugs: q.topicSlugs ?? [],
        },
      },
      { upsert: true, new: true }
    ).lean();

    return NextResponse.json({
      ok: true,
      progress: {
        bookmarked: doc?.bookmarked ?? false,
        inMistakeBank: doc?.inMistakeBank ?? false,
        personalNote: doc?.personalNote ?? "",
      },
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update bookmark" },
      { status: 500 }
    );
  }
}
