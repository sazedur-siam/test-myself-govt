"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  Bookmark,
  CheckCircle2,
  Loader2,
  Play,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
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
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Mistake Bank &amp; Bookmarks</h1>
            <p className="text-sm text-[var(--text-muted)]">
              Wrong answers enter automatically and graduate after 2 consecutive correct re-tests.
            </p>
          </div>
          {items.length >= 1 && (
            <button
              type="button"
              onClick={startRetest}
              disabled={starting}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 disabled:opacity-60 cursor-pointer self-start"
            >
              {starting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Play className="h-4 w-4" />
              )}
              Re-Test {items.length} {tab === "mistakes" ? "Mistakes" : "Bookmarks"}
            </button>
          )}
        </div>

        <div className="inline-flex rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1">
          <button
            type="button"
            onClick={() => setTab("mistakes")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer ${
              tab === "mistakes"
                ? "bg-emerald-700 text-white"
                : "text-[var(--text-muted)]"
            }`}
          >
            <AlertTriangle className="h-3.5 w-3.5" /> Active Mistakes
          </button>
          <button
            type="button"
            onClick={() => setTab("bookmarked")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer ${
              tab === "bookmarked"
                ? "bg-emerald-700 text-white"
                : "text-[var(--text-muted)]"
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" /> Bookmarks
          </button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-16 gap-2 text-[var(--text-muted)]">
            <Loader2 className="h-5 w-5 animate-spin" /> Loading...
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-12 text-center text-sm text-[var(--text-muted)]">
            {tab === "mistakes"
              ? "Your Mistake Bank is completely clear! Take a model test to find weak spots."
              : "No bookmarked questions yet. Bookmark tough items during exams or review."}
          </div>
        ) : (
          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={item.progressId}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="px-2 py-0.5 rounded bg-[var(--bg-subtle)] font-medium">
                      {item.question.subjectSlug}
                    </span>
                    <span className="text-rose-600 dark:text-rose-400 font-mono-code">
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
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    {tab === "mistakes" ? "Mark Mastered" : "Remove Bookmark"}
                  </button>
                </div>

                <div className="font-semibold">
                  <MarkdownRenderer content={item.question.stem.markdown} />
                </div>

                <div className="text-sm text-emerald-800 dark:text-emerald-300 font-medium">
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
                  <div className="rounded-xl bg-[var(--bg-subtle)] p-3.5 text-xs sm:text-sm">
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
