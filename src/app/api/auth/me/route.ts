import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { trackSlugSchema } from "@/lib/validators";
import { User } from "@/models/User";

const updateProfileSchema = z.object({
  name: z.string().trim().min(2).max(80).optional(),
  targetTracks: z.array(trackSlugSchema).min(1).optional(),
  typingTargets: z
    .object({
      enWpm: z.number().int().min(10).max(120),
      bnWpm: z.number().int().min(10).max(120),
    })
    .optional(),
});

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ user: null }, { status: 401 });
    }
    return NextResponse.json({
      user: {
        id: user._id.toString(),
        name: user.name,
        mobile: user.mobile,
        mobileLocal: user.mobileLocal,
        role: user.role,
        targetTracks: user.targetTracks,
        typingTargets: user.typingTargets,
      },
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to load user" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const body = await req.json();
    const parsed = updateProfileSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid update payload" },
        { status: 400 }
      );
    }

    await connectDB();
    const updated = await User.findByIdAndUpdate(
      user._id,
      { $set: parsed.data },
      { new: true }
    ).lean();

    if (!updated) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json({
      user: {
        id: updated._id.toString(),
        name: updated.name,
        mobile: updated.mobile,
        mobileLocal: updated.mobileLocal,
        role: updated.role,
        targetTracks: updated.targetTracks,
        typingTargets: updated.typingTargets,
      },
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Update failed" },
      { status: 500 }
    );
  }
}
