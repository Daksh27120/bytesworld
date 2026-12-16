import { NextRequest, NextResponse } from "next/server";
import { verifyPassword } from "@/lib/auth/password";
import {
  createSessionToken,
  getSessionCookieOptions,
  SESSION_COOKIE_NAME,
} from "@/lib/auth/session";
import { findStudentByEmailForAuth } from "@/lib/students/repository";

// Precomputed valid bcrypt hash used only to equalize timing when email does not exist.
const DUMMY_BCRYPT_HASH =
  "$2b$12$CwTycUXWue0Thq9StjUM0uJ8lR8xJ2m5lK8O8nP4fM9r2sV5K6K7W";

export async function POST(request: NextRequest) {
  let body: { email?: unknown; password?: unknown };
  try {
    body = (await request.json()) as { email?: unknown; password?: unknown };
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const email = typeof body.email === "string" ? body.email.trim() : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (!email || !password) {
    return NextResponse.json(
      { ok: false, error: "Email and password are required." },
      { status: 400 }
    );
  }

  try {
    const student = await findStudentByEmailForAuth(email);

    if (!student) {
      await verifyPassword(password, DUMMY_BCRYPT_HASH);
      return NextResponse.json(
        { ok: false, error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const isPasswordValid = await verifyPassword(password, student.passwordHash);
    if (!isPasswordValid) {
      return NextResponse.json(
        { ok: false, error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const token = await createSessionToken(student.id);
    const response = NextResponse.json({
      ok: true,
      student: {
        id: student.id,
        name: student.name,
        email: student.email,
        role: student.role,
      },
    });

    response.cookies.set(SESSION_COOKIE_NAME, token, getSessionCookieOptions());
    return response;
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Authentication service is temporarily unavailable.",
      },
      { status: 500 }
    );
  }
}
