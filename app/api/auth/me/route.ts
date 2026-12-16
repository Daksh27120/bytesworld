import { NextResponse } from "next/server";
import { getAuthenticatedStudent } from "@/lib/auth/session";

export async function GET() {
  const student = await getAuthenticatedStudent();
  if (!student) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ ok: true, student });
}
