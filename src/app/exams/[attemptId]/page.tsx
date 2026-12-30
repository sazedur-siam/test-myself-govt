"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  AccessTimeIcon,
  BackspaceIcon,
  BookmarkBorderIcon,
  BookmarkFilledIcon,
  FlagFilledIcon,
  FlagIcon,
  SendIcon,
  SyncIcon,
} from "@/components/Icons";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";

interface ExamQuestion {
  id: string;
  language: "bn" | "en" | "mixed";
  sourceCategory: string;
  stem: {
    markdown: string;
    code?: string | null;
    codeLang?: string | null;
    hasMath?: boolean;
  };
  options: { key: "A" | "B" | "C" | "D"; markdown: string }[];
  subjectSlug: string;
  difficulty: string;
  examTags: { raw: string }[];
  bookSource?: { bookTitle?: string; page?: number | null };
  selectedKey: "A" | "B" | "C" | "D" | null;
  flagged: boolean;
  bookmarked: boolean;
}

interface AttemptMeta {
  id: string;
  title: string;
  mode: "exam" | "practice";
  status: "in_progress" | "submitted" | "expired_auto_submitted";
  durationMinutes: number;
  negativeMarkPerWrong: number;
  startedAt: string;
  expiresAt: string;
  serverNow: string;
}

const BN_LABELS: Record<string, string> = { A: "ক", B: "খ", C: "গ", D: "ঘ" };

