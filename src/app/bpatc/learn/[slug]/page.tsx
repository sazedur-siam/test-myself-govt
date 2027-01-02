"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/AppShell";
import {
  AccessTimeIcon,
  ArrowBackIcon,
  ArrowForwardIcon,
  AutoStoriesIcon,
  CheckCircleIcon,
  MenuBookIcon,
  QuizIcon,
} from "@/components/Icons";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import {
  BPATC_LEARNED_STORAGE_KEY,
  BPATC_LESSON_TIERS,
  BPATC_STUDY_LESSONS,
  getBpatcLessonBySlug,
} from "@/data/bpatc-study-lessons";

export default function BpatcLessonReaderPage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug;
  const lesson = getBpatcLessonBySlug(slug);
  const currentIdx = BPATC_STUDY_LESSONS.findIndex((l) => l.slug === slug);
  const prevLesson = currentIdx > 0 ? BPATC_STUDY_LESSONS[currentIdx - 1] : null;
  const nextLesson =
    currentIdx >= 0 && currentIdx < BPATC_STUDY_LESSONS.length - 1
      ? BPATC_STUDY_LESSONS[currentIdx + 1]
      : null;

  const [learned, setLearned] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(BPATC_LEARNED_STORAGE_KEY);
      if (raw) setLearned(JSON.parse(raw));
    } catch {}
  }, []);

  const isDone = lesson ? learned.includes(lesson.slug) : false;

  const toggleLearned = () => {
    if (!lesson) return;
    setLearned((prev) => {
      const next = prev.includes(lesson.slug)
        ? prev.filter((s) => s !== lesson.slug)
        : [...prev, lesson.slug];
      try {
        localStorage.setItem(BPATC_LEARNED_STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  if (!lesson) {
    return (
      <AppShell>
        <div className="max-w-3xl mx-auto rounded-xl border border-[#B2DFDB] bg-[var(--bg-card)] p-8 text-center space-y-4">
          <h1 className="text-xl font-bold text-[#004D40] dark:text-white">
            Lesson Not Found
          </h1>
          <p className="text-sm text-[var(--text-muted)]">
            That study lesson does not exist in the BPATC Study Book.
          </p>
          <Link
            href="/bpatc/learn"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#00796B] text-white text-xs font-bold hover:bg-[#00695C]"
          >
            <ArrowBackIcon sx={{ fontSize: 15 }} />
            Back to All 13 Lessons
          </Link>
        </div>
      </AppShell>
    );
  }

  const tierMeta = BPATC_LESSON_TIERS.find((t) => t.id === lesson.tier)!;
  const learnedCount = learned.filter((s) =>
    BPATC_STUDY_LESSONS.some((l) => l.slug === s)
  ).length;

  return (
    <AppShell>
      <div className="max-w-6xl mx-auto space-y-5">
        {/* Top Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
            <Link
              href="/bpatc"
              className="inline-flex items-center gap-1 text-[#00695C] dark:text-teal-300 hover:underline"
            >
              <ArrowBackIcon sx={{ fontSize: 14 }} />
              BPATC Hub
            </Link>
            <span className="text-[var(--text-muted)]">/</span>
            <Link
              href="/bpatc/learn"
              className="text-[#00695C] dark:text-teal-300 hover:underline"
            >
              Study Book
            </Link>
            <span className="text-[var(--text-muted)]">/</span>
            <span className="text-[var(--text-main)]">{lesson.shortTitle}</span>
          </div>
          <span className="text-xs font-mono-code font-bold text-[#004D40] dark:text-teal-200">
            Progress: {learnedCount} / {BPATC_STUDY_LESSONS.length} Learned
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
          {/* Main Lesson Content (3/4 width on desktop) */}
          <article className="lg:col-span-3 space-y-5 min-w-0">
            {/* Lesson Header Card */}
            <header
              className={`rounded-xl border border-t-2 ${tierMeta.accentBorder} ${tierMeta.headerBg} p-6`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`rounded-md border px-2.5 py-0.5 text-[11px] font-bold ${tierMeta.badgeCls}`}>
                    Lesson {currentIdx + 1} of {BPATC_STUDY_LESSONS.length} • {tierMeta.badge}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md bg-white dark:bg-slate-900 border border-[var(--border-subtle)] px-2 py-0.5 text-[11px] font-mono-code text-[var(--text-muted)]">
                    <AccessTimeIcon sx={{ fontSize: 13 }} />
                    {lesson.readMinutes} min read
                  </span>
                </div>

                <button
                  type="button"
                  onClick={toggleLearned}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                    isDone
                      ? "bg-[#2E7D32] border-[#2E7D32] text-white"
                      : "bg-white dark:bg-slate-900 border-[#80CBC4] text-[#00695C] dark:text-teal-200 hover:bg-[#E8F5E9]"
                  }`}
                >
                  <CheckCircleIcon sx={{ fontSize: 15 }} />
                  {isDone ? "Learned ✓" : "Mark as Learned"}
                </button>
              </div>

              <h1 className={`mt-3 text-xl sm:text-2xl font-bold tracking-tight ${tierMeta.titleColor}`}>
                {lesson.title}
              </h1>
              <p className="mt-1.5 text-sm text-[var(--text-muted)] dark:text-slate-200 font-bangla">
                {lesson.subtitle}
              </p>
            </header>

            {/* Quick Key Takeaways */}
            <section className="rounded-xl border border-[#C8E6C9] dark:border-emerald-900 bg-[#F4FBF5] dark:bg-emerald-950/20 p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1B5E20] dark:text-emerald-300 mb-2.5">
                <AutoStoriesIcon sx={{ fontSize: 16 }} />
                Must-Memorize Key Takeaways
              </div>
              <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--text-main)] list-disc pl-5 font-bangla leading-relaxed">
                {lesson.keyTakeaways.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </section>

            {/* Complete Lesson Body */}
            <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:p-7 overflow-x-auto">
              <MarkdownRenderer
                content={lesson.markdown}
                className="text-sm leading-relaxed space-y-3"
              />
            </section>

            {/* Practice Links Strip */}
            <section className="rounded-xl border border-[#B2EBF2] dark:border-cyan-900 bg-[#E0F7FA]/60 dark:bg-cyan-950/30 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#006064] dark:text-cyan-100">
                <QuizIcon sx={{ fontSize: 18 }} />
                Ready to test yourself on {lesson.shortTitle}?
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {lesson.practiceLinks.map((pl) => (
                  <Link
                    key={pl.href}
                    href={pl.href}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#00838F] hover:bg-[#006064] text-white text-xs font-bold transition-colors"
                  >
                    {pl.label}
                    <ArrowForwardIcon sx={{ fontSize: 13 }} />
                  </Link>
                ))}
                <Link
                  href="/bpatc#bpatc-mocks"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#2E7D32] hover:bg-[#1B5E20] text-white text-xs font-bold transition-colors"
                >
                  Take Paired Mock Test
                  <ArrowForwardIcon sx={{ fontSize: 13 }} />
                </Link>
              </div>
            </section>

            {/* Prev / Next Navigation */}
            <nav className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {prevLesson ? (
                <Link
                  href={`/bpatc/learn/${prevLesson.slug}`}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[#80CBC4] p-4 flex items-center gap-3 transition-colors"
                >
                  <ArrowBackIcon sx={{ fontSize: 18 }} className="text-[#00796B] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold uppercase tracking-wide text-[var(--text-muted)]">
                      Previous Lesson
                    </div>
                    <div className="text-sm font-bold text-[var(--text-main)] truncate">
                      {prevLesson.shortTitle}
                    </div>
                  </div>
                </Link>
              ) : (
                <div />
              )}

              {nextLesson && (
                <Link
                  href={`/bpatc/learn/${nextLesson.slug}`}
                  className="rounded-xl border border-[#B2DFDB] dark:border-teal-800 bg-[#E0F2F1]/50 dark:bg-teal-950/30 hover:border-[#00796B] p-4 flex items-center justify-end gap-3 text-right transition-colors"
                >
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold uppercase tracking-wide text-[#00695C] dark:text-teal-300">
                      Next Lesson
                    </div>
                    <div className="text-sm font-bold text-[#004D40] dark:text-teal-100 truncate">
                      {nextLesson.shortTitle}
                    </div>
                  </div>
                  <ArrowForwardIcon sx={{ fontSize: 18 }} className="text-[#00796B] shrink-0" />
                </Link>
              )}
            </nav>
          </article>

          {/* Sticky Right-Side Lesson Index */}
          <aside className="lg:col-span-1 lg:sticky lg:top-6 rounded-xl border border-[#CFD8DC] dark:border-slate-800 border-t-2 border-t-[#455A64] bg-[var(--bg-card)] overflow-hidden">
            <div className="px-4 py-3 bg-[#ECEFF1] dark:bg-slate-900 border-b border-[#CFD8DC] dark:border-slate-800 flex items-center gap-2">
              <MenuBookIcon sx={{ fontSize: 16 }} className="text-[#263238] dark:text-slate-200" />
              <span className="text-xs font-bold text-[#263238] dark:text-slate-100">
                All 13 BPATC Topics
              </span>
            </div>
            <div className="p-3 space-y-4 max-h-[75vh] overflow-y-auto">
              {BPATC_LESSON_TIERS.map((tier) => (
                <div key={tier.id} className="space-y-1">
                  <div className="px-2 text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    {tier.id === "tier-1"
                      ? "Tier 1 • Core CSE"
                      : tier.id === "tier-2"
                      ? "Tier 2 • Clause (খ)"
                      : "Tier 3 • Breadth & GK"}
                  </div>
                  {tier.lessons.map((item) => {
                    const active = item.slug === lesson.slug;
                    const done = learned.includes(item.slug);
                    return (
                      <Link
                        key={item.slug}
                        href={`/bpatc/learn/${item.slug}`}
                        className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-xs font-semibold border transition-colors ${
                          active
                            ? "bg-[#E0F2F1] border-[#80CBC4] text-[#004D40] dark:bg-teal-950/70 dark:border-teal-700 dark:text-teal-100"
                            : "border-transparent text-[var(--text-muted)] hover:bg-[var(--bg-page)] hover:text-[var(--text-main)]"
                        }`}
                      >
                        <span className="truncate">{item.shortTitle}</span>
                        {done && (
                          <CheckCircleIcon
                            sx={{ fontSize: 14 }}
                            className="text-[#2E7D32] dark:text-emerald-400 shrink-0"
                          />
                        )}
                      </Link>
                    );
                  })}
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </AppShell>
  );
}
