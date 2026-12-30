"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import {
  AddIcon,
  CheckCircleIcon,
  DeleteIcon,
  EditIcon,
  SaveIcon,
  SyncIcon,
  UploadFileIcon,
} from "@/components/Icons";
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
  stem: { markdown: string; code?: string | null };
  options: { key: "A" | "B" | "C" | "D"; markdown: string }[];
  correctKey: "A" | "B" | "C" | "D";
  explanation?: { markdown: string };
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
  const [editingQ, setEditingQ] = useState<{
    id: string;
    stem: string;
    A: string;
    B: string;
    C: string;
    D: string;
    correctKey: "A" | "B" | "C" | "D";
    explanation: string;
    subjectSlug: string;
  } | null>(null);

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
  const [bookTitle, setBookTitle] = useState("");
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
      setMsg("Question saved to MongoDB!");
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

  const openEdit = (q: AdminQuestion) => {
    const map: Record<"A" | "B" | "C" | "D", string> = { A: "", B: "", C: "", D: "" };
    for (const o of q.options || []) map[o.key] = o.markdown;
    setEditingQ({
      id: q.id,
      stem: q.stem.markdown,
      A: map.A,
      B: map.B,
      C: map.C,
      D: map.D,
      correctKey: q.correctKey,
      explanation: q.explanation?.markdown || "",
      subjectSlug: q.subjectSlug,
    });
  };

  const saveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingQ) return;
    setError("");
    const res = await fetch(`/api/questions/${editingQ.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        stem: { markdown: editingQ.stem, hasMath: editingQ.stem.includes("$") },
        options: [
          { key: "A", markdown: editingQ.A },
          { key: "B", markdown: editingQ.B },
          { key: "C", markdown: editingQ.C },
          { key: "D", markdown: editingQ.D },
        ],
        correctKey: editingQ.correctKey,
        explanation: { markdown: editingQ.explanation },
        subjectSlug: editingQ.subjectSlug,
        reviewStatus: "verified",
      }),
    });
    if (res.ok) {
      setEditingQ(null);
      setMsg("Question updated and verified!");
      void loadData();
    } else {
      const j = await res.json();
      setError(j.error || "Update failed");
    }
  };

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Demo D Soft Blue Grey Hero Banner */}
        <div className="rounded-xl bg-[#ECEFF1] dark:bg-slate-800/70 text-[#263238] dark:text-slate-100 border border-[#CFD8DC] dark:border-slate-700 border-t-4 border-t-[#455A64] p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#455A64] dark:text-slate-300">
              Admin Authoring &amp; Verification
            </div>
            <h1 className="text-2xl font-bold tracking-tight mt-0.5">Question Studio</h1>
            <p className="text-xs sm:text-sm text-[#455A64] dark:text-slate-300 mt-0.5">
              Add Bangla/English/KaTeX questions or verify imported question sets.
            </p>
          </div>
          <Link
            href="/admin/import"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#00796B] text-white text-xs font-bold hover:bg-[#00695C] self-start shrink-0"
          >
            <UploadFileIcon sx={{ fontSize: 16 }} /> Bulk JSON Importer
          </Link>
        </div>

        <form
          onSubmit={handleCreate}
          className="rounded-xl overflow-hidden bg-[var(--bg-card)] border border-[#B2DFDB] dark:border-teal-800 border-t-4 border-t-[#00796B] shadow-xs"
        >
          <div className="px-6 py-3 bg-[#E0F2F1] dark:bg-teal-950/50 text-[#004D40] dark:text-teal-100 border-b border-[#B2DFDB] dark:border-teal-900 font-bold text-sm flex items-center gap-1.5">
            <AddIcon sx={{ fontSize: 18 }} /> Add New Question
          </div>
          <div className="p-6 space-y-4">

          {error && (
            <div className="rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 px-3 py-2 text-xs text-red-700 dark:text-red-300">
              {error}
            </div>
          )}
          {msg && (
            <div className="rounded-lg bg-green-50 dark:bg-green-950/40 border border-green-200 px-3 py-2 text-xs text-green-700 dark:text-green-300">
              {msg}
            </div>
          )}

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <select
              value={subjectSlug}
              onChange={(e) => setSubjectSlug(e.target.value)}
              className="px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs"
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
              className="px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs"
            >
              <option value="mixed">Mixed (Bangla + English)</option>
              <option value="en">English</option>
              <option value="bn">Bangla (ক/খ/গ/ঘ)</option>
            </select>

            <select
              value={sourceCategory}
              onChange={(e) => setSourceCategory(e.target.value)}
              className="px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs"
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
              className="px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs"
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
            className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm font-bangla"
          />

          <textarea
            rows={2}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Optional code snippet (C / Java / SQL / Linux)"
            className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs font-mono-code"
          />

          <div className="grid sm:grid-cols-2 gap-3">
            <input
              required
              value={optA}
              onChange={(e) => setOptA(e.target.value)}
              placeholder="Option A"
              className="px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm"
            />
            <input
              required
              value={optB}
              onChange={(e) => setOptB(e.target.value)}
              placeholder="Option B"
              className="px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm"
            />
            <input
              required
              value={optC}
              onChange={(e) => setOptC(e.target.value)}
              placeholder="Option C"
              className="px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm"
            />
            <input
              required
              value={optD}
              onChange={(e) => setOptD(e.target.value)}
              placeholder="Option D"
              className="px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm"
            />
          </div>

          <div className="grid sm:grid-cols-4 gap-3">
            <select
              value={correctKey}
              onChange={(e) => setCorrectKey(e.target.value as "A" | "B" | "C" | "D")}
              className="px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs font-bold"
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
              className="px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs"
            />
            <input
              value={bookTitle}
              onChange={(e) => setBookTitle(e.target.value)}
              placeholder="Source / Reference (optional)"
              className="px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs"
            />
            <input
              type="number"
              value={bookPage}
              onChange={(e) => setBookPage(e.target.value)}
              placeholder="Ref Page # (optional)"
              className="px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs font-mono-code"
            />
          </div>

          <textarea
            rows={3}
            value={explanationMd}
            onChange={(e) => setExplanationMd(e.target.value)}
            placeholder="Explanation / Note (supports Markdown tables, lists, Bangla & KaTeX)"
            className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm font-bangla"
          />

          {(stemMd || explanationMd) && (
            <div className="rounded-lg border border-dashed border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4 text-sm space-y-2">
              <div className="text-[11px] font-bold uppercase text-[var(--text-muted)]">
                Live Preview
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
                      ? "bg-[#00796B] text-white border-[#00796B] font-semibold"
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
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-[#00796B] text-white text-xs font-semibold hover:bg-[#00695C] disabled:opacity-60 cursor-pointer"
            >
              {saving && <SyncIcon sx={{ fontSize: 15 }} className="animate-spin" />}
              Save Question
            </button>
          </div>
          </div>
        </form>

        <div className="rounded-xl overflow-hidden bg-[var(--bg-card)] border border-[#CFD8DC] dark:border-slate-700 border-t-4 border-t-[#455A64] shadow-xs">
          <div className="px-5 py-3 bg-[#ECEFF1] dark:bg-slate-800/70 text-[#263238] dark:text-slate-100 border-b border-[#CFD8DC] dark:border-slate-700 flex items-center justify-between">
            <h2 className="font-bold text-sm">Question Management Queue</h2>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setReviewFilter("all")}
                className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer border ${
                  reviewFilter === "all"
                    ? "bg-[#455A64] text-white border-[#455A64]"
                    : "bg-white dark:bg-slate-900 text-[#37474F] dark:text-slate-200 border-[#CFD8DC]"
                }`}
              >
                Latest
              </button>
              <button
                type="button"
                onClick={() => setReviewFilter("needs_review")}
                className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer border ${
                  reviewFilter === "needs_review"
                    ? "bg-[#FEF3C7] text-[#92400E] border-[#F59E0B]"
                    : "bg-white dark:bg-slate-900 text-[#37474F] dark:text-slate-200 border-[#CFD8DC]"
                }`}
              >
                Needs Review
              </button>
            </div>
          </div>
          <div className="p-5">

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
                            : "text-green-700 dark:text-green-400"
                        }
                      >
                        {q.reviewStatus}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => openEdit(q)}
                      className="p-1.5 rounded-lg border border-[var(--border-subtle)] text-[#00796B] hover:bg-[#E0F2F1] cursor-pointer"
                      title="Edit Question"
                    >
                      <EditIcon sx={{ fontSize: 18 }} />
                    </button>
                    {q.reviewStatus === "needs_review" && (
                      <button
                        type="button"
                        onClick={() => verifyQuestion(q.id)}
                        className="p-1.5 rounded-lg border border-green-500 text-green-700 hover:bg-green-50 cursor-pointer"
                        title="Mark Verified"
                      >
                        <CheckCircleIcon sx={{ fontSize: 18 }} />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => deleteQuestion(q.id)}
                      className="p-1.5 rounded-lg border border-[var(--border-subtle)] text-red-600 hover:bg-red-50 cursor-pointer"
                      title="Delete Question"
                    >
                      <DeleteIcon sx={{ fontSize: 18 }} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
          </div>
        </div>
      </div>

      {/* Inline Edit Question Modal */}
      {editingQ && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4 overflow-y-auto">
          <form
            onSubmit={saveEdit}
            className="m-card w-full max-w-2xl rounded-xl border-t-4 border-t-[#00796B] p-6 space-y-4 my-8"
          >
            <h2 className="font-bold text-base">Edit &amp; Fix Question</h2>
            <textarea
              required
              rows={2}
              value={editingQ.stem}
              onChange={(e) => setEditingQ((p) => (p ? { ...p, stem: e.target.value } : p))}
              className="w-full px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm font-bangla"
            />
            <div className="grid sm:grid-cols-2 gap-2.5">
              {(["A", "B", "C", "D"] as const).map((k) => (
                <input
                  key={k}
                  required
                  value={editingQ[k]}
                  onChange={(e) =>
                    setEditingQ((p) => (p ? { ...p, [k]: e.target.value } : p))
                  }
                  placeholder={`Option ${k}`}
                  className="px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm"
                />
              ))}
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <select
                value={editingQ.correctKey}
                onChange={(e) =>
                  setEditingQ((p) =>
                    p ? { ...p, correctKey: e.target.value as "A" | "B" | "C" | "D" } : p
                  )
                }
                className="px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs font-bold"
              >
                <option value="A">Correct Key: A</option>
                <option value="B">Correct Key: B</option>
                <option value="C">Correct Key: C</option>
                <option value="D">Correct Key: D</option>
              </select>
              <select
                value={editingQ.subjectSlug}
                onChange={(e) =>
                  setEditingQ((p) => (p ? { ...p, subjectSlug: e.target.value } : p))
                }
                className="px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs"
              >
                {subjects.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.nameEn}
                  </option>
                ))}
              </select>
            </div>
            <textarea
              rows={3}
              value={editingQ.explanation}
              onChange={(e) =>
                setEditingQ((p) => (p ? { ...p, explanation: e.target.value } : p))
              }
              placeholder="Explanation / Note (Markdown & KaTeX supported)"
              className="w-full px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm font-bangla"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingQ(null)}
                className="px-4 py-2 rounded-lg border border-[var(--border-subtle)] text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-[#00796B] text-white text-xs font-semibold hover:bg-[#00695C] cursor-pointer"
              >
                <SaveIcon sx={{ fontSize: 16 }} /> Save Changes
              </button>
            </div>
          </form>
        </div>
      )}
    </AppShell>
  );
}
