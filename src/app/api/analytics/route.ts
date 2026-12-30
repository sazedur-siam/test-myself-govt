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
        .limit(30)
        .lean(),
      UserQuestionProgress.find({ userId: user._id }).lean(),
      TypingAttempt.find({ userId: user._id }).sort({ createdAt: -1 }).limit(20).lean(),
    ]);

    const subjectNameMap = new Map(subjects.map((s) => [s.slug, s]));

    let totalAnswered = 0;
    let totalCorrect = 0;
    let activeMistakes = 0;
    let bookmarksCount = 0;

    const subjectStatsMap = new Map<
      string,
      {
        subjectSlug: string;
        subjectName: string;
        subjectNameBn: string;
        category: string;
        attempted: number;
        correct: number;
        mistakes: number;
      }
    >();

    for (const p of progressDocs) {
      totalAnswered += p.timesAttempted;
      totalCorrect += p.timesCorrect;
      if (p.inMistakeBank) activeMistakes += 1;
      if (p.bookmarked) bookmarksCount += 1;

      const subMeta = subjectNameMap.get(p.subjectSlug);
      const entry = subjectStatsMap.get(p.subjectSlug) ?? {
        subjectSlug: p.subjectSlug,
        subjectName: subMeta?.nameEn ?? p.subjectSlug,
        subjectNameBn: subMeta?.nameBn ?? "",
        category: subMeta?.category ?? "general",
        attempted: 0,
        correct: 0,
        mistakes: 0,
      };
      entry.attempted += p.timesAttempted;
      entry.correct += p.timesCorrect;
      if (p.inMistakeBank) entry.mistakes += 1;
      subjectStatsMap.set(p.subjectSlug, entry);
    }

    const subjectHeatmap = Array.from(subjectStatsMap.values())
      .map((s) => {
        const accuracy = s.attempted > 0 ? Math.round((s.correct / s.attempted) * 100) : 0;
        const level: "strong" | "moderate" | "weak" =
          accuracy >= 75 ? "strong" : accuracy >= 50 ? "moderate" : "weak";
        return { ...s, accuracy, level };
      })
      .sort((a, b) => a.accuracy - b.accuracy);

    const scoreTrend = [...submittedAttempts]
      .reverse()
      .slice(-12)
      .map((a) => ({
        id: a._id.toString(),
        title: a.title,
        percentage: a.summary?.percentage ?? 0,
        netScore: a.summary?.netScore ?? 0,
        maxScore: a.summary?.maxScore ?? 0,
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
        uniquePracticed,
      };
    });

    const bestEnWpm = typingAttempts
      .filter((t) => t.language === "en")
      .reduce((m, t) => Math.max(m, t.netWpm), 0);
    const bestBnWpm = typingAttempts
      .filter((t) => t.language === "bn")
      .reduce((m, t) => Math.max(m, t.netWpm), 0);

    return NextResponse.json({
      overview: {
        totalBankQuestions,
        totalExamsTaken: submittedAttempts.length,
        uniqueQuestionsPracticed: progressDocs.length,
        overallAccuracy:
          totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0,
        activeMistakes,
        bookmarksCount,
        bestEnWpm: Math.round(bestEnWpm * 10) / 10,
        bestBnWpm: Math.round(bestBnWpm * 10) / 10,
      },
      trackReadiness,
      subjectHeatmap,
      scoreTrend,
      recentAttempts: submittedAttempts.slice(0, 6).map((a) => ({
        id: a._id.toString(),
        title: a.title,
        trackSlug: a.trackSlug,
        mode: a.mode,
        status: a.status,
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
