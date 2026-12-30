"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import {
  ArrowForwardIcon,
  AssignmentIcon,
  CategoryIcon,
  ErrorOutlineIcon,
  KeyboardIcon,
  MenuBookIcon,
  PlayArrowIcon,
  SyncIcon,
  TrackChangesIcon,
  TrendingUpIcon,
} from "@/components/Icons";

interface AnalyticsData {
  overview: {
    totalBankQuestions: number;
    totalExamsTaken: number;
    uniqueQuestionsPracticed: number;
    overallAccuracy: number;
    activeMistakes: number;
    bookmarksCount: number;
    bestEnWpm: number;
    bestBnWpm: number;
  };
  trackReadiness: {
    slug: string;
    titleEn: string;
    titleBn: string;
    gradeRange: string;
    attemptsCount: number;
    averagePercentage: number;
    uniquePracticed: number;
  }[];
  subjectHeatmap: {
    subjectSlug: string;
    subjectName: string;
    subjectNameBn: string;
    attempted: number;
    correct: number;
    mistakes: number;
    accuracy: number;
    level: "strong" | "moderate" | "weak";
  }[];
  recentAttempts: {
    id: string;
    title: string;
    mode: string;
    status: string;
    submittedAt: string;
    summary?: {
      netScore: number;
      maxScore: number;
      percentage: number;
      passed: boolean;
      correct: number;
      wrong: number;
    };
  }[];
}

