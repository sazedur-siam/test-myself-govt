"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  BookOpenCheck,
  Clock,
  Filter,
  Loader2,
  Play,
  Sliders,
  Sparkles,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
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

  // Custom Test Builder state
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
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Model Tests</h1>
          <p className="text-sm text-[var(--text-muted)]">
            Take blueprint-accurate govt job tests or assemble a custom targeted drill.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1 self-start">
          <button
            type="button"
            onClick={() => setTab("presets")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer ${
              tab === "presets"
                ? "bg-emerald-700 text-white"
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            <BookOpenCheck className="h-3.5 w-3.5" />
            Preset Model Tests
          </button>
          <button
            type="button"
            onClick={() => setTab("custom")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer ${
              tab === "custom"
                ? "bg-emerald-700 text-white"
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            <Sliders className="h-3.5 w-3.5" />
            Custom Builder
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/40 px-4 py-3 text-sm text-rose-700 dark:text-rose-300">
          {error}
        </div>
      )}

      {tab === "presets" ? (
        <>
          {/* Track Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <Filter className="h-4 w-4 text-[var(--text-muted)] mr-1" />
            <button
              type="button"
              onClick={() => setTrackFilter("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                trackFilter === "all"
                  ? "bg-emerald-700 text-white border-emerald-700"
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
                    ? "bg-emerald-700 text-white border-emerald-700"
                    : "border-[var(--border-subtle)] bg-[var(--bg-card)] hover:bg-[var(--bg-subtle)]"
                }`}
              >
                {tr.titleEn} ({tr.gradeRange})
              </button>
            ))}
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-16 text-[var(--text-muted)] gap-2">
              <Loader2 className="h-5 w-5 animate-spin" /> Loading model tests...
            </div>
          ) : filteredTests.length === 0 ? (
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-10 text-center text-sm text-[var(--text-muted)]">
              No preset model tests found in this track yet. Try the Custom Builder or run{" "}
              <code className="font-mono-code">npm run seed</code>.
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-5">
              {filteredTests.map((t) => {
                const track = EXAM_TRACKS.find((x) => x.slug === t.trackSlug);
                return (
                  <div
                    key={t.id}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 flex flex-col justify-between shadow-xs"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-[var(--bg-subtle)] text-emerald-700 dark:text-emerald-400">
                          {track?.gradeRange ?? t.trackSlug}
                        </span>
                        <div className="flex items-center gap-2 text-xs font-mono-code text-[var(--text-muted)]">
                          <span>{t.questionCount} Qs</span>
                          <span>•</span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3 w-3" /> {t.durationMinutes}m
                          </span>
                          <span>•</span>
                          <span>Neg -{t.negativeMarkPerWrong}</span>
                        </div>
                      </div>

                      <h2 className="text-lg font-bold leading-snug">{t.title}</h2>
                      {t.titleBn && (
                        <p className="text-xs text-[var(--text-muted)] font-bangla mt-0.5">
                          {t.titleBn}
                        </p>
                      )}
                      <p className="text-xs text-[var(--text-muted)] mt-2.5 leading-relaxed">
                        {t.description}
                      </p>

                      {t.userStats && (
                        <div className="mt-3 inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-[var(--bg-subtle)] text-xs">
                          <span className="text-[var(--text-muted)]">
                            Best: <strong className="font-mono-code text-[var(--text-main)]">{t.userStats.bestPercentage}%</strong>
                          </span>
                          <span className="text-[var(--text-muted)]">•</span>
                          <span className="text-[var(--text-muted)]">
                            {t.userStats.attemptsCount} attempt(s)
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="mt-5 pt-4 border-t border-[var(--border-subtle)] flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => startPreset(t.id, "exam")}
                        disabled={startingId !== null}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 disabled:opacity-60 transition-colors cursor-pointer"
                      >
                        {startingId === `${t.id}:exam` ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Play className="h-3.5 w-3.5" />
                        )}
                        Strict Exam Mode
                      </button>
                      <button
                        type="button"
                        onClick={() => startPreset(t.id, "practice")}
                        disabled={startingId !== null}
                        className="px-4 py-2.5 rounded-xl border border-[var(--border-subtle)] text-xs font-semibold hover:bg-[var(--bg-subtle)] disabled:opacity-60 transition-colors cursor-pointer"
                      >
                        {startingId === `${t.id}:practice` ? "Starting..." : "Practice Mode"}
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
          className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 space-y-6"
        >
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
            <div>
              <h2 className="font-bold text-base">Custom Dynamic Test Generator</h2>
              <p className="text-xs text-[var(--text-muted)]">
                Combine any subjects, previous-year patterns, or your Mistake Bank into a timed test.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1.5">Test Title (optional)</label>
              <input
                type="text"
                value={customTitle}
                onChange={(e) => setCustomTitle(e.target.value)}
                placeholder="e.g., DBMS + OS Rapid Drill"
                className="w-full px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5">Target Track</label>
              <select
                value={customTrack}
                onChange={(e) => setCustomTrack(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm"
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
                className="w-full px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm"
              >
                <option value="all">All Published Questions</option>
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
                className="w-full px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm"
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
              <label className="block text-xs font-semibold mb-1.5">Book / Source Section</label>
              <select
                value={customSource}
                onChange={(e) => setCustomSource(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm"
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
                className="w-full px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm"
              >
                <option value="exam">Strict Exam (Timer, Answers Hidden Until Submit)</option>
                <option value="practice">Practice Mode (Instant Explanation Reveal)</option>
              </select>
            </div>
          </div>

          {/* Numeric knobs */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1.5">Questions</label>
              <input
                type="number"
                min={5}
                max={200}
                value={customCount}
                onChange={(e) => setCustomCount(Number(e.target.value) || 20)}
                className="w-full px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm font-mono-code"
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
                className="w-full px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm font-mono-code"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">Negative Mark</label>
              <select
                value={customNegative}
                onChange={(e) => setCustomNegative(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm font-mono-code"
              >
                <option value={0}>0 (No Negative)</option>
                <option value={0.25}>-0.25 (Bank / BUET / CO)</option>
                <option value={0.5}>-0.50 (BCS / BPSC)</option>
              </select>
            </div>
          </div>

          {/* Multi-Subject Chips */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-semibold">
                Filter Subjects{" "}
                <span className="font-normal text-[var(--text-muted)]">
                  (leave unselected to include all matching subjects)
                </span>
              </label>
              {selectedSubjects.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedSubjects([])}
                  className="text-xs text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer"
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
                        ? "bg-emerald-700 text-white border-emerald-700 font-semibold"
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
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 disabled:opacity-60 transition-colors cursor-pointer"
          >
            {startingId === "custom" ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Play className="h-4 w-4" />
            )}
            Generate &amp; Start Custom Test
          </button>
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
