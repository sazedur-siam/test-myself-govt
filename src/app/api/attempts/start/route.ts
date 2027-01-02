import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import {
  buildOptionOrder,
  shuffleArray,
  type OptionKey,
} from "@/lib/question-shuffle";
import { DEFAULT_PASS_PERCENTAGE } from "@/lib/scoring";
import { startAttemptSchema } from "@/lib/validators";
import { ModelTest } from "@/models/ModelTest";
import { Question } from "@/models/Question";
import { TestAttempt } from "@/models/TestAttempt";
import { UserQuestionProgress } from "@/models/UserQuestionProgress";

function normalizeStemKey(markdown: string): string {
  return markdown
    .toLowerCase()
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, "$1/$2")
    .replace(/[^\p{L}\p{N}\s/]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function buildOptionOrdersMap(
  docs: { _id: mongoose.Types.ObjectId; options: { key: OptionKey; markdown: string }[] }[]
): Record<string, OptionKey[]> {
  const map: Record<string, OptionKey[]> = {};
  for (const doc of docs) {
    map[doc._id.toString()] = buildOptionOrder(doc.options);
  }
  return map;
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

      // Shuffle questions within each section so section grouping stays clear
      // while question order varies on every attempt/retake.
      const seenInTest = new Set<string>();
      const questionIds: mongoose.Types.ObjectId[] = [];
      for (const sec of modelTest.sections) {
        const shuffledSec = shuffleArray(sec.questionIds);
        for (const qid of shuffledSec) {
          const idStr = qid.toString();
          if (seenInTest.has(idStr)) continue;
          seenInTest.add(idStr);
          questionIds.push(qid);
        }
      }

      if (questionIds.length === 0) {
        return NextResponse.json(
          { error: "This model test has no questions yet." },
          { status: 400 }
        );
      }

      const qDocs = await Question.find({ _id: { $in: questionIds } })
        .select("_id options")
        .lean();
      const optionOrders = buildOptionOrdersMap(qDocs);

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
        passPercentage: DEFAULT_PASS_PERCENTAGE,
        durationMinutes: modelTest.durationMinutes,
        questionOrder: questionIds,
        optionOrders,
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
      const [seenProgress, recentAttempts] = await Promise.all([
        UserQuestionProgress.find({ userId: user._id }).select("questionId").lean(),
        TestAttempt.find({ userId: user._id })
          .sort({ createdAt: -1 })
          .limit(30)
          .select("questionOrder")
          .lean(),
      ]);
      const excludeIds = new Set<string>();
      for (const s of seenProgress) excludeIds.add(s.questionId.toString());
      for (const a of recentAttempts) {
        for (const qid of a.questionOrder) excludeIds.add(qid.toString());
      }
      if (excludeIds.size > 0) {
        qFilter._id = {
          $nin: [...excludeIds].map((id) => new mongoose.Types.ObjectId(id)),
        };
      }
    }

    const candidates = await Question.find(qFilter)
      .select("_id options stem.markdown stem.code")
      .lean();
    if (candidates.length === 0) {
      return NextResponse.json(
        {
          error:
            "No matching questions found for your filters. Try broadening the subjects or pool.",
        },
        { status: 400 }
      );
    }

    // Smart anti-repeat selection:
    // For pool === "all", prioritize truly unseen questions first, then
    // least-recently / least-frequently seen questions so every new exam feels fresh.
    let orderedCandidates = shuffleArray(candidates);

    if (customConfig.pool === "all") {
      const [progressDocs, recentAttempts] = await Promise.all([
        UserQuestionProgress.find({ userId: user._id })
          .select("questionId timesAttempted lastAttemptedAt")
          .lean(),
        TestAttempt.find({ userId: user._id })
          .sort({ createdAt: -1 })
          .limit(20)
          .select("questionOrder createdAt")
          .lean(),
      ]);

      const exposureMap = new Map<
        string,
        { count: number; lastSeenMs: number }
      >();

      for (const p of progressDocs) {
        exposureMap.set(p.questionId.toString(), {
          count: Math.max(1, p.timesAttempted || 0),
          lastSeenMs: p.lastAttemptedAt ? new Date(p.lastAttemptedAt).getTime() : 0,
        });
      }

      for (const a of recentAttempts) {
        const ts = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        for (const qid of a.questionOrder) {
          const key = qid.toString();
          const prev = exposureMap.get(key);
          if (!prev) {
            exposureMap.set(key, { count: 1, lastSeenMs: ts });
          } else {
            prev.count += 1;
            if (ts > prev.lastSeenMs) prev.lastSeenMs = ts;
          }
        }
      }

      // Shuffle first for tie-breaking, then bucket by exposure count and recency
      orderedCandidates = shuffleArray(candidates).sort((a, b) => {
        const expA = exposureMap.get(a._id.toString());
        const expB = exposureMap.get(b._id.toString());
        const countA = expA?.count ?? 0;
        const countB = expB?.count ?? 0;
        if (countA !== countB) return countA - countB;
        const lastA = expA?.lastSeenMs ?? 0;
        const lastB = expB?.lastSeenMs ?? 0;
        // Bucket recency to 1-hour windows so ties stay randomized
        const bucketA = Math.floor(lastA / 3_600_000);
        const bucketB = Math.floor(lastB / 3_600_000);
        return bucketA - bucketB;
      });
    }

    // Avoid putting two near-identical text stems (without code blocks) into the same test
    const targetCount = Math.min(customConfig.count, orderedCandidates.length);
    const chosenDocs: typeof candidates = [];
    const seenStems = new Set<string>();
    const skippedDocs: typeof candidates = [];

    for (const doc of orderedCandidates) {
      if (chosenDocs.length >= targetCount) break;
      const hasCode = Boolean(doc.stem.code && doc.stem.code.trim().length > 0);
      if (hasCode) {
        chosenDocs.push(doc);
        continue;
      }
      const normKey = normalizeStemKey(doc.stem.markdown);
      // Generic stems like "choose the correctly spelt word" are distinct by options, so only dedupe specific stems (>= 28 chars)
      if (normKey.length >= 28 && seenStems.has(normKey)) {
        skippedDocs.push(doc);
        continue;
      }
      if (normKey.length >= 28) seenStems.add(normKey);
      chosenDocs.push(doc);
    }

    // Fill any shortfall if user asked for more than unique stems
    for (const doc of skippedDocs) {
      if (chosenDocs.length >= targetCount) break;
      chosenDocs.push(doc);
    }

    const finalChosen = shuffleArray(chosenDocs);
    const chosenIds = finalChosen.map((c) => c._id);
    const optionOrders = buildOptionOrdersMap(finalChosen);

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
      passPercentage: DEFAULT_PASS_PERCENTAGE,
      durationMinutes: customConfig.durationMinutes,
      questionOrder: chosenIds,
      optionOrders,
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
