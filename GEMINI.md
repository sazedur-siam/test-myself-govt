# GEMINI.md — Test Myself Govt Project Context & Engineering Guide

> **Repository:** `https://github.com/sazedur-siam/test-myself-govt`  
> **Workspace:** `g:\Projects\test-myself-govt`  
> **Purpose:** Personal-first Bangladesh Government Job Preparation & Model Test Platform covering **Computer/ICT Posts (Grades 8–16)** and **General-Line Graduate Posts (Strict Grades 9–11)**.

Read this file first at the start of any session, along with:
- [plan.md](./plan.md) — Original domain research, circular analysis (Forest Dept, LGED, DSCC, RNPL, CIID), and master architecture plan.
- [docs/ROADMAP.md](./docs/ROADMAP.md) — Upcoming Phase 2 & Phase 3 modules, specs, and planned schemas.
- [docs/BOOK_INGESTION_TRACKER.md](./docs/BOOK_INGESTION_TRACKER.md) — Book-by-book / chapter-by-chapter ingestion status (40 COMPACT IT sections + General/Operator books).
- [docs/QUESTION_SCHEMA_GUIDE.md](./docs/QUESTION_SCHEMA_GUIDE.md) — Exact JSON schema, valid `subjectSlug`s, and formatting rules for adding/importing questions.

---

## 1. Locked Product & Technical Decisions

| Dimension | Decision |
| :--- | :--- |
| **Audience** | Personal preparation platform (supports multiple users via Super Admin if shared later). |
| **Target Tracks** | 1. `technical-ict-8-10`: Assistant Programmer, Bank IT, Power Sector AE (ICT — BUET/MIST), AME/ANE.<br>2. `computer-ops-11-16`: Computer Operator (Gr-11/13, 2019 Rules), Stenographer/Steno-Typist (Gr-13/14), Office Assistant cum Computer Typist (Gr-16).<br>3. `general-9-11`: **Strict Grades 9–11** general posts (Sub-Tax Officer Gr-9, BPSC Non-Cadre Gr 9–11, CAG Auditor Gr-11, Bank Senior Officer/Officer, JAM Gr-10, BCS Prelim foundation). *No Grade 14 general tracks.* |
| **Tech Stack** | **Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 + MongoDB Atlas (Mongoose ODM)**. |
| **Auth** | Bangladeshi Mobile Number (`01[3-9]\d{8}`, stored as `+8801XXXXXXXXX` & `01XXXXXXXXX`) + Password (`bcryptjs`), `HttpOnly` JWT access/refresh cookies (`jose`), 6-digit Recovery PIN, login rate limiting & 5-attempt lockout. |
| **Roles (RBAC)** | 3-tier hierarchy: `super_admin` > `admin` > `student`. Accounts also carry `isActive` for suspension/reactivation. |
| **Database** | MongoDB Atlas database `test-myself-govt` configured in `.env.local` (**never commit `.env.local` or `cred/`**). |

---

## 2. Non-Negotiable UI/UX & Exam Rules (User Preferences)

Preserve these exact rules on every future edit:

