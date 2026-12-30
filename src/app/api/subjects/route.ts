import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { Subject } from "@/models/Subject";
import { Question } from "@/models/Question";
import { StudyNote } from "@/models/StudyNote";
import { UserQuestionProgress } from "@/models/UserQuestionProgress";

export async function GET() {
  try {
    await connectDB();
    const user = await getCurrentUser();

    const [subjects, subjectStats, topicCounts, studyNotes, userProgress] =
      await Promise.all([
        Subject.find({}).sort({ order: 1, nameEn: 1 }).lean(),
        Question.aggregate([
          { $match: { status: "published" } },
          {
            $group: {
              _id: "$subjectSlug",
              count: { $sum: 1 },
              prevYearCount: {
                $sum: {
                  $cond: [{ $eq: ["$sourceCategory", "previous_year"] }, 1, 0],
                },
              },
            },
          },
        ]),
        Question.aggregate([
          { $match: { status: "published" } },
          { $unwind: "$topicSlugs" },
          {
            $group: {
              _id: { subjectSlug: "$subjectSlug", topicSlug: "$topicSlugs" },
              count: { $sum: 1 },
            },
          },
        ]),
        StudyNote.find({}).sort({ title: 1 }).lean(),
        user
          ? UserQuestionProgress.aggregate([
              { $match: { userId: user._id } },
              {
                $lookup: {
                  from: "questions",
                  localField: "questionId",
                  foreignField: "_id",
                  as: "q",
                },
              },
              { $unwind: "$q" },
              {
                $group: {
                  _id: "$q.subjectSlug",
                  attemptedCount: {
                    $sum: { $cond: [{ $gt: ["$timesAttempted", 0] }, 1, 0] },
                  },
                  totalAttempts: { $sum: "$timesAttempted" },
                  totalWrong: { $sum: "$timesWrong" },
                  mistakeCount: {
                    $sum: { $cond: ["$inMistakeBank", 1, 0] },
                  },
                  bookmarkedCount: {
                    $sum: { $cond: ["$bookmarked", 1, 0] },
                  },
                },
              },
            ])
          : Promise.resolve([]),
      ]);

    const countMap = new Map<string, { count: number; prevYearCount: number }>();
    for (const c of subjectStats) {
      countMap.set(String(c._id), {
        count: Number(c.count),
        prevYearCount: Number(c.prevYearCount),
      });
    }

    const topicCountMap = new Map<string, number>();
    for (const t of topicCounts) {
      topicCountMap.set(
        `${t._id.subjectSlug}:${t._id.topicSlug}`,
        Number(t.count)
      );
    }

    const notesBySubject = new Map<
      string,
      { id: string; slug: string; title: string; markdown: string }[]
    >();
    for (const n of studyNotes) {
      const list = notesBySubject.get(n.subjectSlug) ?? [];
      list.push({
        id: n._id.toString(),
        slug: n.slug,
        title: n.title,
        markdown: n.markdown,
      });
      notesBySubject.set(n.subjectSlug, list);
    }

    const progressMap = new Map<
      string,
      {
        attemptedCount: number;
        mistakeCount: number;
        bookmarkedCount: number;
        accuracyPercent: number | null;
      }
    >();
    for (const p of userProgress as Array<{
      _id: string;
      attemptedCount: number;
      totalAttempts: number;
      totalWrong: number;
      mistakeCount: number;
      bookmarkedCount: number;
    }>) {
      const totalA = Number(p.totalAttempts || 0);
      const totalW = Number(p.totalWrong || 0);
      const accuracyPercent =
        totalA > 0
          ? Math.max(0, Math.round(((totalA - totalW) / totalA) * 100))
          : null;
      progressMap.set(String(p._id), {
        attemptedCount: Number(p.attemptedCount || 0),
        mistakeCount: Number(p.mistakeCount || 0),
        bookmarkedCount: Number(p.bookmarkedCount || 0),
        accuracyPercent,
      });
    }

    return NextResponse.json({
      subjects: subjects.map((s) => {
        const stats = countMap.get(s.slug) ?? { count: 0, prevYearCount: 0 };
        const userStats = progressMap.get(s.slug) ?? null;
        return {
          ...s,
          id: s._id.toString(),
          questionCount: stats.count,
          prevYearCount: stats.prevYearCount,
          topics: (s.topics || []).map((tp) => ({
            ...tp,
            questionCount: topicCountMap.get(`${s.slug}:${tp.slug}`) ?? 0,
          })),
          studyNotes: notesBySubject.get(s.slug) ?? [],
          userStats,
        };
      }),
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to fetch subjects" },
      { status: 500 }
    );
  }
}
