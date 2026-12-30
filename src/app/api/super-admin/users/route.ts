import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import {
  getCurrentUser,
  hashSecret,
  isSuperAdminRole,
  normalizeBdMobile,
} from "@/lib/auth";
import { TestAttempt } from "@/models/TestAttempt";
import { User } from "@/models/User";

const createUserSchema = z.object({
  name: z.string().trim().min(2).max(80),
  mobile: z.string().trim().min(11),
  password: z.string().min(8).max(72),
  role: z.enum(["super_admin", "admin", "student"]).default("student"),
});

export async function GET(req: NextRequest) {
  try {
    const me = await getCurrentUser();
    if (!me) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (!isSuperAdminRole(me.role)) {
      return NextResponse.json({ error: "Super Admin access required" }, { status: 403 });
    }

    await connectDB();
    const { searchParams } = new URL(req.url);
    const q = searchParams.get("q")?.trim();
    const role = searchParams.get("role");

    const filter: Record<string, unknown> = {};
    if (role && role !== "all") filter.role = role;
    if (q) {
      const safe = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.$or = [
        { name: { $regex: safe, $options: "i" } },
        { mobileLocal: { $regex: safe, $options: "i" } },
      ];
    }

    const [users, attemptCounts] = await Promise.all([
      User.find(filter).sort({ createdAt: -1 }).limit(200).lean(),
      TestAttempt.aggregate([
        { $group: { _id: "$userId", count: { $sum: 1 } } },
      ]),
    ]);

    const countMap = new Map<string, number>();
    for (const c of attemptCounts) {
      countMap.set(String(c._id), Number(c.count));
    }

    return NextResponse.json({
      users: users.map((u) => ({
        id: u._id.toString(),
        name: u.name,
        mobile: u.mobile,
        mobileLocal: u.mobileLocal,
        role: u.role,
        isActive: u.isActive !== false,
        locked: Boolean(u.lockUntil && u.lockUntil.getTime() > Date.now()),
        targetTracks: u.targetTracks,
        attemptsCount: countMap.get(u._id.toString()) ?? 0,
        createdAt: u.createdAt,
      })),
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to load users" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const me = await getCurrentUser();
    if (!me) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (!isSuperAdminRole(me.role)) {
      return NextResponse.json({ error: "Super Admin access required" }, { status: 403 });
    }

    const body = await req.json();
    const parsed = createUserSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid user payload" },
        { status: 400 }
      );
    }

    const norm = normalizeBdMobile(parsed.data.mobile);
    if (!norm) {
      return NextResponse.json({ error: "Invalid BD mobile number" }, { status: 400 });
    }

    await connectDB();
    const existing = await User.findOne({ mobileLocal: norm.mobileLocal }).lean();
    if (existing) {
      return NextResponse.json(
        { error: "A user with this mobile number already exists." },
        { status: 409 }
      );
    }

    const created = await User.create({
      name: parsed.data.name,
      mobile: norm.mobile,
      mobileLocal: norm.mobileLocal,
      passwordHash: await hashSecret(parsed.data.password, 12),
      role: parsed.data.role,
      isActive: true,
    });

    return NextResponse.json(
      {
        user: {
          id: created._id.toString(),
          name: created.name,
          mobileLocal: created.mobileLocal,
          role: created.role,
          isActive: created.isActive,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create user" },
      { status: 500 }
    );
  }
}
