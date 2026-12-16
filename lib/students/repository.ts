import { readFile } from "node:fs/promises";
import path from "node:path";

export type ProgramStatus = "In Progress" | "Completed" | "Upcoming";
export type CertificateStatus = "valid" | "revoked";

export interface StudentProgramRecord {
  id: string;
  name: string;
  duration: string;
  status: ProgramStatus;
  startDate: string;
  endDate: string;
  progress?: string;
}

export interface StudentCertificateRecord {
  certificateId: string;
  certificateName: string;
  programId: string;
  programName: string;
  issueDate: string;
  completionDate: string;
  status: CertificateStatus;
  authorizedSignatory: string;
  fileName?: string;
}

export interface StudentRecord {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: "student";
  programs: StudentProgramRecord[];
  certificates: StudentCertificateRecord[];
}

export type SafeStudent = Omit<StudentRecord, "passwordHash">;

export interface PublicCertificateVerification {
  certificateId: string;
  status: CertificateStatus;
  certificateName: string;
  programName: string;
  issueDate: string;
  completionDate: string;
  recipientDisplayName: string;
}

const STUDENTS_FILE_PATH = path.join(process.cwd(), "data", "students.json");

async function loadAllStudents(): Promise<StudentRecord[]> {
  const raw = await readFile(STUDENTS_FILE_PATH, "utf-8");
  const parsed = JSON.parse(raw) as unknown;
  if (!Array.isArray(parsed)) {
    throw new Error("Invalid students data format.");
  }
  return parsed as StudentRecord[];
}

function stripPasswordHash(student: StudentRecord): SafeStudent {
  const { passwordHash: _removed, ...safe } = student;
  void _removed;
  return safe;
}

export async function findStudentByEmailForAuth(
  email: string
): Promise<StudentRecord | null> {
  const normalized = email.trim().toLowerCase();
  if (!normalized) return null;

  const students = await loadAllStudents();
  const match = students.find(
    (student) => student.email.trim().toLowerCase() === normalized
  );
  return match ?? null;
}

export async function findSafeStudentById(
  studentId: string
): Promise<SafeStudent | null> {
  if (!studentId) return null;
  const students = await loadAllStudents();
  const match = students.find((student) => student.id === studentId);
  return match ? stripPasswordHash(match) : null;
}

export async function findOwnedCertificate(
  studentId: string,
  certificateId: string
): Promise<{
  student: SafeStudent;
  certificate: StudentCertificateRecord;
} | null> {
  const student = await findSafeStudentById(studentId);
  if (!student) return null;

  const certificate = student.certificates.find(
    (cert) => cert.certificateId === certificateId
  );
  if (!certificate) return null;

  return { student, certificate };
}

export async function findCertificateVerification(
  certificateId: string
): Promise<PublicCertificateVerification | null> {
  const normalized = certificateId.trim();
  if (!normalized) return null;

  const students = await loadAllStudents();
  for (const student of students) {
    const cert = student.certificates.find(
      (item) => item.certificateId.toLowerCase() === normalized.toLowerCase()
    );
    if (cert) {
      return {
        certificateId: cert.certificateId,
        status: cert.status,
        certificateName: cert.certificateName,
        programName: cert.programName,
        issueDate: cert.issueDate,
        completionDate: cert.completionDate,
        recipientDisplayName: student.name,
      };
    }
  }
  return null;
}
