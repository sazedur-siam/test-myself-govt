import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { TestAttempt } from "@/models/TestAttempt";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    await connectDB();
    const attempts = await TestAttempt.find({ userId: user._id })
      .select(
        "title trackSlug mode status durationMinutes markPerQuestion negativeMarkPerWrong startedAt expiresAt submittedAt summary questionOrder"
      )
      .sort({ createdAt: -1 })
      .limit(40)
      .lean();

    return NextResponse.json({
      attempts: attempts.map((a) => ({
        id: a._id.toString(),
        title: a.title,
        trackSlug: a.trackSlug,
        mode: a.mode,
        status: a.status,
        durationMinutes: a.durationMinutes,
        negativeMarkPerWrong: a.negativeMarkPerWrong,
        questionCount: a.questionOrder.length,
        startedAt: a.startedAt,
        expiresAt: a.expiresAt,
        submittedAt: a.submittedAt,
        summary: a.summary ?? null,
      })),
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to fetch attempts" },
      { status: 500 }
    );
  }
}
