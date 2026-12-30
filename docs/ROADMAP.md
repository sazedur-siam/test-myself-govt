# Future Product Roadmap — Test Myself Govt

This document outlines every planned module beyond the shipped MVP + Exam Analytics + Virtual OMR + Super Admin Console so upcoming development stays modular, aligned with Bangladesh government recruitment realities, and easy to pick up in any session.

---

## Current Shipped Baseline (v1.2 — Complete)
- Mobile Number + Password Auth, Recovery PIN, 3-Tier RBAC (`super_admin`, `admin`, `student`)
- Full-Page Read-Only Question Paper + Right-Side **Virtual OMR Answer Sheet** (strict timer & zero spoilers for both Main & Practice)
- **Exam Analytics Module** (`/analytics`): Score trends, Negative-Marking Loss tracker, Domain/Track mastery, Subject matrix with one-click weak-area drills, Typing readiness, Exam history
- **Super Admin Console** (`/super-admin`): User & Admin management, Wrong Question Fixation & Reports workflow, Model Tests editor
- **Admin Question Studio** (`/admin`) + **Bulk JSON Importer** (`/admin/import`) + Local Scanned PDF JPEG Extractor (`scripts/extract-pdf-pages.mjs`)
- **BCC Typing Simulator** (`/typing`), **Mistake Bank** (`/mistakes`), **Question Bank** (`/questions`)
- **111 Verified Questions** across **25 Subjects** & **6 Preset Model Tests** live on MongoDB Atlas

---

## Phase 2 — High-Impact Study & Technical Modules (Next Up)

### 2.1 Study Notes, Comparison Tables & Acronyms Flashcards (`/notes`)
- **Why:** The `StudyNote` collection is already created and seeded in MongoDB Atlas (e.g., *2019 Typing Speed Rules*, *OSI 7 Layers Cheat Sheet*, *`++a` vs `a++` & `getch()` vs `getche()`*), and *COMPACT IT Preliminary* contains dedicated **Topic Overview Notes**, comparison tables, and a full **Acronyms** chapter (p.547).
- **Planned Features:**
  - Dedicated `/notes` page + `GET/POST/PATCH/DELETE /api/notes` endpoints.
  - Filterable by subject/track, clean Markdown table rendering, and a quick **Acronyms Flashcard Mode** (flip card: e.g., `MICR`, `SCSI`, `RTGS`, `DHCP`, `BIOS`, `RS-232`).
  - Admin ability to add/edit study sheets directly inside `/admin`.

### 2.2 Written & BUET/MIST Technical CSE Self-Evaluation Mode (`/written`)
- **Why:** Assistant Programmer (BPSC 200-mark written), Power Sector AE ICT (RNPL, BPDB, PGCB, DESCO — BUET/MIST 60–70% written coding/SQL), Bank IT Written (150-mark CSE), and Grade 9–11 General Written exams all require **written analytical answers**, not only MCQs.
- **Planned Architecture:**
  - Leverage `Question.questionType` (`"short_written" | "coding" | "sql"`) and add `modelAnswerMarkdown` + `rubricPoints: [{ label, maxMarks }]` + `maxMarks`.
  - New `WrittenAttempt` collection storing timed text/code answers, self-assessed marks per rubric item, and total written score.
  - Split-screen UI: Timed prompt + clean monospace code/SQL/text editor → Submit → Reveal official model solution + checklist rubric to self-grade and log readiness.

### 2.3 Bijoy Classic (SutonnyMJ) In-Browser Keymap & Practice Mode (`/typing` Upgrade)
- **Why:** Most Bangladesh government practical typing exams (Computer Operator Gr-13, Steno-Typist Gr-14, Office Assistant cum Typist Gr-16) explicitly test **Bijoy Classic** layout alongside Unicode.
- **Planned Features:**
  - Toggleable **In-Browser Bijoy Keymap Translator** (`layout: "bijoy"`) that maps physical QWERTY keystrokes to Bijoy Bangla characters + `যুক্তাক্ষর` (`g` link key) directly inside the textarea without needing desktop Bijoy Bayanno installed.
  - Visual interactive Bijoy keyboard cheat-sheet toggle below the typing box for beginners.
  - Custom passage bank categorized into *Official Govt Letters (দাপ্তরিক পত্র)*, *Circulars*, and *IT Passages*.

### 2.4 Custom Model Test Blueprint Composer (Admin / Super Admin)
- **Why:** As more book PDFs are imported (targeting 1,000+ questions across all 27 IT subjects + General 9–11), Super Admin should be able to assemble new published Preset Model Tests directly from the UI (not only via `seed-runner.ts`).
- **Planned Features:**
  - UI inside `/super-admin` → "Create Model Test": pick Track, Pattern, Duration, Negative Mark, and add weighted Sections (e.g., *Bangla 20, English 20, Math 20, GK 20, Core CSE 20*) by selecting questions manually or auto-picking random questions per subject.

### 2.5 Semi-Automated Scanned Book PDF → JSON Extractor CLI (`scripts/ocr-book-to-json.mjs`)
- **Why:** User's study books are large scanned image PDFs (50–100+ MB, mixed 90° page rotations, bilingual Bangla+English, Markdown tables inside `Note:`).
- **Planned Pipeline:**
  1. `scripts/extract-pdf-pages.mjs` extracts raw JPEGs cleanly (already built!).
  2. New optional CLI script using an AI Vision API key (e.g., `GEMINI_API_KEY` in `.env.local`) that auto-rotates sideways scans, extracts each page into strict Zod-validated JSON matching [QUESTION_SCHEMA_GUIDE.md](./QUESTION_SCHEMA_GUIDE.md), joins trailing `Model Test Answer:` tables automatically, flags clipped `Ans:` lines as `reviewStatus: "needs_review"`, and outputs ready-to-import JSON files for `/admin/import`.

---

## Phase 3 — Exam Lifecycle Companion & Polish

### 3.1 Job Circular & Applied Exam Tracker (`/circulars`)
- **Why:** Candidates simultaneously apply to 10–20 Teletalk portals (`ccffd`, `ciid`, `dscc`, `rnpl`, `bpsc`, etc.) and need one place to track exam dates, syllabus focus, and preparation readiness per circular.
- **Planned Schema (`JobCircular`):**
  - `organization`, `postName`, `postNameBn`, `grade` (National Pay Scale 2026), `payScale`, `teletalkUrl`, `applicationDeadline`, `examDate`, `status` (`watching | applied | admit_downloaded | exam_done`), `linkedTrackSlug`, `notes` (never store raw Teletalk passwords in plaintext).
  - Dashboard countdown widget showing *"Days left until next exam"* + one-click *"Take Matching Model Test"*.

### 3.2 Spaced Repetition & Daily Study Streak Engine
- Daily question goal tracker (e.g., *30 MCQs + 1 Typing Test / day*), study streak counter, and automated SM-2 review queue prioritizing forgotten Mistake Bank items.

### 3.3 Past Exam Paper Archive (84 Full Sets from COMPACT IT + General Past Papers)
- Dedicated filter tab on `/exams` for **Past Real Exam Papers** grouped by **Bank Pattern**, **BCS & BPSC**, **BUET / Power Sector**, and **Computer Operator / Ministries** so you can take authentic past recruitment exams under real timers.

### 3.4 PWA Installability & Optional Multi-User Live Model Tests
- Add `manifest.json` + service worker so the site installs cleanly on Android/iOS home screens.
- Optional scheduled Live Model Tests (`startsAt` / `endsAt`) with merit leaderboard if opened up to a study group later.
