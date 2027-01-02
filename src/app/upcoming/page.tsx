"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/AppShell";
import {
  AccessTimeIcon,
  ArrowForwardIcon,
  AssignmentIcon,
  CheckCircleIcon,
  TrackChangesIcon,
} from "@/components/Icons";

interface UpcomingExamEntry {
  slug: string;
  href: string;
  agency: string;
  agencyShort: string;
  postTitle: string;
  postTitleBn: string;
  grade: string;
  postsCount: string;
  examDateIso: string;
  examEndIso: string;
  examDateLabel: string;
  examType: string;
  memoLabel: string;
  highlights: string[];
}

const UPCOMING_EXAMS: UpcomingExamEntry[] = [
  {
    slug: "bpatc-ap-2027",
    href: "/bpatc",
    agency: "Bangladesh Public Administration Training Centre",
    agencyShort: "BPATC",
    postTitle: "Assistant Programmer",
    postTitleBn: "সহকারী প্রোগ্রামার (গ্রেড-৯ম, ক্রমিক ২ • ০২টি পদ • স্কেল ৪৪,০০০–১,০৫,৯০০/-)",
    grade: "Grade-9",
    postsCount: "2 Posts",
    examDateIso: "2027-01-09T10:00:00+06:00",
    examEndIso: "2027-01-09T12:00:00+06:00",
    examDateLabel: "Sat, 09 Jan 2027 • BPATC School & College, Savar",
    examType: "MCQ + Written + Session Prep",
    memoLabel: "Circular: 05.01.2672...26.1286 (15 Oct 2026)",
    highlights: [
      "Clause (খ): IT + Research + Session",
      "Rector Md. Ashraful Islam & Act 64/2018",
      "2026 Cyber/Data Triad (CSA, PDPA, NDMA)",
      "17 Worked SQL, C, VLSM, RSA & Proposals",
      "100-Mark Prelim + 50-MCQ Special Mocks",
    ],
  },
  {
    slug: "bhtpa-ap-2027",
    href: "/bhtpa",
    agency: "Bangladesh Hi-Tech Park Authority",
    agencyShort: "BHTPA",
    postTitle: "Assistant Programmer",
    postTitleBn: "সহকারী প্রোগ্রামার (গ্রেড-৯, ক্রম ১০ • ৮টি পদ)",
    grade: "Grade-9",
    postsCount: "8 Posts",
    examDateIso: "2027-01-02T10:00:00+06:00",
    examEndIso: "2027-01-02T12:00:00+06:00",
    examDateLabel: "Sat, 02 Jan 2027 • 10:00–12:00",
    examType: "2-hr Written + MCQ Prep",
    memoLabel: "Circular: 26-150 • Notice: 26-265",
    highlights: [
      "Actual Exam Recall (170 Marks)",
      "BHTPA Act 2010 & 2026 Status",
      "30 Written Model Answers",
      "4 Full & Drill Mock Tests",
      "Parks, STPs & 148 OSS Services",
    ],
  },
];

type ExamTimeState = {
  label: string;
  status: "upcoming" | "in_progress" | "finished";
};

function getExamTimeState(startIso: string, endIso: string): ExamTimeState {
  const now = Date.now();
  const startMs = new Date(startIso).getTime();
  const endMs = new Date(endIso).getTime();

  if (now >= endMs) {
    return { label: "Exam Finished", status: "finished" };
  }
  if (now >= startMs) {
    return { label: "Exam in Progress — Best of Luck!", status: "in_progress" };
  }
  const diff = startMs - now;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  return { label: `${days}d ${hours}h ${mins}m left`, status: "upcoming" };
}

