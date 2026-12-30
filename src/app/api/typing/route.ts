import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { typingAttemptSchema } from "@/lib/validators";
import { TypingAttempt } from "@/models/TypingAttempt";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    await connectDB();
    const attempts = await TypingAttempt.find({ userId: user._id })
      .sort({ createdAt: -1 })
      .limit(25)
      .lean();

    const bestEn = attempts
      .filter((a) => a.language === "en")
      .reduce((max, a) => Math.max(max, a.netWpm), 0);
    const bestBn = attempts
      .filter((a) => a.language === "bn")
      .reduce((max, a) => Math.max(max, a.netWpm), 0);

    return NextResponse.json({
      attempts: attempts.map((a) => ({ ...a, id: a._id.toString() })),
      bestEnWpm: Math.round(bestEn * 10) / 10,
      bestBnWpm: Math.round(bestBn * 10) / 10,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to load typing history" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    const parsed = typingAttemptSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid typing attempt" },
        { status: 400 }
      );
    }

    await connectDB();
    const passed =
      parsed.data.netWpm >= parsed.data.targetWpm &&
      parsed.data.accuracyPercent >= parsed.data.minAccuracy;

    const created = await TypingAttempt.create({
      ...parsed.data,
      userId: user._id,
      passed,
    });

    return NextResponse.json(
      { attempt: { ...created.toObject(), id: created._id.toString() } },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to save typing attempt" },
      { status: 500 }
    );
  }
}
