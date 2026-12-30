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
        {/* Solid Color Hero Header Banner */}
        <div className="rounded-xl bg-blue-700 text-white border-2 border-blue-800 p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-blue-200">
              Preparation Command Center
            </div>
            <h1 className="text-2xl font-bold tracking-tight mt-0.5">Dashboard</h1>
            <p className="text-xs sm:text-sm text-blue-100 mt-0.5">
              Overview of your IT/CSE, Computer Operator, and Strict Grade 9–11 preparation.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/topics"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white text-blue-700 text-xs sm:text-sm font-bold hover:bg-blue-50 transition-colors"
            >
              <CategoryIcon sx={{ fontSize: 18 }} />
              Topics &amp; Study
            </Link>
            <Link
              href="/exams"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-amber-400 text-slate-950 text-xs sm:text-sm font-bold hover:bg-amber-300 transition-colors"
            >
              <PlayArrowIcon fontSize="small" />
              Take Model Test
            </Link>
            {data && data.overview.activeMistakes > 0 && (
              <button
                type="button"
                onClick={startMistakeDrill}
                disabled={startingDrill}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-orange-600 text-white border border-orange-400 text-xs sm:text-sm font-bold hover:bg-orange-700 transition-colors cursor-pointer"
              >
                <ErrorOutlineIcon sx={{ fontSize: 18 }} />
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
            {/* Top KPI Cards — Solid Color-Header EdTech Classic */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-xl overflow-hidden bg-[var(--bg-card)] border-2 border-blue-600 shadow-xs">
                <div className="px-4 py-2 bg-blue-600 text-white flex items-center justify-between text-xs font-bold">
                  <span>Exams Completed</span>
                  <AssignmentIcon sx={{ fontSize: 17 }} />
                </div>
                <div className="p-4">
                  <div className="text-2xl font-bold font-mono-code text-blue-700 dark:text-blue-400">
                    {data.overview.totalExamsTaken}
                  </div>
                  <div className="mt-1 text-xs text-[var(--text-muted)]">
                    {data.overview.uniqueQuestionsPracticed} / {data.overview.totalBankQuestions} Qs practiced
                  </div>
                </div>
              </div>

              <div className="rounded-xl overflow-hidden bg-[var(--bg-card)] border-2 border-teal-600 shadow-xs">
                <div className="px-4 py-2 bg-teal-600 text-white flex items-center justify-between text-xs font-bold">
                  <span>Overall Accuracy</span>
                  <TrackChangesIcon sx={{ fontSize: 17 }} />
                </div>
                <div className="p-4">
                  <div className="text-2xl font-bold font-mono-code text-teal-700 dark:text-teal-400">
                    {data.overview.overallAccuracy}%
                  </div>
                  <div className="mt-1 text-xs text-[var(--text-muted)]">
                    Target ≥ 75% for safe cutoffs
                  </div>
                </div>
              </div>

              <div className="rounded-xl overflow-hidden bg-[var(--bg-card)] border-2 border-orange-600 shadow-xs">
                <div className="px-4 py-2 bg-orange-600 text-white flex items-center justify-between text-xs font-bold">
                  <span>Mistake Bank</span>
                  <ErrorOutlineIcon sx={{ fontSize: 17 }} />
                </div>
                <div className="p-4">
                  <div className="text-2xl font-bold font-mono-code text-orange-700 dark:text-orange-400">
                    {data.overview.activeMistakes}
                  </div>
                  <div className="mt-1 text-xs text-[var(--text-muted)]">
                    {data.overview.bookmarksCount} bookmarked
                  </div>
                </div>
              </div>

              <div className="rounded-xl overflow-hidden bg-[var(--bg-card)] border-2 border-indigo-600 shadow-xs">
                <div className="px-4 py-2 bg-indigo-600 text-white flex items-center justify-between text-xs font-bold">
                  <span>Best Net Typing</span>
                  <KeyboardIcon sx={{ fontSize: 17 }} />
                </div>
                <div className="p-4">
                  <div className="text-2xl font-bold font-mono-code text-indigo-700 dark:text-indigo-400">
                    {data.overview.bestEnWpm || "—"}{" "}
                    <span className="text-xs font-normal text-[var(--text-muted)]">EN</span>
                    {" / "}
                    {data.overview.bestBnWpm || "—"}{" "}
                    <span className="text-xs font-normal text-[var(--text-muted)]">BN</span>
                  </div>
                  <Link
                    href="/typing"
                    className="mt-1 inline-block text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    Open typing test →
                  </Link>
                </div>
              </div>
            </div>

            {/* 3 Target Track Cards — Solid Color-Header Style */}
            <div className="grid md:grid-cols-3 gap-4">
              {data.trackReadiness.map((t, idx) => {
                const accent =
                  idx === 0
                    ? {
                        border: "border-2 border-blue-600",
                        header: "bg-blue-600 text-white",
                        bar: "bg-blue-600",
                        link: "text-blue-700 dark:text-blue-400",
                      }
                    : idx === 1
                    ? {
                        border: "border-2 border-teal-600",
                        header: "bg-teal-600 text-white",
                        bar: "bg-teal-600",
                        link: "text-teal-700 dark:text-teal-400",
                      }
                    : {
                        border: "border-2 border-indigo-600",
                        header: "bg-indigo-600 text-white",
                        bar: "bg-indigo-600",
                        link: "text-indigo-700 dark:text-indigo-400",
                      };
                return (
                  <div
                    key={t.slug}
                    className={`rounded-xl overflow-hidden bg-[var(--bg-card)] ${accent.border} shadow-xs flex flex-col justify-between`}
                  >
                    <div>
                      <div className={`px-4 py-3 ${accent.header}`}>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded bg-white text-slate-900">
                            {t.gradeRange}
                          </span>
                          <span className="text-xs font-mono-code text-white/90 font-semibold">
                            {t.attemptsCount} exam(s)
                          </span>
                        </div>
                        <h2 className="mt-2 font-bold text-base leading-snug">{t.titleEn}</h2>
                        <p className="text-xs text-white/85 font-bangla">{t.titleBn}</p>
                      </div>

                      <div className="p-4">
                        <div className="flex items-center justify-between text-xs mb-1.5">
                          <span className="text-[var(--text-muted)] font-medium">Avg Score</span>
                          <span className="font-mono-code font-bold">
                            {t.averagePercentage}%
                          </span>
                        </div>
                        <div className="h-2.5 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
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
                      className={`px-4 py-3 inline-flex items-center justify-between text-xs font-bold ${accent.link} border-t border-[var(--border-subtle)] bg-[var(--bg-page)] hover:underline`}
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
              <div className="rounded-xl overflow-hidden bg-[var(--bg-card)] border-2 border-blue-600 shadow-xs">
                <div className="px-5 py-3 bg-blue-600 text-white flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <TrendingUpIcon sx={{ fontSize: 18 }} />
                    <h2 className="font-bold text-sm">Subject Accuracy</h2>
                  </div>
                  <span className="text-xs text-blue-100 font-medium">Weakest first</span>
                </div>
                <div className="p-5">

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
                          <span className="font-semibold truncate pr-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            {sub.subjectName}
                          </span>
                          <span className="font-mono-code shrink-0 font-bold">
                            {sub.correct}/{sub.attempted} ({sub.accuracy}%)
                          </span>
                        </div>
                        <div className="h-2.5 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              sub.level === "strong"
                                ? "bg-emerald-600"
                                : sub.level === "moderate"
                                ? "bg-orange-500"
                                : "bg-rose-600"
                            }`}
                            style={{ width: `${Math.max(4, sub.accuracy)}%` }}
                          />
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
                </div>
              </div>

              <div className="rounded-xl overflow-hidden bg-[var(--bg-card)] border-2 border-teal-600 shadow-xs">
                <div className="px-5 py-3 bg-teal-600 text-white flex items-center justify-between">
                  <h2 className="font-bold text-sm">Recent Attempts</h2>
                  <Link
                    href="/analytics"
                    className="text-xs font-bold px-2.5 py-0.5 rounded bg-white text-teal-700 hover:bg-teal-50"
                  >
                    Full Analytics →
                  </Link>
                </div>
                <div className="p-5">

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
                        className="py-3 flex items-center justify-between gap-3 hover:bg-[var(--bg-subtle)]/60 -mx-2 px-2 rounded-lg transition-colors"
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-semibold truncate">{a.title}</div>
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
                              className={`text-xs font-bold ${
                                a.summary.passed
                                  ? "text-emerald-700 dark:text-emerald-400"
                                  : "text-rose-600 dark:text-rose-400"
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
            </div>
          </>
        )}
      </div>
    </AppShell>
  );
}
