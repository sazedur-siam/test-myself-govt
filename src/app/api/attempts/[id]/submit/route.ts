import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { finalizeAttempt } from "@/lib/attempt-service";
import { TestAttempt } from "@/models/TestAttempt";

export async function POST(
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
    const attempt = await TestAttempt.findOne({ _id: id, userId: user._id });
    if (!attempt) {
      return NextResponse.json({ error: "Attempt not found" }, { status: 404 });
    }

    const reason =
      attempt.mode === "exam" && Date.now() > attempt.expiresAt.getTime()
        ? "expired_auto_submitted"
        : "submitted";

    const finalized = await finalizeAttempt(attempt, reason);

    return NextResponse.json({
      ok: true,
      attemptId: finalized._id.toString(),
      status: finalized.status,
      summary: finalized.summary,
    });
  } catch (err) {
    console.error("Submit attempt error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to submit attempt" },
      { status: 500 }
    );
  }
}
