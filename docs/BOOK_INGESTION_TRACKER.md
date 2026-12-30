# Book & Syllabus Ingestion Tracker

This tracker records every book PDF received, what has already been extracted and seeded into MongoDB Atlas, and what chapters/books are planned next.

---

## 1. COMPACT IT Preliminary (2026 Edition) — Master Chapter Tracker

> Source Book: *COMPACT IT Preliminary (2026)* — 40 topic sections, 10 Model Tests, 84 Past Exam Sets (2010–2026) + Non-Departmental Bangla/GK/English/Math.

| # | Book Chapter / Section | Book Pages | Target `subjectSlug` | Status | Seed File / Notes |
| :---: | :--- | :---: | :--- | :---: | :--- |
| 1–2 | Computer Fundamental / Intro to Computer Systems + Website MCQ | 2–53 | `computer-fundamentals` | **Seeded + Researched** | `Compact_IT_CF.pdf` (51p) → [seed-questions-it-book.ts](../src/data/seed-questions-it-book.ts) (23 Qs) + [seed-questions-it-researched.ts](../src/data/seed-questions-it-researched.ts) (7 Qs) + Ch. Test |
| 3–4 | Computer Programming (Structured & OOP — C/C++) + Website MCQ | 64–118 | `programming-oop` | **Seeded + Researched** | `Compact_IT_Basic_Programming.pdf` (46p) → [seed-questions-bp-book.ts](../src/data/seed-questions-bp-book.ts) (32 Qs) + [seed-questions-it-researched.ts](../src/data/seed-questions-it-researched.ts) (8 Qs) + Ch. Test |
| 5–6 | Programming in Java + Website MCQ | 120–152 | `programming-java` | **Seeded + Researched** | `Javar MCQ.pdf` (23p) → [seed-questions-java-book.ts](../src/data/seed-questions-java-book.ts) (32 Qs) + [seed-questions-java-researched.ts](../src/data/seed-questions-java-researched.ts) (25 Qs) + Java Ch. Test |
| 7–8 | Data Structures & Algorithm + Website MCQ | 153–185 | `dsa` | **Seeded + Researched** | `Algorithm.pdf` (28p) → [seed-questions-dsa-book.ts](../src/data/seed-questions-dsa-book.ts) (38 Qs) + [seed-questions-dsa-researched.ts](../src/data/seed-questions-dsa-researched.ts) (22 Qs) + DSA Ch. Test |
| 9–11 | DBMS / Database Systems + Website MCQ + SQL Queries | 186–257 | `dbms-sql` | **Seeded + Researched** | `Database & SQL.pdf` (67p) → [seed-questions-dbms-book.ts](../src/data/seed-questions-dbms-book.ts) (42 Qs) + [seed-questions-dbms-researched.ts](../src/data/seed-questions-dbms-researched.ts) (23 Qs) + DBMS Ch. Test |
| 12 | Data Communication | 258–275 | `data-communication` | **Seeded + Researched** | `Data Communication & Networking.pdf` (65p) → [seed-questions-dcn-book.ts](../src/data/seed-questions-dcn-book.ts) (15 Qs) + [seed-questions-dcn-researched.ts](../src/data/seed-questions-dcn-researched.ts) (8 Qs) + Data Comm Ch. Test |
| 13–14 | Computer Networking + Website MCQ | 276–333 | `computer-networking` | **Seeded + Researched** | `Data Communication & Networking.pdf` (65p) → [seed-questions-dcn-book.ts](../src/data/seed-questions-dcn-book.ts) (29 Qs) + [seed-questions-dcn-researched.ts](../src/data/seed-questions-dcn-researched.ts) (16 Qs) + Networking Ch. Test |
| 15–16 | Digital Electronics / Digital Logic Design (DLD) + Website MCQ | 334–357 | `digital-logic` | **Seeded + Researched** | `Digital Electronics Nad Logic Gates.pdf` (23p) → [seed-questions-dld-book.ts](../src/data/seed-questions-dld-book.ts) (26 Qs) + [seed-questions-dld-researched.ts](../src/data/seed-questions-dld-researched.ts) (18 Qs) + DLD Ch. Test |
| 17–18 | Operating System + Website MCQ | 358–398 | `operating-system` | **Seeded + Researched** | `Operating Syste.pdf` (39p) → [seed-questions-os-linux-book.ts](../src/data/seed-questions-os-linux-book.ts) (18 OS Qs) + [seed-questions-os-linux-researched.ts](../src/data/seed-questions-os-linux-researched.ts) (10 OS Qs) + OS/Linux Ch. Test |
| 19–20 | Basic Linux + Website MCQ | 399–407 | `operating-system` | **Seeded + Researched** | `Basic Linux.pdf` (9p) → [seed-questions-os-linux-book.ts](../src/data/seed-questions-os-linux-book.ts) (20 Linux Qs) + [seed-questions-os-linux-researched.ts](../src/data/seed-questions-os-linux-researched.ts) (12 Linux Qs) |
| 21–23 | Software Engineering + Architecture / Info System Design | 408–442 | `software-engineering` | **Seeded + Researched** | `Software Engineering.pdf` (16p) + `Software Architecture...pdf` (25p) → [seed-questions-se-book-researched.ts](../src/data/seed-questions-se-book-researched.ts) (36 Qs: 20 book + 16 researched) + SE Ch. Test |
| 24–26 | Computer Architecture, Microprocessor & Assembly Language | 443–455 | `computer-architecture` | **Seeded + Researched** | `Software Architecture, Computer Architrcture, Microprocessor.pdf` (25p) → [seed-questions-arch-book-researched.ts](../src/data/seed-questions-arch-book-researched.ts) (34 Qs: 18 book + 16 researched) + Arch Ch. Test |
| 27 | Web Technology (HTML, CSS, PHP & JavaScript) | 456–483 | `web-technology` | Pending PDF | — |
| 28 | Cyber Security / Information Security | 484–490 | `cyber-security` | Pending PDF | 1 researched Q seeded |
| 29–32 | IoT + Cloud Computing + Artificial Intelligence | 491–506 | `ai-cloud-iot` | **Seeded + Researched** | `AI,_DISCRETE,_COMPILER_DESIGN...pdf` (53p) → [seed-questions-ai-book-researched.ts](../src/data/seed-questions-ai-book-researched.ts) (28 Qs: 14 AI book + 14 AI/Cloud/IoT researched) + AI/Cloud Ch. Test |
| 33–35 | Discrete Math + Compiler Design + Automata & Graph Theory | 507–527 | `discrete-automata-compiler` | **Seeded + Researched** | `AI,_DISCRETE,_COMPILER_DESIGN...pdf` (53p) → [seed-questions-theory-book-researched.ts](../src/data/seed-questions-theory-book-researched.ts) (34 Theory/Numerical Qs) + Theory/Compiler Ch. Test |
| 36–39 | VLSI + Numerical Analysis + Basic Electronics + Electrical Circuits | 528–546 | `digital-logic` / `discrete-automata-compiler` | **Seeded + Researched** | `AI,_DISCRETE,_COMPILER_DESIGN...pdf` (53p) → [seed-questions-theory-book-researched.ts](../src/data/seed-questions-theory-book-researched.ts) (4 VLSI/Electronics/Circuits Qs in `digital-logic` + Numerical in Theory) |
| 40 | Acronym | 547–556 | `acronyms-it` | **Seeded + Researched** | `AI,_DISCRETE,_COMPILER_DESIGN...pdf` (53p) → [seed-questions-acronyms-book.ts](../src/data/seed-questions-acronyms-book.ts) (16 Qs: 10 tagged BD Bank/BCS + 6 researched IT/FinTech acronyms) |
| — | Model Tests 01–10 | 557–601 | Mixed CSE | Pending PDF | Each set maps cleanly to a `ModelTest` preset |
| — | Bank Pattern Past Papers (38 Sets, 2012–2026) | 653–1008 | Mixed CSE | Pending PDF | Tag `examPattern: "bank"`, `sourceCategory: "past_paper_set"` |
| — | BCS & BPSC Pattern Past Papers (17 Sets) | 831–910 | Mixed CSE | Pending PDF | Tag `examPattern: "bcs_bpsc"` |
| — | BUET Pattern Past Papers (20 Sets — Power Sector/ICT) | 911–944 | Mixed CSE | Pending PDF | Tag `examPattern: "buet"` |
| — | Others Pattern (9 Sets — PGCB, BREB, BCC, NSI, BTRC) | 945–971 | Mixed CSE | Pending PDF | Tag `examPattern: "others"` |
| — | Extra Part: Non-Departmental MCQ (Bangla, GK, English, Math) | 972–1012 | General | Pending PDF | Shared across Track A, B, C |

