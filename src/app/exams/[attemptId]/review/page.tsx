"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import {
  ArrowBackIcon,
  BookmarkBorderIcon,
  BookmarkFilledIcon,
  BugReportIcon,
  CancelIcon,
  CheckCircleIcon,
  RemoveCircleIcon,
  SaveIcon,
  SyncIcon,
} from "@/components/Icons";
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
  const [reportingId, setReportingId] = useState<string | null>(null);
  const [reportType, setReportType] = useState<"wrong_answer" | "typo" | "unclear_explanation">("wrong_answer");
  const [reportDesc, setReportDesc] = useState("");
  const [reportSuggested, setReportSuggested] = useState<"" | "A" | "B" | "C" | "D">("");
  const [reportedNotice, setReportedNotice] = useState<string | null>(null);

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

  const submitReport = async (qId: string) => {
    if (!reportDesc.trim()) return;
    const res = await fetch("/api/reports", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        questionId: qId,
        issueType: reportType,
        description: reportDesc,
        suggestedCorrectKey: reportSuggested || null,
      }),
    });
    if (res.ok) {
      setReportingId(null);
      setReportDesc("");
      setReportSuggested("");
      setReportedNotice(qId);
      setTimeout(() => setReportedNotice(null), 2500);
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
        <div className="flex items-center justify-center py-20 text-[var(--text-muted)] gap-2 text-sm">
          <SyncIcon fontSize="small" className="animate-spin" /> Loading scorecard...
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between gap-3">
            <Link
              href="/exams"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-main)]"
            >
              <ArrowBackIcon sx={{ fontSize: 16 }} /> Back to Model Tests
            </Link>
            <Link
              href="/mistakes"
              className="text-xs font-semibold text-[#00796B] dark:text-teal-300 hover:underline"
            >
              View Mistake Bank →
            </Link>
          </div>

          <div
            className={`rounded-xl overflow-hidden bg-[var(--bg-card)] border border-t-2 ${
              summary.passed
                ? "border-[#C8E6C9] border-t-[#2E7D32] dark:border-emerald-800"
                : "border-rose-200 border-t-[#C62828] dark:border-rose-900"
            } shadow-xs`}
          >
            <div
              className={`px-6 py-4 border-b flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${
                summary.passed
                  ? "bg-[#E8F5E9] dark:bg-emerald-950/50 text-[#1B5E20] dark:text-emerald-100 border-[#C8E6C9] dark:border-emerald-900"
                  : "bg-[#FFEBEE] dark:bg-rose-950/50 text-[#B71C1C] dark:text-rose-100 border-rose-200 dark:border-rose-900"
              }`}
            >
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className={`px-2.5 py-0.5 rounded text-xs font-extrabold text-white ${
                      summary.passed ? "bg-[#2E7D32]" : "bg-[#C62828]"
                    }`}
                  >
                    {summary.passed ? "PASSED" : "NEEDS MORE PRACTICE"}
                  </span>
                  <span className="text-xs font-semibold opacity-85">
                    Neg: -{summary.negativeMarkPerWrong} per wrong • Pass: 50% ({Math.round(summary.maxScore * 0.5 * 100) / 100}/{summary.maxScore})
                  </span>
                </div>
                <h1 className="text-xl font-bold mt-2">{title}</h1>
              </div>

              <div className="text-left sm:text-right">
                <div className="text-3xl font-bold font-mono-code">
                  {summary.netScore} / {summary.maxScore}
                </div>
                <div className="text-xs opacity-90">
                  Score: <strong>{summary.percentage}%</strong> • Accuracy:{" "}
                  <strong>{summary.accuracyPercent}%</strong>
                </div>
              </div>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-lg border border-[#C8E6C9] dark:border-emerald-800 bg-[#E8F5E9]/70 dark:bg-emerald-950/30 p-3">
                  <div className="text-xs font-semibold text-[#1B5E20] dark:text-emerald-300">Correct</div>
                  <div className="text-lg font-bold font-mono-code text-[#2E7D32] dark:text-emerald-400">
                    +{summary.correct}
                  </div>
                </div>
                <div className="rounded-lg border border-rose-200 dark:border-rose-900 bg-[#FFEBEE]/70 dark:bg-rose-950/30 p-3">
                  <div className="text-xs font-semibold text-[#B71C1C] dark:text-rose-300">Wrong</div>
                  <div className="text-lg font-bold font-mono-code text-[#C62828] dark:text-rose-400">
                    {summary.wrong} (-{summary.negativePenalty})
                  </div>
                </div>
                <div className="rounded-lg border border-[#CFD8DC] dark:border-slate-700 bg-[#ECEFF1]/60 dark:bg-slate-800/40 p-3">
                  <div className="text-xs font-semibold text-[var(--text-muted)]">Skipped</div>
                  <div className="text-lg font-bold font-mono-code">{summary.skipped}</div>
                </div>
                <div className="rounded-lg border border-[#B2DFDB] dark:border-teal-800 bg-[#E0F2F1]/70 dark:bg-teal-950/30 p-3">
                  <div className="text-xs font-semibold text-[#004D40] dark:text-teal-300">Attempted</div>
                  <div className="text-lg font-bold font-mono-code text-[#00695C] dark:text-teal-300">
                    {summary.attempted}/{summary.totalQuestions}
                  </div>
                </div>
              </div>

              {summary.subjectBreakdown.length > 0 && (
                <div className="mt-5 pt-5 border-t border-[var(--border-subtle)]">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] mb-3">
                    Subject Breakdown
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
                            <td className="py-2.5 px-2 font-mono-code text-emerald-700 dark:text-emerald-400 font-bold">
                              {sub.correct}
                            </td>
                            <td className="py-2.5 px-2 font-mono-code text-rose-600 dark:text-rose-400 font-bold">
                              {sub.wrong}
                            </td>
                            <td className="py-2.5 px-2 font-mono-code">{sub.skipped}</td>
                            <td className="py-2.5 px-2 font-mono-code font-semibold">
                              {sub.netScore}
                            </td>
                            <td className="py-2.5 pl-2 text-right font-mono-code font-bold">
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
          </div>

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
                    ? "bg-[#00796B] text-white border-[#00796B]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-card)] hover:bg-[var(--bg-subtle)]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {filteredQuestions.map((q) => {
              const isCorrect = q.selectedKey === q.correctKey;
              const isSkipped = q.selectedKey === null;
              const originalIndex = questions.findIndex((x) => x.id === q.id);

              return (
                <div
                  key={q.id}
                  className={`rounded-xl bg-[var(--bg-card)] border border-l-4 shadow-xs ${
                    isSkipped
                      ? "border-[#CFD8DC] dark:border-slate-700 border-l-[#78909C]"
                      : isCorrect
                      ? "border-[#C8E6C9] dark:border-emerald-900 border-l-[#2E7D32]"
                      : "border-rose-200 dark:border-rose-900 border-l-[#C62828]"
                  } p-5 space-y-4`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono-code text-xs font-bold px-2 py-0.5 rounded bg-[var(--bg-subtle)]">
                        #{originalIndex + 1}
                      </span>
                      {isSkipped ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-muted)]">
                          <RemoveCircleIcon sx={{ fontSize: 16 }} /> Skipped
                        </span>
                      ) : isCorrect ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-green-700 dark:text-green-400">
                          <CheckCircleIcon sx={{ fontSize: 16 }} /> Correct
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 dark:text-red-400">
                          <CancelIcon sx={{ fontSize: 16 }} /> Wrong (Added to Mistake Bank)
                        </span>
                      )}
                      {q.examTags?.map((t) => (
                        <span
                          key={t.raw}
                          className="text-xs px-2 py-0.5 rounded bg-[var(--bg-subtle)] text-[var(--text-muted)]"
                        >
                          [{t.raw}]
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setReportingId((prev) => (prev === q.id ? null : q.id))
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[var(--border-subtle)] text-xs text-amber-700 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/40 cursor-pointer"
                      >
                        <BugReportIcon sx={{ fontSize: 15 }} />
                        {reportedNotice === q.id ? "Reported!" : "Report Wrong"}
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleBookmark(q.id, q.bookmarked)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs cursor-pointer ${
                          q.bookmarked
                            ? "bg-[#E0F2F1] dark:bg-teal-950/50 border-[#00796B] text-[#00695C] dark:text-teal-300"
                            : "border-[var(--border-subtle)]"
                        }`}
                      >
                        {q.bookmarked ? (
                          <BookmarkFilledIcon sx={{ fontSize: 15 }} />
                        ) : (
                          <BookmarkBorderIcon sx={{ fontSize: 15 }} />
                        )}
                        {q.bookmarked ? "Bookmarked" : "Bookmark"}
                      </button>
                    </div>
                  </div>

                  {reportingId === q.id && (
                    <div className="rounded-lg border border-amber-300 bg-amber-50/70 dark:bg-amber-950/30 p-3.5 space-y-2.5">
                      <div className="text-xs font-bold text-amber-900 dark:text-amber-300">
                        Report Wrong Answer / Typo to Super Admin
                      </div>
                      <div className="grid sm:grid-cols-2 gap-2">
                        <select
                          value={reportType}
                          onChange={(e) =>
                            setReportType(
                              e.target.value as "wrong_answer" | "typo" | "unclear_explanation"
                            )
                          }
                          className="px-2.5 py-1.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-card)] text-xs"
                        >
                          <option value="wrong_answer">Wrong Correct Answer</option>
                          <option value="typo">Typo / Formatting Error</option>
                          <option value="unclear_explanation">Unclear Explanation</option>
                        </select>
                        <select
                          value={reportSuggested}
                          onChange={(e) =>
                            setReportSuggested(e.target.value as "" | "A" | "B" | "C" | "D")
                          }
                          className="px-2.5 py-1.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-card)] text-xs"
                        >
                          <option value="">Suggested Answer (optional)</option>
                          <option value="A">Option A</option>
                          <option value="B">Option B</option>
                          <option value="C">Option C</option>
                          <option value="D">Option D</option>
                        </select>
                      </div>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={reportDesc}
                          onChange={(e) => setReportDesc(e.target.value)}
                          placeholder="Briefly explain what is wrong..."
                          className="flex-1 px-2.5 py-1.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-card)] text-xs"
                        />
                        <button
                          type="button"
                          onClick={() => submitReport(q.id)}
                          className="px-3.5 py-1.5 rounded bg-amber-600 text-white text-xs font-semibold hover:bg-amber-700 cursor-pointer"
                        >
                          Send
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="font-semibold text-base">
                    <MarkdownRenderer content={q.stem.markdown} />
                  </div>

                  {q.stem.code && (
                    <pre className="p-3.5 rounded-lg bg-slate-900 text-slate-100 text-xs font-mono-code overflow-x-auto">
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
                          className={`p-3 rounded-lg border text-sm flex items-start gap-2.5 ${
                            right
                              ? "border-green-600 bg-green-50 dark:bg-green-950/40"
                              : pickedWrong
                              ? "border-red-500 bg-red-50 dark:bg-red-950/40"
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
                    <div className="rounded-lg bg-[var(--bg-subtle)] p-4 text-sm">
                      <div className="text-xs font-bold uppercase tracking-wider text-[#00695C] dark:text-teal-300 mb-1.5">
                        Explanation / ব্যাখ্যা
                      </div>
                      <MarkdownRenderer content={q.explanation.markdown} />
                    </div>
                  )}

                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="text"
                      value={noteDrafts[q.id] ?? ""}
                      onChange={(e) =>
                        setNoteDrafts((prev) => ({ ...prev, [q.id]: e.target.value }))
                      }
                      placeholder="Add a personal memory note for this question..."
                      className="flex-1 px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => saveNote(q.id)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] hover:bg-[var(--bg-subtle)] text-xs font-medium cursor-pointer"
                    >
                      <SaveIcon sx={{ fontSize: 15 }} />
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
