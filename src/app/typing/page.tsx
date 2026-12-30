"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CheckCircle2, Keyboard, RotateCcw, ShieldAlert, XCircle } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { TYPING_BENCHMARKS } from "@/lib/tracks";

const PASSAGES: Record<"en" | "bn", string[]> = {
  en: [
    "In accordance with the Government Computer Personnel Recruitment Rules, candidates applying for the position of Computer Operator must demonstrate strong accuracy and consistent speed during the Standard Aptitude Test. Official correspondence, spreadsheets, and digital records demand precision rather than hurried mistakes. Regular daily practice builds calm muscle memory under timed examination pressure.",
    "Public administration in Bangladesh increasingly depends on reliable digital systems, structured databases, and transparent e-governance portals. Office assistants and computer operators maintain daily registers, prepare memoranda, verify citizen applications, and archive essential reports securely. Maintaining at least ninety-two percent typing accuracy ensures your net words per minute stays well above the qualifying threshold.",
  ],
  bn: [
    "গণপ্রজাতন্ত্রী বাংলাদেশ সরকারের বিভিন্ন মন্ত্রণালয় ও অধিদপ্তরে কম্পিউটার অপারেটর এবং অফিস সহকারী কাম কম্পিউটার মুদ্রাক্ষরিক পদে নিয়োগের জন্য নির্ভুল বাংলা টাইপিং অত্যন্ত গুরুত্বপূর্ণ। নির্ধারিত সময়ের মধ্যে দ্রুত ও শুদ্ধভাবে দাপ্তরিক চিঠি, স্মারকলিপি এবং প্রতিবেদন প্রস্তুত করতে নিয়মিত অনুশীলনের কোনো বিকল্প নেই।",
    "সরকারি প্রতিষ্ঠানের কম্পিউটার পার্সোনেল নিয়োগ বিধিমালা অনুযায়ী ব্যবহারিক পরীক্ষায় বাংলা ও ইংরেজি উভয় ভাষাতেই ন্যূনতম গতি ও নির্ভুলতা অর্জন করতে হয়। প্রতিদিন অন্তত বিশ মিনিট মনোযোগ দিয়ে অনুশীলন করলে পরীক্ষার হলে চাপের মধ্যেও নির্ভুলভাবে লক্ষ্যমাত্রা পূরণ করা সম্ভব।",
  ],
};

interface TypingHistoryItem {
  id: string;
  language: "en" | "bn";
  benchmarkId: string;
  grossWpm: number;
  netWpm: number;
  accuracyPercent: number;
  targetWpm: number;
  passed: boolean;
  strictNoBackspace: boolean;
  createdAt: string;
}

