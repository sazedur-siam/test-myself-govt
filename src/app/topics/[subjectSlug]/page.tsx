"use client";

import React, { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import {
  AccessTimeIcon,
  ArrowBackIcon,
  AutoStoriesIcon,
  BookmarkBorderIcon,
  BookmarkFilledIcon,
  BugReportIcon,
  MenuBookIcon,
  PlayArrowIcon,
  QuizIcon,
  SearchIcon,
  SyncIcon,
  VisibilityIcon,
  VisibilityOffIcon,
} from "@/components/Icons";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { SOURCE_CATEGORIES } from "@/lib/tracks";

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

interface SubjectMeta {
  id: string;
  slug: string;
  nameEn: string;
  nameBn: string;
  category: "general" | "ict_basic" | "cse_core";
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

interface TopicQuestionItem {
  id: string;
  language: "bn" | "en" | "mixed";
  sourceCategory: string;
  stem: { markdown: string; code?: string | null };
  options: { key: "A" | "B" | "C" | "D"; markdown: string }[];
  correctKey: "A" | "B" | "C" | "D";
  explanation?: { markdown: string };
  subjectSlug: string;
  topicSlugs: string[];
  difficulty: "easy" | "medium" | "hard";
  examTags: { raw: string }[];
}

function TopicDetailContent() {
  const params = useParams<{ subjectSlug: string }>();
  const router = useRouter();
  const searchParams = useSearchParams();
  const subjectSlug = params.subjectSlug;
  const initialTopic = searchParams.get("topic") || "all";

  const [subject, setSubject] = useState<SubjectMeta | null>(null);
  const [subjectLoading, setSubjectLoading] = useState(true);

  const [selectedTopic, setSelectedTopic] = useState<string>(initialTopic);
  const [sourceCategory, setSourceCategory] = useState("all");
  const [difficulty, setDifficulty] = useState("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const [questions, setQuestions] = useState<TopicQuestionItem[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [qLoading, setQLoading] = useState(true);

  // Study mode controls
  const [revealAll, setRevealAll] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [bookmarkedIds, setBookmarkedIds] = useState<Record<string, boolean>>({});
  const [showNotes, setShowNotes] = useState(true);

  // Inline report state
  const [reportingId, setReportingId] = useState<string | null>(null);
  const [reportText, setReportText] = useState("");
  const [reportedId, setReportedId] = useState<string | null>(null);

  // Exam launcher state
  const [examPool, setExamPool] = useState<"all" | "unseen" | "mistakes" | "bookmarked" | "previous_year">("all");
  const [examCount, setExamCount] = useState(20);
  const [examDuration, setExamDuration] = useState(20);
  const [examNeg, setExamNeg] = useState(0.25);
  const [startingMode, setStartingMode] = useState<"exam" | "practice" | null>(null);
  const [examError, setExamError] = useState("");

  useEffect(() => {
    fetch("/api/subjects")
      .then((r) => (r.ok ? r.json() : { subjects: [] }))
      .then((j) => {
        const found = (j.subjects || []).find(
          (s: SubjectMeta) => s.slug === subjectSlug
        );
        if (found) {
          setSubject(found);
          const defCount = Math.min(25, Math.max(1, found.questionCount || 1));
          setExamCount(defCount);
          setExamDuration(Math.max(5, defCount));
          setExamNeg(found.category === "general" ? 0.5 : 0.25);
        }
      })
      .finally(() => setSubjectLoading(false));
  }, [subjectSlug]);

  const loadQuestions = useCallback(async () => {
    setQLoading(true);
    try {
      const qs = new URLSearchParams({
        subject: subjectSlug,
        page: String(page),
        limit: "25",
        sourceCategory,
        difficulty,
      });
      if (selectedTopic !== "all") qs.set("topic", selectedTopic);
      if (search.trim()) qs.set("q", search.trim());

      const res = await fetch(`/api/questions?${qs.toString()}`);
      if (res.ok) {
        const json = await res.json();
        setQuestions(json.questions || []);
        setTotal(json.total || 0);
        setTotalPages(json.totalPages || 1);
      }
    } finally {
      setQLoading(false);
    }
  }, [difficulty, page, search, selectedTopic, sourceCategory, subjectSlug]);

  useEffect(() => {
    const t = setTimeout(() => void loadQuestions(), 150);
    return () => clearTimeout(t);
  }, [loadQuestions]);

  const activeSubTopicMeta = useMemo(
    () => subject?.topics?.find((t) => t.slug === selectedTopic) ?? null,
    [selectedTopic, subject]
  );

  const handleSelectSubTopic = (slug: string) => {
    setSelectedTopic(slug);
    setPage(1);
    const subCount =
      slug === "all"
        ? subject?.questionCount ?? 20
        : subject?.topics.find((t) => t.slug === slug)?.questionCount ?? 10;
    const nextCount = Math.min(25, Math.max(1, subCount || 1));
    setExamCount(nextCount);
    setExamDuration(Math.max(5, nextCount));
  };

  const startTopicTest = async (mode: "exam" | "practice") => {
    if (!subject) return;
    setExamError("");
    setStartingMode(mode);
    try {
      const suffix = activeSubTopicMeta ? ` — ${activeSubTopicMeta.nameEn}` : "";
      const res = await fetch("/api/attempts/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          customConfig: {
            title: `${subject.nameEn}${suffix} (${mode === "exam" ? "Topic Exam" : "Topic Practice"})`,
            subjectSlugs: [subject.slug],
            topicSlugs: selectedTopic === "all" ? [] : [selectedTopic],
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
        setExamError(json.error || "Could not start topic exam.");
        return;
      }
      router.push(`/exams/${json.attemptId}`);
    } finally {
      setStartingMode(null);
    }
  };

  const toggleReveal = (id: string) =>
    setRevealedIds((p) => ({ ...p, [id]: !p[id] }));

  const toggleBookmark = async (id: string) => {
    const next = !bookmarkedIds[id];
    setBookmarkedIds((p) => ({ ...p, [id]: next }));
    await fetch("/api/progress/bookmark", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ questionId: id, bookmarked: next }),
    });
  };

  const sendReport = async (id: string) => {
    if (!reportText.trim()) return;
    const res = await fetch("/api/reports", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        questionId: id,
        issueType: "wrong_answer",
        description: reportText.trim(),
      }),
    });
    if (res.ok) {
      setReportingId(null);
      setReportText("");
      setReportedId(id);
      setTimeout(() => setReportedId(null), 2000);
    }
  };

  if (subjectLoading) {
    return (
      <div className="flex items-center justify-center py-20 gap-2 text-sm text-[var(--text-muted)]">
        <SyncIcon fontSize="small" className="animate-spin" /> Loading topic room...
      </div>
    );
  }

  if (!subject) {
    return (
      <div className="rounded-xl border-2 border-rose-200 bg-[var(--bg-card)] p-8 text-center space-y-3">
        <div className="font-bold text-base">Topic not found</div>
        <Link
          href="/topics"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 text-white text-xs font-semibold"
        >
          <ArrowBackIcon sx={{ fontSize: 16 }} /> Back to Topics
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <Link
          href="/topics"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-main)]"
        >
          <ArrowBackIcon sx={{ fontSize: 15 }} /> Back to All Topics
        </Link>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">{subject.nameEn}</h1>
            <p className="text-sm text-[var(--text-muted)] font-bangla">
              {subject.nameBn}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono-code">
            <span className="px-2.5 py-1 rounded-lg bg-blue-600 text-white font-bold">
              {subject.questionCount} Questions
            </span>
            {subject.prevYearCount > 0 && (
              <span className="px-2.5 py-1 rounded-lg bg-amber-50 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 font-semibold">
                {subject.prevYearCount} Previous Year
              </span>
            )}
            {subject.userStats && (
              <span className="px-2.5 py-1 rounded-lg bg-teal-50 dark:bg-teal-950/50 border border-teal-300 dark:border-teal-800 text-teal-800 dark:text-teal-300 font-semibold">
                Practiced: {subject.userStats.attemptedCount}/{subject.questionCount}
                {subject.userStats.accuracyPercent !== null
                  ? ` (${subject.userStats.accuracyPercent}%)`
                  : ""}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Topic-Wise Exam Launcher Panel */}
      <div className="rounded-xl bg-[var(--bg-card)] border-2 border-indigo-200 dark:border-indigo-900 border-t-4 border-t-indigo-600 p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <PlayArrowIcon className="text-indigo-600" fontSize="small" />
            <div>
              <h2 className="font-bold text-sm">
                Take Timed OMR Exam on{" "}
                <span className="text-indigo-700 dark:text-indigo-400">
                  {activeSubTopicMeta ? activeSubTopicMeta.nameEn : subject.nameEn}
                </span>
              </h2>
              <p className="text-[11px] text-[var(--text-muted)]">
                Select a sub-topic chip below to focus both your study list and timed OMR test.
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] text-[var(--text-muted)]">
            <AccessTimeIcon sx={{ fontSize: 14 }} /> Full-Page Paper + Right OMR Sheet
          </span>
        </div>

        {/* Interactive Sub-Topic Chips */}
        {subject.topics.length > 0 && (
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleSelectSubTopic("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                selectedTopic === "all"
                  ? "bg-indigo-600 text-white border-indigo-600"
                  : "border-[var(--border-subtle)] bg-[var(--bg-page)] hover:bg-[var(--bg-subtle)]"
              }`}
            >
              All Sub-Topics ({subject.questionCount})
            </button>
            {subject.topics.map((tp) => (
              <button
                key={tp.slug}
                type="button"
                onClick={() => handleSelectSubTopic(tp.slug)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                  selectedTopic === tp.slug
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "border-[var(--border-subtle)] bg-[var(--bg-page)] hover:bg-[var(--bg-subtle)]"
                }`}
              >
                {tp.nameEn}{" "}
                <span className="font-mono-code opacity-80">({tp.questionCount})</span>
              </button>
            ))}
          </div>
        )}

        {examError && (
          <div className="rounded-lg border border-red-300 bg-red-50 dark:bg-red-950/40 px-3 py-2 text-xs text-red-700 dark:text-red-300">
            {examError}
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div>
            <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
              Question Pool
            </label>
            <select
              value={examPool}
              onChange={(e) =>
                setExamPool(
                  e.target.value as
                    | "all"
                    | "unseen"
                    | "mistakes"
                    | "bookmarked"
                    | "previous_year"
                )
              }
              className="w-full px-2.5 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs"
            >
              <option value="all">All Questions</option>
              <option value="unseen">Unseen Only</option>
              <option value="previous_year">Previous Year Only</option>
              <option value="mistakes">My Mistakes Only</option>
              <option value="bookmarked">Bookmarked Only</option>
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
              Questions
            </label>
            <input
              type="number"
              min={1}
              max={200}
              value={examCount}
              onChange={(e) => {
                const v = Math.max(1, Number(e.target.value) || 1);
                setExamCount(v);
                setExamDuration(Math.max(1, v));
              }}
              className="w-full px-2.5 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs font-mono-code"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
              Time (Minutes)
            </label>
            <input
              type="number"
              min={1}
              max={240}
              value={examDuration}
              onChange={(e) => setExamDuration(Math.max(1, Number(e.target.value) || 5))}
              className="w-full px-2.5 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs font-mono-code"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
              Negative Mark
            </label>
            <select
              value={examNeg}
              onChange={(e) => setExamNeg(Number(e.target.value))}
              className="w-full px-2.5 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs font-mono-code"
            >
              <option value={0}>0 (None)</option>
              <option value={0.25}>-0.25 (Bank / BUET)</option>
              <option value={0.5}>-0.50 (BCS / BPSC)</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <button
            type="button"
            disabled={startingMode !== null || subject.questionCount === 0}
            onClick={() => startTopicTest("exam")}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 disabled:opacity-50 cursor-pointer"
          >
            {startingMode === "exam" ? (
              <SyncIcon sx={{ fontSize: 16 }} className="animate-spin" />
            ) : (
              <QuizIcon sx={{ fontSize: 16 }} />
            )}
            Start Topic Main Exam ({examDuration}m)
          </button>
          <button
            type="button"
            disabled={startingMode !== null || subject.questionCount === 0}
            onClick={() => startTopicTest("practice")}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border-2 border-teal-600 bg-teal-50/70 dark:bg-teal-950/40 text-teal-700 dark:text-teal-300 text-xs font-semibold hover:bg-teal-100 dark:hover:bg-teal-950/70 disabled:opacity-50 cursor-pointer"
          >
            {startingMode === "practice" ? (
              <SyncIcon sx={{ fontSize: 16 }} className="animate-spin" />
            ) : (
              <MenuBookIcon sx={{ fontSize: 16 }} />
            )}
            Start Timed Practice ({examDuration}m)
          </button>
        </div>
      </div>

      {/* Topic Study Notes / Cheat Sheets */}
      {subject.studyNotes && subject.studyNotes.length > 0 && (
        <div className="rounded-xl bg-[var(--bg-card)] border-2 border-teal-200 dark:border-teal-900 border-l-4 border-l-teal-600 p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-bold text-sm flex items-center gap-1.5 text-teal-800 dark:text-teal-300">
              <AutoStoriesIcon sx={{ fontSize: 18 }} />
              Topic Quick Cheat Sheet ({subject.studyNotes.length})
            </h2>
            <button
              type="button"
              onClick={() => setShowNotes((v) => !v)}
              className="text-xs font-semibold text-teal-700 dark:text-teal-300 hover:underline cursor-pointer"
            >
              {showNotes ? "Hide Notes" : "Show Notes"}
            </button>
          </div>
          {showNotes && (
            <div className="space-y-4 pt-1">
              {subject.studyNotes.map((n) => (
                <div
                  key={n.id}
                  className="rounded-lg bg-[var(--bg-page)] border border-[var(--border-subtle)] p-4 space-y-2"
                >
                  <div className="font-bold text-sm">{n.title}</div>
                  <div className="text-sm">
                    <MarkdownRenderer content={n.markdown} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Topic Question Reader Controls */}
      <div className="rounded-xl bg-[var(--bg-card)] border-2 border-blue-200 dark:border-blue-900 p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5 flex-1 min-w-[240px]">
          <div className="relative flex-1 min-w-[200px]">
            <span className="text-[var(--text-muted)] absolute left-3 top-2">
              <SearchIcon sx={{ fontSize: 17 }} />
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setPage(1);
                setSearch(e.target.value);
              }}
              placeholder={`Search inside ${subject.nameEn}...`}
              className="w-full pl-9 pr-3 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs"
            />
          </div>

          <select
            value={sourceCategory}
            onChange={(e) => {
              setPage(1);
              setSourceCategory(e.target.value);
            }}
            className="px-2.5 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs"
          >
            <option value="all">All Categories</option>
            {SOURCE_CATEGORIES.map((sc) => (
              <option key={sc.value} value={sc.value}>
                {sc.label}
              </option>
            ))}
          </select>

          <select
            value={difficulty}
            onChange={(e) => {
              setPage(1);
              setDifficulty(e.target.value);
            }}
            className="px-2.5 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs"
          >
            <option value="all">All Levels</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>

        <button
          type="button"
          onClick={() => setRevealAll((v) => !v)}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
            revealAll
              ? "bg-green-600 text-white border-green-600"
              : "border-blue-300 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300"
          }`}
        >
          {revealAll ? (
            <VisibilityOffIcon sx={{ fontSize: 16 }} />
          ) : (
            <VisibilityIcon sx={{ fontSize: 16 }} />
          )}
          {revealAll ? "Hide All Answers" : "Study Mode: Show All Answers"}
        </button>
      </div>

      {/* Question List */}
      <div className="flex items-center justify-between text-xs text-[var(--text-muted)] px-1">
        <span>
          Showing <strong className="text-[var(--text-main)]">{questions.length}</strong> of{" "}
          <strong className="text-[var(--text-main)]">{total}</strong> questions
          {activeSubTopicMeta ? ` in "${activeSubTopicMeta.nameEn}"` : ""}
        </span>
        {totalPages > 1 && (
          <span className="font-mono-code">
            Page {page} / {totalPages}
          </span>
        )}
      </div>

      {qLoading ? (
        <div className="flex items-center justify-center py-14 gap-2 text-sm text-[var(--text-muted)]">
          <SyncIcon fontSize="small" className="animate-spin" /> Loading topic questions...
        </div>
      ) : questions.length === 0 ? (
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-10 text-center text-sm text-[var(--text-muted)]">
          No questions found for this filter yet.
        </div>
      ) : (
        <div className="space-y-4">
          {questions.map((q, i) => {
            const shown = revealAll || Boolean(revealedIds[q.id]);
            const diffColor =
              q.difficulty === "hard"
                ? "text-rose-700 bg-rose-50 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800"
                : q.difficulty === "medium"
                ? "text-amber-800 bg-amber-50 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800"
                : "text-green-800 bg-green-50 border-green-200 dark:bg-green-950/50 dark:text-green-300 dark:border-green-800";

            return (
              <div
                key={q.id}
                className="rounded-xl bg-[var(--bg-card)] border-2 border-blue-200 dark:border-blue-900 border-l-4 border-l-blue-600 p-5 shadow-xs space-y-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5 text-xs">
                    <span className="font-mono-code font-bold px-2 py-0.5 rounded bg-[var(--bg-subtle)]">
                      #{(page - 1) * 25 + i + 1}
                    </span>
                    <span className={`px-2 py-0.5 rounded border text-[11px] font-semibold ${diffColor}`}>
                      {q.difficulty}
                    </span>
                    {q.examTags?.map((t) => (
                      <span
                        key={t.raw}
                        className="px-2 py-0.5 rounded bg-[var(--bg-subtle)] text-[var(--text-muted)] font-medium"
                      >
                        [{t.raw}]
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setReportingId((p) => (p === q.id ? null : q.id))}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[var(--border-subtle)] text-xs text-amber-700 dark:text-amber-400 hover:bg-amber-50 cursor-pointer"
                    >
                      <BugReportIcon sx={{ fontSize: 15 }} />
                      {reportedId === q.id ? "Reported!" : "Report"}
                    </button>
                    {!revealAll && (
                      <button
                        type="button"
                        onClick={() => toggleReveal(q.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[var(--border-subtle)] text-xs font-medium hover:bg-[var(--bg-subtle)] cursor-pointer"
                      >
                        {shown ? (
                          <VisibilityOffIcon sx={{ fontSize: 15 }} />
                        ) : (
                          <VisibilityIcon sx={{ fontSize: 15 }} />
                        )}
                        {shown ? "Hide Answer" : "Show Answer"}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => toggleBookmark(q.id)}
                      className={`p-1.5 rounded-lg border cursor-pointer ${
                        bookmarkedIds[q.id]
                          ? "border-blue-600 bg-blue-50 dark:bg-blue-950/40 text-blue-600"
                          : "border-[var(--border-subtle)]"
                      }`}
                      title="Bookmark"
                    >
                      {bookmarkedIds[q.id] ? (
                        <BookmarkFilledIcon sx={{ fontSize: 16 }} />
                      ) : (
                        <BookmarkBorderIcon sx={{ fontSize: 16 }} />
                      )}
                    </button>
                  </div>
                </div>

                {reportingId === q.id && (
                  <div className="flex gap-2 rounded-lg border border-amber-300 bg-amber-50/70 dark:bg-amber-950/30 p-2.5">
                    <input
                      value={reportText}
                      onChange={(e) => setReportText(e.target.value)}
                      placeholder="Describe wrong answer or typo..."
                      className="flex-1 px-2.5 py-1 rounded border border-[var(--border-subtle)] bg-[var(--bg-card)] text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => sendReport(q.id)}
                      className="px-3 py-1 rounded bg-amber-600 text-white text-xs font-semibold cursor-pointer"
                    >
                      Send
                    </button>
                  </div>
                )}

                <div className="font-semibold text-base leading-relaxed">
                  <MarkdownRenderer content={q.stem.markdown} />
                </div>

                {q.stem.code && (
                  <pre className="p-3.5 rounded-lg bg-slate-900 text-slate-100 text-xs font-mono-code overflow-x-auto">
                    <code>{q.stem.code}</code>
                  </pre>
                )}

                <div className="grid sm:grid-cols-2 gap-2.5">
                  {q.options.map((o) => {
                    const highlight = shown && o.key === q.correctKey;
                    return (
                      <div
                        key={o.key}
                        className={`px-3.5 py-2.5 rounded-lg border text-sm flex items-start gap-2 ${
                          highlight
                            ? "border-green-600 bg-green-50 dark:bg-green-950/40 font-semibold"
                            : "border-[var(--border-subtle)] bg-[var(--bg-page)]"
                        }`}
                      >
                        <span className="font-mono-code text-xs font-bold mt-0.5">
                          {o.key})
                        </span>
                        <MarkdownRenderer content={o.markdown} inline />
                      </div>
                    );
                  })}
                </div>

                {shown && q.explanation?.markdown && (
                  <div className="rounded-lg bg-[var(--bg-subtle)] p-4 text-sm">
                    <div className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400 mb-1">
                      Answer: {q.correctKey} • Note / ব্যাখ্যা
                    </div>
                    <MarkdownRenderer content={q.explanation.markdown} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="px-3.5 py-1.5 rounded-lg border border-[var(--border-subtle)] text-xs font-semibold disabled:opacity-40 cursor-pointer"
          >
            Prev
          </button>
          <span className="text-xs font-mono-code text-[var(--text-muted)]">
            Page {page} / {totalPages}
          </span>
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="px-3.5 py-1.5 rounded-lg border border-[var(--border-subtle)] text-xs font-semibold disabled:opacity-40 cursor-pointer"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default function TopicDetailPage() {
  return (
    <AppShell>
      <Suspense
        fallback={
          <div className="py-16 text-center text-sm text-[var(--text-muted)]">
            Loading topic...
          </div>
        }
      >
        <TopicDetailContent />
      </Suspense>
    </AppShell>
  );
}
