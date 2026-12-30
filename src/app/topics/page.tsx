"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import {
  AccessTimeIcon,
  ArrowForwardIcon,
  AutoStoriesIcon,
  CategoryIcon,
  CloseIcon,
  ErrorOutlineIcon,
  MenuBookIcon,
  PlayArrowIcon,
  QuizIcon,
  SearchIcon,
  SyncIcon,
} from "@/components/Icons";
import { EXAM_TRACKS, type TrackSlug } from "@/lib/tracks";

interface SubTopicItem {
  slug: string;
  nameEn: string;
  nameBn: string;
  questionCount: number;
}

interface StudyNoteItem {
  id: string;
  slug: string;
  title: string;
  markdown: string;
}

interface SubjectHubItem {
  id: string;
  slug: string;
  nameEn: string;
  nameBn: string;
  category: "general" | "ict_basic" | "cse_core";
  applicableTracks: TrackSlug[];
  order: number;
  questionCount: number;
  prevYearCount: number;
  topics: SubTopicItem[];
  studyNotes: StudyNoteItem[];
  userStats: {
    attemptedCount: number;
    mistakeCount: number;
    bookmarkedCount: number;
    accuracyPercent: number | null;
  } | null;
}

const CATEGORY_META: Record<
  SubjectHubItem["category"],
  { label: string; border: string; badge: string }
> = {
  cse_core: {
    label: "Core CSE / IT",
    border:
      "border-2 border-blue-200 dark:border-blue-900 border-t-4 border-t-blue-600",
    badge:
      "bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800",
  },
  ict_basic: {
    label: "Basic / Ops ICT",
    border:
      "border-2 border-teal-200 dark:border-teal-900 border-t-4 border-t-teal-600",
    badge:
      "bg-teal-50 text-teal-800 border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800",
  },
  general: {
    label: "General (Gr 9–11)",
    border:
      "border-2 border-indigo-200 dark:border-indigo-900 border-t-4 border-t-indigo-600",
    badge:
      "bg-indigo-50 text-indigo-800 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800",
  },
};

