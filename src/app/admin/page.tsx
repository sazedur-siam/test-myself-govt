"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2, Plus, Trash2, Upload } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import {
  EXAM_PATTERNS,
  EXAM_TRACKS,
  SOURCE_CATEGORIES,
  type TrackSlug,
} from "@/lib/tracks";

interface SubjectItem {
  slug: string;
  nameEn: string;
}

interface AdminQuestion {
  id: string;
  stem: { markdown: string };
  correctKey: string;
  subjectSlug: string;
  reviewStatus: "verified" | "needs_review";
  examTags: { raw: string }[];
}

export default function AdminStudioPage() {
  const [subjects, setSubjects] = useState<SubjectItem[]>([]);
  const [questions, setQuestions] = useState<AdminQuestion[]>([]);
  const [reviewFilter, setReviewFilter] = useState<"all" | "needs_review">("all");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  // New question form
  const [stemMd, setStemMd] = useState("");
  const [code, setCode] = useState("");
  const [optA, setOptA] = useState("");
  const [optB, setOptB] = useState("");
  const [optC, setOptC] = useState("");
  const [optD, setOptD] = useState("");
  const [correctKey, setCorrectKey] = useState<"A" | "B" | "C" | "D">("A");
  const [explanationMd, setExplanationMd] = useState("");
  const [subjectSlug, setSubjectSlug] = useState("computer-fundamentals");
  const [language, setLanguage] = useState<"bn" | "en" | "mixed">("mixed");
  const [sourceCategory, setSourceCategory] = useState("previous_year");
  const [examPattern, setExamPattern] = useState("bcs_bpsc");
  const [examTagRaw, setExamTagRaw] = useState("");
  const [bookTitle, setBookTitle] = useState("COMPACT IT Preliminary (2026)");
  const [bookPage, setBookPage] = useState("");
  const [tracks, setTracks] = useState<TrackSlug[]>([
    "technical-ict-8-10",
    "computer-ops-11-16",
  ]);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [sRes, qRes] = await Promise.all([
        fetch("/api/subjects"),
        fetch(`/api/questions?limit=30&reviewStatus=${reviewFilter}`),
      ]);
      if (sRes.ok) {
        const sj = await sRes.json();
        setSubjects(sj.subjects || []);
      }
      if (qRes.ok) {
        const qj = await qRes.json();
        setQuestions(qj.questions || []);
      }
    } finally {
      setLoading(false);
    }
  }, [reviewFilter]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const toggleTrack = (slug: TrackSlug) => {
    setTracks((prev) =>
      prev.includes(slug)
        ? prev.length > 1
          ? prev.filter((x) => x !== slug)
          : prev
        : [...prev, slug]
    );
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMsg("");
    setSaving(true);
    try {
      const payload = {
        language,
        sourceCategory,
        examPattern: examPattern === "none" ? null : examPattern,
        stem: {
          markdown: stemMd,
          code: code.trim() || null,
          hasMath: stemMd.includes("$") || explanationMd.includes("$"),
        },
        options: [
          { key: "A", markdown: optA },
          { key: "B", markdown: optB },
          { key: "C", markdown: optC },
          { key: "D", markdown: optD },
        ],
        correctKey,
        explanation: { markdown: explanationMd },
        subjectSlug,
        topicSlugs: [],
        applicableTracks: tracks,
        difficulty: "medium",
        examTags: examTagRaw.trim()
          ? [{ org: examTagRaw.trim(), raw: examTagRaw.trim() }]
          : [],
        bookSource: {
          bookTitle: bookTitle.trim(),
          page: bookPage ? Number(bookPage) : null,
        },
      };

      const res = await fetch("/api/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Could not create question");
        return;
      }
      setMsg("Question added to MongoDB!");
      setStemMd("");
      setCode("");
      setOptA("");
      setOptB("");
      setOptC("");
      setOptD("");
      setExplanationMd("");
      setExamTagRaw("");
      void loadData();
    } finally {
      setSaving(false);
    }
  };

  const verifyQuestion = async (id: string) => {
    await fetch(`/api/questions/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reviewStatus: "verified" }),
    });
    void loadData();
  };

  const deleteQuestion = async (id: string) => {
    await fetch(`/api/questions/${id}`, { method: "DELETE" });
    void loadData();
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Admin Question Studio</h1>
            <p className="text-sm text-[var(--text-muted)]">
              Add individual Bangla/English/KaTeX/Table questions or review imported book scans.
            </p>
          </div>
          <Link
            href="/admin/import"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 self-start"
          >
            <Upload className="h-4 w-4" /> Bulk JSON Importer
          </Link>
        </div>

        {/* Create Question Form */}
        <form
          onSubmit={handleCreate}
          className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 space-y-4"
        >
          <div className="font-bold text-sm flex items-center gap-2">
            <Plus className="h-4 w-4 text-emerald-700" /> Add New Question
          </div>

          {error && (
            <div className="rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 px-3 py-2 text-xs text-rose-700 dark:text-rose-300">
              {error}
            </div>
          )}
          {msg && (
            <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 px-3 py-2 text-xs text-emerald-700 dark:text-emerald-300">
              {msg}
            </div>
          )}

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <select
              value={subjectSlug}
              onChange={(e) => setSubjectSlug(e.target.value)}
              className="px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs"
            >
              {subjects.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.nameEn}
                </option>
              ))}
            </select>

            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as "bn" | "en" | "mixed")}
              className="px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs"
            >
              <option value="mixed">Mixed (Bangla + English)</option>
              <option value="en">English</option>
              <option value="bn">Bangla (ক/খ/গ/ঘ)</option>
            </select>

            <select
              value={sourceCategory}
              onChange={(e) => setSourceCategory(e.target.value)}
              className="px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs"
            >
              {SOURCE_CATEGORIES.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>

            <select
              value={examPattern}
              onChange={(e) => setExamPattern(e.target.value)}
              className="px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs"
            >
              <option value="none">No Specific Pattern</option>
              {EXAM_PATTERNS.map((p) => (
                <option key={p.value} value={p.value}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>

          <textarea
            required
            rows={2}
            value={stemMd}
            onChange={(e) => setStemMd(e.target.value)}
            placeholder="Question text (supports Markdown & KaTeX math like $2^{30}$)"
            className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm font-bangla"
          />

          <textarea
            rows={2}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Optional code snippet (C / Java / SQL / Linux command)"
            className="w-full px-3.5 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs font-mono-code"
          />

          <div className="grid sm:grid-cols-2 gap-3">
            <input
              required
              value={optA}
              onChange={(e) => setOptA(e.target.value)}
              placeholder="Option A"
              className="px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm"
            />
            <input
              required
              value={optB}
              onChange={(e) => setOptB(e.target.value)}
              placeholder="Option B"
              className="px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm"
            />
            <input
              required
              value={optC}
              onChange={(e) => setOptC(e.target.value)}
              placeholder="Option C"
              className="px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm"
            />
            <input
              required
              value={optD}
              onChange={(e) => setOptD(e.target.value)}
              placeholder="Option D"
              className="px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm"
            />
          </div>

          <div className="grid sm:grid-cols-4 gap-3">
            <select
              value={correctKey}
              onChange={(e) =>
                setCorrectKey(e.target.value as "A" | "B" | "C" | "D")
              }
              className="px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs font-bold"
            >
              <option value="A">Correct Answer: A</option>
              <option value="B">Correct Answer: B</option>
              <option value="C">Correct Answer: C</option>
              <option value="D">Correct Answer: D</option>
            </select>
            <input
              value={examTagRaw}
              onChange={(e) => setExamTagRaw(e.target.value)}
              placeholder="Exam Tag (e.g. BPSC AP 2024)"
              className="px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs"
            />
            <input
              value={bookTitle}
              onChange={(e) => setBookTitle(e.target.value)}
              placeholder="Book Title"
              className="px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs"
            />
            <input
              type="number"
              value={bookPage}
              onChange={(e) => setBookPage(e.target.value)}
              placeholder="Book Page #"
              className="px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs font-mono-code"
            />
          </div>

          <textarea
            rows={3}
            value={explanationMd}
            onChange={(e) => setExplanationMd(e.target.value)}
            placeholder="Explanation / Note (supports GFM Markdown tables, bullet lists, Bangla & KaTeX math)"
            className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm font-bangla"
          />

          {/* Live Preview */}
          {(stemMd || explanationMd) && (
            <div className="rounded-xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-subtle)]/50 p-4 text-sm space-y-2">
              <div className="text-[11px] font-bold uppercase text-[var(--text-muted)]">
                Live Markdown + KaTeX Preview
              </div>
              {stemMd && <MarkdownRenderer content={stemMd} />}
              {explanationMd && (
                <div className="pt-2 border-t border-[var(--border-subtle)]">
                  <MarkdownRenderer content={explanationMd} />
                </div>
              )}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {EXAM_TRACKS.map((t) => (
                <button
                  key={t.slug}
                  type="button"
                  onClick={() => toggleTrack(t.slug)}
                  className={`px-2.5 py-1 rounded-lg text-xs border cursor-pointer ${
                    tracks.includes(t.slug)
                      ? "bg-emerald-700 text-white border-emerald-700"
                      : "border-[var(--border-subtle)]"
                  }`}
                >
                  {t.titleEn}
                </button>
              ))}
            </div>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 disabled:opacity-60 cursor-pointer"
            >
              {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              Save Question
            </button>
          </div>
        </form>

        {/* Recent / Needs Review List */}
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-sm">Question Management Queue</h2>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setReviewFilter("all")}
                className={`px-3 py-1 rounded-lg text-xs border cursor-pointer ${
                  reviewFilter === "all"
                    ? "bg-emerald-700 text-white border-emerald-700"
                    : "border-[var(--border-subtle)]"
                }`}
              >
                Latest
              </button>
              <button
                type="button"
                onClick={() => setReviewFilter("needs_review")}
                className={`px-3 py-1 rounded-lg text-xs border cursor-pointer ${
                  reviewFilter === "needs_review"
                    ? "bg-amber-600 text-white border-amber-600"
                    : "border-[var(--border-subtle)]"
                }`}
              >
                Needs Review
              </button>
            </div>
          </div>

          {loading ? (
            <div className="py-8 text-center text-xs text-[var(--text-muted)]">
              Loading questions...
            </div>
          ) : (
            <div className="divide-y divide-[var(--border-subtle)]">
              {questions.map((q) => (
                <div
                  key={q.id}
                  className="py-3 flex items-start justify-between gap-4 text-sm"
                >
                  <div className="min-w-0">
                    <div className="font-medium truncate font-bangla">
                      {q.stem.markdown}
                    </div>
                    <div className="text-xs text-[var(--text-muted)] mt-0.5">
                      {q.subjectSlug} • Ans: <strong>{q.correctKey}</strong> •{" "}
                      <span
                        className={
                          q.reviewStatus === "needs_review"
                            ? "text-amber-600 font-semibold"
                            : "text-emerald-700 dark:text-emerald-400"
                        }
                      >
                        {q.reviewStatus}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {q.reviewStatus === "needs_review" && (
                      <button
                        type="button"
                        onClick={() => verifyQuestion(q.id)}
                        className="p-1.5 rounded-lg border border-emerald-500 text-emerald-700 hover:bg-emerald-50 cursor-pointer"
                        title="Mark Verified"
                      >
                        <CheckCircle2 className="h-4 w-4" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => deleteQuestion(q.id)}
                      className="p-1.5 rounded-lg border border-[var(--border-subtle)] text-rose-600 hover:bg-rose-50 cursor-pointer"
                      title="Delete Question"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
