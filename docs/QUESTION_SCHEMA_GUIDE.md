# Question Schema & Bulk Import Guide

Use this exact specification when authoring new seed modules (`src/data/seed-questions-*.ts`), building future OCR/Vision extraction scripts, or uploading JSON batches via `/admin/import` (`POST /api/questions/import`).

---

## 1. JSON Format for Bulk Import (`/admin/import`)

Submit either a bare JSON array `[ ... ]` or `{ "questions": [ ... ], "skipDuplicates": true }` (max **500 questions per request**).

```json
{
  "questions": [
    {
      "questionType": "mcq",
      "language": "mixed",
      "sourceCategory": "previous_year",
      "examPattern": "bcs_bpsc",
      "stem": {
        "markdown": "নিচের কোনটি ডেটাবেস নরমালাইজেশনের মূল উদ্দেশ্য?",
        "code": null,
        "codeLang": null,
        "imageUrl": null,
        "hasMath": false
      },
      "options": [
        { "key": "A", "markdown": "ডেটা রিডান্ডেন্সি কমানো" },
        { "key": "B", "markdown": "ডেটা সাইজ বাড়ানো" },
        { "key": "C", "markdown": "কুয়েরি ধীর করা" },
        { "key": "D", "markdown": "ব্যাকআপ মুছে ফেলা" }
      ],
      "correctKey": "A",
      "explanation": {
        "markdown": "**Note:** নরমালাইজেশন ডেটাবেসে অপ্রয়োজনীয় পুনরাবৃত্তি (Redundancy) কমিয়ে ডেটা ইন্টিগ্রিটি নিশ্চিত করে।"
      },
      "subjectSlug": "dbms-sql",
      "topicSlugs": ["normalization"],
      "applicableTracks": ["technical-ict-8-10", "computer-ops-11-16"],
      "difficulty": "easy",
      "examTags": [
        { "org": "BPSC", "post": "Assistant Programmer", "year": 2024, "raw": "BPSC AP 2024" }
      ],
      "bookSource": {
        "bookTitle": "",
        "chapter": "Database Management System",
        "section": "Previous Year Questions",
        "page": null,
        "questionNo": 1
      },
      "reviewStatus": "verified",
      "status": "published"
    }
  ]
}
```

---

## 2. Allowed Enum Values

### `applicableTracks` (at least 1 required)
- `"technical-ict-8-10"` — Assistant Programmer, Bank IT, Power Sector AE (ICT), AME/ANE
- `"computer-ops-11-16"` — Computer Operator (Gr-11/13), Steno/Typist cum CO (Gr-13/14), Office Assistant cum Computer Typist (Gr-16)
- `"general-9-11"` — Strict Grades 9–11 General (Sub-Tax Officer, BPSC Non-Cadre, Auditor, Bank SO/Officer, BCS Prelim)

### `examPattern` (nullable)
`"bank"` | `"bcs_bpsc"` | `"buet"` | `"computer_operator"` | `"general_9_11"` | `"others"` | `null`

### `sourceCategory`
`"previous_year"` | `"practice_mcq"` | `"chapter_model_test"` | `"website_practice_mcq"` | `"past_paper_set"` | `"custom"`

### `language`
- `"bn"` — Pure Bangla question (renders `ক/খ/গ/ঘ` badges on Question Paper & OMR Sheet)
- `"en"` — English question (renders `A/B/C/D`)
- `"mixed"` — Bilingual code-switched Bangla + English (renders `A/B/C/D`)

### `reviewStatus`
- `"verified"` — Confirmed answer key
- `"needs_review"` — Use whenever a scanned book page has a clipped `Ans:` margin or suspicious printed answer key (surfaces automatically in Admin's **Needs Review** queue!)

---

## 3. Valid `subjectSlug` Values (All 25 Seeded Subjects)

| Category | Valid `subjectSlug` |
| :--- | :--- |
| **Basic / Operational ICT** | `computer-fundamentals`, `ms-office-ict`, `acronyms-it` |
| **Core CSE / IT** | `programming-oop`, `programming-java`, `dsa`, `dbms-sql`, `data-communication`, `computer-networking`, `digital-logic`, `operating-system`, `software-engineering`, `computer-architecture`, `web-technology`, `cyber-security`, `ai-cloud-iot`, `discrete-automata-compiler` |
| **General (Strict Gr 9–11)** | `bangla`, `english`, `general-math`, `mental-ability`, `bangladesh-affairs`, `international-affairs`, `general-science`, `banking-finance` |

---

## 4. Formatting Standards (Markdown, Math & Code)

- **Code Snippets:** Put multi-line C, C++, Java, Python, SQL, or Bash code inside `stem.code` (with `stem.codeLang: "c" | "cpp" | "java" | "sql" | "python" | "bash"`), **not** crammed into a single paragraph inside `stem.markdown`.
- **Inline Code:** Wrap keywords/specifiers/commands in backticks inside Markdown (e.g., `` `%lf` ``, `` `chmod 755` ``, `` `Ctrl + H` ``).
- **Math Formulas (KaTeX):** Use `$ ... $` for inline math (e.g., `$2^{30}$ bytes`, `$O(n \log n)$`) and `$$ ... $$` on its own line for display equations, and set `stem.hasMath: true`.
- **Tables inside Explanations:** Use standard GFM Markdown tables inside `explanation.markdown` (renders cleanly with borders in Review & Question Bank).
- **No Third-Party Book Brands:** Always keep `bookSource.bookTitle` empty (`""`) in database records and never display third-party book publisher/brand names on the website UI or preset model tests.
- **Duplicate Protection:** The backend hashes normalized `stem.markdown` + sorted `options[A-D]` with SHA-256 (`contentHash`) to skip duplicates automatically during re-imports.
