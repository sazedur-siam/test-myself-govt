"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import {
  BookmarkBorderIcon,
  CheckCircleIcon,
  ErrorOutlineIcon,
  PlayArrowIcon,
  SyncIcon,
} from "@/components/Icons";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";

interface ProgressItem {
  progressId: string;
  questionId: string;
  inMistakeBank: boolean;
  bookmarked: boolean;
  personalNote: string;
  timesAttempted: number;
  timesWrong: number;
  consecutiveCorrect: number;
  question: {
    id: string;
    stem: { markdown: string; code?: string | null };
    options: { key: "A" | "B" | "C" | "D"; markdown: string }[];
    correctKey: "A" | "B" | "C" | "D";
    explanation?: { markdown: string };
    subjectSlug: string;
    examTags: { raw: string }[];
  };
}

export default function MistakesPage() {
  const router = useRouter();
  const [tab, setTab] = useState<"mistakes" | "bookmarked">("mistakes");
  const [items, setItems] = useState<ProgressItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [starting, setStarting] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/progress/mistakes?filter=${tab}`);
      if (res.ok) {
        const json = await res.json();
        setItems(json.items || []);
      }
    } finally {
      setLoading(false);
    }
  }, [tab]);

  useEffect(() => {
    void load();
  }, [load]);

  const startRetest = async () => {
    setStarting(true);
    try {
      const res = await fetch("/api/attempts/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "practice",
          customConfig: {
            title:
              tab === "mistakes"
                ? "Mistake Bank Recovery Test"
                : "Bookmarked Revision Test",
            pool: tab,
            count: Math.min(30, Math.max(5, items.length)),
            durationMinutes: Math.min(30, Math.max(5, items.length)),
            negativeMarkPerWrong: 0.25,
          },
        }),
      });
      const json = await res.json();
      if (res.ok && json.attemptId) {
        router.push(`/exams/${json.attemptId}`);
      }
    } finally {
      setStarting(false);
    }
  };

  const markMastered = async (questionId: string) => {
    setItems((prev) => prev.filter((x) => x.questionId !== questionId));
    await fetch("/api/progress/bookmark", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        questionId,
        ...(tab === "mistakes" ? { inMistakeBank: false } : { bookmarked: false }),
      }),
    });
  };

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Demo D Soft Blue Grey Hero Banner */}
        <div className="rounded-xl bg-[#ECEFF1] dark:bg-slate-800/70 text-[#263238] dark:text-slate-100 border border-[#CFD8DC] dark:border-slate-700 border-t-2 border-t-[#455A64] p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#455A64] dark:text-slate-300">
              Spaced Mastery &amp; Bookmarks
            </div>
            <h1 className="text-2xl font-bold tracking-tight mt-0.5">Mistake Bank &amp; Bookmarks</h1>
            <p className="text-xs sm:text-sm text-[#455A64] dark:text-slate-300 mt-0.5">
              Wrong answers save automatically and clear after 2 consecutive correct re-tests.
            </p>
          </div>
          {items.length >= 1 && (
            <button
              type="button"
              onClick={startRetest}
              disabled={starting}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#00796B] text-white text-xs font-bold hover:bg-[#00695C] disabled:opacity-60 cursor-pointer self-start shrink-0"
            >
              {starting ? (
                <SyncIcon sx={{ fontSize: 16 }} className="animate-spin" />
              ) : (
                <PlayArrowIcon sx={{ fontSize: 18 }} />
              )}
              Re-Test {items.length} {tab === "mistakes" ? "Mistakes" : "Bookmarks"}
            </button>
          )}
        </div>

        <div className="inline-flex rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1">
          <button
            type="button"
            onClick={() => setTab("mistakes")}
            className={`px-4 py-2 rounded-md text-xs font-semibold flex items-center gap-1.5 cursor-pointer ${
              tab === "mistakes"
                ? "bg-[#00796B] text-white"
                : "text-[var(--text-muted)]"
            }`}
          >
            <ErrorOutlineIcon sx={{ fontSize: 16 }} /> Active Mistakes
          </button>
          <button
            type="button"
            onClick={() => setTab("bookmarked")}
            className={`px-4 py-2 rounded-md text-xs font-semibold flex items-center gap-1.5 cursor-pointer ${
              tab === "bookmarked"
                ? "bg-[#00796B] text-white"
                : "text-[var(--text-muted)]"
            }`}
          >
            <BookmarkBorderIcon sx={{ fontSize: 16 }} /> Bookmarks
          </button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-16 gap-2 text-sm text-[var(--text-muted)]">
            <SyncIcon fontSize="small" className="animate-spin" /> Loading...
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-12 text-center text-sm text-[var(--text-muted)]">
            {tab === "mistakes"
              ? "Your Mistake Bank is clear! Take a model test to identify weak topics."
              : "No bookmarked questions yet."}
          </div>
        ) : (
          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={item.progressId}
                className="rounded-xl bg-[var(--bg-card)] border border-[#CFD8DC] dark:border-slate-700 border-l-4 border-l-[#455A64] p-5 shadow-xs space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="px-2 py-0.5 rounded bg-[var(--bg-subtle)] font-medium">
                      {item.question.subjectSlug}
                    </span>
                    <span className="text-red-600 dark:text-red-400 font-mono-code">
                      Missed {item.timesWrong}×
                    </span>
                    <span className="text-[var(--text-muted)] font-mono-code">
                      Streak: {item.consecutiveCorrect}/2
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => markMastered(item.questionId)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[var(--border-subtle)] text-xs font-medium hover:bg-[var(--bg-subtle)] cursor-pointer"
                  >
                    <CheckCircleIcon sx={{ fontSize: 15 }} className="text-green-600" />
                    {tab === "mistakes" ? "Mark Mastered" : "Remove"}
                  </button>
                </div>

                <div className="font-semibold text-base">
                  <MarkdownRenderer content={item.question.stem.markdown} />
                </div>

                <div className="text-sm text-green-700 dark:text-green-400 font-medium">
                  Correct Answer ({item.question.correctKey}):{" "}
                  <MarkdownRenderer
                    content={
                      item.question.options.find(
                        (o) => o.key === item.question.correctKey
                      )?.markdown || ""
                    }
                    inline
                  />
                </div>

                {item.question.explanation?.markdown && (
                  <div className="rounded-lg bg-[var(--bg-subtle)] p-3.5 text-sm">
                    <MarkdownRenderer content={item.question.explanation.markdown} />
                  </div>
                )}

                {item.personalNote && (
                  <div className="text-xs italic text-[var(--text-muted)]">
                    Personal Note: {item.personalNote}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