---

## 2. General-Line (Strict Grade 9–11) & Computer Operator Books (Upcoming)

| Category / Book Type | Target Subjects | Current Atlas Count | Status |
| :--- | :--- | :---: | :--- |
| **Computer Operator / Mudrakhorik / BCC Aptitude Guides** | `ms-office-ict`, `computer-fundamentals`, `acronyms-it` | 12 researched + 23 book | Expanding as PDFs arrive |
| **Bangla Language & Literature (Gr 9–11 & BCS)** | `bangla` | 5 researched | Pending General Book PDFs |
| **English Grammar & Vocabulary (BPSC & Bank SO)** | `english` | 5 researched | Pending General Book PDFs |
| **General Mathematics & Mental Ability** | `general-math`, `mental-ability` | 5 researched | Pending General Book PDFs |
| **Bangladesh & International Affairs + Constitution** | `bangladesh-affairs`, `international-affairs` | 5 researched | Pending General Book PDFs |
| **Everyday Science & Banking/Finance/Audit** | `general-science`, `banking-finance` | 3 researched | Pending General Book PDFs |

---

## 3. Repeatable Workflow for Every New Book PDF

1. **Extract Scanned Pages:**
   ```powershell
   npm.cmd run extract-pdf -- "C:\Users\Sazedur\Downloads\<BookFile>.pdf" "<scratch_or_extracted_pages_dir>"
   ```
2. **Transcribe & Supplement with Researched High-Yield Questions:**
   - Extract and verify authentic MCQs from the PDF into `src/data/seed-questions-<topic>-book.ts` (keeping `bookSource.bookTitle: ""` so no third-party book brand ever appears on the website or DB).
   - **Research & Generate Original Questions:** Always also research high-yield Bangladesh Bank IT, BPSC Assistant Programmer, BUET/MIST Power Sector, or Grade 9–11 General exam concepts for that topic and add 15–25 original, verified questions (e.g., `src/data/seed-questions-<topic>-researched.ts`) to cover syllabus gaps beyond the PDF.
   - Register both modules in `src/data/seed-runner.ts` and add/update a clean, brand-free Chapter Model Test preset.
   - Follow every convention in [QUESTION_SCHEMA_GUIDE.md](./QUESTION_SCHEMA_GUIDE.md).
   - Flag any margin-clipped `Ans:` or doubtful printed answer key as `reviewStatus: "needs_review"` so Super Admin can double-check it in `/admin`.
3. **Sync to MongoDB Atlas (Idempotent):**
   ```powershell
   npm.cmd run seed
   ```
4. **Update This Tracker** and commit cleanly to `main`.
