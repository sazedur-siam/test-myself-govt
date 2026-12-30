export type TrackSlug =
  | "technical-ict-8-10"
  | "computer-ops-11-16"
  | "general-9-11";

export type ExamPattern =
  | "bank"
  | "bcs_bpsc"
  | "buet"
  | "others"
  | "computer_operator"
  | "general_9_11";

export type SourceCategory =
  | "previous_year"
  | "practice_mcq"
  | "chapter_model_test"
  | "website_practice_mcq"
  | "past_paper_set"
  | "custom";

export interface TrackDefinition {
  slug: TrackSlug;
  titleEn: string;
  titleBn: string;
  gradeRange: string;
  payScaleHint: string;
  targetPosts: string[];
  defaultNegativeMark: number;
  accentColor: string;
  description: string;
}

export const EXAM_TRACKS: TrackDefinition[] = [
  {
    slug: "technical-ict-8-10",
    titleEn: "Technical ICT & CSE Officer",
    titleBn: "সহকারী প্রোগ্রামার ও আইসিটি কর্মকর্তা",
    gradeRange: "Grades 8–10",
    payScaleHint: "BPSC Gr-9 (44,000–105,900) • Power AE Gr-8 (52,000)",
    targetPosts: [
      "Assistant Programmer (BPSC / Ministry / Bank)",
      "Assistant Maintenance / Network Engineer (Gr-9)",
      "Assistant Engineer — ICT/CSE (RNPL, BPDB, PGCB, DESCO)",
      "Senior Officer / Officer (IT) — Combined Banks",
      "Sub-Assistant Engineer — CSE/IT (Gr-10)",
    ],
    defaultNegativeMark: 0.25,
    accentColor: "emerald",
    description:
      "Core CSE/IT engineering topics (DSA, DBMS/SQL, OS, Networks, OOP, Digital Logic, Security) across Bank, BPSC, and BUET/MIST patterns.",
  },
  {
    slug: "computer-ops-11-16",
    titleEn: "Computer Operator & Typist",
    titleBn: "কম্পিউটার অপারেটর ও মুদ্রাক্ষরিক",
    gradeRange: "Grades 11–16",
    payScaleHint: "Gr-13 (24,000–58,000) • Gr-14 (23,500) • Gr-16 (21,900)",
    targetPosts: [
      "Computer Operator (Gr-11/13 — 2019 Recruitment Rules)",
      "Stenographer cum Computer Operator (Gr-13)",
      "Steno-Typist cum Computer Operator (Gr-14)",
      "Office Assistant cum Computer Typist / মুদ্রাক্ষরিক (Gr-16)",
      "Office Assistant (ICT) & Data Entry Operator (Gr-13/16)",
    ],
    defaultNegativeMark: 0.25,
    accentColor: "blue",
    description:
      "Computer fundamentals, MS Office (Word/Excel/PowerPoint), Bangla, English, Math, GK, plus BCC Standard Aptitude & Typing benchmarks.",
  },
  {
    slug: "general-9-11",
    titleEn: "General-Line Officer (Strict Gr 9–11)",
    titleBn: "সাধারণ ক্যাডার/নন-ক্যাডার (৯ম–১১তম গ্রেড)",
    gradeRange: "Strict Grades 9–11",
    payScaleHint: "Gr-9 (44,000–105,900) • Gr-10 & Gr-11 Non-Cadre",
    targetPosts: [
      "Sub-Tax Officer / উপকর কর্মকর্তা (DSCC Gr-9 / NBR Gr-10)",
      "BPSC Non-Cadre General (Assistant Director, AO, PO — Gr 9–10)",
      "Auditor / অডিটর (CAG / Ministries — Gr-11)",
      "Bank Senior Officer / Officer General (Gr 9–10)",
      "Junior Assistant Manager (Power/Autonomous — Gr-10) & BCS Prelim",
    ],
    defaultNegativeMark: 0.5,
    accentColor: "amber",
    description:
      "Strictly Grade 11 and higher general-line exams: Bangla, English, Math, Mental Ability, Bangladesh & International Affairs, Science & ICT.",
  },
];

export const EXAM_PATTERNS: { value: ExamPattern; label: string; labelBn: string }[] = [
  { value: "bank", label: "Bank Pattern", labelBn: "ব্যাংক প্যাটার্ন" },
  { value: "bcs_bpsc", label: "BCS & BPSC Pattern", labelBn: "বিসিএস ও বিপিএসসি" },
  { value: "buet", label: "BUET / Power Sector Pattern", labelBn: "বুয়েট / পাওয়ার সেক্টর" },
  { value: "computer_operator", label: "Computer Operator & Typist", labelBn: "কম্পিউটার অপারেটর" },
  { value: "general_9_11", label: "General (Grade 9–11)", labelBn: "সাধারণ (৯ম–১১তম গ্রেড)" },
  { value: "others", label: "Others (BCC / NSI / BREB)", labelBn: "অন্যান্য দপ্তর" },
];

export const SOURCE_CATEGORIES: { value: SourceCategory; label: string }[] = [
  { value: "previous_year", label: "Previous Year Questions" },
  { value: "practice_mcq", label: "Practice MCQ" },
  { value: "chapter_model_test", label: "Chapter Model Test" },
  { value: "website_practice_mcq", label: "Website Based Practice MCQ" },
  { value: "past_paper_set", label: "Past Exam Paper Set" },
  { value: "custom", label: "Curated / Custom" },
];

export const TYPING_BENCHMARKS = [
  {
    id: "computer-operator-en",
    title: "Computer Operator / Steno (English)",
    language: "en" as const,
    targetWpm: 30,
    minAccuracy: 92,
    durationSec: 300,
    gradeNote: "Grade 13–14 (CIID, Forest Dept, Ministries)",
  },
  {
    id: "computer-operator-bn",
    title: "Computer Operator / Steno (Bangla)",
    language: "bn" as const,
    targetWpm: 25,
    minAccuracy: 92,
    durationSec: 300,
    gradeNote: "Grade 13–14 (CIID, Forest Dept, Ministries)",
  },
  {
    id: "office-assistant-en",
    title: "Office Assistant cum Typist (English)",
    language: "en" as const,
    targetWpm: 20,
    minAccuracy: 90,
    durationSec: 300,
    gradeNote: "Grade 16 (Forest Dept, DSCC, CIID)",
  },
  {
    id: "office-assistant-bn",
    title: "Office Assistant cum Typist (Bangla)",
    language: "bn" as const,
    targetWpm: 20,
    minAccuracy: 90,
    durationSec: 300,
    gradeNote: "Grade 16 (Forest Dept, DSCC, CIID)",
  },
];

export function getTrackMeta(slug: string): TrackDefinition | undefined {
  return EXAM_TRACKS.find((t) => t.slug === slug);
}
