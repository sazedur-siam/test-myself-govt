import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import {
  checkRateLimit,
  hashSecret,
  normalizeBdMobile,
  setAuthCookies,
} from "@/lib/auth";
import { registerSchema } from "@/lib/validators";
import { User } from "@/models/User";

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    const rl = checkRateLimit(`register:${ip}`, 10, 15 * 60 * 1000);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: `Too many registration attempts. Try again in ${rl.retryAfterSec}s.` },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid input" },
        { status: 400 }
      );
    }

    const normalized = normalizeBdMobile(parsed.data.mobile);
    if (!normalized) {
      return NextResponse.json(
        {
          error:
            "Enter a valid Bangladeshi mobile number (e.g., 017XXXXXXXX or +88017XXXXXXXX).",
        },
        { status: 400 }
      );
    }

    await connectDB();

    const existing = await User.findOne({ mobileLocal: normalized.mobileLocal }).lean();
    if (existing) {
      return NextResponse.json(
        { error: "An account with this mobile number already exists. Please login." },
        { status: 409 }
      );
    }

    const totalUsers = await User.countDocuments();
    const passwordHash = await hashSecret(parsed.data.password, 12);
    const recoveryPinHash =
      parsed.data.recoveryPin && parsed.data.recoveryPin.length === 6
        ? await hashSecret(parsed.data.recoveryPin, 10)
        : null;

    const created = await User.create({
      name: parsed.data.name,
      mobile: normalized.mobile,
      mobileLocal: normalized.mobileLocal,
      passwordHash,
      recoveryPinHash,
      // First registered account automatically becomes super_admin for personal setup
      role: totalUsers === 0 ? "super_admin" : "student",
      isActive: true,
      targetTracks: parsed.data.targetTracks,
    });

    await setAuthCookies({
      sub: created._id.toString(),
      role: created.role,
      mobileLocal: created.mobileLocal,
      name: created.name,
    });

    return NextResponse.json(
      {
        user: {
          id: created._id.toString(),
          name: created.name,
          mobile: created.mobile,
          mobileLocal: created.mobileLocal,
          role: created.role,
          targetTracks: created.targetTracks,
          typingTargets: created.typingTargets,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Register error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Registration failed" },
      { status: 500 }
    );
  }
}
