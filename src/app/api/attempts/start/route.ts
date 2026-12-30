import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { startAttemptSchema } from "@/lib/validators";
import { ModelTest } from "@/models/ModelTest";
import { Question } from "@/models/Question";
import { TestAttempt } from "@/models/TestAttempt";
import { UserQuestionProgress } from "@/models/UserQuestionProgress";

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    const parsed = startAttemptSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid exam request" },
        { status: 400 }
      );
    }

    await connectDB();

    const { modelTestId, mode, customConfig } = parsed.data;

    if (modelTestId) {
      if (!mongoose.isValidObjectId(modelTestId)) {
        return NextResponse.json({ error: "Invalid model test ID" }, { status: 400 });
      }
      const modelTest = await ModelTest.findById(modelTestId).lean();
      if (!modelTest || !modelTest.isPublished) {
        return NextResponse.json({ error: "Model test not found" }, { status: 404 });
      }

      let questionIds = modelTest.sections.flatMap((s) => s.questionIds);
      if (modelTest.shuffleQuestions) {
        questionIds = shuffleArray(questionIds);
      }

      if (questionIds.length === 0) {
        return NextResponse.json(
          { error: "This model test has no questions yet." },
          { status: 400 }
        );
      }

      const startedAt = new Date();
      const expiresAt = new Date(startedAt.getTime() + modelTest.durationMinutes * 60_000);

      const attempt = await TestAttempt.create({
        userId: user._id,
        modelTestId: modelTest._id,
        title: modelTest.title,
        trackSlug: modelTest.trackSlug,
        mode,
        markPerQuestion: modelTest.markPerQuestion,
        negativeMarkPerWrong: modelTest.negativeMarkPerWrong,
        passPercentage: modelTest.passPercentage,
        durationMinutes: modelTest.durationMinutes,
        questionOrder: questionIds,
        answers: questionIds.map((qid) => ({
          questionId: qid,
          selectedKey: null,
          flagged: false,
          timeSpentSec: 0,
        })),
        status: "in_progress",
        startedAt,
        expiresAt,
      });

      return NextResponse.json(
        { attemptId: attempt._id.toString() },
        { status: 201 }
      );
    }

    // Custom dynamic test builder
    if (!customConfig) {
      return NextResponse.json(
        { error: "Provide either modelTestId or customConfig" },
        { status: 400 }
      );
    }

    const qFilter: Record<string, unknown> = { status: "published" };
    if (customConfig.trackSlug) qFilter.applicableTracks = customConfig.trackSlug;
    if (customConfig.subjectSlugs.length > 0) {
      qFilter.subjectSlug = { $in: customConfig.subjectSlugs };
    }
    if (customConfig.topicSlugs.length > 0) {
      qFilter.topicSlugs = { $in: customConfig.topicSlugs };
    }
    if (customConfig.examPattern) qFilter.examPattern = customConfig.examPattern;
    if (customConfig.sourceCategory) qFilter.sourceCategory = customConfig.sourceCategory;

    if (customConfig.pool === "mistakes") {
      const mistakes = await UserQuestionProgress.find({
        userId: user._id,
        inMistakeBank: true,
      })
        .select("questionId")
        .lean();
      qFilter._id = { $in: mistakes.map((m) => m.questionId) };
    } else if (customConfig.pool === "bookmarked") {
      const bookmarks = await UserQuestionProgress.find({
        userId: user._id,
        bookmarked: true,
      })
        .select("questionId")
        .lean();
      qFilter._id = { $in: bookmarks.map((b) => b.questionId) };
    } else if (customConfig.pool === "unseen") {
      const seen = await UserQuestionProgress.find({ userId: user._id })
        .select("questionId")
        .lean();
      if (seen.length > 0) {
        qFilter._id = { $nin: seen.map((s) => s.questionId) };
      }
    }

    const candidates = await Question.find(qFilter).select("_id").lean();
    if (candidates.length === 0) {
      return NextResponse.json(
        {
          error:
            "No matching questions found for your filters. Try broadening the subjects or pool.",
        },
        { status: 400 }
      );
    }

    const chosenIds = shuffleArray(candidates.map((c) => c._id)).slice(
      0,
      Math.min(customConfig.count, candidates.length)
    );

    const startedAt = new Date();
    const expiresAt = new Date(
      startedAt.getTime() + customConfig.durationMinutes * 60_000
    );

    const poolLabel =
      customConfig.pool === "mistakes"
        ? "Mistake Bank Drill"
        : customConfig.pool === "bookmarked"
        ? "Bookmarked Revision"
        : customConfig.pool === "unseen"
        ? "Unseen Questions Test"
        : "Custom Model Test";

    const attempt = await TestAttempt.create({
      userId: user._id,
      modelTestId: null,
      title: customConfig.title || `${poolLabel} (${chosenIds.length} Qs)`,
      trackSlug: customConfig.trackSlug ?? null,
      mode,
      markPerQuestion: 1,
      negativeMarkPerWrong: customConfig.negativeMarkPerWrong,
      passPercentage: customConfig.passPercentage,
      durationMinutes: customConfig.durationMinutes,
      questionOrder: chosenIds,
      answers: chosenIds.map((qid) => ({
        questionId: qid,
        selectedKey: null,
        flagged: false,
        timeSpentSec: 0,
      })),
      status: "in_progress",
      startedAt,
      expiresAt,
    });

    return NextResponse.json(
      { attemptId: attempt._id.toString() },
      { status: 201 }
    );
  } catch (err) {
    console.error("Start attempt error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to start test" },
      { status: 500 }
    );
  }
}