export default function UpcomingExamsPage() {
  const [countdowns, setCountdowns] = useState<Record<string, ExamTimeState>>({});

  useEffect(() => {
    const tick = () => {
      const next: Record<string, ExamTimeState> = {};
      for (const exam of UPCOMING_EXAMS) {
        next[exam.slug] = getExamTimeState(exam.examDateIso, exam.examEndIso);
      }
      setCountdowns(next);
    };
    tick();
    const timer = setInterval(tick, 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <AppShell>
      <div className="space-y-6 max-w-6xl mx-auto">
        {/* Header Banner */}
        <section className="rounded-xl border border-[#B2DFDB] dark:border-teal-800 border-t-2 border-t-[#00796B] bg-[#E0F2F1] dark:bg-teal-950/40 p-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white dark:bg-slate-900 border border-[#80CBC4] dark:border-teal-700 text-[#00695C] dark:text-teal-200 text-xs font-bold">
            <TrackChangesIcon sx={{ fontSize: 15 }} />
            UPCOMING EXAM PREP
          </div>
          <h1 className="mt-2.5 text-2xl sm:text-3xl font-bold text-[#004D40] dark:text-white tracking-tight">
            Upcoming Exam Prep Hubs
          </h1>
          <p className="mt-1.5 text-sm text-[#00695C] dark:text-teal-200 max-w-2xl leading-relaxed">
            Dedicated prep rooms for upcoming government exams — each hub organizes the exam notice,
            agency briefing, written &amp; descriptive practice bank, and targeted mock tests in one
            place.
          </p>
        </section>

        {/* Exam Cards Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {UPCOMING_EXAMS.map((exam) => (
            <Link
              key={exam.slug}
              href={exam.href}
              className="group rounded-xl overflow-hidden bg-[var(--bg-card)] border border-[#B2DFDB] dark:border-teal-800 border-t-2 border-t-[#00796B] hover:border-[#00796B] transition-colors shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="px-5 py-4 bg-[#E0F2F1]/70 dark:bg-teal-950/40 border-b border-[#B2DFDB] dark:border-teal-900">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded bg-white dark:bg-slate-900 border border-[#80CBC4] dark:border-teal-700 text-[#00695C] dark:text-teal-200 text-[11px] font-bold">
                      {exam.agencyShort} • {exam.grade}
                    </span>
                    {countdowns[exam.slug]?.status === "finished" ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-[#ECEFF1] dark:bg-slate-800 border border-[#CFD8DC] dark:border-slate-700 text-[#37474F] dark:text-slate-200 text-[11px] font-mono-code font-bold">
                        <CheckCircleIcon sx={{ fontSize: 13 }} />
                        Exam Finished
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-white dark:bg-slate-900 border border-[#B2DFDB] dark:border-teal-800 text-[#004D40] dark:text-teal-100 text-[11px] font-mono-code font-bold">
                        <AccessTimeIcon sx={{ fontSize: 13 }} />
                        {countdowns[exam.slug]?.label || "Loading..."}
                      </span>
                    )}
                  </div>

                  <h2 className="mt-3 text-lg font-bold text-[#004D40] dark:text-white group-hover:underline">
                    {exam.agency} — {exam.postTitle}
                  </h2>
                  <p className="mt-0.5 text-xs text-[#00695C] dark:text-teal-300 font-bangla">
                    {exam.postTitleBn}
                  </p>
                </div>

                <div className="p-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                    <div className="rounded-lg bg-[var(--bg-page)] border border-[var(--border-subtle)] px-3 py-2">
                      <div className="text-[10px] font-bold uppercase tracking-wide text-[var(--text-muted)]">
                        Exam Date &amp; Time
                      </div>
                      <div className="mt-0.5 font-semibold text-[var(--text-main)]">
                        {exam.examDateLabel}
                      </div>
                    </div>
                    <div className="rounded-lg bg-[var(--bg-page)] border border-[var(--border-subtle)] px-3 py-2">
                      <div className="text-[10px] font-bold uppercase tracking-wide text-[var(--text-muted)]">
                        Format &amp; Posts
                      </div>
                      <div className="mt-0.5 font-semibold text-[var(--text-main)]">
                        {exam.examType} • {exam.postsCount}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {exam.highlights.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 rounded-md bg-[#E8F5E9] dark:bg-emerald-950/40 border border-[#C8E6C9] dark:border-emerald-900 text-[#1B5E20] dark:text-emerald-200 text-[11px] font-medium"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-5 py-3.5 border-t border-[var(--border-subtle)] bg-[var(--bg-page)]/60 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono-code text-[var(--text-muted)]">
                  <AssignmentIcon sx={{ fontSize: 14 }} />
                  {exam.memoLabel}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#00796B] dark:text-teal-300 group-hover:translate-x-0.5 transition-transform">
                  Open Prep Hub <ArrowForwardIcon sx={{ fontSize: 15 }} />
                </span>
              </div>
            </Link>
          ))}
        </section>
      </div>
    </AppShell>
  );
}
