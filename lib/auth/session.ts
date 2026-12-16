import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import { findSafeStudentById, type SafeStudent } from "@/lib/students/repository";

export const SESSION_COOKIE_NAME = "bw_student_session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

export interface SessionPayload {
  sub: string;
  role: "student";
}

function getSessionSecretBytes(): Uint8Array {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error(
      "SESSION_SECRET environment variable must be set and at least 32 characters long."
    );
  }
  return new TextEncoder().encode(secret);
}

export async function createSessionToken(studentId: string): Promise<string> {
  const secretKey = getSessionSecretBytes();
  return new SignJWT({ role: "student" })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(studentId)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE_SECONDS}s`)
    .sign(secretKey);
}

export async function verifySessionToken(
  token: string
): Promise<SessionPayload | null> {
  if (!token) return null;
  try {
    const secretKey = getSessionSecretBytes();
    const { payload } = await jwtVerify(token, secretKey, {
      algorithms: ["HS256"],
    });

    if (typeof payload.sub !== "string" || payload.role !== "student") {
      return null;
    }

    return {
      sub: payload.sub,
      role: "student",
    };
  } catch {
    return null;
  }
}

export function getSessionCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  };
}

export async function getAuthenticatedStudent(): Promise<SafeStudent | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    if (!token) return null;

    const payload = await verifySessionToken(token);
    if (!payload) return null;

    const student = await findSafeStudentById(payload.sub);
    if (!student || student.role !== "student") return null;

    return student;
  } catch {
    return null;
  }
}

export function sanitizeRedirectPath(rawPath: string | null | undefined): string {
  if (!rawPath || typeof rawPath !== "string") {
    return "/dashboard";
  }
  if (!rawPath.startsWith("/") || rawPath.startsWith("//") || rawPath.startsWith("/\\")) {
    return "/dashboard";
  }
  return rawPath;
}
