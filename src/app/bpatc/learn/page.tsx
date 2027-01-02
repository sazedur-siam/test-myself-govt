"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/AppShell";
import {
  AccessTimeIcon,
  ArrowBackIcon,
  ArrowForwardIcon,
  AutoStoriesIcon,
  CheckCircleIcon,
  MenuBookIcon,
} from "@/components/Icons";
import {
  BPATC_LEARNED_STORAGE_KEY,
  BPATC_LESSON_TIERS,
  BPATC_STUDY_LESSONS,
} from "@/data/bpatc-study-lessons";

export default function BpatcLearnIndexPage() {
  const [learned, setLearned] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(BPATC_LEARNED_STORAGE_KEY);
      if (raw) setLearned(JSON.parse(raw));
    } catch {}
  }, []);

  const toggleLearned = (slug: string) => {
    setLearned((prev) => {
      const next = prev.includes(slug)
        ? prev.filter((s) => s !== slug)
        : [...prev, slug];
      try {
        localStorage.setItem(BPATC_LEARNED_STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const totalCount = BPATC_STUDY_LESSONS.length;
  const learnedCount = learned.filter((slug) =>
    BPATC_STUDY_LESSONS.some((l) => l.slug === slug)
  ).length;
  const progressPct = totalCount > 0 ? Math.round((learnedCount / totalCount) * 100) : 0;

  return (
    <AppShell>
      <div className="space-y-6 max-w-6xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/bpatc"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00695C] dark:text-teal-300 hover:underline"
          >
            <ArrowBackIcon sx={{ fontSize: 15 }} />
            Back to BPATC Exam Hub
          </Link>
          <span className="text-xs font-mono-code font-bold text-[#004D40] dark:text-teal-200">
            {learnedCount} / {totalCount} Lessons Learned ({progressPct}%)
          </span>
        </div>

        {/* Hero Header */}
        <section className="rounded-xl border border-[#B2DFDB] dark:border-teal-800 border-t-2 border-t-[#00796B] bg-[#E0F2F1] dark:bg-teal-950/40 p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1.5 max-w-3xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white dark:bg-slate-900 border border-[#80CBC4] dark:border-teal-700 text-[#00695C] dark:text-teal-200 text-xs font-bold">
                <AutoStoriesIcon sx={{ fontSize: 15 }} />
                BPATC INTERACTIVE STUDY BOOK
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#004D40] dark:text-white tracking-tight">
                Learn All 13 High-Yield Topics Inside the App
              </h1>
              <p className="text-sm text-[#00695C] dark:text-teal-200 leading-relaxed">
                Complete revision sheets with comparison tables, formulas, code examples, exam traps,
                Bangla grammar rules, 2026 cyber laws, and Research Methodology — no external links required.
              </p>
            </div>
            <Link
              href={`/bpatc/learn/${BPATC_STUDY_LESSONS[0].slug}`}
              className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#00796B] hover:bg-[#00695C] text-white text-xs sm:text-sm font-bold transition-colors"
            >
              <MenuBookIcon sx={{ fontSize: 17 }} />
              Start Lesson 1
            </Link>
          </div>

          <div className="mt-4">
            <div className="h-2.5 w-full rounded-full bg-white dark:bg-slate-900 border border-[#B2DFDB] dark:border-teal-800 overflow-hidden">
              <div
                className="h-full bg-[#00796B] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </section>

        {/* Tier Sections */}
        {BPATC_LESSON_TIERS.map((tier) => (
          <section
            key={tier.id}
            className={`rounded-xl border border-[var(--border-subtle)] border-t-2 ${tier.accentBorder} bg-[var(--bg-card)] overflow-hidden`}
          >
            <div className={`px-6 py-4 border-b flex flex-wrap items-center justify-between gap-2 ${tier.headerBg}`}>
              <h2 className={`text-base font-bold ${tier.titleColor}`}>{tier.tierLabel}</h2>
              <span className={`rounded-md border px-2.5 py-0.5 text-[11px] font-bold ${tier.badgeCls}`}>
                {tier.badge}
              </span>
            </div>

            <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
              {tier.lessons.map((lesson) => {
                const isDone = learned.includes(lesson.slug);
                return (
                  <div
                    key={lesson.slug}
                    className={`rounded-xl border p-5 flex flex-col justify-between gap-4 transition-colors ${
                      isDone
                        ? "border-[#A5D6A7] dark:border-emerald-800 bg-[#F4FBF5] dark:bg-emerald-950/20"
                        : "border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[#80CBC4]"
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className={`rounded-md border px-2 py-0.5 text-[11px] font-bold ${tier.chipCls}`}>
                          {lesson.shortTitle}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="inline-flex items-center gap-1 text-[11px] font-mono-code text-[var(--text-muted)]">
                            <AccessTimeIcon sx={{ fontSize: 13 }} />
                            {lesson.readMinutes} min
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleLearned(lesson.slug)}
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[11px] font-bold cursor-pointer transition-colors ${
                              isDone
                                ? "bg-[#E8F5E9] border-[#81C784] text-[#1B5E20] dark:bg-emerald-950 dark:border-emerald-700 dark:text-emerald-200"
                                : "bg-white dark:bg-slate-900 border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[#80CBC4]"
                            }`}
                          >
                            <CheckCircleIcon sx={{ fontSize: 13 }} />
                            {isDone ? "Learned" : "Mark Done"}
                          </button>
                        </div>
                      </div>

                      <Link href={`/bpatc/learn/${lesson.slug}`} className="block group">
                        <h3 className="text-sm sm:text-base font-bold text-[var(--text-main)] group-hover:text-[#00695C] dark:group-hover:text-teal-300 leading-snug">
                          {lesson.title}
                        </h3>
                        <p className="mt-1 text-xs text-[var(--text-muted)] leading-relaxed font-bangla">
                          {lesson.summary}
                        </p>
                      </Link>
                    </div>

                    <div className="pt-2 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                      <span className="text-[11px] text-[var(--text-muted)]">
                        {lesson.keyTakeaways.length} key takeaways
                      </span>
                      <Link
                        href={`/bpatc/learn/${lesson.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#00796B] dark:text-teal-300 hover:underline"
                      >
                        Read Lesson <ArrowForwardIcon sx={{ fontSize: 14 }} />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </AppShell>
  );
}
