import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { UserQuestionProgress } from "@/models/UserQuestionProgress";
import { Question } from "@/models/Question";

export async function GET(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    await connectDB();
    const { searchParams } = new URL(req.url);
    const filterType = searchParams.get("filter") || "mistakes";
    const subject = searchParams.get("subject");

    const query: Record<string, unknown> = { userId: user._id };
    if (filterType === "mistakes") {
      query.inMistakeBank = true;
    } else if (filterType === "bookmarked") {
      query.bookmarked = true;
    }
    if (subject && subject !== "all") {
      query.subjectSlug = subject;
    }

    const progressItems = await UserQuestionProgress.find(query)
      .sort({ lastAttemptedAt: -1 })
      .limit(100)
      .lean();

    const qIds = progressItems.map((p) => p.questionId);
    const questions = await Question.find({ _id: { $in: qIds } }).lean();
    const qMap = new Map(questions.map((q) => [q._id.toString(), q]));

    const items = progressItems
      .map((p) => {
        const q = qMap.get(p.questionId.toString());
        if (!q) return null;
        return {
          progressId: p._id.toString(),
          questionId: q._id.toString(),
          inMistakeBank: p.inMistakeBank,
          bookmarked: p.bookmarked,
          personalNote: p.personalNote,
          timesAttempted: p.timesAttempted,
          timesCorrect: p.timesCorrect,
          timesWrong: p.timesWrong,
          consecutiveCorrect: p.consecutiveCorrect,
          lastAttemptedAt: p.lastAttemptedAt,
          question: {
            ...q,
            id: q._id.toString(),
          },
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    return NextResponse.json({ items, total: items.length });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to fetch progress" },
      { status: 500 }
    );
  }
}
