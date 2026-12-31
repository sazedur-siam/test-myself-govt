"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import {
  AssignmentIcon,
  BarChartIcon,
  EmojiEventsIcon,
  ErrorOutlineIcon,
  InsightsIcon,
  KeyboardIcon,
  MenuBookIcon,
  PieChartIcon,
  PlayArrowIcon,
  SpeedIcon,
  SyncIcon,
  TrackChangesIcon,
  TrendingUpIcon,
} from "@/components/Icons";

interface FullAnalytics {
  overview: {
    totalBankQuestions: number;
    totalExamsTaken: number;
    mainExamsCount: number;
    practiceExamsCount: number;
    uniqueQuestionsPracticed: number;
    coveragePercent: number;
    overallAccuracy: number;
    totalAnswered: number;
    totalCorrect: number;
    totalWrong: number;
    averageNetPercentage: number;
    bestExamPercentage: number;
    passRatePercent: number;
    activeMistakes: number;
    masteredQuestions: number;
    bookmarksCount: number;
    bestEnWpm: number;
    bestBnWpm: number;
  };
  negativeMarkingImpact: {
    totalPositiveMarks: number;
    totalNegativeMarksLost: number;
    totalNetMarks: number;
    totalMaxMarks: number;
  };
  trackReadiness: {
    slug: string;
    titleEn: string;
    titleBn: string;
    gradeRange: string;
    attemptsCount: number;
    averagePercentage: number;
    bestPercentage: number;
    passRate: number;
    uniquePracticed: number;
  }[];
  categoryBreakdown: {
    category: "cse_core" | "ict_basic" | "general";
    label: string;
    attempted: number;
    correct: number;
    wrong: number;
    accuracy: number;
  }[];
  subjectHeatmap: {
    subjectSlug: string;
    subjectName: string;
    subjectNameBn: string;
    category: string;
    attempted: number;
    correct: number;
    wrong: number;
    mistakes: number;
    accuracy: number;
    level: "strong" | "moderate" | "weak";
  }[];
  scoreTrend: {
    id: string;
    title: string;
    mode: "exam" | "practice";
    percentage: number;
    accuracyPercent: number;
    netScore: number;
    maxScore: number;
    negativePenalty: number;
    submittedAt: string;
    passed: boolean;
  }[];
  typingSummary: {
    totalTests: number;
    bestEnWpm: number;
    bestBnWpm: number;
    passedTests: number;
  };
  recentAttempts: {
    id: string;
    title: string;
    mode: "exam" | "practice";
    negativeMarkPerWrong: number;
    submittedAt: string;
    summary?: {
      totalQuestions: number;
      correct: number;
      wrong: number;
      skipped: number;
      negativePenalty: number;
      netScore: number;
      maxScore: number;
      percentage: number;
      accuracyPercent: number;
      passed: boolean;
    };
  }[];
}

