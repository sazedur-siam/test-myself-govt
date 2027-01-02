import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { getCurrentUser, isAdminRole } from "@/lib/auth";
import { DEFAULT_PASS_PERCENTAGE } from "@/lib/scoring";
import { ModelTest } from "@/models/ModelTest";

const patchModelTestSchema = z.object({
  title: z.string().trim().min(3).max(160).optional(),
  titleBn: z.string().trim().max(200).optional(),
  description: z.string().trim().max(500).optional(),
  durationMinutes: z.number().int().min(1).max(300).optional(),
  negativeMarkPerWrong: z.number().min(0).max(1).optional(),
  passPercentage: z.number().min(10).max(100).optional(),
  isPublished: z.boolean().optional(),
});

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
      return NextResponse.json({ error: "Invalid model test ID" }, { status: 400 });
    }

    const body = await req.json();
    const parsed = patchModelTestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid model test update" },
        { status: 400 }
      );
    }

    await connectDB();
    const updatePayload = {
      ...parsed.data,
      ...(parsed.data.passPercentage !== undefined
        ? { passPercentage: DEFAULT_PASS_PERCENTAGE }
        : {}),
    };
    const updated = await ModelTest.findByIdAndUpdate(
      id,
      { $set: updatePayload },
      { new: true }
    ).lean();
    if (!updated) {
      return NextResponse.json({ error: "Model test not found" }, { status: 404 });
    }

    return NextResponse.json({ ok: true, modelTest: { ...updated, id: updated._id.toString() } });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update model test" },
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
      return NextResponse.json({ error: "Invalid model test ID" }, { status: 400 });
    }

    await connectDB();
    const deleted = await ModelTest.findByIdAndDelete(id).lean();
    if (!deleted) {
      return NextResponse.json({ error: "Model test not found" }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to delete model test" },
      { status: 500 }
    );
  }
}
