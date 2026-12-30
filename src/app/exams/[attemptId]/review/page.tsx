"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  Loader2,
  MinusCircle,
  Save,
  XCircle,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import type { AttemptScoreSummary } from "@/lib/scoring";

interface ReviewQuestion {
  id: string;
  language: "bn" | "en" | "mixed";
  stem: { markdown: string; code?: string | null };
  options: { key: "A" | "B" | "C" | "D"; markdown: string }[];
  subjectSlug: string;
  examTags: { raw: string }[];
  selectedKey: "A" | "B" | "C" | "D" | null;
  correctKey: "A" | "B" | "C" | "D";
  flagged: boolean;
  bookmarked: boolean;
  personalNote: string;
  explanation?: { markdown: string };
}

export default function ExamReviewPage() {
  const params = useParams<{ attemptId: string }>();
  const router = useRouter();
  const attemptId = params.attemptId;

  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState<AttemptScoreSummary | null>(null);
  const [questions, setQuestions] = useState<ReviewQuestion[]>([]);
  const [filter, setFilter] = useState<"all" | "wrong" | "skipped" | "flagged">("all");
  const [loading, setLoading] = useState(true);
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  useEffect(() => {
    fetch(`/api/attempts/${attemptId}`)
      .then((res) => {
        if (res.status === 401) {
          router.replace("/login");
          return null;
        }
        return res.json();
      })
      .then((data) => {
        if (!data || data.error) return;
        if (data.attempt.status === "in_progress") {
          router.replace(`/exams/${attemptId}`);
          return;
        }
        setTitle(data.attempt.title);
        setSummary(data.attempt.summary);
        setQuestions(data.questions || []);
        const drafts: Record<string, string> = {};
        for (const q of data.questions || []) {
          drafts[q.id] = q.personalNote || "";
        }
        setNoteDrafts(drafts);
      })
      .finally(() => setLoading(false));
  }, [attemptId, router]);

  const toggleBookmark = async (qId: string, current: boolean) => {
    setQuestions((prev) =>
      prev.map((q) => (q.id === qId ? { ...q, bookmarked: !current } : q))
    );
    await fetch("/api/progress/bookmark", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ questionId: qId, bookmarked: !current }),
    });
  };

  const saveNote = async (qId: string) => {
    const personalNote = noteDrafts[qId] ?? "";
    const res = await fetch("/api/progress/bookmark", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ questionId: qId, personalNote }),
    });
    if (res.ok) {
      setSavedNotice(qId);
      setTimeout(() => setSavedNotice(null), 1500);
    }
  };

  const filteredQuestions = questions.filter((q) => {
    if (filter === "wrong") return q.selectedKey !== null && q.selectedKey !== q.correctKey;
    if (filter === "skipped") return q.selectedKey === null;
    if (filter === "flagged") return q.flagged;
    return true;
  });

  return (
    <AppShell>
      {loading || !summary ? (
        <div className="flex items-center justify-center py-20 text-[var(--text-muted)] gap-2">
          <Loader2 className="h-5 w-5 animate-spin" /> Loading scorecard...
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between gap-3">
            <Link
              href="/exams"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-main)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Model Tests
            </Link>
            <Link
              href="/mistakes"
              className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
            >
              View Updated Mistake Bank →
            </Link>
          </div>

          {/* Scorecard Banner */}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-md text-xs font-bold ${
                      summary.passed
                        ? "bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300"
                        : "bg-rose-100 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300"
                    }`}
                  >
                    {summary.passed ? "PASSED" : "NEEDS MORE PRACTICE"}
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">
                    Neg: -{summary.negativeMarkPerWrong} per wrong
                  </span>
                </div>
                <h1 className="text-xl font-bold mt-2">{title}</h1>
              </div>

              <div className="text-left sm:text-right">
                <div className="text-3xl font-extrabold font-mono-code text-emerald-700 dark:text-emerald-400">
                  {summary.netScore} / {summary.maxScore}
                </div>
                <div className="text-xs text-[var(--text-muted)]">
                  Score: <strong>{summary.percentage}%</strong> • Accuracy:{" "}
                  <strong>{summary.accuracyPercent}%</strong>
                </div>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-5 border-t border-[var(--border-subtle)]">
              <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 p-3">
                <div className="text-xs text-[var(--text-muted)]">Correct</div>
                <div className="text-lg font-bold font-mono-code text-emerald-700 dark:text-emerald-400">
                  +{summary.correct}
                </div>
              </div>
              <div className="rounded-xl bg-rose-50/70 dark:bg-rose-950/30 p-3">
                <div className="text-xs text-[var(--text-muted)]">Wrong</div>
                <div className="text-lg font-bold font-mono-code text-rose-600 dark:text-rose-400">
                  {summary.wrong} (-{summary.negativePenalty})
                </div>
              </div>
              <div className="rounded-xl bg-[var(--bg-subtle)] p-3">
                <div className="text-xs text-[var(--text-muted)]">Skipped</div>
                <div className="text-lg font-bold font-mono-code">{summary.skipped}</div>
              </div>
              <div className="rounded-xl bg-[var(--bg-subtle)] p-3">
                <div className="text-xs text-[var(--text-muted)]">Attempted</div>
                <div className="text-lg font-bold font-mono-code">
                  {summary.attempted}/{summary.totalQuestions}
                </div>
              </div>
            </div>

            {/* Subject Breakdown */}
            {summary.subjectBreakdown.length > 0 && (
              <div className="mt-5 pt-5 border-t border-[var(--border-subtle)]">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] mb-3">
                  Subject-Wise Breakdown
                </h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b border-[var(--border-subtle)] text-[var(--text-muted)] text-left">
                        <th className="py-2 pr-4">Subject</th>
                        <th className="py-2 px-2">Correct</th>
                        <th className="py-2 px-2">Wrong</th>
                        <th className="py-2 px-2">Skipped</th>
                        <th className="py-2 px-2">Net</th>
                        <th className="py-2 pl-2 text-right">Accuracy</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-subtle)]">
                      {summary.subjectBreakdown.map((sub) => (
                        <tr key={sub.subjectSlug}>
                          <td className="py-2.5 pr-4 font-medium">{sub.subjectName}</td>
                          <td className="py-2.5 px-2 font-mono-code text-emerald-700 dark:text-emerald-400">
                            {sub.correct}
                          </td>
                          <td className="py-2.5 px-2 font-mono-code text-rose-600 dark:text-rose-400">
                            {sub.wrong}
                          </td>
                          <td className="py-2.5 px-2 font-mono-code">{sub.skipped}</td>
                          <td className="py-2.5 px-2 font-mono-code font-semibold">
                            {sub.netScore}
                          </td>
                          <td className="py-2.5 pl-2 text-right font-mono-code">
                            {sub.accuracyPercent}%
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {(
              [
                ["all", `All (${questions.length})`],
                ["wrong", `Wrong Only (${summary.wrong})`],
                ["skipped", `Skipped (${summary.skipped})`],
                ["flagged", `Flagged (${questions.filter((q) => q.flagged).length})`],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  filter === key
                    ? "bg-emerald-700 text-white border-emerald-700"
                    : "border-[var(--border-subtle)] bg-[var(--bg-card)] hover:bg-[var(--bg-subtle)]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Detailed Question Solutions */}
          <div className="space-y-4">
            {filteredQuestions.map((q) => {
              const isCorrect = q.selectedKey === q.correctKey;
              const isSkipped = q.selectedKey === null;
              const originalIndex = questions.findIndex((x) => x.id === q.id);

              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono-code text-xs font-bold px-2 py-0.5 rounded bg-[var(--bg-subtle)]">
                        #{originalIndex + 1}
                      </span>
                      {isSkipped ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-muted)]">
                          <MinusCircle className="h-3.5 w-3.5" /> Skipped
                        </span>
                      ) : isCorrect ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                          <CheckCircle2 className="h-3.5 w-3.5" /> Correct
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 dark:text-rose-400">
                          <XCircle className="h-3.5 w-3.5" /> Wrong (Added to Mistake Bank)
                        </span>
                      )}
                      {q.examTags?.map((t) => (
                        <span
                          key={t.raw}
                          className="text-[11px] px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300"
                        >
                          [{t.raw}]
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleBookmark(q.id, q.bookmarked)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs cursor-pointer ${
                        q.bookmarked
                          ? "bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-700 dark:text-emerald-300"
                          : "border-[var(--border-subtle)]"
                      }`}
                    >
                      <Bookmark className="h-3.5 w-3.5" />
                      {q.bookmarked ? "Bookmarked" : "Bookmark"}
                    </button>
                  </div>

                  <div className="font-semibold text-base">
                    <MarkdownRenderer content={q.stem.markdown} />
                  </div>

                  {q.stem.code && (
                    <pre className="p-3.5 rounded-xl bg-slate-950 text-slate-100 text-xs font-mono-code overflow-x-auto">
                      <code>{q.stem.code}</code>
                    </pre>
                  )}

                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt) => {
                      const right = opt.key === q.correctKey;
                      const pickedWrong = opt.key === q.selectedKey && !right;
                      return (
                        <div
                          key={opt.key}
                          className={`p-3 rounded-xl border text-sm flex items-start gap-2.5 ${
                            right
                              ? "border-emerald-600 bg-emerald-50/80 dark:bg-emerald-950/40"
                              : pickedWrong
                              ? "border-rose-500 bg-rose-50/80 dark:bg-rose-950/40"
                              : "border-[var(--border-subtle)] bg-[var(--bg-page)]"
                          }`}
                        >
                          <span className="font-mono-code font-bold text-xs mt-0.5">
                            {opt.key})
                          </span>
                          <div className="flex-1">
                            <MarkdownRenderer content={opt.markdown} inline />
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {q.explanation?.markdown && (
                    <div className="rounded-xl bg-[var(--bg-subtle)] p-4 text-sm">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-1.5">
                        Explanation / ব্যাখ্যা
                      </div>
                      <MarkdownRenderer content={q.explanation.markdown} />
                    </div>
                  )}

                  {/* Personal Mnemonic Note */}
                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="text"
                      value={noteDrafts[q.id] ?? ""}
                      onChange={(e) =>
                        setNoteDrafts((prev) => ({ ...prev, [q.id]: e.target.value }))
                      }
                      placeholder="Add a personal memory trick / note for this question..."
                      className="flex-1 px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => saveNote(q.id)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] hover:bg-[var(--bg-subtle)] text-xs font-medium cursor-pointer"
                    >
                      <Save className="h-3.5 w-3.5" />
                      {savedNotice === q.id ? "Saved!" : "Save Note"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </AppShell>
  );
}