1. **Strict Light Mode Default:** [ThemeProvider.tsx](./src/components/ThemeProvider.tsx) must ALWAYS default to Light Mode (`tmg_theme_v2`); Dark Mode is strictly opt-in via the sidebar toggle.
2. **ZERO CSS Gradients:** Never use `bg-gradient-*`, `linear-gradient`, or `radial-gradient` anywhere in the codebase.
3. **MUI Soft Tinted Headers (Demo D — Ultra-Gentle Low-Glare Palette):** Use crisp white cards (`#FFFFFF`) on soft `#F6F8F9` page background with **soft pastel Material `50`-level header bands** (`#E0F2F1` Teal 50, `#E8F5E9` Green 50, `#ECEFF1` Blue Grey 50, `#E0F7FA` Cyan 50), deep `800`/`900` readable header text (`#004D40`, `#1B5E20`, `#263238`, `#006064`), soft matching borders (`#B2DFDB`, `#C8E6C9`, `#CFD8DC`, `#B2EBF2`), a crisp `4px` top Material `700`/`800` accent bar (`#00796B`, `#2E7D32`, `#455A64`, `#00838F`), muted `#00796B` / `#2E7D32` / `#455A64` / `#00838F` primary CTAs, and soft `#E0F2F1` active sidebar nav pills (never harsh neon blue, orange, or purple).
4. **Material UI Icons Only (`@mui/icons-material`):** Import all icons exclusively through [src/components/Icons.tsx](./src/components/Icons.tsx) using explicit subpath imports (e.g., `@mui/icons-material/DashboardOutlined`) for optimal Next.js tree-shaking. Do **not** re-introduce `lucide-react`.
5. **Typography & Rich Content:** `Hind Siliguri` (Bangla), `Inter` (Latin UI), `JetBrains Mono` (code/timers/OMR), rendered via [MarkdownRenderer.tsx](./src/components/MarkdownRenderer.tsx) with GFM tables (`remark-gfm`) and KaTeX math (`remark-math` + `rehype-katex`).
6. **Full-Page Exam Paper + Right-Side Virtual OMR Sheet:**
   - **All questions render at once** on a scrollable read-only Question Paper (left column) for **both Main Exam and Timed Practice**.
   - **Question options on the left are NOT clickable** — answers are bubbled exclusively on the **sticky right-side Virtual OMR Answer Sheet** (slide-over drawer on mobile).
   - **Strict Countdown Timer** is enforced client-side and server-side (`expiresAt`) for **both Main Exam and Timed Practice**, auto-submitting at `00:00`.
   - **Zero Spoilers Before Submit:** APIs must NEVER return `correctKey` or `explanation` while `status === "in_progress"` in either Main or Practice mode.
7. **Zero Third-Party Book Brand References on Web/DB:** Never display or store third-party book brand names (e.g., `"COMPACT IT"`, publisher titles) anywhere on the web UI, preset model tests, `README.md`, or `Question.bookSource.bookTitle` (always keep `bookTitle: ""`). Keep official exam tags (e.g., `[44th BCS]`, `[BPSC AP 2020]`) clean and prominent.
8. **Always Research & Generate Original High-Yield Questions Alongside Uploaded PDFs:** Whenever the user shares a new topic/chapter PDF, extract and verify authentic MCQs from the PDF **and** also independently research and author 15–25 original high-yield Bangladesh Govt IT / General exam questions covering syllabus gaps on that topic, then seed both into MongoDB Atlas.

---

## 3. Current Project Structure

