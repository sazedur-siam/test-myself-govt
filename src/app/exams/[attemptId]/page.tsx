"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  AccessTimeIcon,
  AssignmentIcon,
  BackspaceIcon,
  BookmarkBorderIcon,
  BookmarkFilledIcon,
  CloseIcon,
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

const OPTION_KEYS: ("A" | "B" | "C" | "D")[] = ["A", "B", "C", "D"];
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
  const [omrFilter, setOmrFilter] = useState<"all" | "blank" | "flagged">("all");
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [mobileOmrOpen, setMobileOmrOpen] = useState(false);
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

  // Strict countdown timer enforced for BOTH Main Exam and Timed Practice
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

  const bubbleOption = useCallback(
    async (questionId: string, key: "A" | "B" | "C" | "D" | null, idx?: number) => {
      if (idx !== undefined) setActiveIdx(idx);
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
    setActiveIdx(idx);
    const el = document.getElementById(`question-card-${idx}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const jumpNextBlank = () => {
    const idx = questions.findIndex((q) => q.selectedKey === null);
    if (idx >= 0) scrollToQuestion(idx);
  };

  const stats = useMemo(() => {
    const answered = questions.filter((q) => q.selectedKey !== null).length;
    const flagged = questions.filter((q) => q.flagged).length;
    return { answered, unanswered: questions.length - answered, flagged };
  }, [questions]);

  const omrRows = useMemo(() => {
    return questions
      .map((q, idx) => ({ q, idx }))
      .filter(({ q }) => {
        if (omrFilter === "blank") return q.selectedKey === null;
        if (omrFilter === "flagged") return q.flagged;
        return true;
      });
  }, [omrFilter, questions]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--bg-page)] gap-2 text-sm text-[var(--text-muted)]">
        <SyncIcon fontSize="small" className="animate-spin" /> Preparing exam paper &amp; OMR sheet...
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
          className="mt-4 px-4 py-2 rounded-lg bg-[#00796B] text-white text-sm font-semibold cursor-pointer"
        >
          Back to Model Tests
        </button>
      </div>
    );
  }

  const timerDanger = secondsLeft <= 60;
  const timerWarn = secondsLeft > 60 && secondsLeft <= 300;

  const renderOmrPanel = (isMobileDrawer = false) => (
    <div
      className={`rounded-xl overflow-hidden bg-[var(--bg-card)] border border-[#B2DFDB] dark:border-teal-800 border-t-2 border-t-[#00796B] shadow-xs flex flex-col ${
        isMobileDrawer ? "h-full rounded-none border-0" : "max-h-[calc(100vh-6rem)]"
      }`}
    >
      {/* Demo D Soft Teal OMR Header */}
      <div className="px-4 py-3.5 bg-[#E0F2F1] dark:bg-teal-950/60 text-[#004D40] dark:text-teal-100 border-b border-[#B2DFDB] dark:border-teal-900">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <AssignmentIcon sx={{ fontSize: 18 }} />
            <div>
              <div className="text-xs font-extrabold tracking-wider uppercase">
                OMR Answer Sheet
              </div>
              <div className="text-[11px] text-[#00695C] dark:text-teal-300">
                Fill circles here • Click # to jump
              </div>
            </div>
          </div>
          {isMobileDrawer ? (
            <button
              type="button"
              onClick={() => setMobileOmrOpen(false)}
              className="p-1.5 rounded-lg border border-[#80CBC4] bg-white dark:bg-slate-800 text-[#00695C] dark:text-teal-200 cursor-pointer"
              aria-label="Close OMR sheet"
            >
              <CloseIcon sx={{ fontSize: 18 }} />
            </button>
          ) : (
            <span className="px-2.5 py-0.5 rounded bg-white dark:bg-slate-900 border border-[#B2DFDB] text-[#004D40] dark:text-teal-200 font-mono-code text-xs font-bold">
              {stats.answered}/{questions.length}
            </span>
          )}
        </div>

        {/* Filter Pills inside OMR */}
        <div className="mt-3 flex gap-1.5">
          {(
            [
              ["all", `All (${questions.length})`],
              ["blank", `Blank (${stats.unanswered})`],
              ["flagged", `Flag (${stats.flagged})`],
            ] as const
          ).map(([fKey, fLabel]) => (
            <button
              key={fKey}
              type="button"
              onClick={() => setOmrFilter(fKey)}
              className={`flex-1 py-1 rounded-md text-[11px] font-bold border transition-colors cursor-pointer ${
                omrFilter === fKey
                  ? "bg-[#00796B] text-white border-[#00796B]"
                  : "bg-white dark:bg-slate-900 border-[#B2DFDB] dark:border-teal-800 text-[#00695C] dark:text-teal-200 hover:bg-[#F0FDF9]"
              }`}
            >
              {fLabel}
            </button>
          ))}
        </div>
      </div>

      {/* Column Headers */}
      <div className="px-4 py-2 border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 flex items-center justify-between text-[11px] font-mono-code font-bold text-[var(--text-muted)]">
        <span className="w-10">Q#</span>
        <div className="flex-1 grid grid-cols-4 text-center max-w-[180px]">
          <span>A / ক</span>
          <span>B / খ</span>
          <span>C / গ</span>
          <span>D / ঘ</span>
        </div>
        <span className="w-7 text-right">Clr</span>
      </div>

      {/* Scrollable OMR Bubble Rows */}
      <div className="flex-1 min-h-0 overflow-y-auto divide-y divide-[var(--border-subtle)] px-3 py-1">
        {omrRows.length === 0 ? (
          <div className="py-10 text-center text-xs text-[var(--text-muted)]">
            No {omrFilter} questions!
          </div>
        ) : (
          omrRows.map(({ q, idx }) => {
            const isActive = activeIdx === idx;
            const useBn = q.language === "bn";
            return (
              <div
                key={q.id}
                className={`py-2 px-1.5 flex items-center justify-between gap-2 rounded-md transition-colors ${
                  isActive
                    ? "bg-[#E0F2F1]/70 dark:bg-teal-950/40"
                    : q.flagged
                    ? "bg-amber-50/60 dark:bg-amber-950/20"
                    : ""
                }`}
              >
                {/* Question Number Jump Button */}
                <button
                  type="button"
                  onClick={() => {
                    scrollToQuestion(idx);
                    if (isMobileDrawer) setMobileOmrOpen(false);
                  }}
                  className="w-10 text-left font-mono-code text-xs font-bold flex items-center gap-1 text-[var(--text-main)] hover:text-[#00796B] cursor-pointer shrink-0"
                  title={`Jump to Question ${idx + 1}`}
                >
                  <span>{String(idx + 1).padStart(2, "0")}</span>
                  {q.flagged && (
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500 inline-block" />
                  )}
                </button>

                {/* 4 Circular OMR Bubbles */}
                <div className="flex-1 grid grid-cols-4 place-items-center max-w-[180px] gap-1">
                  {OPTION_KEYS.map((optKey) => {
                    const filled = q.selectedKey === optKey;
                    return (
                      <button
                        key={optKey}
                        type="button"
                        aria-label={`Question ${idx + 1} Option ${optKey}`}
                        aria-pressed={filled}
                        onClick={() => bubbleOption(q.id, optKey, idx)}
                        className={`h-8 w-8 rounded-full border-2 text-xs font-bold transition-all flex items-center justify-center cursor-pointer select-none ${
                          filled
                            ? "bg-[#00796B] border-[#00796B] text-white shadow-xs scale-105"
                            : "bg-[var(--bg-card)] border-slate-400 dark:border-slate-500 text-slate-700 dark:text-slate-300 hover:border-[#00796B] hover:bg-[#E0F2F1] dark:hover:bg-teal-950/50"
                        }`}
                      >
                        {useBn ? BN_LABELS[optKey] : optKey}
                      </button>
                    );
                  })}
                </div>

                {/* Clear Bubble Button */}
                <div className="w-7 flex justify-end shrink-0">
                  {q.selectedKey ? (
                    <button
                      type="button"
                      onClick={() => bubbleOption(q.id, null, idx)}
                      className="p-1 rounded text-[var(--text-muted)] hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 cursor-pointer"
                      title={`Clear Q${idx + 1}`}
                    >
                      <BackspaceIcon sx={{ fontSize: 14 }} />
                    </button>
                  ) : (
                    <span className="text-[10px] text-slate-300 dark:text-slate-700">—</span>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* OMR Footer + Submit */}
      <div className="p-3.5 border-t border-[var(--border-subtle)] bg-[var(--bg-subtle)]/50 rounded-b-xl space-y-2.5">
        <div className="grid grid-cols-3 gap-1.5 text-center text-[11px]">
          <div className="rounded bg-[var(--bg-card)] border border-[#B2DFDB] dark:border-teal-800 py-1">
            <div className="text-[var(--text-muted)]">Bubbled</div>
            <div className="font-mono-code font-bold text-[#00695C] dark:text-teal-300">
              {stats.answered}
            </div>
          </div>
          <div className="rounded bg-[var(--bg-card)] border border-slate-300 dark:border-slate-700 py-1">
            <div className="text-[var(--text-muted)]">Blank</div>
            <div className="font-mono-code font-bold">{stats.unanswered}</div>
          </div>
          <div className="rounded bg-[var(--bg-card)] border border-amber-200 dark:border-amber-900 py-1">
            <div className="text-[var(--text-muted)]">Flagged</div>
            <div className="font-mono-code font-bold text-amber-700 dark:text-amber-400">
              {stats.flagged}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setMobileOmrOpen(false);
            setShowConfirm(true);
          }}
          disabled={submitting}
          className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-[#00796B] text-white text-xs font-semibold hover:bg-[#00695C] disabled:opacity-60 cursor-pointer"
        >
          <SendIcon sx={{ fontSize: 15 }} />
          Submit OMR Sheet
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-main)] flex flex-col">
      {/* Sticky Demo D Soft Tinted Exam Top Bar */}
      <header className="sticky top-0 z-30 border-t-2 border-t-[#00796B] border-b border-[#B2DFDB] dark:border-slate-800 bg-[#E0F2F1] dark:bg-slate-900 text-[#004D40] dark:text-teal-100 px-4 sm:px-6 h-16 flex items-center justify-between gap-3 shadow-xs">
        <div className="min-w-0">
          <div className="text-sm sm:text-base font-bold truncate">{attempt.title}</div>
          <div className="text-xs text-[#00695C] dark:text-teal-300 flex flex-wrap items-center gap-2">
            <span
              className={`px-2 py-0.5 rounded font-bold text-[11px] border ${
                attempt.mode === "exam"
                  ? "bg-white dark:bg-slate-800 border-[#B2DFDB] text-[#004D40] dark:text-teal-200"
                  : "bg-[#E8F5E9] dark:bg-emerald-950 border-[#C8E6C9] text-[#1B5E20] dark:text-emerald-200"
              }`}
            >
              {attempt.mode === "exam" ? "Main Exam" : "Timed Practice"}
            </span>
            <span>Neg: -{attempt.negativeMarkPerWrong}</span>
            <span>•</span>
            <span>Pass: 50%</span>
            <span>•</span>
            <span className="font-mono-code font-bold">
              OMR: {stats.answered}/{questions.length}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <div
            className={`px-3 py-1.5 rounded-lg font-mono-code text-sm font-bold flex items-center gap-1.5 border ${
              timerDanger
                ? "bg-[#C62828] border-[#B71C1C] text-white"
                : timerWarn
                ? "bg-[#FEF3C7] border-[#F59E0B] text-[#92400E]"
                : "bg-white dark:bg-slate-800 border-[#80CBC4] text-[#004D40] dark:text-teal-100"
            }`}
          >
            <AccessTimeIcon sx={{ fontSize: 17 }} />
            {formatTimer(secondsLeft)}
          </div>

          <button
            type="button"
            onClick={() => setShowConfirm(true)}
            disabled={submitting}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#2E7D32] text-white text-xs font-bold hover:bg-[#1B5E20] transition-colors cursor-pointer"
          >
            <SendIcon sx={{ fontSize: 15 }} />
            Submit
          </button>
        </div>
      </header>

      {/* Main 2-Column Layout: Printed Question Paper (Left) + Virtual OMR Sheet (Right) */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 pb-24 lg:pb-8 grid lg:grid-cols-[1fr_340px] gap-6 items-start">
        {/* LEFT SIDE: Read-Only Printed Question Paper */}
        <div className="space-y-4">
          <div className="rounded-xl bg-[var(--bg-card)] border border-[#B2DFDB] dark:border-teal-900 border-l-4 border-l-[#00796B] p-4 shadow-xs flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
            <span>
              <strong>Question Paper Mode:</strong> Read questions here and fill your answer bubbles on the <strong>OMR Answer Sheet</strong> on the right. Answers remain hidden until Submit.
            </span>
            {stats.unanswered > 0 && (
              <button
                type="button"
                onClick={jumpNextBlank}
                className="font-semibold text-[#00796B] dark:text-teal-300 hover:underline cursor-pointer shrink-0"
              >
                Next blank Q →
              </button>
            )}
          </div>

          {questions.map((q, idx) => {
            const useBanglaOptLabels = q.language === "bn";
            const isActive = activeIdx === idx;
            const borderCls = q.flagged
              ? "border border-amber-300 dark:border-amber-800 border-l-4 border-l-amber-500"
              : q.selectedKey
              ? "border border-[#B2DFDB] dark:border-teal-800 border-l-4 border-l-[#00796B]"
              : "border border-[#CFD8DC] dark:border-slate-700 border-l-4 border-l-[#90A4AE]";

            return (
              <article
                key={q.id}
                id={`question-card-${idx}`}
                onMouseEnter={() => setActiveIdx(idx)}
                className={`rounded-xl bg-[var(--bg-card)] ${borderCls} p-5 sm:p-6 shadow-xs scroll-mt-24 transition-colors ${
                  isActive ? "ring-1 ring-[#80CBC4]" : ""
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded font-mono-code text-xs font-bold ${
                        q.selectedKey
                          ? "bg-[#00796B] text-white"
                          : "bg-[#ECEFF1] dark:bg-slate-700 text-[var(--text-main)]"
                      }`}
                    >
                      Q {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#E0F2F1] dark:bg-teal-950/60 text-[#00695C] dark:text-teal-300 border border-[#B2DFDB] dark:border-teal-800 text-xs font-medium">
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
                    {q.selectedKey ? (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#E0F2F1] dark:bg-teal-950/60 border border-[#80CBC4] dark:border-teal-800 text-[#004D40] dark:text-teal-200 font-mono-code text-xs font-bold">
                        OMR: {useBanglaOptLabels ? BN_LABELS[q.selectedKey] : q.selectedKey}
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-full bg-[var(--bg-subtle)] text-[var(--text-muted)] text-[11px]">
                        Unmarked
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => toggleFlag(q.id, q.flagged)}
                      className={`inline-flex items-center gap-1 px-2 py-1 rounded-md border text-xs font-medium transition-colors cursor-pointer ${
                        q.flagged
                          ? "bg-amber-50 dark:bg-amber-950/50 border-amber-400 text-amber-800 dark:text-amber-300"
                          : "border-[var(--border-subtle)] hover:bg-[var(--bg-subtle)]"
                      }`}
                      title="Flag question for review"
                    >
                      {q.flagged ? (
                        <FlagFilledIcon sx={{ fontSize: 15 }} />
                      ) : (
                        <FlagIcon sx={{ fontSize: 15 }} />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleBookmark(q.id, q.bookmarked)}
                      className={`p-1 rounded-md border transition-colors cursor-pointer ${
                        q.bookmarked
                          ? "bg-[#E0F2F1] dark:bg-teal-950/50 border-[#00796B] text-[#00695C] dark:text-teal-300"
                          : "border-[var(--border-subtle)] hover:bg-[var(--bg-subtle)]"
                      }`}
                      title="Bookmark question"
                    >
                      {q.bookmarked ? (
                        <BookmarkFilledIcon sx={{ fontSize: 16 }} />
                      ) : (
                        <BookmarkBorderIcon sx={{ fontSize: 16 }} />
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

                {/* Read-Only Printed Question Options (Answer exclusively on right-side OMR Sheet) */}
                <div className="mt-4 grid sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt) => (
                    <div
                      key={opt.key}
                      className="p-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] flex items-start gap-2.5 select-text"
                    >
                      <span className="h-6 w-6 rounded-full shrink-0 flex items-center justify-center text-xs font-bold font-mono-code bg-[var(--bg-card)] border border-slate-300 dark:border-slate-600 text-[var(--text-main)]">
                        {useBanglaOptLabels ? BN_LABELS[opt.key] : opt.key}
                      </span>
                      <div className="flex-1 text-sm sm:text-[15px] pt-0.5">
                        <MarkdownRenderer content={opt.markdown} inline />
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}

          {/* End-of-Paper Submit Card */}
          <div className="rounded-xl bg-[var(--bg-card)] border border-[#B2DFDB] dark:border-teal-800 border-t-2 border-t-[#00796B] p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="font-bold text-base">Ready to submit your OMR Sheet?</div>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                Bubbled <strong>{stats.answered}</strong> of{" "}
                <strong>{questions.length}</strong> ({stats.unanswered} blank,{" "}
                {stats.flagged} flagged).
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowConfirm(true)}
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-[#00796B] text-white text-sm font-semibold hover:bg-[#00695C] disabled:opacity-60 cursor-pointer shrink-0"
            >
              <SendIcon sx={{ fontSize: 16 }} />
              Submit OMR Sheet
            </button>
          </div>
        </div>

        {/* RIGHT SIDE (Desktop): Sticky Virtual OMR Sheet */}
        <aside className="hidden lg:block sticky top-20 self-start">
          {renderOmrPanel(false)}
        </aside>
      </div>

      {/* Mobile Floating Bottom Bar to Open OMR Sheet Drawer */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 border-t-2 border-[#00796B] bg-[var(--bg-card)] px-4 py-3 flex items-center justify-between gap-3 shadow-lg">
        <div className="text-xs">
          <span className="font-bold font-mono-code text-[#00695C] dark:text-teal-300">
            {stats.answered}/{questions.length}
          </span>{" "}
          bubbled on OMR
        </div>
        <button
          type="button"
          onClick={() => setMobileOmrOpen(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#00796B] text-white text-xs font-semibold cursor-pointer"
        >
          <AssignmentIcon sx={{ fontSize: 16 }} />
          Open OMR Sheet
        </button>
      </div>

      {/* Mobile Slide-Over OMR Sheet Drawer */}
      {mobileOmrOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/50 flex justify-end">
          <div className="w-full max-w-sm h-full bg-[var(--bg-card)] shadow-2xl">
            {renderOmrPanel(true)}
          </div>
        </div>
      )}

      {/* Submit Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <div className="rounded-xl bg-[var(--bg-card)] border border-[#B2DFDB] dark:border-teal-800 border-t-2 border-t-[#00796B] w-full max-w-md p-6 shadow-xl">
            <h2 className="text-lg font-bold">Submit OMR Sheet Now?</h2>
            <p className="text-sm text-[var(--text-muted)] mt-2">
              You have bubbled <strong>{stats.answered}</strong> out of{" "}
              <strong>{questions.length}</strong> questions ({stats.unanswered} blank,{" "}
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
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-[#00796B] text-white text-xs font-semibold hover:bg-[#00695C] disabled:opacity-60 cursor-pointer"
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