function formatTimer(totalSec: number): string {
  const s = Math.max(0, Math.floor(totalSec));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  if (hrs > 0) {
    return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(
      secs
    ).padStart(2, "0")}`;
  }
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export default function ExamHallPage() {
  const params = useParams<{ attemptId: string }>();
  const router = useRouter();
  const attemptId = params.attemptId;

  const [attempt, setAttempt] = useState<AttemptMeta | null>(null);
  const [questions, setQuestions] = useState<ExamQuestion[]>([]);
  const [secondsLeft, setSecondsLeft] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const autoSubmittedRef = useRef(false);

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
        if (!data) return;
        if (data.error) {
          setError(data.error);
          return;
        }
        if (data.attempt.status !== "in_progress") {
          router.replace(`/exams/${attemptId}/review`);
          return;
        }
        setAttempt(data.attempt);
        setQuestions(data.questions);
        const serverNowMs = new Date(data.attempt.serverNow).getTime();
        const expiresMs = new Date(data.attempt.expiresAt).getTime();
        setSecondsLeft(Math.max(0, Math.floor((expiresMs - serverNowMs) / 1000)));
      })
      .finally(() => setLoading(false));
  }, [attemptId, router]);

  const handleSubmit = useCallback(async () => {
    if (submitting) return;
    setSubmitting(true);
    try {
      const res = await fetch(`/api/attempts/${attemptId}/submit`, {
        method: "POST",
      });
      if (res.ok) {
        router.replace(`/exams/${attemptId}/review`);
      } else {
        const json = await res.json();
        setError(json.error || "Submission failed");
        setSubmitting(false);
      }
    } catch {
      setError("Network error while submitting");
      setSubmitting(false);
    }
  }, [attemptId, router, submitting]);

  // Strict countdown timer enforced for BOTH Main Exam and Practice Test
  useEffect(() => {
    if (!attempt || attempt.status !== "in_progress") return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          if (!autoSubmittedRef.current) {
            autoSubmittedRef.current = true;
            void handleSubmit();
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [attempt, handleSubmit]);

  const selectOption = useCallback(
    async (questionId: string, key: "A" | "B" | "C" | "D" | null) => {
      setQuestions((prev) =>
        prev.map((q) => (q.id === questionId ? { ...q, selectedKey: key } : q))
      );

      await fetch(`/api/attempts/${attemptId}/answer`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questionId, selectedKey: key }),
      });
    },
    [attemptId]
  );

  const toggleFlag = useCallback(
    async (questionId: string, currentFlag: boolean) => {
      const nextFlag = !currentFlag;
      setQuestions((prev) =>
        prev.map((q) => (q.id === questionId ? { ...q, flagged: nextFlag } : q))
      );
      await fetch(`/api/attempts/${attemptId}/answer`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questionId, flagged: nextFlag }),
      });
    },
    [attemptId]
  );

  const toggleBookmark = async (questionId: string, currentBm: boolean) => {
    const nextBm = !currentBm;
    setQuestions((prev) =>
      prev.map((q) => (q.id === questionId ? { ...q, bookmarked: nextBm } : q))
    );
    await fetch("/api/progress/bookmark", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ questionId, bookmarked: nextBm }),
    });
  };

  const scrollToQuestion = (idx: number) => {
    const el = document.getElementById(`question-card-${idx}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const jumpNextUnanswered = () => {
    const idx = questions.findIndex((q) => q.selectedKey === null);
    if (idx >= 0) scrollToQuestion(idx);
  };

  const stats = useMemo(() => {
    const answered = questions.filter((q) => q.selectedKey !== null).length;
    const flagged = questions.filter((q) => q.flagged).length;
    return { answered, unanswered: questions.length - answered, flagged };
  }, [questions]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--bg-page)] gap-2 text-sm text-[var(--text-muted)]">
        <SyncIcon fontSize="small" className="animate-spin" /> Preparing full exam paper...
      </div>
    );
  }

  if (error || !attempt || questions.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[var(--bg-page)] p-6 text-center">
        <p className="text-red-600 font-semibold">{error || "Attempt unavailable"}</p>
        <button
          type="button"
          onClick={() => router.push("/exams")}
          className="mt-4 px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold cursor-pointer"
        >
          Back to Model Tests
        </button>
      </div>
    );
  }

  const timerDanger = secondsLeft <= 60;
  const timerWarn = secondsLeft > 60 && secondsLeft <= 300;

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-main)] flex flex-col">
      {/* Sticky Exam Top Bar — Timer Enforced for BOTH Main & Practice */}
      <header className="sticky top-0 z-30 border-b-2 border-blue-600 bg-[var(--bg-card)] px-4 sm:px-6 h-16 flex items-center justify-between gap-3 shadow-xs">
        <div className="min-w-0">
          <div className="text-sm sm:text-base font-bold truncate">{attempt.title}</div>
          <div className="text-xs text-[var(--text-muted)] flex flex-wrap items-center gap-2">
            <span
              className={`px-2 py-0.5 rounded font-semibold text-[11px] ${
                attempt.mode === "exam"
                  ? "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300"
                  : "bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300"
              }`}
            >
              {attempt.mode === "exam" ? "Main Exam" : "Timed Practice"}
            </span>
            <span>Neg: -{attempt.negativeMarkPerWrong}</span>
            <span>•</span>
            <span className="font-mono-code font-semibold text-[var(--text-main)]">
              {stats.answered}/{questions.length} Answered
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <div
            className={`px-3 py-1.5 rounded-lg font-mono-code text-sm font-bold flex items-center gap-1.5 border-2 ${
              timerDanger
                ? "bg-red-50 dark:bg-red-950/60 border-red-500 text-red-700 dark:text-red-300"
                : timerWarn
                ? "bg-amber-50 dark:bg-amber-950/60 border-amber-500 text-amber-800 dark:text-amber-300"
                : "bg-blue-50 dark:bg-blue-950/40 border-blue-300 dark:border-blue-800 text-blue-800 dark:text-blue-200"
            }`}
          >
            <AccessTimeIcon sx={{ fontSize: 17 }} />
            {formatTimer(secondsLeft)}
          </div>

          <button
            type="button"
            onClick={() => setShowConfirm(true)}
            disabled={submitting}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition-colors cursor-pointer"
          >
            <SendIcon sx={{ fontSize: 15 }} />
            Submit
          </button>
        </div>
      </header>

      {/* Main 2-Column Workspace: All Questions Stacked on Left + Sticky Navigator on Right */}
      <div className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 grid lg:grid-cols-[1fr_270px] gap-6 items-start">
        <div className="space-y-5">
          {/* Instruction Info Strip */}
          <div className="m-card rounded-xl p-4 border-l-4 border-l-blue-600 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
            <span>
              All <strong>{questions.length}</strong> questions are shown below. Answers and explanations stay hidden until you click <strong>Submit</strong> (or when the timer reaches 00:00).
            </span>
            {stats.unanswered > 0 && (
              <button
                type="button"
                onClick={jumpNextUnanswered}
                className="font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer shrink-0"
              >
                Jump to unanswered →
              </button>
            )}
          </div>

          {/* All Questions Rendered At Once */}
          {questions.map((q, idx) => {
            const useBanglaOptLabels = q.language === "bn";
            const leftBorder = q.flagged
              ? "border-2 border-amber-300 dark:border-amber-800 border-l-4 border-l-amber-500"
              : q.selectedKey
              ? "border-2 border-blue-300 dark:border-blue-800 border-l-4 border-l-blue-600"
              : "border-2 border-slate-200 dark:border-slate-700 border-l-4 border-l-indigo-500";

            return (
              <article
                key={q.id}
                id={`question-card-${idx}`}
                className={`rounded-xl bg-[var(--bg-card)] ${leftBorder} p-5 sm:p-6 shadow-xs scroll-mt-24`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-[var(--border-subtle)]">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded font-mono-code text-xs font-bold ${
                        q.selectedKey
                          ? "bg-blue-600 text-white"
                          : "bg-slate-200 dark:bg-slate-700 text-[var(--text-main)]"
                      }`}
                    >
                      Q {idx + 1}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 text-xs font-medium">
                      {q.subjectSlug}
                    </span>
                    {q.examTags?.map((tag) => (
                      <span
                        key={tag.raw}
                        className="px-2 py-0.5 rounded bg-[var(--bg-subtle)] text-[var(--text-muted)] text-xs font-medium"
                      >
                        [{tag.raw}]
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5">
                    {q.selectedKey && (
                      <button
                        type="button"
                        onClick={() => selectOption(q.id, null)}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-[var(--border-subtle)] text-xs text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] cursor-pointer"
                        title="Clear selection"
                      >
                        <BackspaceIcon sx={{ fontSize: 14 }} /> Clear
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => toggleFlag(q.id, q.flagged)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md border text-xs font-medium transition-colors cursor-pointer ${
                        q.flagged
                          ? "bg-amber-50 dark:bg-amber-950/50 border-amber-400 text-amber-800 dark:text-amber-300"
                          : "border-[var(--border-subtle)] hover:bg-[var(--bg-subtle)]"
                      }`}
                    >
                      {q.flagged ? (
                        <FlagFilledIcon sx={{ fontSize: 15 }} />
                      ) : (
                        <FlagIcon sx={{ fontSize: 15 }} />
                      )}
                      {q.flagged ? "Flagged" : "Flag"}
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleBookmark(q.id, q.bookmarked)}
                      className={`p-1 rounded-md border transition-colors cursor-pointer ${
                        q.bookmarked
                          ? "bg-blue-50 dark:bg-blue-950/50 border-blue-500 text-blue-600 dark:text-blue-400"
                          : "border-[var(--border-subtle)] hover:bg-[var(--bg-subtle)]"
                      }`}
                      title="Bookmark question"
                    >
                      {q.bookmarked ? (
                        <BookmarkFilledIcon sx={{ fontSize: 17 }} />
                      ) : (
                        <BookmarkBorderIcon sx={{ fontSize: 17 }} />
                      )}
                    </button>
                  </div>
                </div>

                {/* Stem */}
                <div className="mt-4 text-base sm:text-[17px] font-semibold leading-relaxed">
                  <MarkdownRenderer content={q.stem.markdown} />
                </div>

                {q.stem.code && (
                  <pre className="mt-3 p-3.5 rounded-lg bg-slate-900 text-slate-100 text-xs sm:text-sm font-mono-code overflow-x-auto">
                    <code>{q.stem.code}</code>
                  </pre>
                )}

                {/* 4 Options — 2x2 grid on larger screens for crisp full-sheet readability */}
                <div className="mt-4 grid sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt) => {
                    const isSelected = q.selectedKey === opt.key;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => selectOption(q.id, opt.key)}
                        className={`w-full text-left p-3.5 rounded-lg border transition-colors flex items-start gap-3 cursor-pointer ${
                          isSelected
                            ? "border-blue-600 bg-blue-50 dark:bg-blue-950/50 ring-1 ring-blue-600"
                            : "border-[var(--border-subtle)] bg-[var(--bg-page)] hover:border-blue-400"
                        }`}
                      >
                        <span
                          className={`h-6 w-6 rounded shrink-0 flex items-center justify-center text-xs font-bold font-mono-code ${
                            isSelected
                              ? "bg-blue-600 text-white"
                              : "bg-[var(--bg-card)] border border-[var(--border-subtle)]"
                          }`}
                        >
                          {useBanglaOptLabels ? BN_LABELS[opt.key] : opt.key}
                        </span>
                        <div className="flex-1 text-sm sm:text-[15px]">
                          <MarkdownRenderer content={opt.markdown} inline />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </article>
            );
          })}

          {/* End-of-Sheet Submit Bar */}
          <div className="m-card rounded-xl border-t-4 border-t-blue-600 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="font-bold text-base">Finished answering?</div>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                Answered <strong>{stats.answered}</strong> of{" "}
                <strong>{questions.length}</strong> ({stats.unanswered} skipped,{" "}
                {stats.flagged} flagged). Click Submit to view your scorecard and full explanations.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowConfirm(true)}
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 disabled:opacity-60 cursor-pointer shrink-0"
            >
              <SendIcon sx={{ fontSize: 16 }} />
              Submit All Answers
            </button>
          </div>
        </div>

        {/* Sticky Right Column: Full-Sheet Question Navigator */}
        <aside className="rounded-xl bg-[var(--bg-card)] border-2 border-indigo-200 dark:border-indigo-900 border-t-4 border-t-indigo-600 p-5 shadow-xs sticky top-22">
          <div className="flex items-center justify-between mb-3">
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Question Map
            </div>
            <span className="text-xs font-mono-code font-semibold text-blue-700 dark:text-blue-300">
              {stats.answered}/{questions.length}
            </span>
          </div>
          <div className="grid grid-cols-5 gap-2 max-h-[52vh] overflow-y-auto pr-1">
            {questions.map((q, idx) => {
              let btnStyle =
                "bg-[var(--bg-page)] border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-blue-400";
              if (q.flagged) {
                btnStyle =
                  "bg-amber-100 dark:bg-amber-950/60 border-amber-500 text-amber-900 dark:text-amber-300";
              } else if (q.selectedKey) {
                btnStyle = "bg-blue-600 border-blue-600 text-white";
              }
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => scrollToQuestion(idx)}
                  className={`h-9 rounded-md border text-xs font-mono-code font-semibold transition-colors cursor-pointer ${btnStyle}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="mt-5 pt-4 border-t border-[var(--border-subtle)] space-y-2 text-xs text-[var(--text-muted)]">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-xs bg-blue-600" /> Answered
              </span>
              <strong className="font-mono-code text-[var(--text-main)]">
                {stats.answered}
              </strong>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-xs bg-amber-400" /> Flagged
              </span>
              <strong className="font-mono-code text-[var(--text-main)]">
                {stats.flagged}
              </strong>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-xs border border-[var(--border-subtle)]" />{" "}
                Unanswered
              </span>
              <strong className="font-mono-code text-[var(--text-main)]">
                {stats.unanswered}
              </strong>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowConfirm(true)}
            className="mt-4 w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 cursor-pointer"
          >
            <SendIcon sx={{ fontSize: 15 }} />
            Submit Test
          </button>
        </aside>
      </div>

      {/* Submit Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <div className="m-card w-full max-w-md rounded-xl border-t-4 border-t-blue-600 p-6">
            <h2 className="text-lg font-bold">Submit Test Now?</h2>
            <p className="text-sm text-[var(--text-muted)] mt-2">
              You have answered <strong>{stats.answered}</strong> out of{" "}
              <strong>{questions.length}</strong> questions ({stats.unanswered} unanswered,{" "}
              {stats.flagged} flagged). Once submitted, your score and full explanations will be revealed.
            </p>
            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowConfirm(false)}
                className="px-4 py-2 rounded-lg border border-[var(--border-subtle)] text-xs font-semibold cursor-pointer"
              >
                Keep Reviewing
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={submitting}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 disabled:opacity-60 cursor-pointer"
              >
                {submitting && <SyncIcon sx={{ fontSize: 15 }} className="animate-spin" />}
                Confirm &amp; Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
