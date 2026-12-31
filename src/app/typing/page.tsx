"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AppShell } from "@/components/AppShell";
import {
  CancelIcon,
  CheckCircleIcon,
  KeyboardIcon,
  RestartAltIcon,
  WarningAmberIcon,
} from "@/components/Icons";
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
  const [durationSec, setDurationSec] = useState(60);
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

  const targetText =
    PASSAGES[benchmark.language][passageIdx % PASSAGES[benchmark.language].length];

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
        {/* Demo D Soft Cyan Hero Banner */}
        <div className="rounded-xl bg-[#E0F7FA] dark:bg-cyan-950/40 text-[#006064] dark:text-cyan-100 border border-[#B2EBF2] dark:border-cyan-800 border-t-2 border-t-[#00838F] p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#00838F] dark:text-cyan-300">
              BCC Standard Aptitude &amp; Speed Drill
            </div>
            <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2 mt-0.5">
              <KeyboardIcon />
              Govt Typing Simulator
            </h1>
            <p className="text-xs sm:text-sm text-[#00838F] dark:text-cyan-200 mt-0.5">
              Computer Operator (30/25 WPM) &amp; Office Assistant cum Typist (20/20 WPM) speed &amp; accuracy tests.
            </p>
          </div>
          <div className="flex gap-2.5 text-xs font-mono-code shrink-0">
            <div className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#80DEEA] text-[#006064] dark:text-cyan-200 font-bold">
              Best EN: {bestEn} WPM
            </div>
            <div className="px-3 py-2 rounded-lg bg-[#E0F2F1] dark:bg-teal-950 border border-[#80CBC4] text-[#004D40] dark:text-teal-200 font-bold">
              Best BN: {bestBn} WPM
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {TYPING_BENCHMARKS.map((b, i) => {
            const active = b.id === benchmarkId;
            const styles = [
              {
                border: "border-[#B2DFDB] border-t-2 border-t-[#00796B] dark:border-teal-800",
                head: "bg-[#E0F2F1] dark:bg-teal-950/50 text-[#004D40] dark:text-teal-100 border-b border-[#B2DFDB] dark:border-teal-900",
              },
              {
                border: "border-[#C8E6C9] border-t-2 border-t-[#2E7D32] dark:border-emerald-800",
                head: "bg-[#E8F5E9] dark:bg-emerald-950/50 text-[#1B5E20] dark:text-emerald-100 border-b border-[#C8E6C9] dark:border-emerald-900",
              },
              {
                border: "border-[#CFD8DC] border-t-2 border-t-[#455A64] dark:border-slate-700",
                head: "bg-[#ECEFF1] dark:bg-slate-800/70 text-[#263238] dark:text-slate-100 border-b border-[#CFD8DC] dark:border-slate-700",
              },
              {
                border: "border-[#B2EBF2] border-t-2 border-t-[#00838F] dark:border-cyan-800",
                head: "bg-[#E0F7FA] dark:bg-cyan-950/50 text-[#006064] dark:text-cyan-100 border-b border-[#B2EBF2] dark:border-cyan-900",
              },
            ][i % 4];
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => {
                  setBenchmarkId(b.id);
                  setPassageIdx(0);
                  resetTest(durationSec);
                }}
                className={`text-left rounded-xl overflow-hidden bg-[var(--bg-card)] border ${styles.border} shadow-xs transition-all cursor-pointer ${
                  active ? "ring-2 ring-offset-1 ring-[#00796B]" : "opacity-90 hover:opacity-100"
                }`}
              >
                <div className={`px-3.5 py-2 text-xs font-bold ${styles.head}`}>
                  {b.title}
                </div>
                <div className="p-3.5">
                  <div className="text-lg font-bold font-mono-code text-[var(--text-main)]">
                    {b.targetWpm} WPM
                  </div>
                  <div className="text-[11px] text-[var(--text-muted)] mt-0.5">
                    Min {b.minAccuracy}% accuracy • {b.gradeNote}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4">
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
              <option value={60}>1 Minute (Warmup)</option>
              <option value={180}>3 Minutes (Drill)</option>
              <option value={300}>5 Minutes (BCC Exam)</option>
            </select>

            <label className="inline-flex items-center gap-1.5 text-xs font-medium cursor-pointer">
              <input
                type="checkbox"
                checked={strictNoBackspace}
                onChange={(e) => setStrictNoBackspace(e.target.checked)}
              />
              <WarningAmberIcon sx={{ fontSize: 16 }} className="text-amber-600" />
              Strict Mode (No Backspace)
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
              Time: <strong className="text-[#00796B] dark:text-teal-300">{secondsLeft}s</strong>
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
              <RestartAltIcon sx={{ fontSize: 16 }} /> Reset
            </button>
          </div>
        </div>

        <div className="rounded-xl overflow-hidden bg-[var(--bg-card)] border border-[#B2DFDB] dark:border-teal-800 border-t-2 border-t-[#00796B] shadow-xs">
          <div className="px-5 py-2.5 bg-[#E0F2F1] dark:bg-teal-950/50 text-[#004D40] dark:text-teal-100 border-b border-[#B2DFDB] dark:border-teal-900 text-xs font-bold flex items-center justify-between">
            <span>Live Typing Passage ({benchmark.language === "bn" ? "Bangla" : "English"})</span>
            <span className="font-mono-code">Target: {benchmark.targetWpm} Net WPM</span>
          </div>
          <div className="p-6 space-y-4">
          <div className="p-4 rounded-lg bg-[var(--bg-subtle)] text-base sm:text-lg leading-loose font-bangla select-none">
            {targetText.split("").map((ch, idx) => {
              let cls = "text-[var(--text-muted)]";
              if (idx < typed.length) {
                cls =
                  typed[idx] === ch
                    ? "text-green-700 dark:text-green-400"
                    : "bg-red-200 dark:bg-red-900/70 text-red-900 dark:text-red-100 rounded-xs";
              } else if (idx === typed.length) {
                cls = "underline decoration-2 decoration-[#00796B] text-[var(--text-main)]";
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
                : "Start typing the passage above — the timer starts automatically..."
            }
            className="w-full p-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-base font-bangla focus:outline-none focus:ring-2 focus:ring-[#00796B]"
          />

          {finished && (
            <div
              className={`rounded-lg border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                metrics.passed
                  ? "border-green-500 bg-green-50 dark:bg-green-950/40"
                  : "border-red-400 bg-red-50 dark:bg-red-950/40"
              }`}
            >
              <div className="flex items-center gap-2.5">
                {metrics.passed ? (
                  <CheckCircleIcon className="text-green-600 shrink-0" />
                ) : (
                  <CancelIcon className="text-red-600 shrink-0" />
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
                className="px-4 py-2 rounded-lg bg-[#00796B] text-white text-xs font-semibold hover:bg-[#00695C] cursor-pointer"
              >
                Try Again
              </button>
            </div>
          )}
          </div>
        </div>

        {history.length > 0 && (
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5">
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
                              ? "text-green-700 dark:text-green-400"
                              : "text-red-600 dark:text-red-400"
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
