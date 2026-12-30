# Test Myself Govt — Master Product & Engineering Plan

> **Repository:** `https://github.com/sazedur-siam/test-myself-govt`  
> **Domain:** Bangladesh Government, Autonomous, Bank & Power-Sector Job Preparation Model Test Platform  
> **Mode:** Personal Preparation Platform (with Mobile Number + Password Auth, scalable later)  
> **Core Focus:** Computer/ICT Posts (Grades 8–16) + General-Line Graduate Posts (**Strict Grades 9–11**)  
> **Stack:** Next.js (App Router) + TypeScript + Tailwind CSS + MongoDB Atlas (Mongoose)  
> **Status:** Draft v1.1 — Architecture Locked; Book Format #1 Analyzed (`Compact_IT_CF.pdf`), awaiting remaining book PDFs

---

## 1. Executive Summary & Vision

**Test Myself Govt** is a focused, exam-realistic online model test and self-assessment web platform built specifically for candidates preparing for **Bangladesh government and semi-government recruitment exams** across two overlapping career tracks:

1. **Computer & ICT Posts (All Relevant Grades: Grades 8–16):** From officer-level CSE/IT roles (*Assistant Programmer, Assistant Engineer ICT, Bank IT Officer*) to operational/aptitude roles (*Computer Operator, Stenographer/Steno-Typist cum Computer Operator, Office Assistant cum Computer Typist, Data Entry Operator*).
2. **General-Line Posts (Grade 11 or Higher — Grades 9, 10, 11):** *Sub-Tax Officer, BPSC Non-Cadre (9th–11th Grade), Auditor, Bank Senior Officer/Officer (General), Junior Assistant Manager, Administrative Officer*, plus core *BCS Preliminary* subject overlap.