export default function TypingSimulatorPage() {
  const [benchmarkId, setBenchmarkId] = useState(TYPING_BENCHMARKS[0].id);
  const [durationSec, setDurationSec] = useState(60); // Quick 1m, 3m, or real 5m exam
  const [strictNoBackspace, setStrictNoBackspace] = useState(false);
  const [passageIdx, setPassageIdx] = useState(0);

  const [typed, setTyped] = useState("");
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [history, setHistory] = useState<TypingHistoryItem[]>([]);
  const [bestEn, setBestEn] = useState(0);
  const [bestBn, setBestBn] = useState(0);
  const savedRef = useRef(false);

  const benchmark = useMemo(
    () => TYPING_BENCHMARKS.find((b) => b.id === benchmarkId) ?? TYPING_BENCHMARKS[0],
    [benchmarkId]
  );

  const targetText = PASSAGES[benchmark.language][passageIdx % PASSAGES[benchmark.language].length];

  const loadHistory = useCallback(() => {
    fetch("/api/typing")
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        if (!j) return;
        setHistory(j.attempts || []);
        setBestEn(j.bestEnWpm || 0);
        setBestBn(j.bestBnWpm || 0);
      });
  }, []);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  const metrics = useMemo(() => {
    const elapsedSec = Math.max(1, durationSec - secondsLeft);
    const elapsedMin = elapsedSec / 60;
    const totalChars = typed.length;
    let errorChars = 0;
    for (let i = 0; i < totalChars; i++) {
      if (typed[i] !== targetText[i]) errorChars += 1;
    }
    const correctChars = Math.max(0, totalChars - errorChars);
    // Standard 5-character word rule used in BCC & govt typing exams
    const grossWpm = Math.round(((totalChars / 5) / elapsedMin) * 10) / 10;
    const netWpm = Math.max(
      0,
      Math.round((((totalChars / 5) - errorChars / 5) / elapsedMin) * 10) / 10
    );
    const accuracyPercent =
      totalChars > 0 ? Math.round((correctChars / totalChars) * 1000) / 10 : 100;
    const passed =
      netWpm >= benchmark.targetWpm && accuracyPercent >= benchmark.minAccuracy;

    return { totalChars, errorChars, grossWpm, netWpm, accuracyPercent, passed };
  }, [benchmark.minAccuracy, benchmark.targetWpm, durationSec, secondsLeft, targetText, typed]);

  const finishAndSave = useCallback(async () => {
    setFinished(true);
    setStarted(false);
    if (savedRef.current || typed.length === 0) return;
    savedRef.current = true;

    await fetch("/api/typing", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        language: benchmark.language,
        layout: benchmark.language === "en" ? "qwerty" : "unicode",
        benchmarkId: benchmark.id,
        strictNoBackspace,
        durationSec: Math.max(30, durationSec - secondsLeft || durationSec),
        grossWpm: metrics.grossWpm,
        netWpm: metrics.netWpm,
        accuracyPercent: metrics.accuracyPercent,
        targetWpm: benchmark.targetWpm,
        minAccuracy: benchmark.minAccuracy,
        totalChars: metrics.totalChars,
        errorChars: metrics.errorChars,
      }),
    });
    loadHistory();
  }, [
    benchmark,
    durationSec,
    loadHistory,
    metrics,
    secondsLeft,
    strictNoBackspace,
    typed.length,
  ]);

  useEffect(() => {
    if (!started || finished) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          void finishAndSave();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [finishAndSave, finished, started]);

  const resetTest = (nextDuration = durationSec) => {
    setTyped("");
    setStarted(false);
    setFinished(false);
    setSecondsLeft(nextDuration);
    savedRef.current = false;
  };

  const handleChange = (val: string) => {
    if (finished) return;
    if (strictNoBackspace && val.length < typed.length) return;
    if (!started && val.length > 0) setStarted(true);
    setTyped(val);
    if (val.length >= targetText.length) {
      void finishAndSave();
    }
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
              <Keyboard className="h-6 w-6 text-emerald-700 dark:text-emerald-400" />
              BCC-Style Govt Typing Simulator
            </h1>
            <p className="text-sm text-[var(--text-muted)]">
              Calibrated for Computer Operator (30/25 WPM) &amp; Office Assistant cum Typist (20/20 WPM) practical exams.
            </p>
          </div>
          <div className="flex gap-3 text-xs font-mono-code">
            <div className="px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)]">
              Best EN: <strong>{bestEn} WPM</strong>
            </div>
            <div className="px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)]">
              Best BN: <strong>{bestBn} WPM</strong>
            </div>
          </div>
        </div>

        {/* Benchmark Selector */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {TYPING_BENCHMARKS.map((b) => {
            const active = b.id === benchmarkId;
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => {
                  setBenchmarkId(b.id);
                  setPassageIdx(0);
                  resetTest(durationSec);
                }}
                className={`text-left p-4 rounded-2xl border transition-colors cursor-pointer ${
                  active
                    ? "border-emerald-600 bg-emerald-50/70 dark:bg-emerald-950/40"
                    : "border-[var(--border-subtle)] bg-[var(--bg-card)] hover:bg-[var(--bg-subtle)]"
                }`}
              >
                <div className="text-xs font-bold">{b.title}</div>
                <div className="mt-1 text-lg font-extrabold font-mono-code text-emerald-700 dark:text-emerald-400">
                  {b.targetWpm} WPM
                </div>
                <div className="text-[11px] text-[var(--text-muted)] mt-0.5">
                  Min {b.minAccuracy}% accuracy • {b.gradeNote}
                </div>
              </button>
            );
          })}
        </div>

        {/* Controls Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4">
          <div className="flex flex-wrap items-center gap-3">
            <select
              value={durationSec}
              onChange={(e) => {
                const d = Number(e.target.value);
                setDurationSec(d);
                resetTest(d);
              }}
              className="px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs font-semibold"
            >
              <option value={60}>1 Minute (Quick Warmup)</option>
              <option value={180}>3 Minutes (Drill)</option>
              <option value={300}>5 Minutes (Real BCC Exam)</option>
            </select>

            <label className="inline-flex items-center gap-2 text-xs font-medium cursor-pointer">
              <input
                type="checkbox"
                checked={strictNoBackspace}
                onChange={(e) => setStrictNoBackspace(e.target.checked)}
              />
              <ShieldAlert className="h-3.5 w-3.5 text-amber-600" />
              Strict Mode (Disable Backspace)
            </label>

            <button
              type="button"
              onClick={() => {
                setPassageIdx((p) => p + 1);
                resetTest(durationSec);
              }}
              className="px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] text-xs font-medium hover:bg-[var(--bg-subtle)] cursor-pointer"
            >
              Switch Passage
            </button>
          </div>

          <div className="flex items-center gap-4 font-mono-code text-sm">
            <span>
              Time: <strong className="text-emerald-700 dark:text-emerald-400">{secondsLeft}s</strong>
            </span>
            <span>
              Net: <strong>{metrics.netWpm} WPM</strong>
            </span>
            <span>
              Acc: <strong>{metrics.accuracyPercent}%</strong>
            </span>
            <button
              type="button"
              onClick={() => resetTest(durationSec)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] text-xs font-sans font-semibold hover:bg-[var(--bg-subtle)] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
          </div>
        </div>

        {/* Passage Display + Input */}
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 space-y-4">
          <div className="p-4 rounded-xl bg-[var(--bg-subtle)] text-base sm:text-lg leading-loose font-bangla select-none">
            {targetText.split("").map((ch, idx) => {
              let cls = "text-[var(--text-muted)]";
              if (idx < typed.length) {
                cls =
                  typed[idx] === ch
                    ? "text-emerald-700 dark:text-emerald-400"
                    : "bg-rose-200 dark:bg-rose-900/70 text-rose-900 dark:text-rose-100 rounded-xs";
              } else if (idx === typed.length) {
                cls = "underline decoration-2 decoration-emerald-600 text-[var(--text-main)]";
              }
              return (
                <span key={idx} className={cls}>
                  {ch}
                </span>
              );
            })}
          </div>

          <textarea
            rows={4}
            value={typed}
            onChange={(e) => handleChange(e.target.value)}
            disabled={finished}
            placeholder={
              benchmark.language === "bn"
                ? "এখানে বাংলায় টাইপ শুরু করুন (Avro / Bijoy Unicode / National)..."
                : "Start typing the passage above — the timer starts automatically on your first keystroke..."
            }
            className="w-full p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] text-base font-bangla focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />

          {finished && (
            <div
              className={`rounded-xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                metrics.passed
                  ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40"
                  : "border-rose-400 bg-rose-50 dark:bg-rose-950/40"
              }`}
            >
              <div className="flex items-center gap-2.5">
                {metrics.passed ? (
                  <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0" />
                ) : (
                  <XCircle className="h-6 w-6 text-rose-600 shrink-0" />
                )}
                <div>
                  <div className="font-bold text-sm">
                    {metrics.passed
                      ? `QUALIFIED (${benchmark.targetWpm} WPM benchmark passed!)`
                      : `Below Benchmark (Need ≥ ${benchmark.targetWpm} Net WPM & ≥ ${benchmark.minAccuracy}% accuracy)`}
                  </div>
                  <div className="text-xs text-[var(--text-muted)] font-mono-code mt-0.5">
                    Net: {metrics.netWpm} WPM • Gross: {metrics.grossWpm} WPM • Accuracy:{" "}
                    {metrics.accuracyPercent}% • Errors: {metrics.errorChars}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => resetTest(durationSec)}
                className="px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
              >
                Try Again
              </button>
            </div>
          )}
        </div>

        {/* History Table */}
        {history.length > 0 && (
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5">
            <h2 className="text-sm font-bold mb-3">Recent Typing Tests</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] text-[var(--text-muted)] text-left">
                    <th className="py-2 pr-3">Date</th>
                    <th className="py-2 px-2">Lang</th>
                    <th className="py-2 px-2">Net WPM</th>
                    <th className="py-2 px-2">Gross</th>
                    <th className="py-2 px-2">Accuracy</th>
                    <th className="py-2 pl-2 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {history.slice(0, 8).map((h) => (
                    <tr key={h.id}>
                      <td className="py-2 pr-3 text-[var(--text-muted)]">
                        {new Date(h.createdAt).toLocaleDateString()}
                      </td>
                      <td className="py-2 px-2 uppercase font-mono-code">{h.language}</td>
                      <td className="py-2 px-2 font-mono-code font-bold">{h.netWpm}</td>
                      <td className="py-2 px-2 font-mono-code">{h.grossWpm}</td>
                      <td className="py-2 px-2 font-mono-code">{h.accuracyPercent}%</td>
                      <td className="py-2 pl-2 text-right">
                        <span
                          className={`font-semibold ${
                            h.passed
                              ? "text-emerald-700 dark:text-emerald-400"
                              : "text-rose-600 dark:text-rose-400"
                          }`}
                        >
                          {h.passed ? "PASS" : "RETRY"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
