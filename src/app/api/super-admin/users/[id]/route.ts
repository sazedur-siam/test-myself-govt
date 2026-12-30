import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { getCurrentUser, hashSecret, isSuperAdminRole } from "@/lib/auth";
import { User } from "@/models/User";

const patchUserSchema = z.object({
  name: z.string().trim().min(2).max(80).optional(),
  role: z.enum(["super_admin", "admin", "student"]).optional(),
  isActive: z.boolean().optional(),
  unlock: z.boolean().optional(),
  newPassword: z.string().min(8).max(72).optional(),
});

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const me = await getCurrentUser();
    if (!me) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (!isSuperAdminRole(me.role)) {
      return NextResponse.json({ error: "Super Admin access required" }, { status: 403 });
    }

    const { id } = await context.params;
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ error: "Invalid user ID" }, { status: 400 });
    }

    const body = await req.json();
    const parsed = patchUserSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid update payload" },
        { status: 400 }
      );
    }

    const isSelf = me._id.toString() === id;
    if (isSelf && parsed.data.role && parsed.data.role !== "super_admin") {
      return NextResponse.json(
        { error: "You cannot demote your own Super Admin account." },
        { status: 400 }
      );
    }
    if (isSelf && parsed.data.isActive === false) {
      return NextResponse.json(
        { error: "You cannot suspend your own account." },
        { status: 400 }
      );
    }

    await connectDB();
    const user = await User.findById(id).select("+passwordHash");
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    if (parsed.data.name !== undefined) user.name = parsed.data.name;
    if (parsed.data.role !== undefined) user.role = parsed.data.role;
    if (parsed.data.isActive !== undefined) user.isActive = parsed.data.isActive;
    if (parsed.data.unlock) {
      user.failedLoginAttempts = 0;
      user.lockUntil = null;
    }
    if (parsed.data.newPassword) {
      user.passwordHash = await hashSecret(parsed.data.newPassword, 12);
      user.failedLoginAttempts = 0;
      user.lockUntil = null;
    }

    await user.save();

    return NextResponse.json({
      ok: true,
      user: {
        id: user._id.toString(),
        name: user.name,
        mobileLocal: user.mobileLocal,
        role: user.role,
        isActive: user.isActive,
      },
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update user" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const me = await getCurrentUser();
    if (!me) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (!isSuperAdminRole(me.role)) {
      return NextResponse.json({ error: "Super Admin access required" }, { status: 403 });
    }

    const { id } = await context.params;
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ error: "Invalid user ID" }, { status: 400 });
    }
    if (me._id.toString() === id) {
      return NextResponse.json(
        { error: "You cannot delete your own Super Admin account." },
        { status: 400 }
      );
    }

    await connectDB();
    const deleted = await User.findByIdAndDelete(id).lean();
    if (!deleted) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to delete user" },
      { status: 500 }
    );
  }
}
