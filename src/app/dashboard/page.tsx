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
        {/* Demo D Soft Tinted Hero Header Banner */}
        <div className="rounded-xl bg-[#E0F2F1] dark:bg-teal-950/40 text-[#004D40] dark:text-teal-100 border border-[#B2DFDB] dark:border-teal-800 border-t-4 border-t-[#00796B] p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#00695C] dark:text-teal-300">
              Preparation Command Center
            </div>
            <h1 className="text-2xl font-bold tracking-tight mt-0.5">Dashboard</h1>
            <p className="text-xs sm:text-sm text-[#00695C] dark:text-teal-200 mt-0.5">
              Overview of your IT/CSE, Computer Operator, and Strict Grade 9–11 preparation.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/topics"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#80CBC4] text-[#00695C] dark:text-teal-200 text-xs sm:text-sm font-bold hover:bg-[#F0FDF9] transition-colors"
            >
              <CategoryIcon sx={{ fontSize: 18 }} />
              Topics &amp; Study
            </Link>
            <Link
              href="/exams"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#00796B] text-white text-xs sm:text-sm font-bold hover:bg-[#00695C] transition-colors"
            >
              <PlayArrowIcon fontSize="small" />
              Take Model Test
            </Link>
            {data && data.overview.activeMistakes > 0 && (
              <button
                type="button"
                onClick={startMistakeDrill}
                disabled={startingDrill}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#455A64] text-white text-xs sm:text-sm font-bold hover:bg-[#37474F] transition-colors cursor-pointer"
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
            {/* Top KPI Cards — Demo D Soft Tinted MUI Headers */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-xl overflow-hidden bg-[var(--bg-card)] border border-[#B2DFDB] dark:border-teal-800 border-t-4 border-t-[#00796B] shadow-xs">
                <div className="px-4 py-2 bg-[#E0F2F1] dark:bg-teal-950/50 text-[#004D40] dark:text-teal-100 border-b border-[#B2DFDB] dark:border-teal-900 flex items-center justify-between text-xs font-bold">
                  <span>Exams Completed</span>
                  <AssignmentIcon sx={{ fontSize: 17 }} />
                </div>
                <div className="p-4">
                  <div className="text-2xl font-bold font-mono-code text-[#00695C] dark:text-teal-300">
                    {data.overview.totalExamsTaken}
                  </div>
                  <div className="mt-1 text-xs text-[var(--text-muted)]">
                    {data.overview.uniqueQuestionsPracticed} / {data.overview.totalBankQuestions} Qs practiced
                  </div>
                </div>
              </div>

              <div className="rounded-xl overflow-hidden bg-[var(--bg-card)] border border-[#C8E6C9] dark:border-emerald-800 border-t-4 border-t-[#2E7D32] shadow-xs">
                <div className="px-4 py-2 bg-[#E8F5E9] dark:bg-emerald-950/50 text-[#1B5E20] dark:text-emerald-100 border-b border-[#C8E6C9] dark:border-emerald-900 flex items-center justify-between text-xs font-bold">
                  <span>Overall Accuracy</span>
                  <TrackChangesIcon sx={{ fontSize: 17 }} />
                </div>
                <div className="p-4">
                  <div className="text-2xl font-bold font-mono-code text-[#2E7D32] dark:text-emerald-300">
                    {data.overview.overallAccuracy}%
                  </div>
                  <div className="mt-1 text-xs text-[var(--text-muted)]">
                    Target ≥ 75% for safe cutoffs
                  </div>
                </div>
              </div>

              <div className="rounded-xl overflow-hidden bg-[var(--bg-card)] border border-[#CFD8DC] dark:border-slate-700 border-t-4 border-t-[#455A64] shadow-xs">
                <div className="px-4 py-2 bg-[#ECEFF1] dark:bg-slate-800/70 text-[#263238] dark:text-slate-100 border-b border-[#CFD8DC] dark:border-slate-700 flex items-center justify-between text-xs font-bold">
                  <span>Mistake Bank</span>
                  <ErrorOutlineIcon sx={{ fontSize: 17 }} />
                </div>
                <div className="p-4">
                  <div className="text-2xl font-bold font-mono-code text-[#37474F] dark:text-slate-200">
                    {data.overview.activeMistakes}
                  </div>
                  <div className="mt-1 text-xs text-[var(--text-muted)]">
                    {data.overview.bookmarksCount} bookmarked
                  </div>
                </div>
              </div>

              <div className="rounded-xl overflow-hidden bg-[var(--bg-card)] border border-[#B2EBF2] dark:border-cyan-800 border-t-4 border-t-[#00838F] shadow-xs">
                <div className="px-4 py-2 bg-[#E0F7FA] dark:bg-cyan-950/50 text-[#006064] dark:text-cyan-100 border-b border-[#B2EBF2] dark:border-cyan-900 flex items-center justify-between text-xs font-bold">
                  <span>Best Net Typing</span>
                  <KeyboardIcon sx={{ fontSize: 17 }} />
                </div>
                <div className="p-4">
                  <div className="text-2xl font-bold font-mono-code text-[#006064] dark:text-cyan-300">
                    {data.overview.bestEnWpm || "—"}{" "}
                    <span className="text-xs font-normal text-[var(--text-muted)]">EN</span>
                    {" / "}
                    {data.overview.bestBnWpm || "—"}{" "}
                    <span className="text-xs font-normal text-[var(--text-muted)]">BN</span>
                  </div>
                  <Link
                    href="/typing"
                    className="mt-1 inline-block text-xs font-semibold text-[#00838F] dark:text-cyan-300 hover:underline"
                  >
                    Open typing test →
                  </Link>
                </div>
              </div>
            </div>

            {/* 3 Target Track Cards — Demo D Soft Tinted Style */}
            <div className="grid md:grid-cols-3 gap-4">
              {data.trackReadiness.map((t, idx) => {
                const accent =
                  idx === 0
                    ? {
                        border: "border border-[#B2DFDB] border-t-4 border-t-[#00796B] dark:border-teal-800",
                        header: "bg-[#E0F2F1] dark:bg-teal-950/50 text-[#004D40] dark:text-teal-100 border-b border-[#B2DFDB] dark:border-teal-900",
                        sub: "text-[#00695C] dark:text-teal-300",
                        bar: "bg-[#00796B]",
                        link: "text-[#00695C] dark:text-teal-300",
                      }
                    : idx === 1
                    ? {
                        border: "border border-[#C8E6C9] border-t-4 border-t-[#2E7D32] dark:border-emerald-800",
                        header: "bg-[#E8F5E9] dark:bg-emerald-950/50 text-[#1B5E20] dark:text-emerald-100 border-b border-[#C8E6C9] dark:border-emerald-900",
                        sub: "text-[#2E7D32] dark:text-emerald-300",
                        bar: "bg-[#2E7D32]",
                        link: "text-[#2E7D32] dark:text-emerald-300",
                      }
                    : {
                        border: "border border-[#CFD8DC] border-t-4 border-t-[#455A64] dark:border-slate-700",
                        header: "bg-[#ECEFF1] dark:bg-slate-800/70 text-[#263238] dark:text-slate-100 border-b border-[#CFD8DC] dark:border-slate-700",
                        sub: "text-[#455A64] dark:text-slate-300",
                        bar: "bg-[#455A64]",
                        link: "text-[#37474F] dark:text-slate-200",
                      };
                return (
                  <div
                    key={t.slug}
                    className={`rounded-xl overflow-hidden bg-[var(--bg-card)] ${accent.border} shadow-xs flex flex-col justify-between`}
                  >
                    <div>
                      <div className={`px-4 py-3 ${accent.header}`}>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border border-black/10">
                            {t.gradeRange}
                          </span>
                          <span className={`text-xs font-mono-code font-semibold ${accent.sub}`}>
                            {t.attemptsCount} exam(s)
                          </span>
                        </div>
                        <h2 className="mt-2 font-bold text-base leading-snug">{t.titleEn}</h2>
                        <p className={`text-xs font-bangla ${accent.sub}`}>{t.titleBn}</p>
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
              <div className="rounded-xl overflow-hidden bg-[var(--bg-card)] border border-[#B2DFDB] dark:border-teal-800 border-t-4 border-t-[#00796B] shadow-xs">
                <div className="px-5 py-3 bg-[#E0F2F1] dark:bg-teal-950/50 text-[#004D40] dark:text-teal-100 border-b border-[#B2DFDB] dark:border-teal-900 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <TrendingUpIcon sx={{ fontSize: 18 }} />
                    <h2 className="font-bold text-sm">Subject Accuracy</h2>
                  </div>
                  <span className="text-xs text-[#00695C] dark:text-teal-300 font-medium">Weakest first</span>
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
                          <span className="font-semibold truncate pr-2 group-hover:text-[#00796B] dark:group-hover:text-teal-300 transition-colors">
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
                                ? "bg-[#2E7D32]"
                                : sub.level === "moderate"
                                ? "bg-[#00838F]"
                                : "bg-[#C62828]"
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

              <div className="rounded-xl overflow-hidden bg-[var(--bg-card)] border border-[#C8E6C9] dark:border-emerald-800 border-t-4 border-t-[#2E7D32] shadow-xs">
                <div className="px-5 py-3 bg-[#E8F5E9] dark:bg-emerald-950/50 text-[#1B5E20] dark:text-emerald-100 border-b border-[#C8E6C9] dark:border-emerald-900 flex items-center justify-between">
                  <h2 className="font-bold text-sm">Recent Attempts</h2>
                  <Link
                    href="/analytics"
                    className="text-xs font-bold px-2.5 py-0.5 rounded bg-white dark:bg-slate-900 border border-[#A5D6A7] text-[#1B5E20] dark:text-emerald-200 hover:bg-[#F1F8E9]"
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
