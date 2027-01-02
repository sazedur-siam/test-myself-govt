import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { getAttemptOrExpire } from "@/lib/attempt-service";
import {
  applyOptionOrder,
  mapOriginalKeyToDisplayed,
  normalizeOptionOrder,
  rewriteExplanationAnswerKey,
  type OptionKey,
} from "@/lib/question-shuffle";
import { Question } from "@/models/Question";
import { UserQuestionProgress } from "@/models/UserQuestionProgress";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { id } = await context.params;
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ error: "Invalid attempt ID" }, { status: 400 });
    }

    await connectDB();
    const attempt = await getAttemptOrExpire(id, user._id);
    if (!attempt) {
      return NextResponse.json({ error: "Attempt not found" }, { status: 404 });
    }

    const [questions, progressDocs] = await Promise.all([
      Question.find({ _id: { $in: attempt.questionOrder } }).lean(),
      UserQuestionProgress.find({
        userId: user._id,
        questionId: { $in: attempt.questionOrder },
      }).lean(),
    ]);

    const questionMap = new Map(questions.map((q) => [q._id.toString(), q]));
    const answerMap = new Map(
      attempt.answers.map((a) => [a.questionId.toString(), a])
    );
    const progressMap = new Map(
      progressDocs.map((p) => [p.questionId.toString(), p])
    );

    const isCompleted = attempt.status !== "in_progress";
    const optionOrders = (attempt.optionOrders ?? {}) as Record<string, OptionKey[]>;

    const orderedQuestions = attempt.questionOrder
      .map((qid) => {
        const q = questionMap.get(qid.toString());
        if (!q) return null;
        const ans = answerMap.get(qid.toString());
        const prog = progressMap.get(qid.toString());
        const order = normalizeOptionOrder(optionOrders[qid.toString()]);
        const displayedOptions = applyOptionOrder(q.options, order);
        const displayedCorrectKey = mapOriginalKeyToDisplayed(q.correctKey, order);

        // Never reveal answers or explanations until Submit (for both Main and Practice modes)
        const revealSolution = isCompleted;

        return {
          id: q._id.toString(),
          questionType: q.questionType,
          language: q.language,
          sourceCategory: q.sourceCategory,
          examPattern: q.examPattern,
          stem: q.stem,
          options: displayedOptions,
          subjectSlug: q.subjectSlug,
          topicSlugs: q.topicSlugs,
          difficulty: q.difficulty,
          examTags: q.examTags,
          bookSource: q.bookSource,
          selectedKey: ans?.selectedKey ?? null,
          flagged: ans?.flagged ?? false,
          timeSpentSec: ans?.timeSpentSec ?? 0,
          bookmarked: prog?.bookmarked ?? false,
          personalNote: prog?.personalNote ?? "",
          ...(revealSolution
            ? {
                correctKey: displayedCorrectKey,
                explanation: {
                  ...q.explanation,
                  markdown: rewriteExplanationAnswerKey(
                    q.explanation?.markdown,
                    q.correctKey,
                    displayedCorrectKey
                  ),
                },
              }
            : {}),
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    return NextResponse.json({
      attempt: {
        id: attempt._id.toString(),
        title: attempt.title,
        trackSlug: attempt.trackSlug,
        mode: attempt.mode,
        status: attempt.status,
        durationMinutes: attempt.durationMinutes,
        markPerQuestion: attempt.markPerQuestion,
        negativeMarkPerWrong: attempt.negativeMarkPerWrong,
        passPercentage: attempt.passPercentage,
        startedAt: attempt.startedAt,
        expiresAt: attempt.expiresAt,
        submittedAt: attempt.submittedAt,
        serverNow: new Date().toISOString(),
        summary: attempt.summary ?? null,
      },
      questions: orderedQuestions,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to load attempt" },
      { status: 500 }
    );
  }
}
