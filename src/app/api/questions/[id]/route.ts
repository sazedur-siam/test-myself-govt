import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import { getCurrentUser, isAdminRole } from "@/lib/auth";
import { questionInputSchema } from "@/lib/validators";
import { computeQuestionContentHash } from "@/lib/scoring";
import { Question } from "@/models/Question";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const { id } = await context.params;
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ error: "Invalid question ID" }, { status: 400 });
    }
    await connectDB();
    const q = await Question.findById(id).lean();
    if (!q) return NextResponse.json({ error: "Question not found" }, { status: 404 });
    return NextResponse.json({ question: { ...q, id: q._id.toString() } });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to load question" },
      { status: 500 }
    );
  }
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (!isAdminRole(user.role)) {
      return NextResponse.json({ error: "Admin access required" }, { status: 403 });
    }
    const { id } = await context.params;
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ error: "Invalid question ID" }, { status: 400 });
    }

    const body = await req.json();
    const parsed = questionInputSchema.partial().safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid update payload" },
        { status: 400 }
      );
    }

    await connectDB();
    const existing = await Question.findById(id);
    if (!existing) {
      return NextResponse.json({ error: "Question not found" }, { status: 404 });
    }

    const nextStem = parsed.data.stem?.markdown ?? existing.stem.markdown;
    const nextOptions = parsed.data.options ?? existing.options;
    const contentHash = computeQuestionContentHash(nextStem, nextOptions);

    Object.assign(existing, parsed.data, { contentHash });
    await existing.save();

    return NextResponse.json({
      question: { ...existing.toObject(), id: existing._id.toString() },
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update question" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (!isAdminRole(user.role)) {
      return NextResponse.json({ error: "Admin access required" }, { status: 403 });
    }
    const { id } = await context.params;
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ error: "Invalid question ID" }, { status: 400 });
    }
    await connectDB();
    const deleted = await Question.findByIdAndDelete(id).lean();
    if (!deleted) {
      return NextResponse.json({ error: "Question not found" }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to delete question" },
      { status: 500 }
    );
  }
}
