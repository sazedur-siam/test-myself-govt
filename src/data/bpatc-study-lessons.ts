import {
  BPATC_LESSONS_TIER_1,
  type BpatcLessonTier,
  type BpatcStudyLesson,
} from "./bpatc-lessons-tier1";
import {
  BPATC_LESSONS_TIER_2,
  BPATC_LESSONS_TIER_3,
} from "./bpatc-lessons-tier2-3";

export type { BpatcLessonTier, BpatcStudyLesson };

export const BPATC_STUDY_LESSONS: BpatcStudyLesson[] = [
  ...BPATC_LESSONS_TIER_1,
  ...BPATC_LESSONS_TIER_2,
  ...BPATC_LESSONS_TIER_3,
];

export const BPATC_LESSON_TIERS: {
  id: BpatcLessonTier;
  tierLabel: string;
  badge: string;
  headerBg: string;
  titleColor: string;
  badgeCls: string;
  chipCls: string;
  accentBorder: string;
  lessons: BpatcStudyLesson[];
}[] = [
  {
    id: "tier-1",
    tierLabel: "Tier 1 — Core CSE Must-Masters (~55–65%)",
    badge: "Highest Weight",
    headerBg: "bg-[#E8F5E9] dark:bg-emerald-950/40 border-[#C8E6C9] dark:border-emerald-900",
    titleColor: "text-[#1B5E20] dark:text-emerald-100",
    badgeCls:
      "bg-white dark:bg-slate-900 border-[#A5D6A7] dark:border-emerald-800 text-[#2E7D32] dark:text-emerald-200",
    chipCls:
      "bg-[#E8F5E9] dark:bg-emerald-950/50 border-[#C8E6C9] dark:border-emerald-800 text-[#1B5E20] dark:text-emerald-200",
    accentBorder: "border-t-[#2E7D32]",
    lessons: BPATC_LESSONS_TIER_1,
  },
  {
    id: "tier-2",
    tierLabel: "Tier 2 — BPATC Clause (খ) Differentiators (~20–25%)",
    badge: "Outscore Edge",
    headerBg: "bg-[#E0F2F1] dark:bg-teal-950/40 border-[#B2DFDB] dark:border-teal-800",
    titleColor: "text-[#004D40] dark:text-teal-100",
    badgeCls:
      "bg-white dark:bg-slate-900 border-[#80CBC4] dark:border-teal-700 text-[#00695C] dark:text-teal-200",
    chipCls:
      "bg-[#E0F2F1] dark:bg-teal-950/50 border-[#B2DFDB] dark:border-teal-800 text-[#004D40] dark:text-teal-200",
    accentBorder: "border-t-[#00796B]",
    lessons: BPATC_LESSONS_TIER_2,
  },
  {
    id: "tier-3",
    tierLabel: "Tier 3 — Breadth, Logic & 2026 GK (~15–20%)",
    badge: "Speed & Accuracy",
    headerBg: "bg-[#E0F7FA] dark:bg-cyan-950/40 border-[#B2EBF2] dark:border-cyan-900",
    titleColor: "text-[#006064] dark:text-cyan-100",
    badgeCls:
      "bg-white dark:bg-slate-900 border-[#80DEEA] dark:border-cyan-800 text-[#00838F] dark:text-cyan-200",
    chipCls:
      "bg-[#E0F7FA] dark:bg-cyan-950/50 border-[#B2EBF2] dark:border-cyan-800 text-[#006064] dark:text-cyan-200",
    accentBorder: "border-t-[#00838F]",
    lessons: BPATC_LESSONS_TIER_3,
  },
];

export function getBpatcLessonBySlug(slug: string): BpatcStudyLesson | undefined {
  return BPATC_STUDY_LESSONS.find((l) => l.slug === slug);
}

export const BPATC_LEARNED_STORAGE_KEY = "tmg_bpatc_learned_v1";