export default function ExamAnalyticsPage() {
  const router = useRouter();
  const [data, setData] = useState<FullAnalytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [modeFilter, setModeFilter] = useState<"all" | "exam" | "practice">("all");
  const [startingSub, setStartingSub] = useState<string | null>(null);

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

  const filteredTrend = useMemo(() => {
    if (!data) return [];
    if (modeFilter === "all") return data.scoreTrend;
    return data.scoreTrend.filter((t) => t.mode === modeFilter);
  }, [data, modeFilter]);

  const filteredAttempts = useMemo(() => {
    if (!data) return [];
    if (modeFilter === "all") return data.recentAttempts;
    return data.recentAttempts.filter((a) => a.mode === modeFilter);
  }, [data, modeFilter]);

  const startSubjectDrill = async (subjectSlug: string, subjectName: string) => {
    setStartingSub(subjectSlug);
    try {
      const res = await fetch("/api/attempts/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "practice",
          customConfig: {
            title: `Weak-Area Drill: ${subjectName}`,
            subjectSlugs: [subjectSlug],
            pool: "all",
            count: 15,
            durationMinutes: 15,
            negativeMarkPerWrong: 0.25,
          },
        }),
      });
      const json = await res.json();
      if (res.ok && json.attemptId) {
        router.push(`/exams/${json.attemptId}`);
      }
    } finally {
      setStartingSub(null);
    }
  };

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Demo D Soft Cyan Hero Header */}
        <div className="rounded-xl bg-[#E0F7FA] dark:bg-cyan-950/40 text-[#006064] dark:text-cyan-100 border border-[#B2EBF2] dark:border-cyan-800 border-t-2 border-t-[#00838F] p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#00838F] dark:text-cyan-300">
              Performance Intelligence
            </div>
            <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2 mt-0.5">
              <InsightsIcon />
              Exam Analytics
            </h1>
            <p className="text-xs sm:text-sm text-[#00838F] dark:text-cyan-200 mt-0.5">
              Deep breakdown of your score trends, negative marking loss, subject mastery, and typing readiness.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5 bg-white dark:bg-slate-900 border border-[#80DEEA] dark:border-cyan-800 p-1 rounded-lg self-start shrink-0">
            {(
              [
                ["all", "All Tests"],
                ["exam", "Main Exams"],
                ["practice", "Timed Practice"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setModeFilter(key)}
                className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                  modeFilter === key
                    ? "bg-[#00838F] text-white"
                    : "text-[#006064] dark:text-cyan-200 hover:bg-[#E0F7FA] dark:hover:bg-cyan-950/50"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {loading || !data ? (
          <div className="flex items-center justify-center py-20 gap-2 text-sm text-[var(--text-muted)]">
            <SyncIcon fontSize="small" className="animate-spin" /> Crunching exam analytics...
          </div>
        ) : (
          <>
            {/* 6 Demo D Soft Tinted KPI Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="rounded-xl overflow-hidden bg-[var(--bg-card)] border border-[#B2DFDB] dark:border-teal-800 border-t-2 border-t-[#00796B] shadow-xs">
                <div className="px-4 py-2 bg-[#E0F2F1] dark:bg-teal-950/50 text-[#004D40] dark:text-teal-100 border-b border-[#B2DFDB] dark:border-teal-900 flex items-center justify-between text-xs font-bold">
                  <span>Total Exams Taken</span>
                  <AssignmentIcon sx={{ fontSize: 17 }} />
                </div>
                <div className="p-4">
                  <div className="text-2xl font-bold font-mono-code text-[#00695C] dark:text-teal-300">
                    {data.overview.totalExamsTaken}
                  </div>
                  <div className="mt-1 text-xs text-[var(--text-muted)]">
                    {data.overview.mainExamsCount} Main • {data.overview.practiceExamsCount} Practice
                  </div>
                </div>
              </div>

              <div className="rounded-xl overflow-hidden bg-[var(--bg-card)] border border-[#C8E6C9] dark:border-emerald-800 border-t-2 border-t-[#2E7D32] shadow-xs">
                <div className="px-4 py-2 bg-[#E8F5E9] dark:bg-emerald-950/50 text-[#1B5E20] dark:text-emerald-100 border-b border-[#C8E6C9] dark:border-emerald-900 flex items-center justify-between text-xs font-bold">
                  <span>Average Score &amp; Pass Rate</span>
                  <EmojiEventsIcon sx={{ fontSize: 17 }} />
                </div>
                <div className="p-4">
                  <div className="text-2xl font-bold font-mono-code text-[#2E7D32] dark:text-emerald-300">
                    {data.overview.averageNetPercentage}%
                  </div>
                  <div className="mt-1 text-xs text-[var(--text-muted)]">
                    Pass rate: <strong>{data.overview.passRatePercent}%</strong> • Best:{" "}
                    <strong>{data.overview.bestExamPercentage}%</strong>
                  </div>
                </div>
              </div>

              <div className="rounded-xl overflow-hidden bg-[var(--bg-card)] border border-[#B2EBF2] dark:border-cyan-800 border-t-2 border-t-[#00838F] shadow-xs">
                <div className="px-4 py-2 bg-[#E0F7FA] dark:bg-cyan-950/50 text-[#006064] dark:text-cyan-100 border-b border-[#B2EBF2] dark:border-cyan-900 flex items-center justify-between text-xs font-bold">
                  <span>Overall Accuracy</span>
                  <TrackChangesIcon sx={{ fontSize: 17 }} />
                </div>
                <div className="p-4">
                  <div className="text-2xl font-bold font-mono-code text-[#006064] dark:text-cyan-300">
                    {data.overview.overallAccuracy}%
                  </div>
                  <div className="mt-1 text-xs text-[var(--text-muted)]">
                    {data.overview.totalCorrect} right / {data.overview.totalWrong} wrong
                  </div>
                </div>
              </div>

              <div className="rounded-xl overflow-hidden bg-[var(--bg-card)] border border-rose-200 dark:border-rose-900 border-t-2 border-t-[#C62828] shadow-xs">
                <div className="px-4 py-2 bg-[#FFEBEE] dark:bg-rose-950/50 text-[#B71C1C] dark:text-rose-100 border-b border-rose-200 dark:border-rose-900 flex items-center justify-between text-xs font-bold">
                  <span>Negative Marks Lost</span>
                  <ErrorOutlineIcon sx={{ fontSize: 17 }} />
                </div>
                <div className="p-4">
                  <div className="text-2xl font-bold font-mono-code text-[#C62828] dark:text-rose-400">
                    -{data.negativeMarkingImpact.totalNegativeMarksLost}
                  </div>
                  <div className="mt-1 text-xs text-[var(--text-muted)]">
                    Gross +{data.negativeMarkingImpact.totalPositiveMarks} → Net{" "}
                    {data.negativeMarkingImpact.totalNetMarks}
                  </div>
                </div>
              </div>

              <div className="rounded-xl overflow-hidden bg-[var(--bg-card)] border border-[#CFD8DC] dark:border-slate-700 border-t-2 border-t-[#455A64] shadow-xs">
                <div className="px-4 py-2 bg-[#ECEFF1] dark:bg-slate-800/70 text-[#263238] dark:text-slate-100 border-b border-[#CFD8DC] dark:border-slate-700 flex items-center justify-between text-xs font-bold">
                  <span>Question Bank Coverage</span>
                  <MenuBookIcon sx={{ fontSize: 17 }} />
                </div>
                <div className="p-4">
                  <div className="text-2xl font-bold font-mono-code text-[#37474F] dark:text-slate-200">
                    {data.overview.coveragePercent}%
                  </div>
                  <div className="mt-1 text-xs text-[var(--text-muted)]">
                    {data.overview.uniqueQuestionsPracticed} / {data.overview.totalBankQuestions} unique Qs
                  </div>
                </div>
              </div>

              <div className="rounded-xl overflow-hidden bg-[var(--bg-card)] border border-[#B2DFDB] dark:border-teal-800 border-t-2 border-t-[#00796B] shadow-xs">
                <div className="px-4 py-2 bg-[#E0F2F1] dark:bg-teal-950/50 text-[#004D40] dark:text-teal-100 border-b border-[#B2DFDB] dark:border-teal-900 flex items-center justify-between text-xs font-bold">
                  <span>Mistakes vs Mastered</span>
                  <SpeedIcon sx={{ fontSize: 17 }} />
                </div>
                <div className="p-4">
                  <div className="text-2xl font-bold font-mono-code text-[#00695C] dark:text-teal-300">
                    {data.overview.activeMistakes}{" "}
                    <span className="text-sm font-normal text-[var(--text-muted)]">
                      / {data.overview.masteredQuestions} mastered
                    </span>
                  </div>
                  <Link
                    href="/mistakes"
                    className="mt-1 inline-block text-xs font-bold text-[#00796B] dark:text-teal-300 hover:underline"
                  >
                    Open Mistake Bank →
                  </Link>
                </div>
              </div>
            </div>

            {/* Score Trend Bar Chart — Demo D Teal 50 Header */}
            <div className="rounded-xl overflow-hidden bg-[var(--bg-card)] border border-[#B2DFDB] dark:border-teal-800 border-t-2 border-t-[#00796B] shadow-xs">
              <div className="px-5 py-3 bg-[#E0F2F1] dark:bg-teal-950/50 text-[#004D40] dark:text-teal-100 border-b border-[#B2DFDB] dark:border-teal-900 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <BarChartIcon fontSize="small" />
                  <h2 className="font-bold text-sm">Score Progression (Last {filteredTrend.length} Tests)</h2>
                </div>
                <div className="flex items-center gap-3 text-xs text-[#00695C] dark:text-teal-300">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-xs bg-[#2E7D32]" /> Passed
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-xs bg-[#C62828]" /> Below Pass
                  </span>
                </div>
              </div>
              <div className="p-5">

              {filteredTrend.length === 0 ? (
                <div className="py-10 text-center text-sm text-[var(--text-muted)]">
                  No completed exams in this filter yet.{" "}
                  <Link href="/exams" className="text-[#00796B] font-semibold hover:underline">
                    Take a model test →
                  </Link>
                </div>
              ) : (
                <div className="relative pt-4">
                  {/* 50% Pass Cutoff Reference Line */}
                  <div className="relative h-48 flex items-end gap-2 sm:gap-3 border-b-2 border-slate-300 dark:border-slate-700 px-2 pb-1">
                    <div
                      className="absolute left-0 right-0 border-t border-dashed border-amber-500 pointer-events-none"
                      style={{ bottom: "50%" }}
                    >
                      <span className="absolute -top-4 right-1 text-[10px] font-mono-code font-semibold text-amber-700 dark:text-amber-400">
                        50% Cutoff
                      </span>
                    </div>

                    {filteredTrend.map((pt, idx) => {
                      const heightPct = Math.max(6, Math.min(100, pt.percentage));
                      return (
                        <Link
                          key={pt.id}
                          href={`/exams/${pt.id}/review`}
                          title={`${pt.title}\nScore: ${pt.percentage}% (${pt.netScore}/${pt.maxScore})\nAccuracy: ${pt.accuracyPercent}% • Neg: -${pt.negativePenalty}`}
                          className="flex-1 min-w-[24px] max-w-[56px] h-full flex flex-col justify-end items-center group"
                        >
                          <span className="text-[10px] font-mono-code font-bold mb-1 text-[var(--text-muted)] group-hover:text-[var(--text-main)]">
                            {Math.round(pt.percentage)}%
                          </span>
                          <div
                            className={`w-full rounded-t-md transition-all border ${
                              pt.passed
                                ? "bg-green-600 border-green-700 group-hover:bg-green-700"
                                : "bg-rose-500 border-rose-600 group-hover:bg-rose-600"
                            }`}
                            style={{ height: `${heightPct}%` }}
                          />
                          <span className="text-[10px] font-mono-code text-[var(--text-muted)] mt-1.5">
                            #{idx + 1}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
              </div>
            </div>

            {/* Category Mastery + Typing Readiness */}
            <div className="grid lg:grid-cols-2 gap-5">
              {/* Category Breakdown */}
              <div className="rounded-xl overflow-hidden bg-[var(--bg-card)] border border-[#CFD8DC] dark:border-slate-700 border-t-2 border-t-[#455A64] shadow-xs">
                <div className="px-5 py-3 bg-[#ECEFF1] dark:bg-slate-800/70 text-[#263238] dark:text-slate-100 border-b border-[#CFD8DC] dark:border-slate-700 flex items-center gap-2">
                  <PieChartIcon fontSize="small" />
                  <h2 className="font-bold text-sm">Domain Mastery (CSE vs Ops ICT vs General 9–11)</h2>
                </div>
                <div className="p-5 space-y-4">
                  {data.categoryBreakdown.map((cat) => {
                    const barColor =
                      cat.category === "cse_core"
                        ? "bg-[#00796B]"
                        : cat.category === "ict_basic"
                        ? "bg-[#2E7D32]"
                        : "bg-[#455A64]";
                    return (
                      <div key={cat.category}>
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="font-semibold">{cat.label}</span>
                          <span className="font-mono-code font-bold">
                            {cat.correct}/{cat.attempted} ({cat.accuracy}%)
                          </span>
                        </div>
                        <div className="h-2.5 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                          <div
                            className={`h-full rounded-full ${barColor}`}
                            style={{ width: `${Math.max(cat.attempted > 0 ? 4 : 0, cat.accuracy)}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Typing Benchmark Readiness */}
              <div className="rounded-xl overflow-hidden bg-[var(--bg-card)] border border-[#B2EBF2] dark:border-cyan-800 border-t-2 border-t-[#00838F] shadow-xs">
                <div className="px-5 py-3 bg-[#E0F7FA] dark:bg-cyan-950/50 text-[#006064] dark:text-cyan-100 border-b border-[#B2EBF2] dark:border-cyan-900 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <KeyboardIcon fontSize="small" />
                    <h2 className="font-bold text-sm">Typing Speed Readiness</h2>
                  </div>
                  <Link
                    href="/typing"
                    className="text-xs font-bold px-2.5 py-0.5 rounded bg-white dark:bg-slate-900 border border-[#80DEEA] text-[#006064] dark:text-cyan-200 hover:bg-[#E0F7FA]"
                  >
                    Practice →
                  </Link>
                </div>

                <div className="p-5 space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-semibold">English Typing Target (30 Net WPM)</span>
                      <span className="font-mono-code font-bold">
                        {data.typingSummary.bestEnWpm} / 30 WPM
                      </span>
                    </div>
                    <div className="h-2.5 rounded-full bg-[var(--bg-subtle)] overflow-hidden border border-[var(--border-subtle)]">
                      <div
                        className="h-full rounded-full bg-[#00838F]"
                        style={{
                          width: `${Math.min(100, Math.round((data.typingSummary.bestEnWpm / 30) * 100))}%`,
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-semibold">Bangla Typing Target (25 Net WPM)</span>
                      <span className="font-mono-code font-bold">
                        {data.typingSummary.bestBnWpm} / 25 WPM
                      </span>
                    </div>
                    <div className="h-2.5 rounded-full bg-[var(--bg-subtle)] overflow-hidden border border-[var(--border-subtle)]">
                      <div
                        className="h-full rounded-full bg-[#00796B]"
                        style={{
                          width: `${Math.min(100, Math.round((data.typingSummary.bestBnWpm / 25) * 100))}%`,
                        }}
                      />
                    </div>
                  </div>

                  <div className="text-xs text-[var(--text-muted)] pt-1">
                    Completed <strong>{data.typingSummary.totalTests}</strong> typing test(s) (
                    <strong>{data.typingSummary.passedTests}</strong> passed benchmark).
                  </div>
                </div>
              </div>
            </div>

            {/* Track-by-Track Readiness Cards — Demo D Soft Tinted Headers */}
            <div className="grid md:grid-cols-3 gap-4">
              {data.trackReadiness.map((tr, i) => {
                const styles =
                  i === 0
                    ? {
                        border: "border border-[#B2DFDB] border-t-2 border-t-[#00796B] dark:border-teal-800",
                        header: "bg-[#E0F2F1] dark:bg-teal-950/50 text-[#004D40] dark:text-teal-100 border-b border-[#B2DFDB] dark:border-teal-900",
                        sub: "text-[#00695C] dark:text-teal-300",
                        pill: "bg-white dark:bg-slate-900 border border-[#B2DFDB] text-[#004D40] dark:text-teal-200",
                      }
                    : i === 1
                    ? {
                        border: "border border-[#C8E6C9] border-t-2 border-t-[#2E7D32] dark:border-emerald-800",
                        header: "bg-[#E8F5E9] dark:bg-emerald-950/50 text-[#1B5E20] dark:text-emerald-100 border-b border-[#C8E6C9] dark:border-emerald-900",
                        sub: "text-[#2E7D32] dark:text-emerald-300",
                        pill: "bg-white dark:bg-slate-900 border border-[#C8E6C9] text-[#1B5E20] dark:text-emerald-200",
                      }
                    : {
                        border: "border border-[#CFD8DC] border-t-2 border-t-[#455A64] dark:border-slate-700",
                        header: "bg-[#ECEFF1] dark:bg-slate-800/70 text-[#263238] dark:text-slate-100 border-b border-[#CFD8DC] dark:border-slate-700",
                        sub: "text-[#455A64] dark:text-slate-300",
                        pill: "bg-white dark:bg-slate-900 border border-[#CFD8DC] text-[#263238] dark:text-slate-200",
                      };
                return (
                  <div
                    key={tr.slug}
                    className={`rounded-xl overflow-hidden bg-[var(--bg-card)] ${styles.border} shadow-xs`}
                  >
                    <div className={`px-4 py-3 ${styles.header}`}>
                      <div className="flex items-center justify-between">
                        <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded ${styles.pill}`}>
                          {tr.gradeRange}
                        </span>
                        <span className={`text-xs font-mono-code font-semibold ${styles.sub}`}>
                          {tr.attemptsCount} tests
                        </span>
                      </div>
                      <div className="font-bold text-sm mt-2">{tr.titleEn}</div>
                      <div className={`text-xs font-bangla ${styles.sub}`}>{tr.titleBn}</div>
                    </div>
                    <div className="p-4 grid grid-cols-3 gap-2 text-center">
                      <div>
                        <div className="text-[11px] text-[var(--text-muted)]">Avg</div>
                        <div className="font-mono-code font-bold text-sm">{tr.averagePercentage}%</div>
                      </div>
                      <div>
                        <div className="text-[11px] text-[var(--text-muted)]">Best</div>
                        <div className="font-mono-code font-bold text-sm">{tr.bestPercentage}%</div>
                      </div>
                      <div>
                        <div className="text-[11px] text-[var(--text-muted)]">Pass</div>
                        <div className="font-mono-code font-bold text-sm">{tr.passRate}%</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Subject Mastery Matrix with Instant Targeted Drill — Demo D Green 50 Header */}
            <div className="rounded-xl overflow-hidden bg-[var(--bg-card)] border border-[#C8E6C9] dark:border-emerald-800 border-t-2 border-t-[#2E7D32] shadow-xs">
              <div className="px-5 py-3 bg-[#E8F5E9] dark:bg-emerald-950/50 text-[#1B5E20] dark:text-emerald-100 border-b border-[#C8E6C9] dark:border-emerald-900 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <TrendingUpIcon fontSize="small" />
                  <h2 className="font-bold text-sm">Subject-Wise Performance &amp; Instant Weak-Area Drills</h2>
                </div>
                <span className="text-xs text-[#2E7D32] dark:text-emerald-300">Weakest → strongest</span>
              </div>
              <div className="p-5">

              {data.subjectHeatmap.length === 0 ? (
                <div className="py-8 text-center text-sm text-[var(--text-muted)]">
                  Submit a model test to populate your subject mastery matrix.
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 gap-3">
                  {data.subjectHeatmap.map((sub) => {
                    const borderColor =
                      sub.level === "strong"
                        ? "border-green-300 dark:border-green-900 border-l-green-600"
                        : sub.level === "moderate"
                        ? "border-amber-300 dark:border-amber-900 border-l-amber-500"
                        : "border-rose-300 dark:border-rose-900 border-l-rose-600";
                    const barColor =
                      sub.level === "strong"
                        ? "bg-green-600"
                        : sub.level === "moderate"
                        ? "bg-amber-500"
                        : "bg-rose-600";

                    return (
                      <div
                        key={sub.subjectSlug}
                        className={`rounded-lg border-2 border-l-4 ${borderColor} bg-[var(--bg-page)] p-3.5 space-y-2`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="text-xs font-bold truncate">{sub.subjectName}</div>
                            <div className="text-[11px] text-[var(--text-muted)] font-mono-code">
                              {sub.correct} right • {sub.wrong} wrong • {sub.mistakes} active mistakes
                            </div>
                          </div>
                          <button
                            type="button"
                            disabled={startingSub !== null}
                            onClick={() => startSubjectDrill(sub.subjectSlug, sub.subjectName)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#00796B] text-white text-[11px] font-semibold hover:bg-[#00695C] disabled:opacity-50 shrink-0 cursor-pointer"
                          >
                            <PlayArrowIcon sx={{ fontSize: 14 }} />
                            {startingSub === sub.subjectSlug ? "..." : "Drill"}
                          </button>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-2 rounded-full bg-[var(--bg-card)] overflow-hidden border border-[var(--border-subtle)]">
                            <div
                              className={`h-full rounded-full ${barColor}`}
                              style={{ width: `${Math.max(4, sub.accuracy)}%` }}
                            />
                          </div>
                          <span className="text-xs font-mono-code font-bold w-10 text-right">
                            {sub.accuracy}%
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
              </div>
            </div>

            {/* Complete Exam History Table — Demo D Blue Grey 50 Header */}
            <div className="rounded-xl overflow-hidden bg-[var(--bg-card)] border border-[#CFD8DC] dark:border-slate-700 border-t-2 border-t-[#455A64] shadow-xs">
              <div className="px-5 py-3 bg-[#ECEFF1] dark:bg-slate-800/70 text-[#263238] dark:text-slate-100 border-b border-[#CFD8DC] dark:border-slate-700 font-bold text-sm">
                Exam History ({filteredAttempts.length})
              </div>
              <div className="p-5">
              {filteredAttempts.length === 0 ? (
                <div className="py-8 text-center text-sm text-[var(--text-muted)]">
                  No attempts recorded yet.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b-2 border-[var(--border-subtle)] text-[var(--text-muted)] text-left">
                        <th className="py-2 pr-3">Date</th>
                        <th className="py-2 pr-3">Exam</th>
                        <th className="py-2 px-2">Mode</th>
                        <th className="py-2 px-2">R / W / S</th>
                        <th className="py-2 px-2">Neg Lost</th>
                        <th className="py-2 px-2">Net Score</th>
                        <th className="py-2 px-2">Accuracy</th>
                        <th className="py-2 pl-2 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-subtle)]">
                      {filteredAttempts.map((a) => (
                        <tr key={a.id} className="hover:bg-[var(--bg-subtle)]/60">
                          <td className="py-2.5 pr-3 text-[var(--text-muted)] whitespace-nowrap">
                            {new Date(a.submittedAt).toLocaleDateString()}
                          </td>
                          <td className="py-2.5 pr-3 font-medium max-w-[220px] truncate">
                            {a.title}
                          </td>
                          <td className="py-2.5 px-2">
                            <span
                              className={`px-2 py-0.5 rounded font-semibold text-[11px] ${
                                a.mode === "exam"
                                  ? "bg-[#E0F2F1] text-[#00695C] border border-[#B2DFDB] dark:bg-teal-950 dark:text-teal-300"
                                  : "bg-[#E8F5E9] text-[#2E7D32] border border-[#C8E6C9] dark:bg-emerald-950 dark:text-emerald-300"
                              }`}
                            >
                              {a.mode === "exam" ? "Main" : "Practice"}
                            </span>
                          </td>
                          <td className="py-2.5 px-2 font-mono-code whitespace-nowrap">
                            {a.summary
                              ? `${a.summary.correct} / ${a.summary.wrong} / ${a.summary.skipped}`
                              : "—"}
                          </td>
                          <td className="py-2.5 px-2 font-mono-code text-rose-600">
                            {a.summary ? `-${a.summary.negativePenalty}` : "—"}
                          </td>
                          <td className="py-2.5 px-2 font-mono-code font-bold whitespace-nowrap">
                            {a.summary ? (
                              <span
                                className={
                                  a.summary.passed
                                    ? "text-green-700 dark:text-green-400"
                                    : "text-rose-600 dark:text-rose-400"
                                }
                              >
                                {a.summary.netScore}/{a.summary.maxScore} ({a.summary.percentage}%)
                              </span>
                            ) : (
                              "—"
                            )}
                          </td>
                          <td className="py-2.5 px-2 font-mono-code">
                            {a.summary ? `${a.summary.accuracyPercent}%` : "—"}
                          </td>
                          <td className="py-2.5 pl-2 text-right">
                            <Link
                              href={`/exams/${a.id}/review`}
                              className="font-semibold text-[#00796B] dark:text-teal-300 hover:underline"
                            >
                              Review →
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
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
