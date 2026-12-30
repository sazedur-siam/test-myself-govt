"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eraser,
  Flag,
  Loader2,
  Send,
  XCircle,
} from "lucide-react";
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
  correctKey?: "A" | "B" | "C" | "D";
  explanation?: { markdown: string };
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
  const [currentIdx, setCurrentIdx] = useState(0);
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

  // Countdown tick for strict exam mode
  useEffect(() => {
    if (!attempt || attempt.mode !== "exam" || attempt.status !== "in_progress") return;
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

  const currentQ = questions[currentIdx];

  const selectOption = useCallback(
    async (key: "A" | "B" | "C" | "D" | null) => {
      if (!currentQ || !attempt) return;
      // In practice mode, once answered, prevent changing answer
      if (attempt.mode === "practice" && currentQ.correctKey) return;

      setQuestions((prev) =>
        prev.map((q, i) => (i === currentIdx ? { ...q, selectedKey: key } : q))
      );

      const res = await fetch(`/api/attempts/${attemptId}/answer`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questionId: currentQ.id, selectedKey: key }),
      });

      if (res.ok) {
        const json = await res.json();
        if (json.practiceFeedback) {
          setQuestions((prev) =>
            prev.map((q, i) =>
              i === currentIdx
                ? {
                    ...q,
                    correctKey: json.practiceFeedback.correctKey,
                    explanation: json.practiceFeedback.explanation,
                  }
                : q
            )
          );
        }
      }
    },
    [attempt, attemptId, currentIdx, currentQ]
  );

  const toggleFlag = useCallback(async () => {
    if (!currentQ) return;
    const nextFlag = !currentQ.flagged;
    setQuestions((prev) =>
      prev.map((q, i) => (i === currentIdx ? { ...q, flagged: nextFlag } : q))
    );
    await fetch(`/api/attempts/${attemptId}/answer`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ questionId: currentQ.id, flagged: nextFlag }),
    });
  }, [attemptId, currentIdx, currentQ]);

  const toggleBookmark = async () => {
    if (!currentQ) return;
    const nextBm = !currentQ.bookmarked;
    setQuestions((prev) =>
      prev.map((q, i) => (i === currentIdx ? { ...q, bookmarked: nextBm } : q))
    );
    await fetch("/api/progress/bookmark", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ questionId: currentQ.id, bookmarked: nextBm }),
    });
  };

  // Keyboard shortcuts (1-4 / A-D / Arrows / F)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (showConfirm || !currentQ) return;
      if (
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "TEXTAREA"
      ) {
        return;
      }
      const k = e.key.toLowerCase();
      if (k === "1" || k === "a") void selectOption("A");
      else if (k === "2" || k === "b") void selectOption("B");
      else if (k === "3" || k === "c") void selectOption("C");
      else if (k === "4" || k === "d") void selectOption("D");
      else if (k === "f") void toggleFlag();
      else if (k === "arrowright" || k === "n") {
        setCurrentIdx((i) => Math.min(questions.length - 1, i + 1));
      } else if (k === "arrowleft" || k === "p") {
        setCurrentIdx((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [currentQ, questions.length, selectOption, showConfirm, toggleFlag]);

  const stats = useMemo(() => {
    const answered = questions.filter((q) => q.selectedKey !== null).length;
    const flagged = questions.filter((q) => q.flagged).length;
    return { answered, unanswered: questions.length - answered, flagged };
  }, [questions]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--bg-page)] gap-2 text-[var(--text-muted)]">
        <Loader2 className="h-5 w-5 animate-spin" /> Preparing exam hall...
      </div>
    );
  }

  if (error || !attempt || !currentQ) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[var(--bg-page)] p-6 text-center">
        <p className="text-rose-600 font-semibold">{error || "Attempt unavailable"}</p>
        <button
          type="button"
          onClick={() => router.push("/exams")}
          className="mt-4 px-4 py-2 rounded-xl bg-emerald-700 text-white text-sm font-semibold cursor-pointer"
        >
          Back to Model Tests
        </button>
      </div>
    );
  }

  const timerDanger = attempt.mode === "exam" && secondsLeft <= 60;
  const timerWarn = attempt.mode === "exam" && secondsLeft > 60 && secondsLeft <= 300;
  const useBanglaOptLabels = currentQ.language === "bn";

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-main)] flex flex-col">
      {/* Sticky Exam Hall Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-card)]/95 backdrop-blur px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="text-sm font-bold truncate">{attempt.title}</div>
          <div className="text-[11px] text-[var(--text-muted)] flex items-center gap-2">
            <span className="capitalize font-semibold text-emerald-700 dark:text-emerald-400">
              {attempt.mode} mode
            </span>
            <span>•</span>
            <span>Neg: -{attempt.negativeMarkPerWrong}</span>
            <span>•</span>
            <span>
              {stats.answered}/{questions.length} answered
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {attempt.mode === "exam" && (
            <div
              className={`px-3 py-1.5 rounded-xl font-mono-code text-sm font-bold flex items-center gap-1.5 border ${
                timerDanger
                  ? "bg-rose-50 dark:bg-rose-950/60 border-rose-400 text-rose-700 dark:text-rose-300 animate-pulse"
                  : timerWarn
                  ? "bg-amber-50 dark:bg-amber-950/60 border-amber-400 text-amber-800 dark:text-amber-300"
                  : "bg-[var(--bg-subtle)] border-[var(--border-subtle)]"
              }`}
            >
              <Clock className="h-4 w-4" />
              {formatTimer(secondsLeft)}
            </div>
          )}

          <button
            type="button"
            onClick={() => setShowConfirm(true)}
            disabled={submitting}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 transition-colors cursor-pointer"
          >
            <Send className="h-3.5 w-3.5" />
            Submit
          </button>
        </div>
      </header>

      {/* Main 2-Column Exam Workspace */}
      <div className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 grid lg:grid-cols-[1fr_290px] gap-6 items-start">
        {/* Question Card */}
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:p-7 shadow-xs">
          {/* Meta Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--border-subtle)]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded-lg bg-emerald-700 text-white font-mono-code text-xs font-bold">
                Q {currentIdx + 1} / {questions.length}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-[var(--bg-subtle)] text-xs font-medium text-[var(--text-muted)]">
                {currentQ.subjectSlug}
              </span>
              {currentQ.examTags?.map((tag) => (
                <span
                  key={tag.raw}
                  className="px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 text-[11px] font-medium"
                >
                  [{tag.raw}]
                </span>
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={toggleFlag}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                  currentQ.flagged
                    ? "bg-amber-50 dark:bg-amber-950/50 border-amber-400 text-amber-800 dark:text-amber-300"
                    : "border-[var(--border-subtle)] hover:bg-[var(--bg-subtle)]"
                }`}
              >
                <Flag className="h-3.5 w-3.5" />
                {currentQ.flagged ? "Flagged" : "Flag"}
              </button>
              <button
                type="button"
                onClick={toggleBookmark}
                className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                  currentQ.bookmarked
                    ? "bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-700 dark:text-emerald-300"
                    : "border-[var(--border-subtle)] hover:bg-[var(--bg-subtle)]"
                }`}
                title="Bookmark question"
              >
                <Bookmark className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Stem */}
          <div className="mt-5 text-base sm:text-lg font-semibold leading-relaxed">
            <MarkdownRenderer content={currentQ.stem.markdown} />
          </div>

          {/* Optional Code Block */}
          {currentQ.stem.code && (
            <pre className="mt-4 p-4 rounded-xl bg-slate-950 text-slate-100 text-xs sm:text-sm font-mono-code overflow-x-auto border border-slate-800">
              <code>{currentQ.stem.code}</code>
            </pre>
          )}

          {/* Options */}
          <div className="mt-6 space-y-3">
            {currentQ.options.map((opt) => {
              const isSelected = currentQ.selectedKey === opt.key;
              const revealed = Boolean(currentQ.correctKey);
              const isRight = revealed && currentQ.correctKey === opt.key;
              const isWrongSelection = revealed && isSelected && !isRight;

              let styleClass =
                "border-[var(--border-subtle)] bg-[var(--bg-page)] hover:border-emerald-500";
              if (isRight) {
                styleClass =
                  "border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 ring-1 ring-emerald-600";
              } else if (isWrongSelection) {
                styleClass =
                  "border-rose-500 bg-rose-50 dark:bg-rose-950/40 ring-1 ring-rose-500";
              } else if (isSelected) {
                styleClass =
                  "border-emerald-600 bg-emerald-50/70 dark:bg-emerald-950/40 ring-1 ring-emerald-600";
              }

              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => selectOption(opt.key)}
                  className={`w-full text-left p-3.5 sm:p-4 rounded-xl border transition-all flex items-start gap-3.5 cursor-pointer ${styleClass}`}
                >
                  <span
                    className={`h-7 w-7 rounded-lg shrink-0 flex items-center justify-center text-xs font-bold font-mono-code ${
                      isRight
                        ? "bg-emerald-700 text-white"
                        : isWrongSelection
                        ? "bg-rose-600 text-white"
                        : isSelected
                        ? "bg-emerald-700 text-white"
                        : "bg-[var(--bg-card)] border border-[var(--border-subtle)]"
                    }`}
                  >
                    {useBanglaOptLabels ? BN_LABELS[opt.key] : opt.key}
                  </span>
                  <div className="flex-1 text-sm sm:text-base pt-0.5">
                    <MarkdownRenderer content={opt.markdown} inline />
                  </div>
                  {isRight && (
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  )}
                  {isWrongSelection && (
                    <XCircle className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant Practice Explanation */}
          {attempt.mode === "practice" && currentQ.correctKey && (
            <div className="mt-6 rounded-xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50/60 dark:bg-emerald-950/30 p-4">
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-2">
                Answer: {currentQ.correctKey} • Explanation / ব্যাখ্যা
              </div>
              <div className="text-sm">
                <MarkdownRenderer
                  content={
                    currentQ.explanation?.markdown ||
                    "No additional explanation provided."
                  }
                />
              </div>
            </div>
          )}

          {/* Bottom Controls */}
          <div className="mt-7 pt-5 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[var(--border-subtle)] text-xs font-semibold hover:bg-[var(--bg-subtle)] disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" /> Previous
            </button>

            {attempt.mode === "exam" && currentQ.selectedKey && (
              <button
                type="button"
                onClick={() => selectOption(null)}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-medium text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] cursor-pointer"
              >
                <Eraser className="h-3.5 w-3.5" /> Clear Choice
              </button>
            )}

            {currentIdx < questions.length - 1 ? (
              <button
                type="button"
                onClick={() =>
                  setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 cursor-pointer"
              >
                Next <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowConfirm(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 cursor-pointer"
              >
                Finish &amp; Submit <Send className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Right Column: Question Palette */}
        <aside className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sticky top-22">
          <div className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] mb-3">
            Question Palette
          </div>
          <div className="grid grid-cols-5 gap-2">
            {questions.map((q, idx) => {
              const isCurrent = idx === currentIdx;
              let btnStyle =
                "bg-[var(--bg-page)] border-[var(--border-subtle)] text-[var(--text-muted)]";
              if (q.flagged) {
                btnStyle =
                  "bg-amber-100 dark:bg-amber-950/60 border-amber-400 text-amber-800 dark:text-amber-300";
              } else if (q.selectedKey) {
                btnStyle =
                  "bg-emerald-700 border-emerald-700 text-white";
              }
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  className={`h-9 rounded-lg border text-xs font-mono-code font-semibold transition-all cursor-pointer ${btnStyle} ${
                    isCurrent ? "ring-2 ring-offset-2 ring-emerald-500" : ""
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="mt-5 pt-4 border-t border-[var(--border-subtle)] space-y-2 text-xs text-[var(--text-muted)]">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded bg-emerald-700" /> Answered
              </span>
              <strong className="font-mono-code text-[var(--text-main)]">
                {stats.answered}
              </strong>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded bg-amber-300" /> Flagged
              </span>
              <strong className="font-mono-code text-[var(--text-main)]">
                {stats.flagged}
              </strong>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded border border-[var(--border-subtle)]" />{" "}
                Unanswered
              </span>
              <strong className="font-mono-code text-[var(--text-main)]">
                {stats.unanswered}
              </strong>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] text-[11px] text-[var(--text-muted)]">
            Keys: <code className="font-mono-code">1–4</code> select •{" "}
            <code className="font-mono-code">←/→</code> nav •{" "}
            <code className="font-mono-code">F</code> flag
          </div>
        </aside>
      </div>

      {/* Submit Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-xl">
            <h2 className="text-lg font-bold">Submit Exam Now?</h2>
            <p className="text-sm text-[var(--text-muted)] mt-2">
              You have answered <strong>{stats.answered}</strong> out of{" "}
              <strong>{questions.length}</strong> questions ({stats.unanswered} unanswered,{" "}
              {stats.flagged} flagged).
            </p>
            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowConfirm(false)}
                className="px-4 py-2 rounded-xl border border-[var(--border-subtle)] text-xs font-semibold cursor-pointer"
              >
                Continue Exam
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={submitting}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 disabled:opacity-60 cursor-pointer"
              >
                {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                Confirm Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
