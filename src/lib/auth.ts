import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";
import { PublicUser, UserProfile } from "@/types";

const SESSION_COOKIE_NAME = "fitfuel_session";

function getSecretKey(): Uint8Array {
  const raw =
    process.env.AUTH_SESSION_SECRET ||
    "fitfuel-pakistan-demo-secret-key-2026-local-only";
  return new TextEncoder().encode(raw);
}

export interface SessionPayload {
  sub: string;
  email: string;
  role: "customer" | "admin";
  fullName: string;
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(
  password: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function createSessionToken(
  user: Pick<UserProfile, "id" | "email" | "role" | "fullName">
): Promise<string> {
  return new SignJWT({
    sub: user.id,
    email: user.email,
    role: user.role,
    fullName: user.fullName,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getSecretKey());
}

export async function verifySessionToken(
  token: string
): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecretKey());
    if (!payload.sub || !payload.email || !payload.role) return null;
    return {
      sub: String(payload.sub),
      email: String(payload.email),
      role: payload.role === "admin" ? "admin" : "customer",
      fullName: String(payload.fullName || ""),
    };
  } catch {
    return null;
  }
}

export async function setSessionCookie(token: string) {
  const cookieStore = await cookies();
  const isHttps =
    process.env.NEXT_PUBLIC_SITE_URL?.startsWith("https://") ||
    process.env.VERCEL === "1" ||
    process.env.NETLIFY === "true";
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: Boolean(isHttps),
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearSessionCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}

export async function getSessionPayload(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

export function sanitizeUser(user: UserProfile): PublicUser {
  const { passwordHash: _removed, ...rest } = user;
  void _removed;
  return rest;
}
