# Test Myself Govt

A personal Bangladesh Government Job Preparation & Model Test platform built with **Next.js (App Router) + TypeScript + Tailwind CSS + MongoDB Atlas (Mongoose)**.

Designed around three focused career tracks:
- **Track A — Technical ICT & CSE Officer (Grades 8–10):** Assistant Programmer (BPSC / Ministry / Bank), Assistant Maintenance/Network Engineer, Power Sector AE (ICT — BUET/MIST pattern), Bank IT Officer.
- **Track B — Computer Operator & Typist (Grades 11–16):** Computer Operator (Gr-11/13, *2019 Recruitment Rules* + Standard Aptitude Test), Stenographer/Steno-Typist cum Computer Operator (Gr-13/14), Office Assistant cum Computer Typist (Gr-16).
- **Track C — General-Line Officer (Strict Grades 9–11):** Sub-Tax Officer (Gr-9), BPSC Non-Cadre (Gr-9–11), Auditor (Gr-11), Bank Senior Officer / Officer (Gr-9–10), Junior Assistant Manager (Gr-10).

## Quick Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure MongoDB Atlas**
   Copy `.env.example` to `.env.local` and paste your MongoDB Atlas URI and JWT secrets:
   ```bash
   cp .env.example .env.local
   ```

3. **Seed Subjects, Curated Questions, Preset Model Tests & Admin Account**
   ```bash
   npm run seed
   ```
   This idempotently loads:
   - 25 subjects aligned with Core CSE/IT Preliminary syllabus + General Grade 9–11 & Operational ICT
   - Curated & verified MCQs across all 3 tracks (with GFM tables, KaTeX math, code blocks, and exam tags)
   - Ready-to-take Preset & Chapter Model Tests
   - Your default admin account (`SEED_ADMIN_MOBILE` / `SEED_ADMIN_PASSWORD`)

4. **Run locally**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## Extracting Pages from Scanned Book PDFs
To extract JPEG page scans from large book PDFs cleanly before converting into bulk-import JSON:
```bash
npm run extract-pdf -- "C:\path\to\Book.pdf" "extracted_pages/book_name"
```
Then upload the structured JSON batch via `/admin/import`.
