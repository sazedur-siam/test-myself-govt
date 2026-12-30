"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  Bookmark,
  Eye,
  EyeOff,
  Loader2,
  Search,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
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

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Question Bank</h1>
          <p className="text-sm text-[var(--text-muted)]">
            Search &amp; study {total} bilingual MCQs with book citations, exam tags, and detailed explanations.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div className="relative lg:col-span-2">
            <Search className="h-4 w-4 text-[var(--text-muted)] absolute left-3 top-2.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setPage(1);
                setSearch(e.target.value);
              }}
              placeholder="Search Bangla/English text or exam tag (e.g. BPSC, SQL)..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs"
            />
          </div>

          <select
            value={subject}
            onChange={(e) => {
              setPage(1);
              setSubject(e.target.value);
            }}
            className="px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs"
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
            className="px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs"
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
            className="px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs"
          >
            <option value="all">All Patterns</option>
            {EXAM_PATTERNS.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>
        </div>

        {/* Source category quick chips */}
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              setPage(1);
              setSourceCategory("all");
            }}
            className={`px-2.5 py-1 rounded-lg text-xs border cursor-pointer ${
              sourceCategory === "all"
                ? "bg-emerald-700 text-white border-emerald-700"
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
                  ? "bg-emerald-700 text-white border-emerald-700"
                  : "border-[var(--border-subtle)] bg-[var(--bg-card)]"
              }`}
            >
              {sc.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-16 gap-2 text-[var(--text-muted)]">
            <Loader2 className="h-5 w-5 animate-spin" /> Loading questions...
          </div>
        ) : questions.length === 0 ? (
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-10 text-center text-sm text-[var(--text-muted)]">
            No questions match your filters.
          </div>
        ) : (
          <div className="space-y-4">
            {questions.map((q, i) => {
              const shown = Boolean(revealedIds[q.id]);
              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 space-y-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                      <span className="font-mono-code font-bold px-2 py-0.5 rounded bg-[var(--bg-subtle)]">
                        #{(page - 1) * 20 + i + 1}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[var(--bg-subtle)] text-[var(--text-muted)]">
                        {q.subjectSlug}
                      </span>
                      {q.examTags?.map((t) => (
                        <span
                          key={t.raw}
                          className="px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 font-medium"
                        >
                          [{t.raw}]
                        </span>
                      ))}
                      {q.bookSource?.bookTitle && (
                        <span className="text-[var(--text-muted)]">
                          • {q.bookSource.bookTitle}
                          {q.bookSource.page ? ` p.${q.bookSource.page}` : ""}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => toggleReveal(q.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[var(--border-subtle)] text-xs font-medium hover:bg-[var(--bg-subtle)] cursor-pointer"
                      >
                        {shown ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                        {shown ? "Hide Answer" : "Show Answer"}
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleBookmark(q.id)}
                        className={`p-1.5 rounded-lg border cursor-pointer ${
                          bookmarkedIds[q.id]
                            ? "border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700"
                            : "border-[var(--border-subtle)]"
                        }`}
                        title="Bookmark"
                      >
                        <Bookmark className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="font-semibold text-base">
                    <MarkdownRenderer content={q.stem.markdown} />
                  </div>

                  {q.stem.code && (
                    <pre className="p-3.5 rounded-xl bg-slate-950 text-slate-100 text-xs font-mono-code overflow-x-auto">
                      <code>{q.stem.code}</code>
                    </pre>
                  )}

                  <div className="grid sm:grid-cols-2 gap-2">
                    {q.options.map((o) => {
                      const highlight = shown && o.key === q.correctKey;
                      return (
                        <div
                          key={o.key}
                          className={`px-3 py-2 rounded-xl border text-sm flex items-start gap-2 ${
                            highlight
                              ? "border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 font-semibold"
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
                    <div className="rounded-xl bg-[var(--bg-subtle)] p-4 text-sm">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-1">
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

        {/* Pagination */}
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
