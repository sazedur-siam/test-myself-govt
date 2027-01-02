"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import {
  AccessTimeIcon,
  AutoAwesomeIcon,
  FilterListIcon,
  PlayArrowIcon,
  QuizIcon,
  SyncIcon,
  TuneIcon,
} from "@/components/Icons";
import {
  EXAM_PATTERNS,
  EXAM_TRACKS,
  SOURCE_CATEGORIES,
  type TrackSlug,
} from "@/lib/tracks";

interface ModelTestItem {
  id: string;
  slug: string;
  title: string;
  titleBn: string;
  description: string;
  trackSlug: TrackSlug;
  examPattern: string;
  examType: string;
  durationMinutes: number;
  totalMarks: number;
  negativeMarkPerWrong: number;
  passPercentage: number;
  questionCount: number;
  sections: { title: string; subjectSlug: string; count: number }[];
  userStats?: {
    attemptsCount: number;
    bestPercentage: number;
    latestPercentage: number;
    bestScore: number;
    latestScore: number;
    latestAttemptId: string;
    passedOnce: boolean;
  } | null;
}

interface SubjectItem {
  slug: string;
  nameEn: string;
  nameBn: string;
  category: string;
  questionCount: number;
}

function ExamsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialTrack = searchParams.get("track") || "all";

  const [tab, setTab] = useState<"presets" | "custom">("presets");
  const [trackFilter, setTrackFilter] = useState<string>(initialTrack);
  const [tests, setTests] = useState<ModelTestItem[]>([]);
  const [subjects, setSubjects] = useState<SubjectItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [startingId, setStartingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const [customTitle, setCustomTitle] = useState("");
  const [customTrack, setCustomTrack] = useState<string>("all");
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [customPattern, setCustomPattern] = useState<string>("all");
  const [customSource, setCustomSource] = useState<string>("all");
  const [customPool, setCustomPool] = useState<"all" | "unseen" | "mistakes" | "bookmarked">("all");
  const [customCount, setCustomCount] = useState(20);
  const [customDuration, setCustomDuration] = useState(20);
  const [customNegative, setCustomNegative] = useState(0.25);
  const [customMode, setCustomMode] = useState<"exam" | "practice">("exam");

  useEffect(() => {
    Promise.all([
      fetch("/api/model-tests").then((r) => (r.ok ? r.json() : { modelTests: [] })),
      fetch("/api/subjects").then((r) => (r.ok ? r.json() : { subjects: [] })),
    ])
      .then(([tJson, sJson]) => {
        setTests(tJson.modelTests || []);
        setSubjects(sJson.subjects || []);
      })
      .finally(() => setLoading(false));
  }, []);

  const filteredTests =
    trackFilter === "all" ? tests : tests.filter((t) => t.trackSlug === trackFilter);

  const startPreset = async (modelTestId: string, mode: "exam" | "practice") => {
    setError("");
    setStartingId(`${modelTestId}:${mode}`);
    try {
      const res = await fetch("/api/attempts/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ modelTestId, mode }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Could not start test");
        return;
      }
      router.push(`/exams/${json.attemptId}`);
    } finally {
      setStartingId(null);
    }
  };

  const toggleSubject = (slug: string) => {
    setSelectedSubjects((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const startCustom = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setStartingId("custom");
    try {
      const res = await fetch("/api/attempts/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: customMode,
          customConfig: {
            title: customTitle.trim() || undefined,
            trackSlug: customTrack === "all" ? undefined : customTrack,
            subjectSlugs: selectedSubjects,
            examPattern: customPattern === "all" ? undefined : customPattern,
            sourceCategory: customSource === "all" ? undefined : customSource,
            pool: customPool,
            count: customCount,
            durationMinutes: customDuration,
            negativeMarkPerWrong: customNegative,
            passPercentage: 50,
          },
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Could not start custom test");
        return;
      }
      router.push(`/exams/${json.attemptId}`);
    } finally {
      setStartingId(null);
    }
  };

  const subjectsWithQs = subjects.filter((s) => s.questionCount > 0);

  return (
    <div className="space-y-6">
      {/* Demo D Soft Green Hero Banner */}
      <div className="rounded-xl bg-[#E8F5E9] dark:bg-emerald-950/40 text-[#1B5E20] dark:text-emerald-100 border border-[#C8E6C9] dark:border-emerald-800 border-t-2 border-t-[#2E7D32] p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#2E7D32] dark:text-emerald-300">
            Full-Page Question Paper + Right-Side OMR Sheet
          </div>
          <h1 className="text-2xl font-bold tracking-tight mt-0.5">Model Tests</h1>
          <p className="text-xs sm:text-sm text-[#2E7D32] dark:text-emerald-200 mt-0.5">
            Take preset exams or build a custom test from any subjects or your Mistake Bank.
          </p>
        </div>

        <div className="inline-flex rounded-lg border border-[#A5D6A7] dark:border-emerald-800 bg-white dark:bg-slate-900 p-1 self-start shrink-0">
          <button
            type="button"
            onClick={() => setTab("presets")}
            className={`px-3.5 py-2 rounded-md text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer ${
              tab === "presets"
                ? "bg-[#2E7D32] text-white"
                : "text-[#2E7D32] dark:text-emerald-200 hover:bg-[#E8F5E9] dark:hover:bg-emerald-950/40"
            }`}
          >
            <QuizIcon sx={{ fontSize: 16 }} />
            Preset Tests
          </button>
          <button
            type="button"
            onClick={() => setTab("custom")}
            className={`px-3.5 py-2 rounded-md text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer ${
              tab === "custom"
                ? "bg-[#2E7D32] text-white"
                : "text-[#2E7D32] dark:text-emerald-200 hover:bg-[#E8F5E9] dark:hover:bg-emerald-950/40"
            }`}
          >
            <TuneIcon sx={{ fontSize: 16 }} />
            Custom Builder
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 px-4 py-3 text-sm text-red-700 dark:text-red-300">
          {error}
        </div>
      )}

      {tab === "presets" ? (
        <>
          <div className="flex flex-wrap items-center gap-2">
            <FilterListIcon sx={{ fontSize: 18 }} className="text-[var(--text-muted)] mr-1" />
            <button
              type="button"
              onClick={() => setTrackFilter("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                trackFilter === "all"
                  ? "bg-[#00796B] text-white border-[#00796B]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-card)] hover:bg-[var(--bg-subtle)]"
              }`}
            >
              All Tracks ({tests.length})
            </button>
            {EXAM_TRACKS.map((tr) => (
              <button
                key={tr.slug}
                type="button"
                onClick={() => setTrackFilter(tr.slug)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  trackFilter === tr.slug
                    ? "bg-[#00796B] text-white border-[#00796B]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-card)] hover:bg-[var(--bg-subtle)]"
                }`}
              >
                {tr.titleEn} ({tr.gradeRange})
              </button>
            ))}
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-16 text-[var(--text-muted)] gap-2 text-sm">
              <SyncIcon fontSize="small" className="animate-spin" /> Loading model tests...
            </div>
          ) : filteredTests.length === 0 ? (
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-10 text-center text-sm text-[var(--text-muted)]">
              No preset model tests found in this track yet.
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-5">
              {filteredTests.map((t) => {
                const track = EXAM_TRACKS.find((x) => x.slug === t.trackSlug);
                const accent =
                  t.trackSlug === "technical-ict-8-10"
                    ? {
                        border: "border border-[#B2DFDB] border-t-2 border-t-[#00796B] dark:border-teal-800",
                        header: "bg-[#E0F2F1] dark:bg-teal-950/50 text-[#004D40] dark:text-teal-100 border-b border-[#B2DFDB] dark:border-teal-900",
                        sub: "text-[#00695C] dark:text-teal-300",
                        pill: "bg-white dark:bg-slate-900 border border-[#B2DFDB] text-[#004D40] dark:text-teal-200",
                        btnMain: "bg-[#00796B] hover:bg-[#00695C] text-white",
                        btnAlt: "border-[#80CBC4] text-[#00695C] dark:text-teal-300 hover:bg-[#E0F2F1] dark:hover:bg-teal-950/50",
                      }
                    : t.trackSlug === "computer-ops-11-16"
                    ? {
                        border: "border border-[#C8E6C9] border-t-2 border-t-[#2E7D32] dark:border-emerald-800",
                        header: "bg-[#E8F5E9] dark:bg-emerald-950/50 text-[#1B5E20] dark:text-emerald-100 border-b border-[#C8E6C9] dark:border-emerald-900",
                        sub: "text-[#2E7D32] dark:text-emerald-300",
                        pill: "bg-white dark:bg-slate-900 border border-[#C8E6C9] text-[#1B5E20] dark:text-emerald-200",
                        btnMain: "bg-[#2E7D32] hover:bg-[#1B5E20] text-white",
                        btnAlt: "border-[#A5D6A7] text-[#1B5E20] dark:text-emerald-300 hover:bg-[#E8F5E9] dark:hover:bg-emerald-950/50",
                      }
                    : {
                        border: "border border-[#CFD8DC] border-t-2 border-t-[#455A64] dark:border-slate-700",
                        header: "bg-[#ECEFF1] dark:bg-slate-800/70 text-[#263238] dark:text-slate-100 border-b border-[#CFD8DC] dark:border-slate-700",
                        sub: "text-[#455A64] dark:text-slate-300",
                        pill: "bg-white dark:bg-slate-900 border border-[#CFD8DC] text-[#263238] dark:text-slate-200",
                        btnMain: "bg-[#455A64] hover:bg-[#37474F] text-white",
                        btnAlt: "border-[#B0BEC5] text-[#37474F] dark:text-slate-200 hover:bg-[#ECEFF1] dark:hover:bg-slate-800/60",
                      };
                return (
                  <div
                    key={t.id}
                    className={`rounded-xl overflow-hidden bg-[var(--bg-card)] ${accent.border} shadow-xs flex flex-col justify-between`}
                  >
                    <div>
                      <div className={`px-5 py-3.5 ${accent.header}`}>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded ${accent.pill}`}>
                            {track?.gradeRange ?? t.trackSlug}
                          </span>
                          <div className={`flex items-center gap-2 text-xs font-mono-code font-semibold ${accent.sub}`}>
                            <span>{t.questionCount} Qs</span>
                            <span>•</span>
                            <span className="inline-flex items-center gap-1">
                              <AccessTimeIcon sx={{ fontSize: 14 }} /> {t.durationMinutes}m
                            </span>
                            <span>•</span>
                            <span>Neg -{t.negativeMarkPerWrong}</span>
                            <span>•</span>
                            <span>Pass 50%</span>
                          </div>
                        </div>

                        <h2 className="text-base font-bold leading-snug mt-2.5">{t.title}</h2>
                        {t.titleBn && (
                          <p className={`text-xs font-bangla mt-0.5 ${accent.sub}`}>
                            {t.titleBn}
                          </p>
                        )}
                      </div>

                      <div className="p-5">
                        <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                          {t.description}
                        </p>

                        {t.userStats && (
                          <div className="mt-3 rounded-lg border border-[#C8E6C9] dark:border-emerald-800 bg-[#E8F5E9]/70 dark:bg-emerald-950/40 px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-bold text-[#1B5E20] dark:text-emerald-200">
                                ✓ Completed
                              </span>
                              <span className="text-[#2E7D32]/60">•</span>
                              <span className="font-mono-code font-bold text-[#1B5E20] dark:text-emerald-100">
                                {t.userStats.latestScore}/{t.totalMarks} ({t.userStats.latestPercentage}%)
                              </span>
                              <span className="text-[11px] text-[#2E7D32] dark:text-emerald-300 font-mono-code">
                                Best: {t.userStats.bestPercentage}% ({t.userStats.attemptsCount})
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => router.push(`/exams/${t.userStats!.latestAttemptId}/review`)}
                              className="text-[11px] font-bold text-[#1B5E20] dark:text-emerald-200 hover:underline cursor-pointer"
                            >
                              View Result →
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="px-5 py-3.5 border-t border-[var(--border-subtle)] bg-[var(--bg-page)]/60 flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => startPreset(t.id, "exam")}
                        disabled={startingId !== null}
                        className={`flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold disabled:opacity-60 transition-colors cursor-pointer ${accent.btnMain}`}
                      >
                        {startingId === `${t.id}:exam` ? (
                          <SyncIcon sx={{ fontSize: 15 }} className="animate-spin" />
                        ) : (
                          <PlayArrowIcon sx={{ fontSize: 18 }} />
                        )}
                        Main Exam ({t.durationMinutes}m)
                      </button>
                      <button
                        type="button"
                        onClick={() => startPreset(t.id, "practice")}
                        disabled={startingId !== null}
                        className={`px-4 py-2 rounded-lg border bg-[var(--bg-card)] text-xs font-bold disabled:opacity-60 transition-colors cursor-pointer ${accent.btnAlt}`}
                      >
                        {startingId === `${t.id}:practice` ? "Starting..." : `Practice (${t.durationMinutes}m)`}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      ) : (
        <form
          onSubmit={startCustom}
          className="rounded-xl overflow-hidden bg-[var(--bg-card)] border border-[#B2DFDB] dark:border-teal-800 border-t-2 border-t-[#00796B] shadow-xs"
        >
          <div className="px-6 py-4 bg-[#E0F2F1] dark:bg-teal-950/50 text-[#004D40] dark:text-teal-100 border-b border-[#B2DFDB] dark:border-teal-900 flex items-center gap-2.5">
            <AutoAwesomeIcon fontSize="small" />
            <div>
              <h2 className="font-bold text-base">Custom Dynamic Test Generator</h2>
              <p className="text-xs text-[#00695C] dark:text-teal-300">
                Combine subjects, exam patterns, or your Mistake Bank into a timed OMR test.
              </p>
            </div>
          </div>
          <div className="p-6 space-y-6">

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1.5">Test Title (optional)</label>
              <input
                type="text"
                value={customTitle}
                onChange={(e) => setCustomTitle(e.target.value)}
                placeholder="e.g., DBMS + OS Rapid Drill"
                className="w-full px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5">Target Track</label>
              <select
                value={customTrack}
                onChange={(e) => setCustomTrack(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm"
              >
                <option value="all">All Tracks</option>
                {EXAM_TRACKS.map((t) => (
                  <option key={t.slug} value={t.slug}>
                    {t.titleEn} ({t.gradeRange})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5">Question Pool</label>
              <select
                value={customPool}
                onChange={(e) =>
                  setCustomPool(
                    e.target.value as "all" | "unseen" | "mistakes" | "bookmarked"
                  )
                }
                className="w-full px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm"
              >
                <option value="all">All Questions (Unseen First, Auto-Shuffled)</option>
                <option value="unseen">Only Unseen Questions</option>
                <option value="mistakes">Only My Mistake Bank</option>
                <option value="bookmarked">Only Bookmarked Questions</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5">Exam Pattern</label>
              <select
                value={customPattern}
                onChange={(e) => setCustomPattern(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm"
              >
                <option value="all">Any Pattern</option>
                {EXAM_PATTERNS.map((p) => (
                  <option key={p.value} value={p.value}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5">Question Category</label>
              <select
                value={customSource}
                onChange={(e) => setCustomSource(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm"
              >
                <option value="all">Any Source</option>
                {SOURCE_CATEGORIES.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5">Mode</label>
              <select
                value={customMode}
                onChange={(e) => setCustomMode(e.target.value as "exam" | "practice")}
                className="w-full px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm"
              >
                <option value="exam">Main Exam (All Qs at Once, Timed, Answers After Submit)</option>
                <option value="practice">Timed Practice (All Qs at Once, Timed, Answers After Submit)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1.5">Questions</label>
              <input
                type="number"
                min={5}
                max={200}
                value={customCount}
                onChange={(e) => setCustomCount(Number(e.target.value) || 20)}
                className="w-full px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm font-mono-code"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">Duration (Minutes)</label>
              <input
                type="number"
                min={5}
                max={240}
                value={customDuration}
                onChange={(e) => setCustomDuration(Number(e.target.value) || 20)}
                className="w-full px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm font-mono-code"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">Negative Mark</label>
              <select
                value={customNegative}
                onChange={(e) => setCustomNegative(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm font-mono-code"
              >
                <option value={0}>0 (No Negative)</option>
                <option value={0.25}>-0.25 (Bank / BUET / CO)</option>
                <option value={0.5}>-0.50 (BCS / BPSC)</option>
              </select>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-semibold">
                Filter Subjects{" "}
                <span className="font-normal text-[var(--text-muted)]">
                  (leave unselected to include all)
                </span>
              </label>
              {selectedSubjects.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedSubjects([])}
                  className="text-xs text-[#00796B] hover:underline cursor-pointer"
                >
                  Clear ({selectedSubjects.length})
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {subjectsWithQs.map((s) => {
                const active = selectedSubjects.includes(s.slug);
                return (
                  <button
                    key={s.slug}
                    type="button"
                    onClick={() => toggleSubject(s.slug)}
                    className={`px-3 py-1.5 rounded-lg text-xs border transition-colors cursor-pointer ${
                      active
                        ? "bg-[#00796B] text-white border-[#00796B] font-semibold"
                        : "border-[var(--border-subtle)] bg-[var(--bg-page)] hover:bg-[var(--bg-subtle)]"
                    }`}
                  >
                    {s.nameEn}{" "}
                    <span className="opacity-75 font-mono-code">({s.questionCount})</span>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            disabled={startingId !== null}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#00796B] text-white text-sm font-semibold hover:bg-[#00695C] disabled:opacity-60 transition-colors cursor-pointer"
          >
            {startingId === "custom" ? (
              <SyncIcon fontSize="small" className="animate-spin" />
            ) : (
              <PlayArrowIcon fontSize="small" />
            )}
            Generate &amp; Start Custom Test
          </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default function ExamsPage() {
  return (
    <AppShell>
      <Suspense fallback={<div className="py-16 text-center text-sm">Loading exams...</div>}>
        <ExamsContent />
      </Suspense>
    </AppShell>
  );
}
