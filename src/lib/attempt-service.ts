import mongoose from "mongoose";
import { mapOriginalKeyToDisplayed } from "@/lib/question-shuffle";
import { DEFAULT_PASS_PERCENTAGE, scoreAttempt } from "@/lib/scoring";
import { Question } from "@/models/Question";
import { Subject } from "@/models/Subject";
import { TestAttempt, type ITestAttempt } from "@/models/TestAttempt";
import { UserQuestionProgress } from "@/models/UserQuestionProgress";

export async function finalizeAttempt(
  attemptDoc: mongoose.Document & ITestAttempt,
  reason: "submitted" | "expired_auto_submitted" = "submitted"
) {
  if (attemptDoc.status !== "in_progress") {
    return attemptDoc;
  }

  const questionIds = attemptDoc.questionOrder;
  const [questions, subjects] = await Promise.all([
    Question.find({ _id: { $in: questionIds } }).lean(),
    Subject.find({}).select("slug nameEn").lean(),
  ]);

  const subjectMap = new Map(subjects.map((s) => [s.slug, s.nameEn]));
  const questionMap = new Map(questions.map((q) => [q._id.toString(), q]));
  const answerMap = new Map(
    attemptDoc.answers.map((a) => [a.questionId.toString(), a])
  );
  const optionOrders = (attemptDoc.optionOrders ?? {}) as Record<
    string,
    ("A" | "B" | "C" | "D")[]
  >;

  const scoreable = questionIds
    .map((qid) => {
      const q = questionMap.get(qid.toString());
      if (!q) return null;
      const ans = answerMap.get(qid.toString());
      const displayedCorrectKey = mapOriginalKeyToDisplayed(
        q.correctKey,
        optionOrders[qid.toString()]
      );
      return {
        questionId: q._id.toString(),
        subjectSlug: q.subjectSlug,
        subjectName: subjectMap.get(q.subjectSlug) ?? q.subjectSlug,
        selectedKey: ans?.selectedKey ?? null,
        correctKey: displayedCorrectKey,
      };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const summary = scoreAttempt(scoreable, {
    markPerQuestion: attemptDoc.markPerQuestion,
    negativeMarkPerWrong: attemptDoc.negativeMarkPerWrong,
    passPercentage: DEFAULT_PASS_PERCENTAGE,
  });

  attemptDoc.status = reason;
  attemptDoc.submittedAt = new Date();
  attemptDoc.summary = summary;
  await attemptDoc.save();

  // Update UserQuestionProgress (Mistake Bank) & Question stats for attempted items
  const now = new Date();
  const qStatOps: mongoose.AnyBulkWriteOperation[] = [];

  for (const item of scoreable) {
    if (!item.selectedKey) continue;
    const q = questionMap.get(item.questionId);
    if (!q) continue;
    const isCorrect = item.selectedKey === item.correctKey;

    qStatOps.push({
      updateOne: {
        filter: { _id: q._id },
        update: {
          $inc: {
            "stats.attempts": 1,
            "stats.correct": isCorrect ? 1 : 0,
          },
        },
      },
    });

    const existing = await UserQuestionProgress.findOne({
      userId: attemptDoc.userId,
      questionId: q._id,
    });

    if (!existing) {
      await UserQuestionProgress.create({
        userId: attemptDoc.userId,
        questionId: q._id,
        subjectSlug: q.subjectSlug,
        topicSlugs: q.topicSlugs ?? [],
        inMistakeBank: !isCorrect,
        bookmarked: false,
        timesAttempted: 1,
        timesCorrect: isCorrect ? 1 : 0,
        timesWrong: isCorrect ? 0 : 1,
        consecutiveCorrect: isCorrect ? 1 : 0,
        lastAttemptedAt: now,
      });
    } else {
      existing.timesAttempted += 1;
      existing.lastAttemptedAt = now;
      if (isCorrect) {
        existing.timesCorrect += 1;
        existing.consecutiveCorrect += 1;
        // Graduate out of Mistake Bank after 2 consecutive correct answers
        if (existing.consecutiveCorrect >= 2) {
          existing.inMistakeBank = false;
        }
      } else {
        existing.timesWrong += 1;
        existing.consecutiveCorrect = 0;
        existing.inMistakeBank = true;
      }
      await existing.save();
    }
  }

  if (qStatOps.length > 0) {
    await Question.bulkWrite(qStatOps, { ordered: false });
  }

  return attemptDoc;
}

export async function getAttemptOrExpire(
  attemptId: string,
  userId: mongoose.Types.ObjectId
) {
  const attempt = await TestAttempt.findOne({ _id: attemptId, userId });
  if (!attempt) return null;

  if (
    attempt.status === "in_progress" &&
    Date.now() > attempt.expiresAt.getTime()
  ) {
    await finalizeAttempt(attempt, "expired_auto_submitted");
  }

  return attempt;
}