### Why Build This Instead of Just Using Existing Platforms?
Existing Bangladeshi platforms (such as **Live MCQ**, **Uttoron**, and **StudyPress**) serve mass BCS/general audiences well, but leave notable gaps for a **hybrid Computer/ICT + Grade 11+ General** candidate:
- **Fragmented IT & CSE Coverage:** General MCQ apps rarely cover BUET/MIST-style Power Sector (*RNPL, BPDB, PGCB, DESCO*) and Bank/BPSC *Assistant Programmer* CSE patterns (SQL queries, code tracing, OS page replacement, networking/subnetting, OOP).
- **No Practical / Aptitude Bridge:** Grade 13–16 Computer Operator & Typist posts (*2019 Computer Personnel Recruitment Rules*) heavily depend on **Typing Speed (Bijoy/Unicode WPM & accuracy)** and **Standard Aptitude Tests**, which standard MCQ platforms omit.
- **Personal Question Bank Ingestion:** Serious candidates study from physical books (*Job Solution, IT Job Solution, Professor's, Oracle, MP3*) and past circular papers, but lack a fast way to digitize their own book questions into timed, negative-marked model tests with mistake-tracking.

---

## 2. Analysis of Attached Job Circulars (Real-World Baseline)

All five provided job circulars (December 2026 recruitment cycle, referencing **National Pay Scale 2026** for government departments and company scales for power utilities) directly define the real exam landscape this platform must support:

| Circular / Organization | Relevant Target Posts | Grade & Pay Scale | Eligibility & Key Exam Requirements | Mapped Platform Track |
| :--- | :--- | :--- | :--- | :--- |
| **Forest Department** (`bforest.gov.bd` / `ccffd.teletalk.com.bd`) | • সাঁটমুদ্রাক্ষরিক-কাম-কম্পিউটার অপারেটর (16)<br>• অফিস সহকারী কাম কম্পিউটার মুদ্রাক্ষরিক (94) | • Grade 14 (23,500–56,800)<br>• Grade 16 (21,900–52,900) | • Gr-14: Graduation + Shorthand (EN 70 / BN 45) + Typing (EN 30 / BN 25)<br>• Gr-16: HSC + Typing (EN 20 / BN 20)<br>• Written/MCQ + Practical + Viva | **Track B** (Computer Operational & Typing) |
| **Customs Intelligence & Investigation Directorate — CIID** (`ci.portal.gov.bd` / `ciid.teletalk.com.bd`) | • কম্পিউটার অপারেটর (1)<br>• সাঁটলিপিকার-কাম-কম্পিউটার অপারেটর (1)<br>• সাঁটমুদ্রাক্ষরিক-কাম-কম্পিউটার অপারেটর (2)<br>• অফিস সহকারী-কাম-কম্পিউটার মুদ্রাক্ষরিক (7)<br>• *(Also: উচ্চমান সহকারী Gr-14)* | • Grade 13 (24,000–58,000)<br>• Grade 13 (24,000–58,000)<br>• Grade 14 (23,500–56,800)<br>• Grade 16 (21,900–52,900) | • **Computer Operator** explicitly governed by *সরকারি প্রতিষ্ঠানের কম্পিউটার পার্সোনেল নিয়োগ বিধিমালা, ২০১৯*: Science Graduate + Typing (BN 25 / EN 30) + **Standard Aptitude Test**<br>• Others: Word Processing, Email, Fax, Typing, Shorthand | **Track B** (Computer Operational & Standard Aptitude) |
| **Dhaka South City Corporation — DSCC** (`dscc.gov.bd` / `dscc.teletalk.com.bd`) | • **উপকর কর্মকর্তা / Sub-Tax Officer** (7)<br>• অফিস সহকারী কাম-কম্পিউটার মুদ্রাক্ষরিক (40)<br>• *(Also: রেভিনিউ/লাইসেন্স সুপারভাইজার Gr-14 — requires IT skills)* | • **Grade 9 (44,000–105,900)**<br>• Grade 16 (21,900–52,900) | • Gr-9 Sub-Tax Officer: Honours + Masters + **IT & Computer proficiency** (Written + Viva)<br>• Gr-16 Typist: HSC + Typing (BN 20 / EN 20) | **Track C** (General Gr-9–11) + **Track B** (Typing Gr-16) |
| **RPCL-NORINCO Intl Power Ltd — RNPL** (`rnpl.com.bd` / `rnpl.teletalk.com.bd`) | • **Assistant Engineer (ICT)** (1)<br>• **Office Assistant (ICT)** (1)<br>• Junior Assistant Manager (HR) (1) | • **Grade 08** (Basic 52,000)<br>• **Grade 13** (Basic 26,000)<br>• Grade 10 (Basic 40,000) | • AE (ICT): B.Sc. in CSE/IT/ECE/ETE/CS (CGPA ≥ 3.0), ICT/MIS knowledge — typically **BUET/MIST** MCQ + Written<br>• OA (ICT): Graduate or HSC + 5 yrs exp | **Track A** (Technical ICT Officer) + **Track B/C** |
| **LGED** (`lged.gov.bd` / `lged.teletalk.com.bd`) | • উচ্চমান সহকারী (20), হিসাবরক্ষক (20), সার্ভেয়ার (223) | • Grade 14 (23,500–56,800)<br>• Grade 16 (21,900–52,900) | • General/Commerce Graduation / Survey Diploma *(Excluded from General track since target general boundary is **strict Grades 9–11**)* | Out of Scope (General < Gr-11) |

### Key Patterns Observed Across All Circulars
- **Standardized Teletalk Recruitment Flow:** Almost every ministry, directorate, city corporation, and power utility uses `*.teletalk.com.bd` (300×300px photo, 300×80px signature, 72-hour SMS fee window, admit card SMS alert, dope test before joining).
- **Computer Proficiency Is Now Mandatory Even in General Posts:** Notice DSCC's Grade 9 Sub-Tax Officer and Grade 14 Supervisors explicitly demand *তথ্য প্রযুক্তি ও কম্পিউটার পরিচালনায় দক্ষতা*.
- **Two Completely Different "Computer" Exam Worlds:**
  - **CSE/IT Engineering World (Grades 8–10):** Deep computer science (DSA, DBMS/SQL, OS, Networks, OOP, Software Engineering, Digital Logic) + General/Math.
  - **Computer Operator & Typist World (Grades 11–16):** Strong Bangla, English, Math, General Knowledge, Practical ICT/MS Office fundamentals + **Typing Speed (20–30 WPM)** & **Standard Aptitude Test**.

---

## 3. Target Post Taxonomy & Researched Exam Blueprints

In the Bangladesh National Pay Scale, **Grade 1 is highest and Grade 20 is lowest**, so *"Grade 11 or higher"* maps to **Grades 9, 10, and 11** (plus corporate equivalents like Power Sector Grade 8–10).

### Track A: Technical ICT / CSE Officer Posts (Grades 8–10)
*Target Posts:* Assistant Programmer (BPSC Non-Cadre Gr-9, Ministries, Bangladesh Bank, Combined Banks), Assistant Maintenance Engineer (Gr-9), Assistant Network Engineer (Gr-9), Assistant Engineer ICT/CSE (Power Sector: RNPL, BPDB, PGCB, DESCO, NESCO — Gr-8/9), Officer/Senior Officer IT (Gr-9/10), Sub-Assistant Engineer CSE/IT (Gr-10).

| Exam Preset | Format & Duration | Marks & Negative Marking | Typical Subject Distribution |
| :--- | :--- | :--- | :--- |
| **BPSC Assistant Programmer (Prelim MCQ)** | MCQ • 60 min | 100 Marks • `-0.50` / wrong | ICT & CSE Core (30), Bangla (20), English (20), GK: BD & Intl (20), Math & Mental Ability (10) *(varies slightly by circular; sometimes 40 CSE + 60 General)* |
| **BPSC Assistant Programmer (Written)** | Written • 4 hrs | 200 Marks • No negative | Part A General (120: Bangla, English, GK/BD Affairs) + Part B Core CSE (80: DBMS/SQL, DSA, OS, Networks, OOP/Programming, Software Eng, Web) |
| **Bangladesh Bank / Combined Bank AP & IT Officer (Prelim)** | MCQ • 60 min | 100 Marks • `-0.25` / wrong | Core CSE/IT (75), General/Analytical Math (15), GK & Banking ICT (10) *(some circulars: 40–50 CSE + 50–60 General)* |
| **Power Sector AE (ICT) — BUET / MIST Pattern** | Hybrid MCQ + Written • 90 min | 100 Marks • `-0.25` MCQ | MCQ (30–40: Core CSE + English/GK/Math) + Written (60–70: C/C++/Java coding, SQL queries, OS page replacement/scheduling, Networking/Security, DSA, UML, Digital Logic) |

### Track B: Computer Operational, Aptitude & Typing Posts (Grades 11–16)
*Target Posts:* Computer Operator (Gr-11/13, *2019 Recruitment Rules*), Office Assistant ICT (Gr-13), Stenographer cum Computer Operator (Gr-13), Steno-Typist cum Computer Operator (Gr-14), Office Assistant cum Computer Typist / অফিস সহকারী কাম কম্পিউটার মুদ্রাক্ষরিক (Gr-16), Data Entry / Control Operator (Gr-16).

| Exam Preset | Format & Duration | Marks & Negative Marking | Typical Subject Distribution |
| :--- | :--- | :--- | :--- |
| **Computer Operator (Gr-11/13) — Standard MCQ** | MCQ • 60 min | 70–100 Marks • `-0.25` or `-0.50` (configurable) | Bangla (20–25), English (20–25), Math (15–20), GK (15–20), Computer & ICT Fundamentals + MS Office (15–25) |
| **Office Assistant cum Computer Typist / Steno-Typist (Gr-14/16)** | MCQ or Short Written • 60–90 min | 70 / 80 / 100 Marks • `0` or `-0.25` or `-0.50` | Bangla (20–25), English (20–25), Math (15–20), GK + Basic Science/ICT (15–20) |
| **BCC Standard Aptitude & Practical Typing Test** | Practical • 5–10 min per language | Pass/Fail Threshold (≥90–95% accuracy) | • **Computer Operator / Steno:** EN 30 WPM, BN 25 WPM<br>• **Office Asst / DEO:** EN 20 WPM, BN 20 WPM<br>• Layout: **Bijoy Classic (SutonnyMJ)** + Unicode support<br>• MS Word, Excel, PowerPoint, Email/Troubleshooting tasks |

### Track C: General-Line Graduate Posts (Grade 11 or Higher: Grades 9–11)
*Target Posts:* BPSC Non-Cadre General (Gr-9/10/11), Sub-Tax Officer (DSCC Gr-9 / NBR Gr-10), Auditor (CAG Gr-11), Administrative Officer / Personal Officer (Gr-10), NSI Assistant Director / Field Officer (Gr-9/10), Bank Senior Officer & Officer General (Gr-9/10), Junior Assistant Manager (Power/Autonomous Gr-10), BCS Preliminary (foundation pool).

| Exam Preset | Format & Duration | Marks & Negative Marking | Typical Subject Distribution |
| :--- | :--- | :--- | :--- |
| **BPSC Non-Cadre General (Gr 9–11 Prelim)** | MCQ • 60 min | 100 Marks • `-0.50` / wrong | Bangla (20–25), English (20–25), Math & Mental Ability (20–25), GK: BD & Intl (20–25), Science & ICT (10–15) |
| **Bank Senior Officer / Officer General (Prelim)** | MCQ • 60 min | 100 Marks • `-0.25` / wrong | Bangla (20), English (20), Math (20), Analytical / Mental Ability (20), Basic ICT (10), GK / Banking (10) |
| **BCS Preliminary (Master General Foundation)** | MCQ • 120 min | 200 Marks • `-0.50` / wrong | Bangla (35), English (35), BD Affairs (30), Intl Affairs (20), Geography (10), General Science (15), Computer & IT (15), Math (15), Mental Ability (15), Ethics/Governance (10) |
| **BPSC Non-Cadre / Ministry General Written (Gr 9–10)** | Written • 3–4 hrs | 200 Marks (Pass: 45%) | Bangla (50), English (50), General Knowledge (40), Math & Mental Ability (60) |

---

## 4. Competitive Benchmark & Platform Differentiators

| Capability | Live MCQ | Uttoron | StudyPress | **Test Myself Govt (Our Target)** |
| :--- | :---: | :---: | :---: | :--- |
| Timed MCQ Exam & Negative Marking | Strong | Strong | Good | **Configurable per preset** (`0`, `-0.25`, `-0.50`) + strict timer + auto-submit |
| Analytics, Mistake Bank & Weak-Topic Heatmap | Strong (*Compass*) | Moderate | Basic | **Per-Track Readiness Score**, auto Mistake Bank, spaced re-testing |
| Custom Self-Test Builder | Good | Limited | Good | **Full Dynamic Builder** (track, subject, topic, unseen-only, mistakes-only, previous exam year) |
| CSE/IT Core (Code, SQL, OS, Networks) | Weak | Weak | Weak | **First-class support** (syntax-highlighted code, LaTeX math, BUET/BPSC/Bank IT presets) |
| Typing Test Simulator (BN/EN WPM) | None | None | None | **Built-in BCC-style Typing Simulator** (20/25/30 WPM targets, 5-char rule, Net WPM & accuracy) |
| Written / Descriptive Self-Evaluation | Limited | Coaching-only | Limited | **Timed Written Prompts** with model answer reveal & self-grading rubric |
| Personal Book Question Ingestion | None | Closed | Closed | **Fast Admin/Bulk Importer** (JSON/CSV + future Book Image OCR workflow tailored to your books) |

---

## 5. Core Feature Specification (Personal-First Phased Scope)

> **Design Priority (Personal Mode):** Because this platform is built primarily for **your own intensive preparation**, we avoid public-SaaS clutter (payment gateways, complex moderation, ads) and optimize aggressively for **fast book PDF ingestion, frictionless daily test-taking, deep mistake tracking, and zero-distraction study ergonomics**, while keeping proper Mobile Number + Password authentication and clean multi-user MongoDB isolation so friends or future users can still register anytime.

### Phase 1 — MVP (Core Test-Taking & Preparation Engine)
1. **Authentication & User Profile (Mobile Number + Password)**
   - Register & Login with **Bangladeshi Mobile Number** (`013`–`019`, 11 digits, auto-normalized to `+8801XXXXXXXXX`) + Password.
   - Secure session management (JWT Access Token + `HttpOnly` Refresh Cookie, `bcryptjs` password hashing, optional 6-digit Recovery PIN for self-service password reset without needing a paid SMS OTP gateway).
   - User profile settings to pin **Target Post Tracks** (Track A Technical ICT, Track B Computer Operational/Typing, Track C Strict Grade 9–11 General) and personal daily study targets.
   - Role-based access: `admin` (owner account seeded/configured for question ingestion & test management) and `student`.
2. **Structured Question Bank (Bilingual Bangla + English + Markdown + KaTeX)**
   - Supports Bangla, English, and mixed code-switched stems, normalized 4 options (`A/B/C/D` with automatic `ক/খ/গ/ঘ` display option for Bangla questions), **GFM Markdown explanations** (including comparison tables, numbered lists, and Bangla/English notes as found in *COMPACT IT*), math formulas (**KaTeX**, e.g. `$2^{30}$`), code blocks (C/C++/Java/Python/SQL with syntax highlighting), and diagrams/images.
   - Rich metadata tags directly aligned with your books & circulars: `subject`, `topic`, `sourceCategory` (`previous_year`, `practice_mcq`, `chapter_model_test`, `website_practice_mcq`), `examPattern` (`bank`, `bcs_bpsc`, `buet`, `others`, `computer_operator`, `general_9_11`), `examTags[]` (multi-tag support like `[DESCO AE, BREB AGM(IT) 2016]`), `applicableTracks[]`, and `bookSource` (`bookTitle`, `chapter`, `page`, `questionNo`).
3. **Model Test & Practice Modes**
   - **Full Preset Model Tests:** Pre-configured exam blueprints mirroring real circulars & book patterns (*BPSC AP 100-Mark*, *Bank IT 100-Mark*, *Power Sector BUET Pattern*, *Computer Operator 70/100-Mark*, *Office Assistant cum Typist 70-Mark*, *Strict Grade 9–11 General 100-Mark*, *Past Exam Paper Sets*, and *Chapter Model Tests*).
   - **Custom Dynamic Test Generator:** Filter by Track, Subject(s), Topic(s), Exam Pattern (`Bank / BCS-BPSC / BUET / Others`), Source Type (`Previous Year Only`, `Website Practice`, `All`), Question Count (10–200), Time Limit, Negative Marking (`0`, `0.25`, `0.50`), and Smart Pool (`Unseen Only`, `My Mistake Bank`, `Bookmarked Only`).
   - **Two Taking Modes:**
     - **Strict Exam Mode:** Server-validated countdown timer, question navigator palette (Answered / Flagged / Unanswered), auto-save answers on every click (refresh-safe), auto-submit on timeout, zero answer leaks until submission.
     - **Practice / Study Mode:** Immediate answer check + rich Markdown explanation (`Note:`) reveal, bookmark toggle, and personal mnemonic note editor.
4. **Instant Evaluation, Review & Mistake Bank**
   - Detailed Result Scorecard: Attempted, Correct, Wrong, Skipped, Negative Penalty, **Net Score**, Percentage, Pass/Fail status, Total Time & Avg Time/Question, and **Subject/Topic Accuracy Breakdown**.
   - **Solution Review Filter:** Review *All*, *Wrong Only*, *Skipped Only*, or *Flagged*.
   - **Automatic Mistake Bank:** Every wrong answer enters your Mistake Bank; answering it correctly 2 consecutive times in re-tests graduates it out as Mastered.
   - **Bookmarks & Personal Notes:** Save high-yield questions and attach short memory tricks.
5. **Admin Content Studio & Book PDF Ingestion Pipeline**
   - Question CRUD editor with live Markdown Table + KaTeX + Code preview and quick inline editing.
   - **JSON/CSV Bulk Importer + Review Queue:** Import extracted batches from book PDFs with SHA-256 duplicate detection and a dedicated **`Needs Review` filter** (to quickly verify any question where the physical book scan had a clipped `Ans:` margin or ambiguous character).

### Phase 2 — High-Impact Differentiators (IT + Aptitude + Analytics)
1. **Analytics & Readiness Dashboard**
   - Score trend chart over time, Subject & Topic **Weakness Heatmap**, Time-per-Question analysis, and **Per-Track Readiness Score**.
2. **BCC-Style Typing Speed & Accuracy Simulator (Standard Aptitude Prep)**
   - Calibrated to real circular benchmarks: *Computer Operator / Steno* (EN **30 WPM**, BN **25 WPM**) and *Office Assistant cum Typist / DEO* (EN **20 WPM**, BN **20 WPM**).
   - Implements the **5-character standard word rule**, **Gross WPM**, **Net WPM (error-penalized)**, **Accuracy %** (90–95% pass gate), **Strict Mode (No Backspace)** toggle, English + Bangla Unicode + Bijoy Classic layout simulation, and MongoDB progress history.
3. **Written / Technical CSE Practice Mode (Self-Evaluation)**
   - Timed descriptive/analytical question sets for **Assistant Programmer**, **Power Sector (BUET/MIST)**, and **Grade 9–11 Written** (SQL queries, C/Java code & output tracing, OS/Networks diagrams, Bangla/English translation, focus writing) with model solution reveal and rubric self-scoring.
4. **Topic Overview / Quick Revision Sheets & Acronyms Module**
   - Stores concise chapter summary notes, comparison tables, and the *Acronyms* chapter from your books as fast revision flashcards.

### Phase 3 — Circular Companion & Optional Expansion
1. **Job Circular & Applied Exam Tracker:** Track applied Teletalk circulars (e.g., DSCC, CIID, RNPL, Forest Dept — post, grade, exam date countdown, syllabus checklist, linked model tests).
2. **PWA Support:** Installable mobile web app for fast phone practice.
3. **Optional Multi-User / Live Exam Mode:** Timed shared model tests and score comparison if you later share the site with study partners.

---

## 6. Locked Tech Stack & System Architecture (Option A)

- **Framework:** **Next.js 15 (App Router, TypeScript)** — unified frontend + Route Handlers API in one clean repository (`https://github.com/sazedur-siam/test-myself-govt`).
- **UI & Styling:** **Tailwind CSS** + **shadcn/ui** + **Lucide Icons**.
- **Typography:** `Hind Siliguri` / `Noto Sans Bengali` (crisp Bangla conjuncts) + `Inter` (English UI) + `JetBrains Mono` (code/SQL).
- **Rich Rendering:** `react-markdown` + `remark-gfm` (for Markdown tables in `Note:` explanations) + `remark-math` / `rehype-katex` (`katex` for exponents/math like $2^{30}$) + `shiki` or `prismjs` (syntax highlighting) + `recharts` (analytics).
- **Database:** **MongoDB Atlas** via **Mongoose ODM** (cached global connection singleton for Next.js serverless/dev hot-reload stability).
- **Validation:** `zod` (shared client + server schemas).
- **Auth:** Custom Mobile Number + Password auth with `bcryptjs`, signed JWT access + `HttpOnly` refresh cookies (`jose`), and Mongo/in-memory login rate limiting.
- **Deployment:** **Vercel** (zero-config Next.js hosting) + **MongoDB Atlas** + **Cloudinary / Cloudflare R2** (for question diagrams/images, when needed).

### High-Level Architecture Diagram

```mermaid
flowchart TB
    User["Candidate / Admin Browser (Desktop & Mobile)"]
    UI["Next.js App Router Frontend (Tailwind + Bangla Fonts + GFM Markdown + KaTeX)"]
    API["Next.js Route Handlers API (Auth, Exam Engine, Question Bank, Importer, Typing, Analytics)"]
    Auth["Auth & Security Layer (BD Mobile Normalize, bcrypt, JWT HttpOnly Cookies, Rate Limit)"]
    DB[("MongoDB Atlas (Mongoose ODM)")]
    Ingest["Offline/Local Book PDF Extractor (Node JPEG Extract -> Orientation Fix -> Structured JSON)"]
    Media["Object Storage (Question Diagrams)"]

    User --> UI
    UI --> Auth
    Auth --> API
    API --> DB
    API --> Media
    Ingest -->|"Bulk Import JSON"| API
```

---

## 7. MongoDB Data Model Design (Updated for Real Book Formats)

### Core Collections & Key Fields

#### 1. `users`
```json
{
  "_id": "ObjectId",
  "name": "Sazedur Rahman",
  "mobile": "+8801712345678",
  "mobileLocal": "01712345678",
  "passwordHash": "$2a$12$...",
  "recoveryPinHash": "$2a$10$... | null",
  "role": "admin | student",
  "targetTracks": ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
  "typingTargets": { "enWpm": 30, "bnWpm": 25 },
  "failedLoginAttempts": 0,
  "lockUntil": null,
  "createdAt": "Date",
  "updatedAt": "Date"
}
```
- **Indexes:** `{ mobile: 1 }` (unique), `{ mobileLocal: 1 }` (unique).

#### 2. `subjects` (Aligned with Real Book Chapters + General Tracks)
```json
{
  "_id": "ObjectId",
  "slug": "computer-fundamentals",
  "nameEn": "Computer Fundamental / Introduction to Computer Systems",
  "nameBn": "কম্পিউটার ফান্ডামেন্টালস ও সিস্টেম পরিচিতি",
  "category": "general | ict_basic | cse_core",
  "applicableTracks": ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
  "order": 1,
  "topics": [
    { "slug": "io-devices", "nameEn": "Input/Output Devices", "nameBn": "ইনপুট ও আউটপুট ডিভাইস" },
    { "slug": "memory-storage", "nameEn": "Memory & Storage (RAM/ROM/SSD/HDD)", "nameBn": "মেমরি ও স্টোরেজ" },
    { "slug": "cpu-processors", "nameEn": "CPU, Bus & Processors", "nameBn": "সিপিইউ ও প্রসেসর" },
    { "slug": "hardware-troubleshooting", "nameEn": "Hardware, Ports & Troubleshooting", "nameBn": "হার্ডওয়্যার ও ট্রাবলশুটিং" }
  ]
}
```
- **Full IT/CSE Subjects Directly Mapped from *COMPACT IT Preliminary* Index (27 Core Units):**
  1. Computer Fundamental / Introduction to Computer Systems
  2. Computer Programming (Structured & OOP — C/C++)
  3. Programming in Java
  4. Data Structures & Algorithm
  5. Database Management System (DBMS) & SQL Queries
  6. Data Communication
  7. Computer Networking
  8. Digital Electronics / Digital Logic Design (DLD)
  9. Operating System
  10. Basic Linux
  11. Software Engineering
  12. Software Architecture / Information System Design
  13. Computer Architecture & Organization
  14. Microprocessor & Interfacing, Assembly Language
  15. Web Technology (HTML, CSS, PHP & JavaScript)
  16. Cyber Security / Information Security
  17. Internet of Things (IoT)
  18. Cloud Computing
  19. Artificial Intelligence
  20. Discrete Mathematics
  21. Compiler Design
  22. Automata Theory / Theory of Computation & Basic Graph Theory
  23. VLSI
  24. Numerical Analysis
  25. Basic Electronics
  26. Electrical Circuits
  27. Acronyms
- **General-Line & Operational Subjects (Tracks B & C — to be refined as you share General/Bangla/English/Math/GK book PDFs):**
  - Bangla Language & Literature, English Language & Literature, General Mathematics, Mental Ability & Analytical Reasoning, Bangladesh Affairs, International Affairs, General Science, Geography/Ethics/Governance, Banking & Financial Knowledge, MS Office & Practical ICT.

#### 3. `questions` *(Updated directly from `Compact_IT_CF.pdf` format)*
```json
{
  "_id": "ObjectId",
  "questionType": "mcq | short_written | coding | sql",
  "language": "bn | en | mixed",
  "sourceCategory": "previous_year | practice_mcq | chapter_model_test | website_practice_mcq | past_paper_set | custom",
  "examPattern": "bank | bcs_bpsc | buet | others | computer_operator | general_9_11 | null",
  "stem": {
    "markdown": "How many core/threads does the Intel Core i7-9700K processor have?",
    "code": null,
    "codeLang": null,
    "imageUrl": null,
    "hasMath": false
  },
  "options": [
    { "key": "A", "markdown": "6/12", "imageUrl": null },
    { "key": "B", "markdown": "4/8", "imageUrl": null },
    { "key": "C", "markdown": "8/8", "imageUrl": null },
    { "key": "D", "markdown": "8/16", "imageUrl": null }
  ],
  "correctKey": "C",
  "modelAnswerMarkdown": null,
  "explanation": {
    "markdown": "Core হলো CPU-এর ভিতরে একটি স্বতন্ত্র প্রসেসর ইউনিট আর Thread হলো একটি Core-এর মধ্যে একাধিক কাজ একসাথে চালানোর ভার্চুয়াল পদ্ধতি।\n\n| বৈশিষ্ট্য | Core i5 | Core i7 | Core i9 |\n| :--- | :--- | :--- | :--- |\n| Cores | 4-6 | 6-8 | 8-24 |\n| Threads | 4-12 | 8-16 | 16-32 |",
    "imageUrl": null
  },
  "subjectId": "ObjectId",
  "topicSlugs": ["cpu-processors"],
  "applicableTracks": ["technical-ict-8-10", "computer-ops-11-16"],
  "difficulty": "easy | medium | hard",
  "examTags": [
    { "org": "Combined Bank", "post": "SO (IT)", "year": 2021, "raw": "Combined Bank, SO (IT) 2021" }
  ],
  "bookSource": {
    "bookTitle": "COMPACT IT Preliminary (2026)",
    "chapter": "Computer Fundamental/Introduction to Computer Systems",
    "section": "Previous Year Questions",
    "page": 4,
    "questionNo": 2
  },
  "contentHash": "sha256-of-normalized-stem-and-options",
  "reviewStatus": "verified | needs_review",
  "reviewNote": null,
  "status": "published | draft | flagged",
  "stats": { "attempts": 0, "correct": 0 },
  "createdBy": "ObjectId",
  "createdAt": "Date"
}
```
- **Indexes:** `{ subjectId: 1, topicSlugs: 1 }`, `{ applicableTracks: 1, status: 1 }`, `{ sourceCategory: 1, examPattern: 1 }`, `{ "examTags.year": -1, "examTags.org": 1 }`, `{ reviewStatus: 1 }`, `{ contentHash: 1 }` (duplicate guard during bulk book import), text index on `stem.markdown`.

#### 4. `studyNotes` *(Optional — for Chapter Overviews, Comparison Tables & Acronyms from Books)*
```json
{
  "_id": "ObjectId",
  "subjectId": "ObjectId",
  "title": "Printers & I/O Overview",
  "markdown": "- **Impact printers:** Drum printers, Chain printers\n- **Non-impact printers:** Laser printers, Inkjet printers",
  "bookSource": { "bookTitle": "COMPACT IT Preliminary (2026)", "page": 4 },
  "createdAt": "Date"
}
```

#### 5. `modelTests` (Exam Blueprints, Chapter Tests & Past Paper Sets)
```json
{
  "_id": "ObjectId",
  "title": "Computer Fundamental — Chapter Model Test #01",
  "titleBn": "কম্পিউটার ফান্ডামেন্টাল — অধ্যায়ভিত্তিক মডেল টেস্ট ০১",
  "trackSlug": "technical-ict-8-10",
  "examPattern": "bank | bcs_bpsc | buet | others | computer_operator | general_9_11",
  "examType": "preset_model_test | chapter_model_test | past_paper | subject_final",
  "durationMinutes": 20,
  "totalMarks": 20,
  "markPerQuestion": 1,
  "negativeMarkPerWrong": 0.25,
  "passPercentage": 50,
  "shuffleQuestions": false,
  "shuffleOptions": false,
  "sections": [
    { "subjectId": "ObjectId", "title": "Computer Fundamental", "questionIds": ["ObjectId..."] }
  ],
  "isPublished": true,
  "createdAt": "Date"
}
```

#### 6. `testAttempts` (Server-Enforced Exam Sessions)
```json
{
  "_id": "ObjectId",
  "userId": "ObjectId",
  "modelTestId": "ObjectId | null",
  "mode": "exam | practice",
  "customConfig": { "subjects": [], "sourceCategory": "all", "count": 50, "negativeMark": 0.25 },
  "questionOrder": ["ObjectId..."],
  "status": "in_progress | submitted | expired_auto_submitted",
  "startedAt": "Date",
  "expiresAt": "Date",
  "submittedAt": "Date | null",
  "answers": [
    {
      "questionId": "ObjectId",
      "selectedKey": "A | null",
      "isCorrect": true,
      "flagged": false,
      "timeSpentSec": 24
    }
  ],
  "summary": {
    "totalQuestions": 100,
    "attempted": 88,
    "correct": 72,
    "wrong": 16,
    "skipped": 12,
    "positiveMarks": 72,
    "negativePenalty": 4.0,
    "netScore": 68.0,
    "accuracyPercent": 81.82,
    "passed": true,
    "subjectBreakdown": [
      { "subjectId": "ObjectId", "total": 25, "correct": 20, "wrong": 3, "skipped": 2, "netScore": 19.25 }
    ]
  }
}
```
- **Indexes:** `{ userId: 1, submittedAt: -1 }`, `{ modelTestId: 1, "summary.netScore": -1 }`.
- **Anti-Tamper Design:** While `status === "in_progress"`, API responses **never** expose `correctKey` or `explanation` in Exam Mode. Scoring and timer expiration (`expiresAt`) are computed strictly on the server.

#### 7. `userQuestionProgress` (Mistake Bank & Bookmarks)
```json
{
  "_id": "ObjectId",
  "userId": "ObjectId",
  "questionId": "ObjectId",
  "subjectId": "ObjectId",
  "topicSlugs": ["cpu-processors"],
  "inMistakeBank": true,
  "bookmarked": false,
  "personalNote": "i7-9700K has 8 cores / 8 threads (no HT on 9th-gen i7)",
  "timesAttempted": 3,
  "timesWrong": 2,
  "consecutiveCorrect": 0,
  "lastAttemptedAt": "Date"
}
```
- **Indexes:** `{ userId: 1, questionId: 1 }` (unique), `{ userId: 1, inMistakeBank: 1 }`, `{ userId: 1, bookmarked: 1 }`.

#### 8. `typingAttempts` *(Phase 2)*
```json
{
  "_id": "ObjectId",
  "userId": "ObjectId",
  "language": "en | bn",
  "layout": "qwerty | unicode | bijoy",
  "passageId": "ObjectId",
  "strictNoBackspace": false,
  "durationSec": 300,
  "grossWpm": 34.2,
  "netWpm": 31.6,
  "accuracyPercent": 95.4,
  "targetWpm": 30,
  "passed": true,
  "createdAt": "Date"
}
```

---

## 8. Authentication & Security Plan (Mobile Number + Password)

1. **BD Mobile Number Validation & Normalization:**
   - Accept user inputs like `01712345678`, `01712-345678`, `8801712345678`, or `+8801712345678`.
   - Strip spaces/dashes and validate strictly against Bangladesh mobile operator prefixes: `/^(?:\+?88)?(01[3-9]\d{8})$/`.
   - Store canonical E.164 (`+8801712345678`) and local (`01712345678`) formats uniquely indexed in MongoDB.
2. **Password Security:**
   - Minimum 8 characters; hashed using `bcryptjs` (cost factor 12) or `argon2id`.
   - Never return `passwordHash` in any API response (`select: false` in Mongoose).
3. **Session Management:**
   - Short-lived JWT Access Token (15 min) + long-lived Refresh Token (7–30 days) stored in `HttpOnly`, `Secure`, `SameSite=Lax` cookies (resistant to XSS).
4. **Abuse Protection:**
   - Rate-limit `/api/auth/login` and `/api/auth/register` per IP and per mobile number.
   - Temporary account lockout (e.g., 15 minutes after 5 consecutive wrong passwords).
   - Strict Zod input validation + MongoDB NoSQL injection sanitization.
5. **Password Reset Strategy (Without Paid SMS Gateway at Launch):**
   - **MVP:** Optional 6-digit personal Recovery PIN / Security Question at signup OR Admin-assisted password reset panel.
   - **Future Scale:** Plug-in Bangladesh SMS OTP gateway (e.g., SSL Wireless, BulkSMSBD, MuthoFun, or Firebase Phone Auth) for OTP verification & self-service reset.

---

## 9. UI/UX Design Principles (Bangla-First Exam Ergonomics)

- **Typography First:** Load **Hind Siliguri** or **Noto Sans Bengali** for crystal-clear Bangla conjuncts (`যুক্তাক্ষর`) at 16–18px readable exam size, paired with **Inter** for English UI and **JetBrains Mono** for CSE code/SQL snippets.
- **Distraction-Free Exam Hall UI:**
  - Sticky header with live countdown timer (turns amber at 10 min, pulsing red at 2 min), progress bar, and Submit button.
  - Desktop: 2-column layout (Question area on left, clickable Question Palette grid + Legend on right).
  - Mobile: Clean single-column cards with sticky bottom Next/Prev/Flag bar and slide-up Question Palette drawer.
  - Keyboard shortcuts on desktop: `1`/`2`/`3`/`4` (select option), `N`/`P` (next/prev), `F` (flag for review).
- **Eye-Friendly Dark & Light Modes:** Warm paper-like Light Mode (reduces glare for long study sessions) and low-contrast Slate Dark Mode for late-night practice.
- **Bilingual Toggle / Labels:** Option labels can display `ক / খ / গ / ঘ` for Bangla questions and `A / B / C / D` for English/CSE questions automatically based on question language.

---

## 10. Phased Implementation Roadmap

### Phase 0: Discovery Finalization & Project Setup (Days 1–2)
- Review user's book question format images and finalize exact `Question` schema & parser rules.
- Confirm tech stack (Next.js unified vs. MERN decoupled) and deployment target.
- Initialize Git repo connected to `https://github.com/sazedur-siam/test-myself-govt`, configure TypeScript, Tailwind, Mongoose connection, linting, and seed initial Tracks + Subjects + Exam Blueprints.

### Phase 1: MVP — Auth, Question Bank & Model Test Engine (Weeks 1–2)
- **Sprint 1.1:** Mobile Number + Password Registration, Login, Logout, Profile & Target Track onboarding.
- **Sprint 1.2:** Admin Dashboard — Subject/Topic manager, rich Question Editor (Bangla + KaTeX + Code + Image), and JSON/CSV Bulk Importer.
- **Sprint 1.3:** Exam Engine — Preset Model Tests + Custom Dynamic Test Generator, Strict Exam Mode (server timer, auto-save, palette, auto-submit) & Practice Mode.
- **Sprint 1.4:** Scoring Engine, Solution Review with Explanations, Mistake Bank (auto-capture & re-test), and Bookmarks.

### Phase 2: IT/Aptitude Superpowers & Deep Analytics (Weeks 3–4)
- **Sprint 2.1:** Performance Analytics Dashboard (Score trends, Subject/Topic Weakness Heatmap, Per-Track Readiness Score).
- **Sprint 2.2:** BCC-Style Typing Speed & Accuracy Simulator (EN 20/30 WPM, BN 20/25 WPM, Unicode + Bijoy Classic layout, Net WPM & accuracy grading).
- **Sprint 2.3:** Written / Technical CSE Practice Mode (SQL/Coding/Descriptive timed prompts with model answer & rubric self-grading).
- **Sprint 2.4:** Book Page Image → Question JSON semi-automated extraction helper.

### Phase 3: Scale, Competition & Circular Companion (Week 5+)
- Scheduled Live Model Tests & Merit Leaderboards.
- Circular & Applied Exam Tracker (Teletalk circular metadata, exam date countdown, syllabus checklist).
- PWA installability & optional SMS OTP integration.

---

## 11. Book Format Analysis Log & Scanned PDF Ingestion Pipeline

### Book #1 Analyzed: `Compact_IT_CF.pdf` (*COMPACT IT Preliminary — 2026 Edition*)
- **File Profile:** 84.9 MB, **51 scanned JPEG pages** (no embedded text/fonts — pure image scans).
- **Contents Covered in PDF #1:** Complete book index (pp. v–viii covering 40 topic sections, 10 full Model Tests, and **84 Past Exam Sets from 2010–2026** split across *Bank [38]*, *BCS & BPSC [17]*, *BUET [20]*, and *Others [9]* + Non-Departmental Bangla/GK/English/Math) + Chapter 1 & 2 (*Computer Fundamental / Introduction to Computer Systems*, pp. 2–53).
- **Five Distinct Content Structures Observed:**
  1. **Topic Overview Notes** (concise bulleted lists before MCQs).
  2. **Previous Year Questions** — mixed Bangla, English, and code-switched stems (`Virtually memory হিসাবে RAM এর পাশাপাশি কোনটি ব্যবহার হয়?`), multi-exam inline brackets (`[DESCO AE, BREB AGM(IT) 2016]`), right-aligned `Ans: c`, and rich **`Note:` explanations containing GFM comparison tables** (e.g., Core i5 vs i7 vs i9), numbered lists, and Bangla annotations.
  3. **Practice MCQ** — chapter-end topical MCQs without exam tags.
  4. **Chapter Model Test** — 20 unanswered MCQs (including math exponents like $2^{30}$ bytes) followed by a **separate Answer Key grid** at the end (`Model Test Answer:` table).
  5. **Website Based Practice MCQ** — high-volume drill bank (350+ questions/chapter) with inline `Ans:` and detailed bilingual `Note:` explanations.
- **Physical Scan Quirks Our Ingestion Pipeline Must Handle:**
  - **Mixed Page Rotation:** Roughly half the scanned pages are rotated 90° counterclockwise while others are upright — the extraction script must normalize orientation before OCR/Vision parsing.
  - **Margin Clipping & Bleed-Through:** A few `Ans:` letters sit near the right margin and get partially clipped, and faint reverse-page bleed-through + handwritten pencil ticks appear on some pages.
  - **Inconsistent Option Markers:** Print mixes `(a)/(b)/(c)/(d)`, `a)/b)/c)/d)`, `A)/B)/C)/D)`, and `a./b./c./d.` — normalized to `A/B/C/D` in MongoDB.

### Scanned PDF → MongoDB Ingestion Architecture
1. **Fast Local Extractor (`scripts/extract-pdf-pages.mjs`):** Extracts embedded JPEGs directly from scanned PDFs in <1 second (zero heavy PDF rendering overhead), auto-rotates sideways scans.
2. **Structured Vision/LLM Extraction:** Converts page images into strict Zod-validated JSON matching our `questions` schema — preserving GFM Markdown tables in `Note:`, LaTeX math (`$2^{30}$`), multi-tag `examTags[]`, and automatically flagging `reviewStatus: "needs_review"` if `Ans:` is clipped or ambiguous.
3. **Chapter Model Test Answer Matcher:** Automatically joins unanswered Model Test blocks with their trailing `Model Test Answer:` grid.
4. **Admin Review & Bulk Upsert:** Upload JSON batch in `/admin/import` → deduplicate via `contentHash` → spot-check any `needs_review` items → publish to MongoDB Atlas.

### Book #2 Analyzed & Seeded: `Compact_IT_Basic_Programming.pdf` (*COMPACT IT Preliminary — Ch. 3 & 4*)
- **File Profile:** 60.3 MB, **46 scanned JPEG pages** (Book pp. 65–118: *Computer Programming — Structured & OOP* + *Website Based Practice MCQ*).
- **New Content Patterns Captured:**
  - Multi-line **C/C++ code-output tracing questions** (macros `#define`, pointer arithmetic, `switch` fall-through, short-circuit `&&`, octal literals `065`, array partial zero-initialization, pointer-to-pointer `**k`).
  - **OOP Theory & Bank/BUET Previous Year Questions** (C++ operator overloading restrictions `::`, constructor inheritance sequence `A→B→C`, copy constructors, destructors `~vehicle()`, Java `super` & `final` constructor rules).
  - **Comparison Tables & Study Notes** (`++a` vs `a++`, `getch()` vs `getche()` in Bangla/English) stored in `studyNotes`.
  - **Dedicated Model Test Seeded:** `COMPACT IT — Computer Programming (C/C++ & OOP) Test` (30+ questions, `-0.25`, 30 mins).

### Book #3 Analyzed & Seeded: `Javar MCQ.pdf` (*COMPACT IT Preliminary — Ch. 6: Programming in Java*)
- **File Profile:** 29.4 MB, **23 scanned JPEG pages** (Book pp. 130–152: *Website Based Practice MCQ — Programming in Java*).
- **Topics Captured:** Java block scoping, widening type conversion, boolean literals, case-sensitive identifiers, `static` rules, `short` arithmetic promotion, String Constant Pool vs `new String()`, floating-point `%`, compound assignment & `+` concatenation precedence, JVM Stack vs Heap, `super()` constructor rules, overload resolution (widening vs varargs), abstract classes & interfaces, `Throwable`/`java.lang`/`throw`/`throws`/`finally`/multiple `catch`, and Multithreading (`Thread`/`Runnable`/`run()`/`notifyAll()`/`synchronized`).
- **Dedicated Model Test Seeded:** `COMPACT IT — Programming in Java Drill` (30+ Java Qs, `-0.25`, 30 mins).

### Pending Book PDFs to Analyze Next
- *(Ready for your next PDFs — e.g., remaining COMPACT IT chapters, Bangla/English/Math/GK general books, Written/BUET books, or Computer Operator guides. Each new PDF will be logged here so our schema handles 100% of your material before we begin scaffolding!)*

---

## 12. Decisions Locked vs. Remaining Confirmations

### Locked Decisions
- **Scope:** Personal preparation platform (with Mobile Number + Password auth).
- **Tech Stack:** **Option A** — Next.js (App Router) + TypeScript + Tailwind CSS + **MongoDB Atlas** (Mongoose).
- **General-Line Track Boundary:** **Strict Grades 9–11** (plus all Computer/ICT posts Grades 8–16).
- **Database:** MongoDB Atlas (`.env.local` — never commit credentials to Git).

### Remaining Quick Questions (Answer Anytime Alongside Next PDFs)
1. **Phase 2 Priority:** After Phase 1 MVP (Auth + Question Bank + Exam/Practice Engine + Mistake Bank + Importer), which Phase 2 module should come first — **BCC Typing Speed Simulator** (for Computer Operator/Typist) or **Written/CSE Self-Eval Mode** (for Assistant Programmer / BUET Power Sector)?
2. **Ingestion Scope:** Do you want us to also build the **local PDF-to-JSON extraction CLI script** right inside the repo (using an AI Vision API key you supply in `.env.local`, e.g., Gemini API) so you can batch-convert all your large book PDFs directly into your MongoDB Atlas question bank?
