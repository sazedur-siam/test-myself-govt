import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import {
  checkRateLimit,
  normalizeBdMobile,
  setAuthCookies,
  verifySecret,
} from "@/lib/auth";
import { loginSchema } from "@/lib/validators";
import { User } from "@/models/User";

const MAX_FAILED_ATTEMPTS = 5;
const LOCK_DURATION_MS = 15 * 60 * 1000;

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    const rl = checkRateLimit(`login:${ip}`, 20, 15 * 60 * 1000);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: `Too many login attempts. Please wait ${rl.retryAfterSec}s.` },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid credentials" },
        { status: 400 }
      );
    }

    const normalized = normalizeBdMobile(parsed.data.mobile);
    if (!normalized) {
      return NextResponse.json(
        { error: "Enter a valid Bangladeshi mobile number (01XXXXXXXXX)." },
        { status: 400 }
      );
    }

    await connectDB();

    const user = await User.findOne({ mobileLocal: normalized.mobileLocal }).select(
      "+passwordHash"
    );
    if (!user) {
      return NextResponse.json(
        { error: "Invalid mobile number or password." },
        { status: 401 }
      );
    }

    if (user.isActive === false) {
      return NextResponse.json(
        { error: "This account has been suspended by the Super Admin." },
        { status: 403 }
      );
    }

    if (user.lockUntil && user.lockUntil.getTime() > Date.now()) {
      const waitMin = Math.ceil((user.lockUntil.getTime() - Date.now()) / 60000);
      return NextResponse.json(
        {
          error: `Account temporarily locked due to failed attempts. Try again in ${waitMin} minute(s).`,
        },
        { status: 423 }
      );
    }

    const valid = await verifySecret(parsed.data.password, user.passwordHash);
    if (!valid) {
      const nextFails = (user.failedLoginAttempts || 0) + 1;
      user.failedLoginAttempts = nextFails;
      if (nextFails >= MAX_FAILED_ATTEMPTS) {
        user.lockUntil = new Date(Date.now() + LOCK_DURATION_MS);
        user.failedLoginAttempts = 0;
      }
      await user.save();
      return NextResponse.json(
        { error: "Invalid mobile number or password." },
        { status: 401 }
      );
    }

    if (user.failedLoginAttempts > 0 || user.lockUntil) {
      user.failedLoginAttempts = 0;
      user.lockUntil = null;
      await user.save();
    }

    await setAuthCookies({
      sub: user._id.toString(),
      role: user.role,
      mobileLocal: user.mobileLocal,
      name: user.name,
    });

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
    console.error("Login error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Login failed" },
      { status: 500 }
    );
  }
}