```text
g:\Projects\test-myself-govt\
├── GEMINI.md                           # This context guide
├── plan.md                             # Master product plan & circular research
├── README.md                           # Setup & usage instructions
├── .env.example                        # Safe env template (real creds live in gitignored .env.local & cred/)
├── docs/
│   ├── ROADMAP.md                      # Detailed Phase 2 & Phase 3 future modules
│   ├── BOOK_INGESTION_TRACKER.md       # Chapter-by-chapter book PDF ingestion tracker
│   └── QUESTION_SCHEMA_GUIDE.md        # Exact JSON schema & subject slugs for question imports
├── scripts/
│   ├── seed.ts                         # Idempotent DB seeder (`npm.cmd run seed`)
│   └── extract-pdf-pages.mjs           # Fast pure-Node JPEG extractor for scanned book PDFs
└── src/
    ├── lib/
    │   ├── db.ts                       # Cached Mongoose singleton for MongoDB Atlas
    │   ├── auth.ts                     # BD mobile normalizer, bcrypt, jose JWT cookies, RBAC helpers, rate limiter
    │   ├── tracks.ts                   # Official 3 Tracks, 6 Exam Patterns, Source Categories, Typing Benchmarks
    │   ├── validators.ts               # Shared Zod schemas
    │   ├── scoring.ts                  # Pure negative-marking scoring engine & SHA-256 contentHash
    │   └── attempt-service.ts          # Atomic server-side scoring, expiry enforcement & Mistake Bank sync
    ├── models/
    │   ├── User.ts                     # super_admin / admin / student, mobile, isActive, lockout
    │   ├── Subject.ts                  # 25 subjects + nested topics
    │   ├── Question.ts                 # Bilingual MCQ/code/math + GFM Note + examTags + bookSource + text index
    │   ├── QuestionReport.ts           # Wrong-answer / typo reports queue for Super Admin
    │   ├── StudyNote.ts                # Chapter comparison tables & cheat sheets
    │   ├── ModelTest.ts                # Published preset model test blueprints
    │   ├── TestAttempt.ts              # Server-timed exam/practice sessions & score summaries
    │   ├── UserQuestionProgress.ts     # Mistake Bank (2-streak graduation), bookmarks & personal notes
    │   └── TypingAttempt.ts            # EN/BN Net WPM & accuracy history
    ├── data/
    │   ├── seed-subjects.ts               # 25 subjects (Core CSE/IT + General 9–11 + MS Office)
    │   ├── seed-questions-it-book.ts      # Computer Fundamentals extracted set (23 verified Qs)
    │   ├── seed-questions-bp-book.ts      # C/C++ & OOP extracted set (32 verified Qs)
    │   ├── seed-questions-java-book.ts    # Java extracted set (32 verified Qs)
    │   ├── seed-questions-dsa-book.ts     # Data Structures & Algorithms extracted set (38 verified Qs)
    │   ├── seed-questions-dbms-book.ts    # DBMS & SQL extracted set (42 verified Qs)
    │   ├── seed-questions-os-linux-book.ts # OS & Basic Linux extracted set (38 verified Qs)
    │   ├── seed-questions-dld-book.ts     # Digital Logic & Number Systems extracted set (26 verified Qs)
    │   ├── seed-questions-dcn-book.ts     # Data Comm (15 Qs) & Computer Networking (29 Qs) extracted set (44 Qs)
    │   ├── seed-questions-it-researched.ts   # Researched CF/Architecture (7 Qs) & C/C++ OOP (8 Qs)
    │   ├── seed-questions-java-researched.ts # Researched Java JVM, Collections, Concurrency & Streams (25 Qs)
    │   ├── seed-questions-dsa-researched.ts  # Researched DSA Master Theorem, Heaps, Graphs, DP & KMP (22 Qs)
    │   ├── seed-questions-dbms-researched.ts # Researched DBMS Isolation, 2PL, WAL, B+ Tree, Window Fns & SQL Traps (23 Qs)
    │   ├── seed-questions-os-linux-researched.ts # Researched OS fork/TLB/Scheduling & Linux Inodes/umask/CLI (22 Qs)
    │   ├── seed-questions-dld-researched.ts  # Researched DLD Gray, IEEE-754, K-Maps, MUX, FSM & Hamming (18 Qs)
    │   ├── seed-questions-dcn-researched.ts  # Researched Data Comm & Networking TCP/OSPF/DNS/HTTP3/VLAN (24 Qs)
    │   ├── seed-questions-se-book-researched.ts     # Software Eng & Architecture extracted (20) + researched (16) (36 Qs)
    │   ├── seed-questions-arch-book-researched.ts   # Computer Arch & 8086 Microprocessor extracted (18) + researched (16) (34 Qs)
    │   ├── seed-questions-ai-book-researched.ts     # AI, Cloud & IoT extracted (14) + researched (14) (28 Qs)
    │   ├── seed-questions-theory-book-researched.ts # Discrete, Automata, Compiler, Numerical, VLSI & Circuits (38 Qs)
    │   ├── seed-questions-acronyms-book.ts          # BD Bank/BCS tagged & researched IT/FinTech Acronyms (16 Qs)
    │   ├── seed-questions-web-security.ts           # Web Tech (28 Qs) & Cyber Security / OWASP 2025 (28 Qs) (56 Qs)
    │   ├── seed-questions-fintech-datacenter.ts     # BD Payments/FinTech/CBDC (24 Qs) & Data Center/Big Data/5G (16 Qs) (40 Qs)
    │   ├── seed-questions-mist-past-tech.ts         # MIST/BUET Past Technical CSE (DMTCL, DESCO, BOF, Army AP, BTRC) (12 Qs)
    │   ├── seed-questions-mist-nontech.ts           # MIST/Power Sector Past Non-Tech (Bangla, Eng, Math, IQ, ICT GK, Intl, Sci) (48 Qs)
    │   ├── seed-questions-bpsc-49th-special.ts      # 49th BCS (Special) CSE-971 & ICT-281 (Oct 2025) (45 Qs)
    │   ├── seed-questions-bcs-prelim-2026.ts        # 50th BCS Prelim 2026 + 47th–40th BCS + Researched BPSC AP (32 Qs)
    │   ├── seed-questions-buet-pattern.ts           # BUET Pattern (BCIC AP 2025, BPDB, BTCL, PGCB, DESCO + researched) (36 Qs)
    │   ├── seed-questions-model-tests.ts            # Solved & verified Model Tests 01–10 Marathon pack (40 Qs)
    │   ├── seed-questions-non-dept-2024.ts          # 2024–25 Bank/Grade 9–11 Non-Dept (Bangla, GK, Eng, Math) (50 Qs)
    │   ├── seed-questions-nondept-top-part1.ts      # Top 50 Bangla, Top 50 Bangladesh Affairs, Top 50 Intl Affairs (150 Qs)
    │   ├── seed-questions-nondept-top-part2.ts      # Top 50 Math, Top 50 English, Top 50 GK & Basic IT (150 Qs)
    │   ├── seed-questions-nondept-unique-part1.ts   # Unique 50 Bangla, BD Affairs (FY 26-27), Intl Affairs (2026) (150 Qs)
    │   ├── seed-questions-nondept-unique-part2.ts   # Unique 50 Math, English, GK/Science/Basic IT (150 Qs)
    │   ├── seed-questions-bhtpa-ap.ts               # BHTPA Assistant Programmer Special (12 agency/OSS + 16 AP CSE = 28 Qs)
    │   ├── seed-questions-bpatc-ap.ts               # BPATC Assistant Programmer Special (18 BPATC/Laws/Research + 32 AP CSE = 50 Qs)
    │   ├── bpatc-written-bank.ts                    # BPATC Worked Written, Coding, SQL, VLSM, RSA, d-Nothi Research & Micro-Session Bank
    │   ├── seed-questions-cse.ts          # Researched Track A CSE/IT (21 Qs)
    │   ├── seed-questions-ops.ts          # Researched Track B Computer Operator/Typist (12 Qs)
    │   ├── seed-questions-general.ts      # Researched Track C Strict Grade 9–11 General (23 Qs)
    │   └── seed-runner.ts                 # Idempotent upserter (Admin/Super Admin + Subjects + 1,771 Qs + 20 Notes + 46 Preset Tests)
    ├── components/
    │   ├── AppShell.tsx                # Sidebar navigation, RBAC links, theme toggle
    │   ├── Icons.tsx                   # Central Material UI icon exports (subpath tree-shaken)
    │   ├── MarkdownRenderer.tsx        # GFM tables + KaTeX math + Bangla typography
    │   └── ThemeProvider.tsx           # Light-first theme state
    └── app/
        ├── page.tsx                    # Landing page (redirects logged-in users to /dashboard)
        ├── login/page.tsx              # Mobile + Password login & 6-digit PIN reset
        ├── register/page.tsx           # Registration + target track picker
        ├── dashboard/page.tsx          # Overview KPIs, track readiness, subject accuracy, recent exams
        ├── upcoming/page.tsx           # Upcoming Exam Prep Hub directory (/bpatc, /bhtpa)
        ├── bpatc/page.tsx              # Special BPATC Assistant Programmer Hub (09 Jan 2027, Clause খ Research, 2026 Laws, mocks)
        ├── bhtpa/page.tsx              # Special BHTPA Assistant Programmer Hub (countdown, circular, parks, OSS, mocks)
        ├── topics/page.tsx             # Topic-Wise Study & Exam Hub (25 syllabus topics, sub-topic chips, quick OMR launcher)
        ├── topics/[subjectSlug]/       # Dedicated Topic Room (sub-topic filters, Study Mode reveal-all, cheat sheets, OMR exam)
        ├── analytics/page.tsx          # Dedicated Exam Analytics module (trends, neg-mark impact, drills, history)
        ├── exams/page.tsx              # Preset Model Tests + Custom Dynamic Test Builder
        ├── exams/[attemptId]/page.tsx  # Full-page read-only Question Paper + Right-side Virtual OMR Sheet
        ├── exams/[attemptId]/review/   # Scorecard, subject breakdown, solutions, notes & Report Wrong flow
        ├── questions/page.tsx          # Searchable Question Bank + Report Wrong flow
        ├── mistakes/page.tsx           # Active Mistake Bank + Bookmarks + One-click Re-Test
        ├── typing/page.tsx             # BCC-style EN/BN Typing Simulator (30/25 & 20/20 WPM)
        ├── admin/page.tsx              # Admin Question Studio (Create + Inline Edit Modal + Needs Review queue)
        ├── admin/import/page.tsx       # Bulk JSON Importer (up to 500 Qs/batch with duplicate skipping)
        ├── super-admin/page.tsx        # Super Admin Console (User Mgmt, Wrong Question Fixation, Model Tests)
        └── api/                        # 19 REST Route Handlers (auth, subjects, questions, model-tests, attempts, progress, typing, analytics, reports, super-admin/users, health)
```