export default function DashboardPage() {
  const router = useRouter();
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [startingDrill, setStartingDrill] = useState(false);

  useEffect(() => {
    fetch("/api/analytics")
      .then((res) => {
        if (res.status === 401) {
          router.replace("/login");
          return null;
        }
        return res.json();
      })
      .then((json) => {
        if (json && !json.error) setData(json);
      })
      .finally(() => setLoading(false));
  }, [router]);

  const startMistakeDrill = async () => {
    setStartingDrill(true);
    try {
      const res = await fetch("/api/attempts/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "practice",
          customConfig: {
            title: "Mistake Bank Recovery Drill",
            pool: "mistakes",
            count: 20,
            durationMinutes: 20,
            negativeMarkPerWrong: 0.25,
          },
        }),
      });
      const json = await res.json();
      if (res.ok && json.attemptId) {
        router.push(`/exams/${json.attemptId}`);
      }
    } finally {
      setStartingDrill(false);
    }
  };

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
            <p className="text-sm text-[var(--text-muted)]">
              Overview of your IT/CSE, Computer Operator, and Strict Grade 9–11 preparation.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/topics"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border-2 border-teal-200 dark:border-teal-800 bg-teal-50/70 dark:bg-teal-950/40 text-teal-800 dark:text-teal-300 text-sm font-semibold hover:bg-teal-100 dark:hover:bg-teal-950/70 transition-colors"
            >
              <CategoryIcon sx={{ fontSize: 18 }} />
              Topics &amp; Study
            </Link>
            <Link
              href="/exams"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors"
            >
              <PlayArrowIcon fontSize="small" />
              Take Model Test
            </Link>
            {data && data.overview.activeMistakes > 0 && (
              <button
                type="button"
                onClick={startMistakeDrill}
                disabled={startingDrill}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-sm font-semibold hover:bg-[var(--bg-subtle)] transition-colors cursor-pointer"
              >
                <ErrorOutlineIcon sx={{ fontSize: 18 }} className="text-red-600" />
                Drill {data.overview.activeMistakes} Mistakes
              </button>
            )}
          </div>
        </div>

        {loading || !data ? (
          <div className="flex items-center justify-center py-20 text-[var(--text-muted)] gap-2 text-sm">
            <SyncIcon fontSize="small" className="animate-spin" /> Loading dashboard...
          </div>
        ) : (
          <>
            {/* Top KPI Cards — Clean Flat Colorful Material Borders */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-xl bg-[var(--bg-card)] border-2 border-blue-200 dark:border-blue-900 border-t-4 border-t-blue-600 p-5 shadow-xs">
                <div className="flex items-center justify-between text-xs text-[var(--text-muted)] font-semibold">
                  <span>Exams Completed</span>
                  <span className="h-7 w-7 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                    <AssignmentIcon sx={{ fontSize: 17 }} />
                  </span>
                </div>
                <div className="mt-2 text-2xl font-bold font-mono-code">
                  {data.overview.totalExamsTaken}
                </div>
                <div className="mt-1 text-xs text-[var(--text-muted)]">
                  {data.overview.uniqueQuestionsPracticed} / {data.overview.totalBankQuestions} Qs practiced
                </div>
              </div>

              <div className="rounded-xl bg-[var(--bg-card)] border-2 border-teal-200 dark:border-teal-900 border-t-4 border-t-teal-600 p-5 shadow-xs">
                <div className="flex items-center justify-between text-xs text-[var(--text-muted)] font-semibold">
                  <span>Overall Accuracy</span>
                  <span className="h-7 w-7 rounded-md bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-400 flex items-center justify-center">
                    <TrackChangesIcon sx={{ fontSize: 17 }} />
                  </span>
                </div>
                <div className="mt-2 text-2xl font-bold font-mono-code">
                  {data.overview.overallAccuracy}%
                </div>
                <div className="mt-1 text-xs text-[var(--text-muted)]">
                  Target ≥ 75% for safe cutoffs
                </div>
              </div>

              <div className="rounded-xl bg-[var(--bg-card)] border-2 border-amber-200 dark:border-amber-900 border-t-4 border-t-amber-600 p-5 shadow-xs">
                <div className="flex items-center justify-between text-xs text-[var(--text-muted)] font-semibold">
                  <span>Mistake Bank</span>
                  <span className="h-7 w-7 rounded-md bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 flex items-center justify-center">
                    <ErrorOutlineIcon sx={{ fontSize: 17 }} />
                  </span>
                </div>
                <div className="mt-2 text-2xl font-bold font-mono-code">
                  {data.overview.activeMistakes}
                </div>
                <div className="mt-1 text-xs text-[var(--text-muted)]">
                  {data.overview.bookmarksCount} bookmarked
                </div>
              </div>

              <div className="rounded-xl bg-[var(--bg-card)] border-2 border-indigo-200 dark:border-indigo-900 border-t-4 border-t-indigo-600 p-5 shadow-xs">
                <div className="flex items-center justify-between text-xs text-[var(--text-muted)] font-semibold">
                  <span>Best Net Typing</span>
                  <span className="h-7 w-7 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                    <KeyboardIcon sx={{ fontSize: 17 }} />
                  </span>
                </div>
                <div className="mt-2 text-2xl font-bold font-mono-code">
                  {data.overview.bestEnWpm || "—"}{" "}
                  <span className="text-xs font-normal text-[var(--text-muted)]">EN</span>
                  {" / "}
                  {data.overview.bestBnWpm || "—"}{" "}
                  <span className="text-xs font-normal text-[var(--text-muted)]">BN</span>
                </div>
                <Link
                  href="/typing"
                  className="mt-1 inline-block text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  Open typing test →
                </Link>
              </div>
            </div>

            {/* 3 Target Track Cards — Material Distinct Flat Top Borders */}
            <div className="grid md:grid-cols-3 gap-4">
              {data.trackReadiness.map((t, idx) => {
                const accent =
                  idx === 0
                    ? {
                        border: "border-2 border-blue-200 dark:border-blue-900 border-t-4 border-t-blue-600",
                        badge:
                          "bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800",
                        bar: "bg-blue-600",
                      }
                    : idx === 1
                    ? {
                        border: "border-2 border-teal-200 dark:border-teal-900 border-t-4 border-t-teal-600",
                        badge:
                          "bg-teal-50 text-teal-800 border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800",
                        bar: "bg-teal-600",
                      }
                    : {
                        border: "border-2 border-indigo-200 dark:border-indigo-900 border-t-4 border-t-indigo-600",
                        badge:
                          "bg-indigo-50 text-indigo-800 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800",
                        bar: "bg-indigo-600",
                      };
                return (
                  <div
                    key={t.slug}
                    className={`rounded-xl bg-[var(--bg-card)] ${accent.border} p-5 shadow-xs flex flex-col justify-between`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-xs font-semibold px-2.5 py-0.5 rounded border ${accent.badge}`}
                        >
                          {t.gradeRange}
                        </span>
                        <span className="text-xs font-mono-code text-[var(--text-muted)]">
                          {t.attemptsCount} exam(s)
                        </span>
                      </div>
                      <h2 className="mt-2.5 font-bold text-base">{t.titleEn}</h2>
                      <p className="text-xs text-[var(--text-muted)] font-bangla">{t.titleBn}</p>

                      <div className="mt-4">
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="text-[var(--text-muted)]">Avg Score</span>
                          <span className="font-mono-code font-semibold">
                            {t.averagePercentage}%
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                          <div
                            className={`h-full rounded-full ${accent.bar} transition-all`}
                            style={{
                              width: `${Math.min(100, Math.max(0, t.averagePercentage))}%`,
                            }}
                          />
                        </div>
                      </div>
                    </div>

                    <Link
                      href={`/exams?track=${t.slug}`}
                      className="mt-4 inline-flex items-center justify-between text-xs font-semibold text-blue-600 dark:text-blue-400 pt-3 border-t border-[var(--border-subtle)] hover:underline"
                    >
                      <span>Open Track Tests</span>
                      <ArrowForwardIcon sx={{ fontSize: 16 }} />
                    </Link>
                  </div>
                );
              })}
            </div>

            {/* Subject Accuracy + Recent Exams */}
            <div className="grid lg:grid-cols-2 gap-6">
              <div className="rounded-xl bg-[var(--bg-card)] border-2 border-blue-200 dark:border-blue-900 border-t-4 border-t-blue-600 p-5 shadow-xs">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <TrendingUpIcon sx={{ fontSize: 18 }} className="text-blue-600" />
                    <h2 className="font-bold text-sm">Subject Accuracy</h2>
                  </div>
                  <span className="text-xs text-[var(--text-muted)]">Weakest first</span>
                </div>

                {data.subjectHeatmap.length === 0 ? (
                  <div className="py-10 text-center text-sm text-[var(--text-muted)]">
                    <div className="mb-2 opacity-60">
                      <MenuBookIcon fontSize="medium" />
                    </div>
                    Complete your first model test to see subject accuracy here.
                  </div>
                ) : (
                  <div className="space-y-3.5">
                    {data.subjectHeatmap.slice(0, 8).map((sub) => (
                      <Link
                        key={sub.subjectSlug}
                        href={`/topics/${sub.subjectSlug}`}
                        className="block group"
                      >
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="font-medium truncate pr-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            {sub.subjectName}
                          </span>
                          <span className="font-mono-code shrink-0">
                            {sub.correct}/{sub.attempted} ({sub.accuracy}%)
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              sub.level === "strong"
                                ? "bg-green-600"
                                : sub.level === "moderate"
                                ? "bg-amber-500"
                                : "bg-red-600"
                            }`}
                            style={{ width: `${Math.max(4, sub.accuracy)}%` }}
                          />
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div className="rounded-xl bg-[var(--bg-card)] border-2 border-teal-200 dark:border-teal-900 border-t-4 border-t-teal-600 p-5 shadow-xs">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-bold text-sm">Recent Attempts</h2>
                  <Link
                    href="/analytics"
                    className="text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline"
                  >
                    Full Analytics →
                  </Link>
                </div>

                {data.recentAttempts.length === 0 ? (
                  <div className="py-10 text-center text-sm text-[var(--text-muted)]">
                    No exams submitted yet. Start with a preset or custom drill.
                  </div>
                ) : (
                  <div className="divide-y divide-[var(--border-subtle)]">
                    {data.recentAttempts.map((a) => (
                      <Link
                        key={a.id}
                        href={`/exams/${a.id}/review`}
                        className="py-3 flex items-center justify-between gap-3 hover:bg-[var(--bg-subtle)] -mx-2 px-2 rounded-lg transition-colors"
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-medium truncate">{a.title}</div>
                          <div className="text-xs text-[var(--text-muted)] mt-0.5">
                            {new Date(a.submittedAt).toLocaleDateString()} •{" "}
                            <span className="capitalize">{a.mode}</span>
                          </div>
                        </div>
                        {a.summary && (
                          <div className="text-right shrink-0">
                            <div className="text-sm font-bold font-mono-code">
                              {a.summary.netScore}/{a.summary.maxScore}
                            </div>
                            <span
                              className={`text-xs font-semibold ${
                                a.summary.passed
                                  ? "text-green-700 dark:text-green-400"
                                  : "text-red-600 dark:text-red-400"
                              }`}
                            >
                              {a.summary.percentage}% • {a.summary.passed ? "PASS" : "RETRY"}
                            </span>
                          </div>
                        )}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </AppShell>
  );
}
