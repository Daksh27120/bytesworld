import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { getAuthenticatedStudent } from "@/lib/auth/session";
import { findOwnedCertificate } from "@/lib/students/repository";
import { generateCertificatePdf } from "@/lib/certificates/generator";

const PRIVATE_CERTIFICATES_DIR = path.join(process.cwd(), "private", "certificates");

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ certificateId: string }> }
) {
  const student = await getAuthenticatedStudent();
  if (!student) {
    return NextResponse.json(
      { ok: false, error: "Authentication required." },
      { status: 401 }
    );
  }

  const { certificateId } = await context.params;
  if (!certificateId || !/^[A-Za-z0-9_-]{3,64}$/.test(certificateId)) {
    return NextResponse.json(
      { ok: false, error: "Invalid certificate identifier." },
      { status: 400 }
    );
  }

  const ownership = await findOwnedCertificate(student.id, certificateId);
  if (!ownership) {
    return NextResponse.json(
      { ok: false, error: "Certificate not found for this student account." },
      { status: 404 }
    );
  }

  const { certificate } = ownership;
  if (certificate.status !== "valid") {
    return NextResponse.json(
      {
        ok: false,
        error: "This certificate has been revoked and is unavailable for download.",
      },
      { status: 403 }
    );
  }

  let pdfBytes: Uint8Array | null = null;

  // Prefer administrator-uploaded private PDF if present outside /public
  if (certificate.fileName) {
    const safeFileName = path.basename(certificate.fileName);
    const fullPath = path.join(PRIVATE_CERTIFICATES_DIR, safeFileName);
    try {
      const fileBuffer = await readFile(fullPath);
      pdfBytes = new Uint8Array(fileBuffer);
    } catch {
      // Fall back to generating a polished official BytesWorld PDF
      pdfBytes = null;
    }
  }

  if (!pdfBytes) {
    pdfBytes = await generateCertificatePdf({
      certificateId: certificate.certificateId,
      studentName: student.name,
      programName: certificate.programName,
      completionDate: certificate.completionDate,
      issueDate: certificate.issueDate,
      authorizedSignatory:
        certificate.authorizedSignatory || "Program Director, BytesWorld",
    });
  }

  return new NextResponse(Buffer.from(pdfBytes), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="BytesWorld-${certificate.certificateId}.pdf"`,
      "Cache-Control": "private, no-store, max-age=0",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