export default function TopicsHubPage() {
  const router = useRouter();
  const [subjects, setSubjects] = useState<SubjectHubItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<"all" | "cse_core" | "ict_basic" | "general">("all");
  const [track, setTrack] = useState<string>("all");
  const [readyOnly, setReadyOnly] = useState(true);
  const [sortBy, setSortBy] = useState<"count" | "syllabus">("count");

  // Quick Topic Exam Modal state
  const [examTarget, setExamTarget] = useState<SubjectHubItem | null>(null);
  const [examSubTopic, setExamSubTopic] = useState<string>("all");
  const [examPool, setExamPool] = useState<"all" | "unseen" | "mistakes" | "bookmarked" | "previous_year">("all");
  const [examCount, setExamCount] = useState(20);
  const [examDuration, setExamDuration] = useState(20);
  const [examNeg, setExamNeg] = useState(0.25);
  const [startingMode, setStartingMode] = useState<"exam" | "practice" | null>(null);
  const [modalError, setModalError] = useState("");

  useEffect(() => {
    fetch("/api/subjects")
      .then((r) => (r.ok ? r.json() : { subjects: [] }))
      .then((j) => setSubjects(j.subjects || []))
      .finally(() => setLoading(false));
  }, []);

  const kpis = useMemo(() => {
    const readyCount = subjects.filter((s) => s.questionCount > 0).length;
    const totalQuestions = subjects.reduce((acc, s) => acc + s.questionCount, 0);
    const totalNotes = subjects.reduce((acc, s) => acc + (s.studyNotes?.length || 0), 0);
    const totalAttempted = subjects.reduce(
      (acc, s) => acc + (s.userStats?.attemptedCount || 0),
      0
    );
    return { readyCount, totalSubjects: subjects.length, totalQuestions, totalNotes, totalAttempted };
  }, [subjects]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = subjects.filter((s) => {
      if (readyOnly && s.questionCount === 0) return false;
      if (category !== "all" && s.category !== category) return false;
      if (track !== "all" && !s.applicableTracks.includes(track as TrackSlug)) return false;
      if (q) {
        const hitSubject =
          s.nameEn.toLowerCase().includes(q) ||
          s.nameBn.toLowerCase().includes(q) ||
          s.slug.toLowerCase().includes(q);
        const hitTopic = (s.topics || []).some(
          (tp) =>
            tp.nameEn.toLowerCase().includes(q) ||
            tp.nameBn.toLowerCase().includes(q)
        );
        if (!hitSubject && !hitTopic) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "count") {
        if (b.questionCount !== a.questionCount) return b.questionCount - a.questionCount;
      }
      return a.order - b.order;
    });
  }, [category, readyOnly, search, sortBy, subjects, track]);

  const openExamModal = (subject: SubjectHubItem) => {
    const defaultCount = Math.min(25, Math.max(1, subject.questionCount));
    setExamTarget(subject);
    setExamSubTopic("all");
    setExamPool("all");
    setExamCount(defaultCount);
    setExamDuration(Math.max(5, defaultCount));
    setExamNeg(subject.category === "general" ? 0.5 : 0.25);
    setModalError("");
  };

  const launchTopicExam = async (mode: "exam" | "practice") => {
    if (!examTarget) return;
    setModalError("");
    setStartingMode(mode);
    try {
      const subTopicMeta = examTarget.topics.find((t) => t.slug === examSubTopic);
      const titleSuffix = subTopicMeta ? ` — ${subTopicMeta.nameEn}` : "";
      const res = await fetch("/api/attempts/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          customConfig: {
            title: `${examTarget.nameEn}${titleSuffix} (${mode === "exam" ? "Topic Exam" : "Topic Practice"})`,
            subjectSlugs: [examTarget.slug],
            topicSlugs: examSubTopic === "all" ? [] : [examSubTopic],
            sourceCategory: examPool === "previous_year" ? "previous_year" : undefined,
            pool: examPool === "previous_year" ? "all" : examPool,
            count: Math.max(1, examCount),
            durationMinutes: Math.max(1, examDuration),
            negativeMarkPerWrong: examNeg,
            passPercentage: 50,
          },
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setModalError(json.error || "No matching questions found for this selection.");
        return;
      }
      router.push(`/exams/${json.attemptId}`);
    } finally {
      setStartingMode(null);
    }
  };

  const availableForModal = useMemo(() => {
    if (!examTarget) return 0;
    if (examSubTopic !== "all") {
      return examTarget.topics.find((t) => t.slug === examSubTopic)?.questionCount ?? examTarget.questionCount;
    }
    if (examPool === "previous_year") return examTarget.prevYearCount;
    return examTarget.questionCount;
  }, [examPool, examSubTopic, examTarget]);

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
              <CategoryIcon className="text-blue-600" />
              Topics — Read &amp; Take Topic-Wise Exams
            </h1>
            <p className="text-sm text-[var(--text-muted)] font-bangla mt-0.5">
              প্রতিটি বিষয় ও সাব-টপিক অনুযায়ী প্রশ্ন পড়ুন, শর্ট নোট দেখুন অথবা সরাসরি OMR ভিত্তিক টপিক পরীক্ষা দিন।
            </p>
          </div>
          <Link
            href="/exams"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border-2 border-blue-200 dark:border-blue-900 bg-[var(--bg-card)] text-xs font-semibold text-blue-700 dark:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-950/50 self-start"
          >
            All Model Tests <ArrowForwardIcon sx={{ fontSize: 15 }} />
          </Link>
        </div>

        {/* Overview KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl bg-[var(--bg-card)] border-2 border-blue-200 dark:border-blue-900 border-t-4 border-t-blue-600 p-4 shadow-xs">
            <div className="text-xs font-medium text-[var(--text-muted)]">Active Topics</div>
            <div className="text-2xl font-bold font-mono-code text-blue-700 dark:text-blue-400 mt-1">
              {kpis.readyCount}
              <span className="text-sm font-normal text-[var(--text-muted)]">
                /{kpis.totalSubjects}
              </span>
            </div>
          </div>
          <div className="rounded-xl bg-[var(--bg-card)] border-2 border-teal-200 dark:border-teal-900 border-t-4 border-t-teal-600 p-4 shadow-xs">
            <div className="text-xs font-medium text-[var(--text-muted)]">Published MCQs</div>
            <div className="text-2xl font-bold font-mono-code text-teal-700 dark:text-teal-400 mt-1">
              {kpis.totalQuestions}
            </div>
          </div>
          <div className="rounded-xl bg-[var(--bg-card)] border-2 border-indigo-200 dark:border-indigo-900 border-t-4 border-t-indigo-600 p-4 shadow-xs">
            <div className="text-xs font-medium text-[var(--text-muted)]">Quick Cheat Sheets</div>
            <div className="text-2xl font-bold font-mono-code text-indigo-700 dark:text-indigo-400 mt-1">
              {kpis.totalNotes}
            </div>
          </div>
          <div className="rounded-xl bg-[var(--bg-card)] border-2 border-amber-200 dark:border-amber-900 border-t-4 border-t-amber-600 p-4 shadow-xs">
            <div className="text-xs font-medium text-[var(--text-muted)]">Your Practiced Qs</div>
            <div className="text-2xl font-bold font-mono-code text-amber-700 dark:text-amber-400 mt-1">
              {kpis.totalAttempted}
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="rounded-xl bg-[var(--bg-card)] border-2 border-blue-200 dark:border-blue-900 border-t-4 border-t-blue-600 p-4 shadow-xs space-y-3">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="relative lg:col-span-2">
              <span className="text-[var(--text-muted)] absolute left-3 top-2">
                <SearchIcon sx={{ fontSize: 18 }} />
              </span>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search topics or sub-topics (e.g. DBMS, Java, SQL, Normalization)..."
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs"
              />
            </div>

            <select
              value={track}
              onChange={(e) => setTrack(e.target.value)}
              className="px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs"
            >
              <option value="all">All Target Tracks</option>
              {EXAM_TRACKS.map((t) => (
                <option key={t.slug} value={t.slug}>
                  {t.titleEn} ({t.gradeRange})
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "count" | "syllabus")}
              className="px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs"
            >
              <option value="count">Sort: Most Questions First</option>
              <option value="syllabus">Sort: Syllabus Order</option>
            </select>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ["all", "All Categories"],
                  ["cse_core", "Core CSE / IT"],
                  ["ict_basic", "Basic / Ops ICT"],
                  ["general", "General (Gr 9–11)"],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setCategory(key)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                    category === key
                      ? "bg-blue-600 text-white border-blue-600"
                      : "border-[var(--border-subtle)] bg-[var(--bg-page)] hover:bg-[var(--bg-subtle)]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setReadyOnly((v) => !v)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                readyOnly
                  ? "bg-teal-600 text-white border-teal-600"
                  : "border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-muted)]"
              }`}
            >
              {readyOnly ? "Showing Ready Topics Only" : "Showing All 25 Syllabus Topics"}
            </button>
          </div>
        </div>

        {/* Topic Cards Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-16 gap-2 text-sm text-[var(--text-muted)]">
            <SyncIcon fontSize="small" className="animate-spin" /> Loading topics...
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-12 text-center text-sm text-[var(--text-muted)]">
            No topics match your filters. Try switching to &ldquo;All 25 Syllabus Topics&rdquo; or clearing search.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-5">
            {filtered.map((s) => {
              const style = CATEGORY_META[s.category] ?? CATEGORY_META.cse_core;
              const attemptedPct =
                s.questionCount > 0 && s.userStats
                  ? Math.min(100, Math.round((s.userStats.attemptedCount / s.questionCount) * 100))
                  : 0;
              const hasQs = s.questionCount > 0;

              return (
                <div
                  key={s.slug}
                  className={`rounded-xl bg-[var(--bg-card)] ${style.border} p-5 shadow-xs flex flex-col justify-between gap-4`}
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded border ${style.badge}`}
                      >
                        {style.label}
                      </span>
                      <div className="flex items-center gap-1.5 text-xs font-mono-code">
                        <span
                          className={`px-2 py-0.5 rounded font-bold ${
                            hasQs
                              ? "bg-blue-600 text-white"
                              : "bg-[var(--bg-subtle)] text-[var(--text-muted)]"
                          }`}
                        >
                          {s.questionCount} Qs
                        </span>
                        {s.prevYearCount > 0 && (
                          <span className="px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 font-semibold">
                            {s.prevYearCount} PYQ
                          </span>
                        )}
                        {s.studyNotes?.length > 0 && (
                          <span className="px-2 py-0.5 rounded bg-teal-50 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-800 text-teal-800 dark:text-teal-300 font-semibold">
                            {s.studyNotes.length} Note
                          </span>
                        )}
                      </div>
                    </div>

                    <div>
                      <Link
                        href={`/topics/${s.slug}`}
                        className="text-base font-bold leading-snug hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                      >
                        {s.nameEn}
                      </Link>
                      <p className="text-xs text-[var(--text-muted)] font-bangla mt-0.5">
                        {s.nameBn}
                      </p>
                    </div>

                    {/* Sub-Topic Chips */}
                    {s.topics && s.topics.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {s.topics.map((tp) => (
                          <Link
                            key={tp.slug}
                            href={`/topics/${s.slug}?topic=${tp.slug}`}
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] border transition-colors ${
                              tp.questionCount > 0
                                ? "border-[var(--border-subtle)] bg-[var(--bg-page)] hover:border-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium"
                                : "border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-muted)] opacity-70"
                            }`}
                          >
                            <span>{tp.nameEn}</span>
                            <span className="font-mono-code font-bold opacity-80">
                              ({tp.questionCount})
                            </span>
                          </Link>
                        ))}
                      </div>
                    )}

                    {/* Personal Progress */}
                    {hasQs && (
                      <div className="space-y-1.5 pt-1">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-[var(--text-muted)]">
                            Progress:{" "}
                            <strong className="font-mono-code text-[var(--text-main)]">
                              {s.userStats?.attemptedCount ?? 0}/{s.questionCount}
                            </strong>{" "}
                            attempted
                            {s.userStats?.accuracyPercent !== null &&
                              s.userStats?.accuracyPercent !== undefined && (
                                <>
                                  {" "}
                                  • Accuracy:{" "}
                                  <strong className="font-mono-code text-green-700 dark:text-green-400">
                                    {s.userStats.accuracyPercent}%
                                  </strong>
                                </>
                              )}
                          </span>
                          {(s.userStats?.mistakeCount ?? 0) > 0 && (
                            <span className="inline-flex items-center gap-0.5 text-rose-600 dark:text-rose-400 font-semibold font-mono-code">
                              <ErrorOutlineIcon sx={{ fontSize: 13 }} />
                              {s.userStats?.mistakeCount} mistakes
                            </span>
                          )}
                        </div>
                        <div className="h-1.5 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                          <div
                            className="h-full bg-blue-600 rounded-full"
                            style={{ width: `${attemptedPct}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-2">
                    <Link
                      href={`/topics/${s.slug}`}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border-2 border-blue-200 dark:border-blue-800 bg-blue-50/70 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 text-xs font-semibold hover:bg-blue-100 dark:hover:bg-blue-950/70 transition-colors"
                    >
                      <AutoStoriesIcon sx={{ fontSize: 16 }} />
                      Read Questions
                    </Link>
                    <button
                      type="button"
                      disabled={!hasQs}
                      onClick={() => openExamModal(s)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    >
                      <PlayArrowIcon sx={{ fontSize: 17 }} />
                      Take Topic Exam
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Quick Topic Exam Launcher Modal */}
      {examTarget && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-lg rounded-xl bg-[var(--bg-card)] border-2 border-blue-300 dark:border-blue-800 border-t-4 border-t-blue-600 p-6 shadow-lg space-y-5 my-8">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                  Topic-Wise OMR Exam Launcher
                </span>
                <h2 className="text-lg font-bold mt-0.5">{examTarget.nameEn}</h2>
                <p className="text-xs text-[var(--text-muted)] font-bangla">
                  {examTarget.nameBn} • {examTarget.questionCount} total questions
                </p>
              </div>
              <button
                type="button"
                onClick={() => setExamTarget(null)}
                className="p-1.5 rounded-lg border border-[var(--border-subtle)] hover:bg-[var(--bg-subtle)] cursor-pointer"
                aria-label="Close"
              >
                <CloseIcon sx={{ fontSize: 18 }} />
              </button>
            </div>

            {modalError && (
              <div className="rounded-lg border border-red-300 bg-red-50 dark:bg-red-950/40 px-3 py-2 text-xs text-red-700 dark:text-red-300">
                {modalError}
              </div>
            )}

            <div className="space-y-4">
              {/* Sub-topic selector */}
              {examTarget.topics.length > 0 && (
                <div>
                  <label className="block text-xs font-semibold mb-1.5">
                    Sub-Topic Focus
                  </label>
                  <select
                    value={examSubTopic}
                    onChange={(e) => {
                      const val = e.target.value;
                      setExamSubTopic(val);
                      const sub = examTarget.topics.find((t) => t.slug === val);
                      const maxAvail = sub ? sub.questionCount : examTarget.questionCount;
                      const nextCount = Math.min(25, Math.max(1, maxAvail || 1));
                      setExamCount(nextCount);
                      setExamDuration(Math.max(5, nextCount));
                    }}
                    className="w-full px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs"
                  >
                    <option value="all">
                      All Sub-Topics ({examTarget.questionCount} Qs)
                    </option>
                    {examTarget.topics
                      .filter((t) => t.questionCount > 0)
                      .map((t) => (
                        <option key={t.slug} value={t.slug}>
                          {t.nameEn} ({t.questionCount} Qs)
                        </option>
                      ))}
                  </select>
                </div>
              )}

              {/* Question Pool */}
              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Question Filter
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {(
                    [
                      ["all", "All Questions"],
                      ["unseen", "Unseen Only"],
                      ["previous_year", `Prev Year (${examTarget.prevYearCount})`],
                      ["mistakes", `My Mistakes (${examTarget.userStats?.mistakeCount ?? 0})`],
                      ["bookmarked", `Bookmarked (${examTarget.userStats?.bookmarkedCount ?? 0})`],
                    ] as const
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setExamPool(key)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer text-left ${
                        examPool === key
                          ? "bg-blue-600 text-white border-blue-600"
                          : "border-[var(--border-subtle)] bg-[var(--bg-page)] hover:bg-[var(--bg-subtle)]"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Count / Duration / Neg Mark */}
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Questions
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={Math.max(1, availableForModal || examTarget.questionCount)}
                    value={examCount}
                    onChange={(e) => {
                      const v = Math.max(1, Number(e.target.value) || 1);
                      setExamCount(v);
                      setExamDuration(Math.max(1, v));
                    }}
                    className="w-full px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs font-mono-code"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Time (Min)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={240}
                    value={examDuration}
                    onChange={(e) => setExamDuration(Math.max(1, Number(e.target.value) || 5))}
                    className="w-full px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs font-mono-code"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Negative Mark
                  </label>
                  <select
                    value={examNeg}
                    onChange={(e) => setExamNeg(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs font-mono-code"
                  >
                    <option value={0}>0</option>
                    <option value={0.25}>-0.25</option>
                    <option value={0.5}>-0.50</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {[10, 20, 30, examTarget.questionCount]
                  .filter((n, idx, arr) => n > 0 && n <= examTarget.questionCount && arr.indexOf(n) === idx)
                  .map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => {
                        setExamCount(preset);
                        setExamDuration(Math.max(5, Math.round(preset * 0.9)));
                      }}
                      className="px-2.5 py-1 rounded border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[11px] font-mono-code font-semibold hover:border-blue-500 cursor-pointer"
                    >
                      {preset === examTarget.questionCount ? `All (${preset} Qs)` : `${preset} Qs`}
                    </button>
                  ))}
              </div>
            </div>

            <div className="text-[11px] text-[var(--text-muted)] flex items-center gap-1.5 rounded-lg bg-[var(--bg-subtle)] px-3 py-2">
              <AccessTimeIcon sx={{ fontSize: 15 }} />
              All questions load together with the right-side Virtual OMR Sheet &amp; strict countdown timer; answers unlock after Submit.
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                disabled={startingMode !== null}
                onClick={() => launchTopicExam("exam")}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 disabled:opacity-60 cursor-pointer"
              >
                {startingMode === "exam" ? (
                  <SyncIcon sx={{ fontSize: 16 }} className="animate-spin" />
                ) : (
                  <QuizIcon sx={{ fontSize: 16 }} />
                )}
                Start Main Exam ({examDuration}m)
              </button>
              <button
                type="button"
                disabled={startingMode !== null}
                onClick={() => launchTopicExam("practice")}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border-2 border-teal-600 bg-teal-50/70 dark:bg-teal-950/40 text-teal-700 dark:text-teal-300 text-xs font-semibold hover:bg-teal-100 dark:hover:bg-teal-950/70 disabled:opacity-60 cursor-pointer"
              >
                {startingMode === "practice" ? (
                  <SyncIcon sx={{ fontSize: 16 }} className="animate-spin" />
                ) : (
                  <MenuBookIcon sx={{ fontSize: 16 }} />
                )}
                Timed Practice ({examDuration}m)
              </button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
