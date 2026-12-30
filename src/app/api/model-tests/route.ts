import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getCurrentUser, isAdminRole } from "@/lib/auth";
import { ModelTest } from "@/models/ModelTest";
import { TestAttempt } from "@/models/TestAttempt";

export async function GET(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    await connectDB();
    const { searchParams } = new URL(req.url);
    const track = searchParams.get("track");
    const examType = searchParams.get("examType");
    const includeUnpublished = searchParams.get("includeUnpublished") === "1";

    const filter: Record<string, unknown> = {};
    if (!(includeUnpublished && isAdminRole(user.role))) {
      filter.isPublished = true;
    }
    if (track && track !== "all") filter.trackSlug = track;
    if (examType && examType !== "all") filter.examType = examType;

    const [tests, attempts] = await Promise.all([
      ModelTest.find(filter).sort({ trackSlug: 1, createdAt: -1 }).lean(),
      TestAttempt.find({
        userId: user._id,
        modelTestId: { $ne: null },
        status: { $ne: "in_progress" },
      })
        .select("modelTestId summary.netScore summary.percentage summary.passed submittedAt")
        .sort({ submittedAt: -1 })
        .lean(),
    ]);

    const userStatsMap = new Map<
      string,
      { attemptsCount: number; bestPercentage: number; latestPercentage: number; passedOnce: boolean }
    >();

    for (const a of attempts) {
      if (!a.modelTestId || !a.summary) continue;
      const key = a.modelTestId.toString();
      const prev = userStatsMap.get(key);
      const pct = a.summary.percentage ?? 0;
      if (!prev) {
        userStatsMap.set(key, {
          attemptsCount: 1,
          bestPercentage: pct,
          latestPercentage: pct,
          passedOnce: Boolean(a.summary.passed),
        });
      } else {
        prev.attemptsCount += 1;
        prev.bestPercentage = Math.max(prev.bestPercentage, pct);
        prev.passedOnce = prev.passedOnce || Boolean(a.summary.passed);
      }
    }

    return NextResponse.json({
      modelTests: tests.map((t) => {
        const questionCount = t.sections.reduce((acc, s) => acc + s.questionIds.length, 0);
        return {
          id: t._id.toString(),
          slug: t.slug,
          title: t.title,
          titleBn: t.titleBn,
          description: t.description,
          trackSlug: t.trackSlug,
          examPattern: t.examPattern,
          examType: t.examType,
          durationMinutes: t.durationMinutes,
          totalMarks: t.totalMarks,
          markPerQuestion: t.markPerQuestion,
          negativeMarkPerWrong: t.negativeMarkPerWrong,
          passPercentage: t.passPercentage,
          questionCount,
          sections: t.sections.map((s) => ({
            title: s.title,
            subjectSlug: s.subjectSlug,
            count: s.questionIds.length,
          })),
          userStats: userStatsMap.get(t._id.toString()) ?? null,
        };
      }),
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to load model tests" },
      { status: 500 }
    );
  }
}
