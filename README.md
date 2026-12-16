# BytesWorld — Corporate Website & Private Student Portal

**Tagline:** *Innovating Technology. Empowering Tomorrow.*

BytesWorld is a full-stack Next.js App Router web platform combining a corporate IT presence (services, illustrative project showcase, configurable internship tracks, and contact inquiry handling) with a lightweight, server-authenticated Private Student Portal and PDF Certificate Verification system.

---

## Tech Stack & Architecture

- **Framework:** Next.js (App Router), React, TypeScript
- **Styling & UI:** Tailwind CSS, Lucide React icons, Framer Motion
- **Authentication:** `bcryptjs` password hashing + HS256 signed HTTP-only cookies (`jose`)
- **Certificates:** Server-side PDF generation via `pdf-lib` + optional private PDF overrides in `private/certificates/`
- **Storage Model:** Lightweight static/read-only JSON (`data/students.json`) with **no external database** (designed for clean deployment on Vercel)

---

## Project Structure

```text
app/
  (site)/
    page.tsx                     # Homepage
    about/page.tsx               # About BytesWorld
    services/                    # Services overview + [slug] detail pages
    projects/                    # Illustrative demo projects + [slug] detail pages
    internships/                 # Internship tracks + [slug] detail pages
    contact/page.tsx             # Contact form & configurable delivery notice
    login/page.tsx               # Student portal login (no public registration)
    verify/[certificateId]/      # Public certificate validity verification
  dashboard/                     # Protected Student Portal (Overview, Programs, Certificates, Profile)
  api/
    auth/login|logout|me/        # Session API endpoints
    certificates/[certificateId]/# Authenticated & ownership-checked PDF download
    contact/                     # Validated contact submission handler
  not-found.tsx                  # Custom 404 page
  robots.ts                      # Search engine rules
  sitemap.ts                     # Dynamic XML sitemap
data/
  students.json                  # Server-only student accounts, programs & certificates
  programs.ts                    # Configurable sample internship programs
  services.ts                    # Service definitions
  projects.ts                    # Illustrative demonstration projects
lib/
  auth/                          # Password hashing & HTTP-only signed session helpers
  students/                      # Server-side JSON repository (strips passwordHash)
  certificates/                  # Branded PDF certificate generator (pdf-lib)
private/
  certificates/                  # Private static PDF certificates outside /public
public/
  images/                        # Static visual assets
scripts/
  hash-password.mjs              # CLI helper to generate bcrypt password hashes
```

---

## Local Setup & Running

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` and set a strong `SESSION_SECRET` (at least 32 characters):
   ```bash
   cp .env.example .env.local
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```
   Paste the generated secret into `SESSION_SECRET` inside `.env.local`.

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

4. **Production build & lint:**
   ```bash
   npm run lint
   npm run build
   npm run start
   ```

---

## Sample Student Accounts (For Local Testing Only)

`data/students.json` ships with two **sample** accounts for testing the portal. Replace or remove these before production launch:

| Student ID | Email | Sample Password | Included Scenario |
| :--- | :--- | :--- | :--- |
| `STU001` | `aarav.sharma@bytesworld.example` | `Student@Bytes2026!` | 1 In-Progress + 1 Completed + Valid certificate (`BW-2026-PYT-001`) |
| `STU002` | `priya.nair@bytesworld.example` | `Portal@Bytes2026!` | 1 In-Progress + 1 Completed + Revoked certificate (`BW-2026-WEB-002`) |

---

## Administrator Guide: Managing Students & Certificates

> **Important Vercel Architecture Note:**
> Vercel serverless deployments run on a **read-only filesystem** at runtime. Do **not** attempt to write to `data/students.json` from a web form or API route in production. All student, program, and certificate updates are performed by editing `data/students.json` in your repository and redeploying.

### 1. Generate a Password Hash
Never store plaintext passwords in `data/students.json`. Run the included helper script:

```bash
npm run hash-password -- "YourStrongStudentPassword!"
```

Copy the resulting `$2b$12$...` bcrypt hash.

### 2. Add a New Student
Open `data/students.json` and append a new student object to the JSON array:

```json
{
  "id": "STU003",
  "name": "Student Full Name",
  "email": "student@example.com",
  "passwordHash": "$2b$12$PASTE_GENERATED_HASH_HERE",
  "role": "student",
  "programs": [],
  "certificates": []
}
```

### 3. Assign an Internship Program
Add an entry inside the student's `"programs"` array (matching IDs/names from `data/programs.ts`):

```json
{
  "id": "WEB001",
  "name": "Web Development Internship",
  "duration": "6 Weeks",
  "status": "In Progress",
  "startDate": "2026-12-01",
  "endDate": "2027-01-12",
  "progress": "Week 1 of 6 — Getting Started"
}
```

### 4. Mark an Internship Completed
Update the program entry's `"status"` field from `"In Progress"` to `"Completed"` and optionally update `"progress"` (for example `"100% — Completed"`).

### 5. Issue a Certificate
Add an approved certificate entry inside the student's `"certificates"` array:

```json
{
  "certificateId": "BW-2026-WEB-003",
  "certificateName": "Certificate of Completion — Web Development Internship",
  "programId": "WEB001",
  "programName": "Web Development Internship",
  "issueDate": "2027-01-15",
  "completionDate": "2027-01-12",
  "status": "valid",
  "authorizedSignatory": "Program Director, BytesWorld",
  "fileName": "BW-2026-WEB-003.pdf"
}
```

- **Option A (Automatic Branded PDF):** You do not need to manually create a PDF file. When the student clicks **Download Certificate**, `/api/certificates/BW-2026-WEB-003` verifies their session and ownership and generates an official BytesWorld PDF dynamically via `pdf-lib`.
- **Option B (Custom Pre-Signed PDF):** If you place `BW-2026-WEB-003.pdf` inside `private/certificates/` (outside `public/`), the authenticated download route will automatically serve that private PDF instead.

### 6. Revoke a Certificate
Locate the certificate object inside `data/students.json` and change `"status"` from `"valid"` to `"revoked"`.

Once redeployed:
- The student can no longer download the PDF (the API returns `403 Forbidden`).
- Public verification at `/verify/<certificateId>` immediately displays **Revoked Certificate**.

### 7. Redeploy Updated Records to Vercel
Commit and push your updated `data/students.json` (and any files in `private/certificates/`):

```bash
git add data/students.json private/certificates/
git commit -m "Update student records and certificates"
git push
```

Vercel will automatically build and deploy the updated records.

---

## Configuring Contact Form Delivery

By default, `/api/contact` validates fields without faking email delivery. To enable live delivery:
- Set `CONTACT_WEBHOOK_URL` in your Vercel Environment Variables (e.g., a webhook relay or Zapier/Make endpoint), **or**
- Integrate an email SDK (such as Resend, SendGrid, or Nodemailer) inside `app/api/contact/route.ts`.

---

## Security Checklist

- `data/students.json` and `private/certificates/` live outside `public/` and are read only in Server Components and Route Handlers.
- `passwordHash` is stripped before any student object leaves `lib/students/repository.ts`.
- Sessions use HS256-signed HTTP-only cookies (`SameSite=Lax`, `Secure` in production) backed by `SESSION_SECRET`.
- Every dashboard page and certificate download endpoint validates the session and verifies student ownership on the server.
- No client-side role flags are trusted, and `/verify/[certificateId]` exposes only minimal verification metadata.
