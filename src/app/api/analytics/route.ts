import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { EXAM_TRACKS } from "@/lib/tracks";
import { Question } from "@/models/Question";
import { Subject } from "@/models/Subject";
import { TestAttempt } from "@/models/TestAttempt";
import { TypingAttempt } from "@/models/TypingAttempt";
import { UserQuestionProgress } from "@/models/UserQuestionProgress";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    await connectDB();

    const [
      totalBankQuestions,
      subjects,
      submittedAttempts,
      progressDocs,
      typingAttempts,
    ] = await Promise.all([
      Question.countDocuments({ status: "published" }),
      Subject.find({}).sort({ order: 1 }).lean(),
      TestAttempt.find({
        userId: user._id,
        status: { $ne: "in_progress" },
      })
        .sort({ submittedAt: -1 })
        .limit(50)
        .lean(),
      UserQuestionProgress.find({ userId: user._id }).lean(),
      TypingAttempt.find({ userId: user._id }).sort({ createdAt: -1 }).limit(25).lean(),
    ]);

    const subjectNameMap = new Map(subjects.map((s) => [s.slug, s]));

    let totalAnswered = 0;
    let totalCorrect = 0;
    let totalWrong = 0;
    let activeMistakes = 0;
    let masteredQuestions = 0;
    let bookmarksCount = 0;

    const subjectStatsMap = new Map<
      string,
      {
        subjectSlug: string;
        subjectName: string;
        subjectNameBn: string;
        category: "general" | "ict_basic" | "cse_core";
        attempted: number;
        correct: number;
        wrong: number;
        mistakes: number;
      }
    >();

    const categoryMap = new Map<
      "cse_core" | "ict_basic" | "general",
      { category: "cse_core" | "ict_basic" | "general"; label: string; attempted: number; correct: number; wrong: number }
    >([
      ["cse_core", { category: "cse_core", label: "Core CSE & IT (Track A)", attempted: 0, correct: 0, wrong: 0 }],
      ["ict_basic", { category: "ict_basic", label: "Operational ICT & MS Office (Track B)", attempted: 0, correct: 0, wrong: 0 }],
      ["general", { category: "general", label: "General Line — Strict Gr 9–11 (Track C)", attempted: 0, correct: 0, wrong: 0 }],
    ]);

    for (const p of progressDocs) {
      totalAnswered += p.timesAttempted;
      totalCorrect += p.timesCorrect;
      totalWrong += p.timesWrong;
      if (p.inMistakeBank) activeMistakes += 1;
      if (p.consecutiveCorrect >= 2) masteredQuestions += 1;
      if (p.bookmarked) bookmarksCount += 1;

      const subMeta = subjectNameMap.get(p.subjectSlug);
      const cat = (subMeta?.category ?? "general") as "general" | "ict_basic" | "cse_core";

      const entry = subjectStatsMap.get(p.subjectSlug) ?? {
        subjectSlug: p.subjectSlug,
        subjectName: subMeta?.nameEn ?? p.subjectSlug,
        subjectNameBn: subMeta?.nameBn ?? "",
        category: cat,
        attempted: 0,
        correct: 0,
        wrong: 0,
        mistakes: 0,
      };
      entry.attempted += p.timesAttempted;
      entry.correct += p.timesCorrect;
      entry.wrong += p.timesWrong;
      if (p.inMistakeBank) entry.mistakes += 1;
      subjectStatsMap.set(p.subjectSlug, entry);

      const catEntry = categoryMap.get(cat);
      if (catEntry) {
        catEntry.attempted += p.timesAttempted;
        catEntry.correct += p.timesCorrect;
        catEntry.wrong += p.timesWrong;
      }
    }

    const subjectHeatmap = Array.from(subjectStatsMap.values())
      .map((s) => {
        const accuracy = s.attempted > 0 ? Math.round((s.correct / s.attempted) * 100) : 0;
        const level: "strong" | "moderate" | "weak" =
          accuracy >= 75 ? "strong" : accuracy >= 50 ? "moderate" : "weak";
        return { ...s, accuracy, level };
      })
      .sort((a, b) => a.accuracy - b.accuracy);

    const categoryBreakdown = Array.from(categoryMap.values()).map((c) => ({
      ...c,
      accuracy: c.attempted > 0 ? Math.round((c.correct / c.attempted) * 100) : 0,
    }));

    // Exam-level metrics & Negative Marking Impact
    let mainExamsCount = 0;
    let practiceExamsCount = 0;
    let passedExamsCount = 0;
    let sumPct = 0;
    let bestExamPercentage = 0;
    let totalPositiveMarks = 0;
    let totalNegativeMarksLost = 0;
    let totalNetMarks = 0;
    let totalMaxMarks = 0;

    for (const a of submittedAttempts) {
      if (a.mode === "exam") mainExamsCount += 1;
      else practiceExamsCount += 1;

      const s = a.summary;
      if (s) {
        if (s.passed) passedExamsCount += 1;
        sumPct += s.percentage ?? 0;
        bestExamPercentage = Math.max(bestExamPercentage, s.percentage ?? 0);
        totalPositiveMarks += s.positiveMarks ?? 0;
        totalNegativeMarksLost += s.negativePenalty ?? 0;
        totalNetMarks += s.netScore ?? 0;
        totalMaxMarks += s.maxScore ?? 0;
      }
    }

    const totalExamsTaken = submittedAttempts.length;
    const averageNetPercentage =
      totalExamsTaken > 0 ? Math.round((sumPct / totalExamsTaken) * 10) / 10 : 0;
    const passRatePercent =
      totalExamsTaken > 0 ? Math.round((passedExamsCount / totalExamsTaken) * 100) : 0;

    const scoreTrend = [...submittedAttempts]
      .reverse()
      .slice(-16)
      .map((a) => ({
        id: a._id.toString(),
        title: a.title,
        mode: a.mode,
        trackSlug: a.trackSlug ?? null,
        percentage: a.summary?.percentage ?? 0,
        accuracyPercent: a.summary?.accuracyPercent ?? 0,
        netScore: a.summary?.netScore ?? 0,
        maxScore: a.summary?.maxScore ?? 0,
        negativePenalty: a.summary?.negativePenalty ?? 0,
        submittedAt: a.submittedAt,
        passed: a.summary?.passed ?? false,
      }));

    // Per-track readiness score
    const trackReadiness = EXAM_TRACKS.map((track) => {
      const trackAttempts = submittedAttempts.filter((a) => a.trackSlug === track.slug);
      const avgPct =
        trackAttempts.length > 0
          ? Math.round(
              trackAttempts.reduce((acc, a) => acc + (a.summary?.percentage ?? 0), 0) /
                trackAttempts.length
            )
          : 0;
      const bestPct = trackAttempts.reduce(
        (m, a) => Math.max(m, a.summary?.percentage ?? 0),
        0
      );
      const passedCount = trackAttempts.filter((a) => a.summary?.passed).length;
      const trackSubjectSlugs = new Set(
        subjects
          .filter((s) => s.applicableTracks.includes(track.slug))
          .map((s) => s.slug)
      );
      const uniquePracticed = progressDocs.filter((p) =>
        trackSubjectSlugs.has(p.subjectSlug)
      ).length;

      return {
        slug: track.slug,
        titleEn: track.titleEn,
        titleBn: track.titleBn,
        gradeRange: track.gradeRange,
        attemptsCount: trackAttempts.length,
        averagePercentage: avgPct,
        bestPercentage: Math.round(bestPct),
        passRate:
          trackAttempts.length > 0
            ? Math.round((passedCount / trackAttempts.length) * 100)
            : 0,
        uniquePracticed,
      };
    });

    const bestEnWpm = typingAttempts
      .filter((t) => t.language === "en")
      .reduce((m, t) => Math.max(m, t.netWpm), 0);
    const bestBnWpm = typingAttempts
      .filter((t) => t.language === "bn")
      .reduce((m, t) => Math.max(m, t.netWpm), 0);

    const typingSummary = {
      totalTests: typingAttempts.length,
      bestEnWpm: Math.round(bestEnWpm * 10) / 10,
      bestBnWpm: Math.round(bestBnWpm * 10) / 10,
      passedTests: typingAttempts.filter((t) => t.passed).length,
      recent: typingAttempts.slice(0, 6).map((t) => ({
        id: t._id.toString(),
        language: t.language,
        netWpm: t.netWpm,
        accuracyPercent: t.accuracyPercent,
        targetWpm: t.targetWpm,
        passed: t.passed,
        createdAt: t.createdAt,
      })),
    };

    const round2 = (n: number) => Math.round(n * 100) / 100;

    return NextResponse.json({
      overview: {
        totalBankQuestions,
        totalExamsTaken,
        mainExamsCount,
        practiceExamsCount,
        uniqueQuestionsPracticed: progressDocs.length,
        coveragePercent:
          totalBankQuestions > 0
            ? Math.round((progressDocs.length / totalBankQuestions) * 100)
            : 0,
        overallAccuracy:
          totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0,
        totalAnswered,
        totalCorrect,
        totalWrong,
        averageNetPercentage,
        bestExamPercentage: Math.round(bestExamPercentage * 10) / 10,
        passRatePercent,
        activeMistakes,
        masteredQuestions,
        bookmarksCount,
        bestEnWpm: typingSummary.bestEnWpm,
        bestBnWpm: typingSummary.bestBnWpm,
      },
      negativeMarkingImpact: {
        totalPositiveMarks: round2(totalPositiveMarks),
        totalNegativeMarksLost: round2(totalNegativeMarksLost),
        totalNetMarks: round2(totalNetMarks),
        totalMaxMarks: round2(totalMaxMarks),
      },
      trackReadiness,
      categoryBreakdown,
      subjectHeatmap,
      scoreTrend,
      typingSummary,
      recentAttempts: submittedAttempts.slice(0, 20).map((a) => ({
        id: a._id.toString(),
        title: a.title,
        trackSlug: a.trackSlug,
        mode: a.mode,
        status: a.status,
        negativeMarkPerWrong: a.negativeMarkPerWrong,
        submittedAt: a.submittedAt,
        summary: a.summary,
      })),
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to load analytics" },
      { status: 500 }
    );
  }
}