---

## 4. Important Implementation Gotchas & Conventions

1. **Windows PowerShell Execution Policy:** Always invoke `npm.cmd` and `npx.cmd` instead of `npm` / `npx` in Windows PowerShell 5.1, and chain commands with `;` + `$LASTEXITCODE` checks instead of `&&`.
2. **MongoDB Bilingual Text Index:** Never create a plain `{ field: "text" }` index on `Question` without `{ default_language: "none", language_override: "textSearchLang" }` — MongoDB treats the document's `language: "mixed" | "bn"` field as a text-search language override and throws `MongoServerError 17262` otherwise.
3. **Idempotent Seeding:** Every question is deduplicated by `contentHash` (SHA-256 of normalized stem + sorted options). Running `npm.cmd run seed` after adding new book files inserts ONLY new questions and updates preset model tests safely without wiping user attempts.
4. **Secret Hygiene:** `.env.local` and `cred/` are strictly gitignored. Never stage or print raw MongoDB credentials or JWT secrets in commits or logs.

---

## 5. Essential Commands

```powershell
# Start local development server (http://localhost:3000)
npm.cmd run dev

# Type-check & production build
npm.cmd run typecheck
npm.cmd run build

# Idempotently seed/sync new subjects, book questions & preset tests to MongoDB Atlas
npm.cmd run seed

# Extract JPEG page scans from a large scanned book PDF
npm.cmd run extract-pdf -- "C:\path\to\Book.pdf" "extracted_pages/book_name"
```

---

## 6. BHTPA Actual Exam Recall (Sat, 02 Jan 2027)

Recorded directly from candidate recall and displayed on `/bhtpa` ([src/app/bhtpa/page.tsx](./src/app/bhtpa/page.tsx)):

- **Marks Distribution (Total: 170):** Bangla **45** + English **45** + GK **30** + ICT/Departmental **50** *(Non-Tech: 120 / 70.6% • Tech: 50 / 29.4%)*.
- **Bangla (45):** প্রতিশব্দ (synonyms), English → Bengali translation, লেখক পরিচিতি (writers' information), বাক্য পরিবর্তন (sentence transformation).
- **English (45):** 45 marks confirmed (specific topics not yet recorded).
- **GK (30):** Bangladesh, Independence / Liberation War (মুক্তিযুদ্ধ), Liberation War Sectors (সেক্টরসমূহ), United Nations (জাতিসংঘ), Bangladesh–Myanmar relations, BHTPA-related information.
- **ICT / Departmental (50):**
  - SQL query to find employees & department from 2 tables with the same `dept_id` where one table has a `NULL` value
  - Shortest path algorithm related questions
  - C output tracing
  - Binary Search Tree (BST): organize a given string/sequence of numbers into a BST
  - Stack vs Queue
