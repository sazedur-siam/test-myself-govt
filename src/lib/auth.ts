import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { connectDB } from "@/lib/db";
import { User, type IUser } from "@/models/User";

const ACCESS_COOKIE = "tmg_access";
const REFRESH_COOKIE = "tmg_refresh";

const ACCESS_TTL_SECONDS = 60 * 15; // 15 minutes
const REFRESH_TTL_SECONDS = 60 * 60 * 24 * 14; // 14 days

function getSecretBytes(envVar: "JWT_ACCESS_SECRET" | "JWT_REFRESH_SECRET"): Uint8Array {
  const val =
    process.env[envVar] ||
    (process.env.NODE_ENV !== "production"
      ? `dev_fallback_${envVar}_test_myself_govt_do_not_use_in_prod`
      : "");

  if (!val || val.length < 24) {
    throw new Error(`${envVar} must be set and at least 24 characters long.`);
  }
  return new TextEncoder().encode(val);
}

/**
 * Normalizes Bangladeshi mobile numbers into both canonical E.164 (+8801XXXXXXXXX)
 * and local 11-digit (01XXXXXXXXX) formats.
 */
export function normalizeBdMobile(raw: string): {
  mobile: string;
  mobileLocal: string;
} | null {
  const cleaned = raw.replace(/[\s\-().]/g, "").trim();
  const match = cleaned.match(/^(?:\+?88)?(01[3-9]\d{8})$/);
  if (!match) return null;
  const mobileLocal = match[1];
  return {
    mobile: `+88${mobileLocal}`,
    mobileLocal,
  };
}

export async function hashSecret(plain: string, rounds = 12): Promise<string> {
  return bcrypt.hash(plain, rounds);
}

export async function verifySecret(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}

export interface TokenPayload {
  sub: string;
  role: "admin" | "student";
  mobileLocal: string;
  name: string;
}

export async function signAccessToken(payload: TokenPayload): Promise<string> {
  return new SignJWT({
    role: payload.role,
    mobileLocal: payload.mobileLocal,
    name: payload.name,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(payload.sub)
    .setIssuedAt()
    .setExpirationTime(`${ACCESS_TTL_SECONDS}s`)
    .sign(getSecretBytes("JWT_ACCESS_SECRET"));
}

export async function signRefreshToken(payload: TokenPayload): Promise<string> {
  return new SignJWT({
    role: payload.role,
    mobileLocal: payload.mobileLocal,
    name: payload.name,
    type: "refresh",
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(payload.sub)
    .setIssuedAt()
    .setExpirationTime(`${REFRESH_TTL_SECONDS}s`)
    .sign(getSecretBytes("JWT_REFRESH_SECRET"));
}

export async function setAuthCookies(payload: TokenPayload): Promise<void> {
  const [accessToken, refreshToken] = await Promise.all([
    signAccessToken(payload),
    signRefreshToken(payload),
  ]);
  const cookieStore = await cookies();
  const secure = process.env.NODE_ENV === "production";

  cookieStore.set(ACCESS_COOKIE, accessToken, {
    httpOnly: true,
    secure,
    sameSite: "lax",
    path: "/",
    maxAge: ACCESS_TTL_SECONDS,
  });

  cookieStore.set(REFRESH_COOKIE, refreshToken, {
    httpOnly: true,
    secure,
    sameSite: "lax",
    path: "/",
    maxAge: REFRESH_TTL_SECONDS,
  });
}

export async function clearAuthCookies(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(ACCESS_COOKIE);
  cookieStore.delete(REFRESH_COOKIE);
}

export async function getSessionPayload(): Promise<TokenPayload | null> {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get(ACCESS_COOKIE)?.value;
  if (accessToken) {
    try {
      const { payload } = await jwtVerify(accessToken, getSecretBytes("JWT_ACCESS_SECRET"));
      if (payload.sub && payload.role && payload.mobileLocal) {
        return {
          sub: String(payload.sub),
          role: payload.role as "admin" | "student",
          mobileLocal: String(payload.mobileLocal),
          name: String(payload.name ?? ""),
        };
      }
    } catch {
      // Fall through to refresh token check
    }
  }

  const refreshToken = cookieStore.get(REFRESH_COOKIE)?.value;
  if (!refreshToken) return null;

  try {
    const { payload } = await jwtVerify(refreshToken, getSecretBytes("JWT_REFRESH_SECRET"));
    if (payload.sub && payload.role && payload.mobileLocal) {
      const refreshed: TokenPayload = {
        sub: String(payload.sub),
        role: payload.role as "admin" | "student",
        mobileLocal: String(payload.mobileLocal),
        name: String(payload.name ?? ""),
      };
      // Attempt silent access-token renewal (safe inside Route Handlers)
      try {
        const nextAccess = await signAccessToken(refreshed);
        cookieStore.set(ACCESS_COOKIE, nextAccess, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "lax",
          path: "/",
          maxAge: ACCESS_TTL_SECONDS,
        });
      } catch {
        // Ignore when called in read-only Server Component render context
      }
      return refreshed;
    }
  } catch {
    return null;
  }

  return null;
}

export async function getCurrentUser(): Promise<IUser | null> {
  const session = await getSessionPayload();
  if (!session) return null;
  await connectDB();
  const user = await User.findById(session.sub).lean<IUser | null>();
  return user;
}

// Simple per-key in-memory rate limiter for auth routes
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(
  key: string,
  maxAttempts = 15,
  windowMs = 15 * 60 * 1000
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const bucket = rateBuckets.get(key);
  if (!bucket || now > bucket.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }
  if (bucket.count >= maxAttempts) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)),
    };
  }
  bucket.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}
