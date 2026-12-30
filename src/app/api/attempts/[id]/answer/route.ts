import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { getAttemptOrExpire } from "@/lib/attempt-service";
import { saveAnswerSchema } from "@/lib/validators";
import { Question } from "@/models/Question";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { id } = await context.params;
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ error: "Invalid attempt ID" }, { status: 400 });
    }

    const body = await req.json();
    const parsed = saveAnswerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid answer payload" },
        { status: 400 }
      );
    }

    await connectDB();
    const attempt = await getAttemptOrExpire(id, user._id);
    if (!attempt) {
      return NextResponse.json({ error: "Attempt not found" }, { status: 404 });
    }
    if (attempt.status !== "in_progress") {
      return NextResponse.json(
        { error: "Attempt is already submitted", status: attempt.status },
        { status: 409 }
      );
    }

    const entry = attempt.answers.find(
      (a) => a.questionId.toString() === parsed.data.questionId
    );
    if (!entry) {
      return NextResponse.json(
        { error: "Question not part of this attempt" },
        { status: 400 }
      );
    }

    if (parsed.data.selectedKey !== undefined) {
      entry.selectedKey = parsed.data.selectedKey;
    }
    if (parsed.data.flagged !== undefined) {
      entry.flagged = parsed.data.flagged;
    }
    if (parsed.data.timeSpentSec !== undefined) {
      entry.timeSpentSec = parsed.data.timeSpentSec;
    }

    await attempt.save();

    if (attempt.mode === "practice" && parsed.data.selectedKey) {
      const q = await Question.findById(parsed.data.questionId)
        .select("correctKey explanation")
        .lean();
      if (q) {
        return NextResponse.json({
          ok: true,
          practiceFeedback: {
            isCorrect: parsed.data.selectedKey === q.correctKey,
            correctKey: q.correctKey,
            explanation: q.explanation,
          },
        });
      }
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to save answer" },
      { status: 500 }
    );
  }
}
