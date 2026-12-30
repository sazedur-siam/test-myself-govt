import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import {
  checkRateLimit,
  hashSecret,
  normalizeBdMobile,
  verifySecret,
} from "@/lib/auth";
import { resetPasswordSchema } from "@/lib/validators";
import { User } from "@/models/User";

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    const rl = checkRateLimit(`reset:${ip}`, 8, 15 * 60 * 1000);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: `Too many reset attempts. Try again in ${rl.retryAfterSec}s.` },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = resetPasswordSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid reset request" },
        { status: 400 }
      );
    }

    const normalized = normalizeBdMobile(parsed.data.mobile);
    if (!normalized) {
      return NextResponse.json({ error: "Invalid mobile number." }, { status: 400 });
    }

    await connectDB();
    const user = await User.findOne({ mobileLocal: normalized.mobileLocal }).select(
      "+recoveryPinHash +passwordHash"
    );

    if (!user || !user.recoveryPinHash) {
      return NextResponse.json(
        { error: "Mobile number or recovery PIN is invalid." },
        { status: 400 }
      );
    }

    const validPin = await verifySecret(parsed.data.recoveryPin, user.recoveryPinHash);
    if (!validPin) {
      return NextResponse.json(
        { error: "Mobile number or recovery PIN is invalid." },
        { status: 400 }
      );
    }

    user.passwordHash = await hashSecret(parsed.data.newPassword, 12);
    user.failedLoginAttempts = 0;
    user.lockUntil = null;
    await user.save();

    return NextResponse.json({ ok: true, message: "Password updated successfully. You can now login." });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Password reset failed" },
      { status: 500 }
    );
  }
}
