"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import {
  BookmarkBorderIcon,
  BookmarkFilledIcon,
  BugReportIcon,
  CategoryIcon,
  SearchIcon,
  SyncIcon,
  VisibilityIcon,
  VisibilityOffIcon,
} from "@/components/Icons";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { EXAM_PATTERNS, EXAM_TRACKS, SOURCE_CATEGORIES } from "@/lib/tracks";

interface SubjectItem {
  slug: string;
  nameEn: string;
  questionCount: number;
}

interface QuestionItem {
  id: string;
  language: "bn" | "en" | "mixed";
  sourceCategory: string;
  examPattern?: string | null;
  stem: { markdown: string; code?: string | null };
  options: { key: "A" | "B" | "C" | "D"; markdown: string }[];
  correctKey: "A" | "B" | "C" | "D";
  explanation?: { markdown: string };
  subjectSlug: string;
  difficulty: string;
  examTags: { raw: string }[];
  bookSource?: { bookTitle?: string; page?: number | null };
}

export default function QuestionBankPage() {
  const [subjects, setSubjects] = useState<SubjectItem[]>([]);
  const [questions, setQuestions] = useState<QuestionItem[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const [subject, setSubject] = useState("all");
  const [track, setTrack] = useState("all");
  const [examPattern, setExamPattern] = useState("all");
  const [sourceCategory, setSourceCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [bookmarkedIds, setBookmarkedIds] = useState<Record<string, boolean>>({});
  const [reportingId, setReportingId] = useState<string | null>(null);
  const [reportText, setReportText] = useState("");
  const [reportedId, setReportedId] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/subjects")
      .then((r) => (r.ok ? r.json() : { subjects: [] }))
      .then((j) => setSubjects(j.subjects || []));
  }, []);

  const loadQuestions = useCallback(async () => {
    setLoading(true);
    try {
      const qs = new URLSearchParams({
        page: String(page),
        limit: "20",
        subject,
        track,
        examPattern,
        sourceCategory,
      });
      if (search.trim()) qs.set("q", search.trim());
      const res = await fetch(`/api/questions?${qs.toString()}`);
      if (res.ok) {
        const json = await res.json();
        setQuestions(json.questions || []);
        setTotal(json.total || 0);
        setTotalPages(json.totalPages || 1);
      }
    } finally {
      setLoading(false);
    }
  }, [examPattern, page, search, sourceCategory, subject, track]);

  useEffect(() => {
    const t = setTimeout(() => void loadQuestions(), 180);
    return () => clearTimeout(t);
  }, [loadQuestions]);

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

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Demo D Soft Tinted Hero Banner */}
        <div className="rounded-xl bg-[#E0F2F1] dark:bg-teal-950/40 text-[#004D40] dark:text-teal-100 border border-[#B2DFDB] dark:border-teal-800 border-t-2 border-t-[#00796B] p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#00695C] dark:text-teal-300">
              Searchable Bilingual MCQ Archive
            </div>
            <h1 className="text-2xl font-bold tracking-tight mt-0.5">Question Bank</h1>
            <p className="text-xs sm:text-sm text-[#00695C] dark:text-teal-200 mt-0.5">
              Browse &amp; study {total} bilingual MCQs with exam tags, code snippets, and explanations.
            </p>
          </div>
          <Link
            href="/topics"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#00796B] text-white text-xs font-bold hover:bg-[#00695C] self-start shrink-0"
          >
            <CategoryIcon sx={{ fontSize: 16 }} />
            Topic-Wise View &amp; Exams
          </Link>
        </div>

        <div className="rounded-xl overflow-hidden bg-[var(--bg-card)] border border-[#CFD8DC] dark:border-slate-700 border-t-2 border-t-[#455A64] shadow-xs">
          <div className="px-4 py-2 bg-[#ECEFF1] dark:bg-slate-800/70 text-[#263238] dark:text-slate-100 border-b border-[#CFD8DC] dark:border-slate-700 text-xs font-bold">
            Filter Questions by Keyword, Subject, Track or Exam Pattern
          </div>
          <div className="p-4 grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div className="relative lg:col-span-2">
            <span className="text-[var(--text-muted)] absolute left-3 top-2">
              <SearchIcon sx={{ fontSize: 18 }} />
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setPage(1);
                setSearch(e.target.value);
              }}
              placeholder="Search Bangla/English text or exam tag..."
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs"
            />
          </div>

          <select
            value={subject}
            onChange={(e) => {
              setPage(1);
              setSubject(e.target.value);
            }}
            className="px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs"
          >
            <option value="all">All Subjects</option>
            {subjects
              .filter((s) => s.questionCount > 0)
              .map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.nameEn} ({s.questionCount})
                </option>
              ))}
          </select>

          <select
            value={track}
            onChange={(e) => {
              setPage(1);
              setTrack(e.target.value);
            }}
            className="px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs"
          >
            <option value="all">All Tracks</option>
            {EXAM_TRACKS.map((t) => (
              <option key={t.slug} value={t.slug}>
                {t.titleEn}
              </option>
            ))}
          </select>

          <select
            value={examPattern}
            onChange={(e) => {
              setPage(1);
              setExamPattern(e.target.value);
            }}
            className="px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs"
          >
            <option value="all">All Patterns</option>
            {EXAM_PATTERNS.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              setPage(1);
              setSourceCategory("all");
            }}
            className={`px-2.5 py-1 rounded-lg text-xs border cursor-pointer ${
              sourceCategory === "all"
                ? "bg-[#00796B] text-white border-[#00796B] font-semibold"
                : "border-[var(--border-subtle)] bg-[var(--bg-card)]"
            }`}
          >
            All Sources
          </button>
          {SOURCE_CATEGORIES.map((sc) => (
            <button
              key={sc.value}
              type="button"
              onClick={() => {
                setPage(1);
                setSourceCategory(sc.value);
              }}
              className={`px-2.5 py-1 rounded-lg text-xs border cursor-pointer ${
                sourceCategory === sc.value
                  ? "bg-[#00796B] text-white border-[#00796B] font-semibold"
                  : "border-[var(--border-subtle)] bg-[var(--bg-card)]"
              }`}
            >
              {sc.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-16 gap-2 text-sm text-[var(--text-muted)]">
            <SyncIcon fontSize="small" className="animate-spin" /> Loading questions...
          </div>
        ) : questions.length === 0 ? (
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-10 text-center text-sm text-[var(--text-muted)]">
            No questions match your filters.
          </div>
        ) : (
          <div className="space-y-4">
            {questions.map((q, i) => {
              const shown = Boolean(revealedIds[q.id]);
              return (
                <div
                  key={q.id}
                  className="rounded-xl bg-[var(--bg-card)] border border-[#B2DFDB] dark:border-teal-900 border-l-4 border-l-[#00796B] p-5 shadow-xs space-y-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5 text-xs">
                      <span className="font-mono-code font-bold px-2 py-0.5 rounded bg-[var(--bg-subtle)]">
                        #{(page - 1) * 20 + i + 1}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[var(--bg-subtle)] text-[var(--text-muted)]">
                        {q.subjectSlug}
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
                      <button
                        type="button"
                        onClick={() => toggleBookmark(q.id)}
                        className={`p-1.5 rounded-lg border cursor-pointer ${
                          bookmarkedIds[q.id]
                            ? "border-[#00796B] bg-[#E0F2F1] dark:bg-teal-950/40 text-[#00695C]"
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
                      <div className="text-xs font-bold uppercase tracking-wider text-[#00695C] dark:text-teal-300 mb-1">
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
    </AppShell>
  );
}
