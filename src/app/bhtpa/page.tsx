"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/AppShell";
import {
  AccessTimeIcon,
  ArrowForwardIcon,
  AssignmentIcon,
  AutoStoriesIcon,
  CheckCircleIcon,
  EmojiEventsIcon,
  MenuBookIcon,
  PlayArrowIcon,
  TrackChangesIcon,
  VerifiedUserIcon,
  VisibilityIcon,
  VisibilityOffIcon,
} from "@/components/Icons";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import {
  BHTPA_WRITTEN_QUESTIONS,
  BHTPA_WRITTEN_TIME_PLAN,
  WRITTEN_CATEGORIES,
  type WrittenCategory,
} from "@/data/bhtpa-written-bank";

interface ModelTestItem {
  id: string;
  slug: string;
  title: string;
  titleBn?: string;
  description?: string;
  durationMinutes: number;
  negativeMarkPerWrong: number;
  questionCount: number;
  totalMarks: number;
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

const EXAM_DATE_ISO = "2027-01-02T10:00:00+06:00";
const EXAM_END_ISO = "2027-01-02T12:00:00+06:00";

const PARK_GROUPS = [
  {
    category: "Hi-Tech Parks",
    details:
      "Kaliakoir Hi-Tech Park / Hi-Tech City, Gazipur (flagship, 355 acres); Hi-Tech Park, Sylhet (Companiganj, 171.07 acres); Hi-Tech Park, Rajshahi",
  },
  {
    category: "Software Technology Parks (STPs)",
    details:
      "Janata Tower STP (Karwan Bazar, Dhaka); Jashore STP (12.13 acres); Chattogram STP (Agrabad, 89,000 sq ft)",
  },
  {
    category: "Operational Incubation Centers",
    details:
      "Natore (Sadar), Singra (Natore), CUET (Chattogram), KUET (Khulna), Rajshahi, Barishal, Pirganj (Rangpur), and Chandgaon (Chattogram)",
  },
  {
    category: "Declared Private Hi-Tech Parks",
    details:
      "Walton Hi-Tech Industry, Walton Digi-Tech, Fair Electronics, Edison Industries, City Hi-Tech Park (Demra), Best Tycoon (BD), Anira International, Alamin & Brothers, Butterfly Manufacturing, Linex Electronics, and Telephone Shilpa Sangstha (TESS)",
  },
  {
    category: "District-Level Expanding Projects",
    details:
      "12-district IT/Hi-Tech Park project (Rangpur, Mymensingh, Jamalpur, Keraniganj/Dhaka, Barishal, Khulna, Cumilla, Cox's Bazar) alongside 8, 11 & 14 IT project portfolios",
  },
];

const ACTUAL_EXAM_RECALL = [
  {
    section: "Bangla",
    marks: 45,
    share: "26.5%",
    headerBg: "bg-[#E0F2F1] dark:bg-teal-950/40 border-[#B2DFDB] dark:border-teal-800",
    titleColor: "text-[#004D40] dark:text-teal-100",
    badgeClass: "bg-white dark:bg-slate-900 border-[#80CBC4] dark:border-teal-700 text-[#00695C] dark:text-teal-200",
    topics: [
      "প্রতিশব্দ (Synonyms)",
      "English to Bengali translation",
      "Writers' information (লেখক পরিচিতি)",
      "বাক্য পরিবর্তন (Sentence transformation)",
    ],
  },
  {
    section: "English",
    marks: 45,
    share: "26.5%",
    headerBg: "bg-[#ECEFF1] dark:bg-slate-900 border-[#CFD8DC] dark:border-slate-700",
    titleColor: "text-[#263238] dark:text-slate-100",
    badgeClass: "bg-white dark:bg-slate-900 border-[#B0BEC5] dark:border-slate-700 text-[#37474F] dark:text-slate-200",
    topics: ["45 marks confirmed — add specific topics here if recalled later"],
  },
  {
    section: "General Knowledge (GK)",
    marks: 30,
    share: "17.6%",
    headerBg: "bg-[#E0F7FA] dark:bg-cyan-950/40 border-[#B2EBF2] dark:border-cyan-900",
    titleColor: "text-[#006064] dark:text-cyan-100",
    badgeClass: "bg-white dark:bg-slate-900 border-[#80DEEA] dark:border-cyan-800 text-[#00838F] dark:text-cyan-200",
    topics: [
      "Bangladesh",
      "Independence / Liberation War (মুক্তিযুদ্ধ)",
      "Liberation War Sectors (সেক্টরসমূহ)",
      "United Nations (জাতিসংঘ)",
      "Bangladesh–Myanmar relations",
      "BHTPA related information",
    ],
  },
  {
    section: "ICT / Departmental",
    marks: 50,
    share: "29.4%",
    headerBg: "bg-[#E8F5E9] dark:bg-emerald-950/40 border-[#C8E6C9] dark:border-emerald-900",
    titleColor: "text-[#1B5E20] dark:text-emerald-100",
    badgeClass: "bg-white dark:bg-slate-900 border-[#A5D6A7] dark:border-emerald-800 text-[#2E7D32] dark:text-emerald-200",
    topics: [
      "SQL query: employees & department from 2 tables (same dept_id, one table has NULL value)",
      "Shortest path algorithm related questions",
      "C output tracing",
      "Binary Search Tree (BST): organize a given string/sequence of numbers into a BST",
      "Stack vs Queue",
    ],
  },
];

const QUICK_FACTS = [
  { label: "Target Post", value: "Assistant Programmer (Gr-9)", sub: "8 Posts • Scale 22,000–53,060/-" },
  { label: "Circular Memo", value: "26-150 (29 Aug 2026)", sub: "42 total posts • 14 categories" },
  { label: "Recruitment Rules", value: "2019 Computer Personnel", sub: "Same rules for AME (2 posts)" },
  { label: "Exam Date & Time", value: "Sat, 02 Jan 2027 • 10:00–12:00", sub: "2-hr Written Exam (লিখিত পরীক্ষা)" },
  { label: "Exam Notice Memo", value: "26-265 (21 Dec 2026)", sub: "All 10 Grade-9 posts incl. Sl. 10 AP" },
];

const STUDY_CHECKLIST = [
  {
    title: "BHTPA Act 2010 & 2026 Status",
    note: "Act No. 8 of 2010; NOT merged into Invest Bangladesh Authority (2026)",
    href: "/questions?q=BHTPA",
  },
  {
    title: "Data Center & Tier-IV (Kaliakoir)",
    note: "99.995% uptime, PUE, RTO vs RPO, SAN/NAS/DAS, Hypervisors",
    href: "/topics/ai-cloud-iot",
  },
  {
    title: "DBMS, SQL & Normalization",
    note: "3NF/BCNF, HAVING vs WHERE, ACID, Strict 2PL, B+ Tree Indexing",
    href: "/topics/dbms-sql",
  },
  {
    title: "OS, Deadlock & Linux CLI",
    note: "Coffman conditions, SJF/RR, fork(), umask 022, RAID 0/1/5",
    href: "/topics/operating-system",
  },
  {
    title: "Networking, Subnetting & IPv6",
    note: "CIDR /22–/29, Supernetting, OSPF/BGP, TCP/UDP, DNS & Ports",
    href: "/topics/computer-networking",
  },
  {
    title: "Web Tech & OWASP Top 10:2025",
    note: "HTTP/3, 401 vs 403, Prepared Statements, CSP/HSTS, OAuth2/JWT",
    href: "/topics/cyber-security",
  },
];

export default function BhtpaSpecialPage() {
  const router = useRouter();
  const [tests, setTests] = useState<ModelTestItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [startingId, setStartingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [countdown, setCountdown] = useState("");
  const [writtenFilter, setWrittenFilter] = useState<"All" | WrittenCategory>("All");
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [guideOpenIds, setGuideOpenIds] = useState<Record<string, boolean>>({});

  const filteredWritten =
    writtenFilter === "All"
      ? BHTPA_WRITTEN_QUESTIONS
      : BHTPA_WRITTEN_QUESTIONS.filter((q) => q.category === writtenFilter);

  const toggleGuide = (id: string) => {
    setGuideOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const revealAllFiltered = () => {
    setRevealedIds((prev) => {
      const next = { ...prev };
      for (const q of filteredWritten) next[q.id] = true;
      return next;
    });
  };

  const hideAllFiltered = () => {
    setRevealedIds((prev) => {
      const next = { ...prev };
      for (const q of filteredWritten) next[q.id] = false;
      return next;
    });
  };

  useEffect(() => {
    const updateCountdown = () => {
      const now = Date.now();
      const startMs = new Date(EXAM_DATE_ISO).getTime();
      const endMs = new Date(EXAM_END_ISO).getTime();
      if (now >= endMs) {
        setCountdown("Exam Finished");
        return;
      }
      if (now >= startMs) {
        setCountdown("Exam in Progress — Best of Luck!");
        return;
      }
      const diff = startMs - now;
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      setCountdown(`${days}d ${hours}h ${mins}m remaining`);
    };
    updateCountdown();
    const timer = setInterval(updateCountdown, 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    fetch("/api/model-tests")
      .then((r) => (r.ok ? r.json() : { modelTests: [] }))
      .then((json) => {
        const list: ModelTestItem[] = json.modelTests || [];
        setTests(
          list.filter((t) =>
            [
              "bhtpa-ap-full-mock-2027",
              "bhtpa-agency-facts-drill",
              "mist-bhtpa-power-sector-ict-01",
              "buet-power-sector-ap-ae-02",
            ].includes(t.slug)
          )
        );
      })
      .finally(() => setLoading(false));
  }, []);

  const startTest = async (modelTestId: string, mode: "exam" | "practice") => {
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

  return (
    <AppShell>
      <div className="space-y-6 max-w-6xl mx-auto">
        <Link
          href="/upcoming"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00695C] dark:text-teal-300 hover:underline"
        >
          ← Back to Upcoming Exam Prep
        </Link>

        {/* Hero Banner (Demo D Soft Teal Header) */}
        <section className="rounded-xl border border-[#B2DFDB] dark:border-teal-800 border-t-2 border-t-[#00796B] bg-[#E0F2F1] dark:bg-teal-950/40 p-6 sm:p-7">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white dark:bg-slate-900 border border-[#80CBC4] dark:border-teal-700 text-[#00695C] dark:text-teal-200 text-xs font-bold">
                <TrackChangesIcon sx={{ fontSize: 15 }} />
                BHTPA SPECIAL PREP HUB — ASSISTANT PROGRAMMER (GRADE-9)
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#004D40] dark:text-white tracking-tight">
                Bangladesh Hi-Tech Park Authority — Exam Hub
              </h1>
              <p className="text-sm text-[#00695C] dark:text-teal-200 leading-relaxed font-bangla">
                সহকারী প্রোগ্রামার (গ্রেড-৯, ক্রম ১০ • ৮টি পদ • স্মারক নং ২৬-১৫০, ২৯ আগস্ট ২০২৬) —
                লিখিত পরীক্ষা: <strong>০২ জানুয়ারি ২০২৭ (শনিবার), সকাল ১০:০০ – দুপুর ১২:০০</strong>
                (নোটিশ স্মারক: ২৬-২৬৫, ২১/১২/২০২৬)। BHTPA আইন, পার্ক, OSS (১৪৮টি সেবা), ইনসেন্টিভ
                ও টেকনিক্যাল CSE মডেল টেস্ট এক জায়গায়।
              </p>
            </div>
            <div className="shrink-0 rounded-xl bg-white dark:bg-slate-900 border border-[#80CBC4] dark:border-teal-700 px-5 py-4 text-center">
              <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[#00695C] dark:text-teal-300">
                {countdown === "Exam Finished" ? (
                  <CheckCircleIcon sx={{ fontSize: 15 }} />
                ) : (
                  <AccessTimeIcon sx={{ fontSize: 15 }} />
                )}
                Sat, 02 Jan 2027 • 10:00–12:00
              </div>
              <div className="mt-1 text-xl font-bold font-mono-code text-[#004D40] dark:text-teal-100">
                {countdown || "Loading..."}
              </div>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {QUICK_FACTS.map((f) => (
              <div
                key={f.label}
                className="rounded-lg bg-white dark:bg-slate-900 border border-[#B2DFDB] dark:border-teal-800 px-4 py-3"
              >
                <div className="text-[11px] font-bold uppercase tracking-wide text-[#00796B] dark:text-teal-300">
                  {f.label}
                </div>
                <div className="mt-0.5 text-sm font-bold text-[#004D40] dark:text-white">
                  {f.value}
                </div>
                <div className="text-xs text-[var(--text-muted)] mt-0.5">{f.sub}</div>
              </div>
            ))}
          </div>
        </section>

        {error && (
          <div className="rounded-lg border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 px-4 py-3 text-sm text-red-700 dark:text-red-300">
            {error}
          </div>
        )}

        {/* Actual Exam Topic Recall (02 Jan 2027) */}
        <section className="rounded-xl border border-[#B2DFDB] dark:border-teal-800 border-t-2 border-t-[#00796B] bg-[var(--bg-card)] overflow-hidden">
          <div className="px-6 py-4 bg-[#E0F2F1] dark:bg-teal-950/40 border-b border-[#B2DFDB] dark:border-teal-800 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <AssignmentIcon className="text-[#004D40] dark:text-teal-200" fontSize="small" />
              <div>
                <h2 className="text-base font-bold text-[#004D40] dark:text-teal-100">
                  Actual Exam Topic Recall — 02 Jan 2027 (170 Marks)
                </h2>
                <p className="text-xs text-[#00695C] dark:text-teal-300">
                  Saved from candidate recall • Non-Tech: 120 marks (70.6%) • ICT/Departmental: 50 marks (29.4%)
                </p>
              </div>
            </div>
            <span className="rounded-md bg-white dark:bg-slate-900 border border-[#80CBC4] dark:border-teal-700 px-2.5 py-1 text-[11px] font-bold font-mono-code text-[#004D40] dark:text-teal-200">
              45 + 45 + 30 + 50 = 170
            </span>
          </div>

          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            {ACTUAL_EXAM_RECALL.map((item) => (
              <div
                key={item.section}
                className="rounded-xl border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-card)]"
              >
                <div className={`px-4 py-3 border-b flex items-center justify-between gap-2 ${item.headerBg}`}>
                  <h3 className={`text-sm font-bold ${item.titleColor}`}>{item.section}</h3>
                  <span className={`rounded-md border px-2 py-0.5 text-[11px] font-bold font-mono-code ${item.badgeClass}`}>
                    {item.marks} marks ({item.share})
                  </span>
                </div>
                <ul className="p-4 space-y-1.5 text-xs sm:text-sm text-[var(--text-main)] list-disc pl-8 font-bangla">
                  {item.topics.map((topic) => (
                    <li key={topic} className="leading-relaxed">
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 120-Minute Written + MCQ Strategy Strip */}
        <section className="rounded-xl border border-[#B2EBF2] dark:border-cyan-900 border-t-2 border-t-[#00838F] bg-[var(--bg-card)] overflow-hidden">
          <div className="px-6 py-4 bg-[#E0F7FA] dark:bg-cyan-950/40 border-b border-[#B2EBF2] dark:border-cyan-900 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <AccessTimeIcon className="text-[#006064] dark:text-cyan-200" fontSize="small" />
              <div>
                <h2 className="text-base font-bold text-[#006064] dark:text-cyan-100">
                  Written + MCQ Hybrid Exam Strategy (120 Minutes Total)
                </h2>
                <p className="text-xs text-[#00838F] dark:text-cyan-300">
                  Descriptive writing, SQL, coding &amp; VLSM design alongside objective MCQs
                </p>
              </div>
            </div>
            <span className="rounded-md bg-white dark:bg-slate-900 border border-[#80DEEA] dark:border-cyan-800 px-2.5 py-1 text-[11px] font-bold font-mono-code text-[#006064] dark:text-cyan-200">
              10:00 AM – 12:00 PM
            </span>
          </div>
          <div className="p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {BHTPA_WRITTEN_TIME_PLAN.map((slot) => (
              <div
                key={slot.block}
                className="rounded-lg border border-[#B2EBF2] dark:border-cyan-900/70 bg-[var(--bg-page)] p-3.5"
              >
                <div className="text-[11px] font-bold font-mono-code text-[#00838F] dark:text-cyan-300">
                  {slot.block}
                </div>
                <div className="mt-1 text-xs font-bold text-[#006064] dark:text-cyan-100">
                  {slot.task}
                </div>
                <div className="mt-1 text-[11px] text-[var(--text-muted)] leading-snug">
                  {slot.tip}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Written & Descriptive Practice Bank */}
        <section className="rounded-xl border border-[#B2DFDB] dark:border-teal-800 border-t-2 border-t-[#00796B] bg-[var(--bg-card)] overflow-hidden">
          <div className="px-6 py-4 bg-[#E0F2F1] dark:bg-teal-950/40 border-b border-[#B2DFDB] dark:border-teal-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <MenuBookIcon className="text-[#004D40] dark:text-teal-200" fontSize="small" />
              <div>
                <h2 className="text-base font-bold text-[#004D40] dark:text-teal-100">
                  Written &amp; Descriptive Practice Bank ({BHTPA_WRITTEN_QUESTIONS.length} Model Answers)
                </h2>
                <p className="text-xs text-[#00695C] dark:text-teal-300">
                  Practice SQL queries, C/Python code, VLSM subnetting, OWASP defenses, System Design &amp; Bangla/English outlines
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={revealAllFiltered}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#00796B] hover:bg-[#00695C] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <VisibilityIcon sx={{ fontSize: 15 }} />
                Reveal All
              </button>
              <button
                type="button"
                onClick={hideAllFiltered}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#80CBC4] bg-white dark:bg-slate-900 text-[#00695C] dark:text-teal-200 text-xs font-semibold transition-colors cursor-pointer"
              >
                <VisibilityOffIcon sx={{ fontSize: 15 }} />
                Hide All
              </button>
            </div>
          </div>

          <div className="px-6 pt-4 pb-2 flex flex-wrap gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-page)]">
            {WRITTEN_CATEGORIES.map((cat) => {
              const active = writtenFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setWrittenFilter(cat)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#E0F2F1] border-[#00796B] text-[#004D40] dark:bg-teal-950 dark:border-teal-600 dark:text-teal-100"
                      : "bg-white dark:bg-slate-900 border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[#80CBC4]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="p-6 space-y-4">
            {filteredWritten.map((item, idx) => {
              const isOpen = Boolean(revealedIds[item.id]);
              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-[#B2DFDB] dark:border-teal-900/70 bg-[var(--bg-card)] overflow-hidden"
                >
                  <div className="p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="space-y-2 flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded bg-[#E0F2F1] dark:bg-teal-950 border border-[#B2DFDB] dark:border-teal-800 px-2 py-0.5 text-[11px] font-bold font-mono-code text-[#004D40] dark:text-teal-200">
                          W{idx + 1}
                        </span>
                        <span className="rounded bg-[#ECEFF1] dark:bg-slate-800 border border-[#CFD8DC] dark:border-slate-700 px-2 py-0.5 text-[11px] font-semibold text-[#37474F] dark:text-slate-200">
                          {item.category}
                        </span>
                        <span className="text-[11px] font-mono-code text-[var(--text-muted)]">
                          ~{item.marksHint}
                        </span>
                        {item.guide && (
                          <span className="rounded bg-[#E0F7FA] dark:bg-cyan-950 border border-[#B2EBF2] dark:border-cyan-800 px-2 py-0.5 text-[11px] font-semibold text-[#006064] dark:text-cyan-200">
                            With Guide
                          </span>
                        )}
                      </div>
                      <div className="text-sm font-medium text-[var(--text-main)] leading-relaxed">
                        <MarkdownRenderer content={item.question} />
                      </div>
                    </div>
                    <div className="shrink-0 flex flex-wrap items-center gap-2">
                      {item.guide && (
                        <button
                          type="button"
                          onClick={() => toggleGuide(item.id)}
                          className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                            guideOpenIds[item.id]
                              ? "bg-[#00838F] border-[#00838F] text-white"
                              : "bg-[#E0F7FA] border-[#80DEEA] text-[#006064] hover:bg-[#B2EBF2]/70 dark:bg-cyan-950 dark:border-cyan-800 dark:text-cyan-200"
                          }`}
                        >
                          <AutoStoriesIcon sx={{ fontSize: 15 }} />
                          {guideOpenIds[item.id] ? "Hide Guide" : "Guide"}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => toggleReveal(item.id)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                          isOpen
                            ? "bg-[#ECEFF1] border-[#CFD8DC] text-[#263238] dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100"
                            : "bg-[#E8F5E9] border-[#A5D6A7] text-[#1B5E20] hover:bg-[#C8E6C9]/60 dark:bg-emerald-950 dark:border-emerald-800 dark:text-emerald-200"
                        }`}
                      >
                        {isOpen ? (
                          <>
                            <VisibilityOffIcon sx={{ fontSize: 15 }} /> Hide Answer
                          </>
                        ) : (
                          <>
                            <VisibilityIcon sx={{ fontSize: 15 }} /> Model Answer
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {item.guide && (guideOpenIds[item.id] || isOpen) && (
                    <div className="px-5 py-3.5 border-t border-[#B2EBF2] dark:border-cyan-900 bg-[#E0F7FA]/55 dark:bg-cyan-950/25 text-xs sm:text-sm text-[var(--text-main)] leading-relaxed">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#006064] dark:text-cyan-300 mb-1.5">
                        Exam Writing Guide &amp; Rubric
                      </div>
                      <MarkdownRenderer content={item.guide} />
                    </div>
                  )}

                  {isOpen && (
                    <div className="px-5 py-4 border-t border-[#C8E6C9] dark:border-emerald-900 bg-[#F4FBF5] dark:bg-emerald-950/20 text-sm text-[var(--text-main)] leading-relaxed">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#2E7D32] dark:text-emerald-300 mb-2">
                        Exam-Ready Model Answer
                      </div>
                      <MarkdownRenderer content={item.modelAnswer} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Dedicated BHTPA Model Tests */}
        <section className="rounded-xl border border-[#C8E6C9] dark:border-emerald-900 border-t-2 border-t-[#2E7D32] bg-[var(--bg-card)] overflow-hidden">
          <div className="px-6 py-4 bg-[#E8F5E9] dark:bg-emerald-950/40 border-b border-[#C8E6C9] dark:border-emerald-900 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <AssignmentIcon className="text-[#1B5E20] dark:text-emerald-200" fontSize="small" />
              <div>
                <h2 className="text-base font-bold text-[#1B5E20] dark:text-emerald-100">
                  BHTPA Assistant Programmer Mock Tests (Full Paper + Right-Side OMR)
                </h2>
                <p className="text-xs text-[#2E7D32] dark:text-emerald-300">
                  Strict timer enforced • Zero spoilers before Submit
                </p>
              </div>
            </div>
            <Link
              href="/questions?q=BHTPA"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B5E20] dark:text-emerald-200 hover:underline"
            >
              <MenuBookIcon sx={{ fontSize: 15 }} />
              Browse all BHTPA questions
            </Link>
          </div>

          <div className="p-6">
            {loading ? (
              <div className="text-sm text-[var(--text-muted)]">Loading BHTPA tests...</div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {tests.map((t) => (
                  <div
                    key={t.id}
                    className="rounded-xl border border-[#C8E6C9] dark:border-emerald-900 bg-[var(--bg-card)] p-5 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-bold text-[var(--text-main)] leading-snug">
                          {t.title}
                        </h3>
                        <span className="shrink-0 rounded-md bg-[#E8F5E9] dark:bg-emerald-950 border border-[#C8E6C9] dark:border-emerald-800 px-2 py-0.5 text-[11px] font-bold text-[#1B5E20] dark:text-emerald-200 font-mono-code">
                          {t.questionCount} Qs
                        </span>
                      </div>
                      {t.titleBn && (
                        <div className="mt-1 text-xs text-[var(--text-muted)] font-bangla">
                          {t.titleBn}
                        </div>
                      )}
                      {t.description && (
                        <p className="mt-2 text-xs text-[var(--text-muted)] leading-relaxed">
                          {t.description}
                        </p>
                      )}
                      <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-mono-code text-[var(--text-muted)]">
                        <span>{t.durationMinutes} min</span>
                        <span>•</span>
                        <span>-{t.negativeMarkPerWrong} neg/wrong</span>
                        <span>•</span>
                        <span>{t.totalMarks} marks</span>
                        <span>•</span>
                        <span>Pass: 50%</span>
                      </div>

                      {t.userStats && (
                        <div className="mt-3 rounded-lg border border-[#C8E6C9] dark:border-emerald-800 bg-[#E8F5E9]/70 dark:bg-emerald-950/40 px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center gap-1 font-bold text-[#1B5E20] dark:text-emerald-200">
                              <CheckCircleIcon sx={{ fontSize: 15 }} />
                              Completed
                            </span>
                            <span className="text-[#2E7D32]/60">•</span>
                            <span className="font-mono-code font-bold text-[#1B5E20] dark:text-emerald-100">
                              {t.userStats.latestScore}/{t.totalMarks} ({t.userStats.latestPercentage}%)
                            </span>
                            {t.userStats.attemptsCount > 1 && (
                              <span className="text-[11px] text-[#2E7D32] dark:text-emerald-300 font-mono-code">
                                Best: {t.userStats.bestScore}/{t.totalMarks} ({t.userStats.bestPercentage}%)
                              </span>
                            )}
                          </div>
                          <Link
                            href={`/exams/${t.userStats.latestAttemptId}/review`}
                            className="text-[11px] font-bold text-[#1B5E20] dark:text-emerald-200 hover:underline"
                          >
                            View Result →
                          </Link>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2 pt-2 border-t border-[var(--border-subtle)]">
                      <button
                        type="button"
                        onClick={() => startTest(t.id, "exam")}
                        disabled={startingId !== null}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#2E7D32] hover:bg-[#1B5E20] text-white text-xs font-bold transition-colors disabled:opacity-60 cursor-pointer"
                      >
                        <PlayArrowIcon sx={{ fontSize: 16 }} />
                        {startingId === `${t.id}:exam`
                          ? "Starting..."
                          : t.userStats
                          ? "Retake Exam"
                          : "Start Main Exam"}
                      </button>
                      <button
                        type="button"
                        onClick={() => startTest(t.id, "practice")}
                        disabled={startingId !== null}
                        className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-lg border border-[#A5D6A7] dark:border-emerald-800 text-[#1B5E20] dark:text-emerald-200 hover:bg-[#E8F5E9] dark:hover:bg-emerald-950/50 text-xs font-semibold transition-colors disabled:opacity-60 cursor-pointer"
                      >
                        Practice
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* High-Yield Revision Checklist */}
        <section className="rounded-xl border border-[#B2EBF2] dark:border-cyan-900 border-t-2 border-t-[#00838F] bg-[var(--bg-card)] overflow-hidden">
          <div className="px-6 py-4 bg-[#E0F7FA] dark:bg-cyan-950/40 border-b border-[#B2EBF2] dark:border-cyan-900 flex items-center gap-2.5">
            <CheckCircleIcon className="text-[#006064] dark:text-cyan-200" fontSize="small" />
            <div>
              <h2 className="text-base font-bold text-[#006064] dark:text-cyan-100">
                High-Yield Last-Minute Revision Rooms
              </h2>
              <p className="text-xs text-[#00838F] dark:text-cyan-300">
                Jump straight into Study Mode cheat sheets &amp; topic OMR drills
              </p>
            </div>
          </div>
          <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {STUDY_CHECKLIST.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group rounded-lg border border-[#B2EBF2] dark:border-cyan-900/70 p-4 hover:bg-[#E0F7FA]/50 dark:hover:bg-cyan-950/30 transition-colors flex flex-col justify-between gap-2"
              >
                <div>
                  <div className="text-sm font-bold text-[#006064] dark:text-cyan-100 group-hover:underline">
                    {item.title}
                  </div>
                  <div className="mt-1 text-xs text-[var(--text-muted)] leading-relaxed">
                    {item.note}
                  </div>
                </div>
                <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#00838F] dark:text-cyan-300">
                  Open Room <ArrowForwardIcon sx={{ fontSize: 13 }} />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Complete BHTPA Institutional Briefing */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="rounded-xl border border-[#CFD8DC] dark:border-slate-800 border-t-2 border-t-[#455A64] bg-[var(--bg-card)] overflow-hidden">
            <div className="px-6 py-4 bg-[#ECEFF1] dark:bg-slate-900 border-b border-[#CFD8DC] dark:border-slate-800 flex items-center gap-2">
              <VerifiedUserIcon className="text-[#263238] dark:text-slate-200" fontSize="small" />
              <h2 className="text-base font-bold text-[#263238] dark:text-slate-100">
                1. Overview, Legal Status &amp; Leadership
              </h2>
            </div>
            <div className="p-6 space-y-3 text-sm text-[var(--text-main)] leading-relaxed">
              <p>
                <strong>Statute &amp; Establishment:</strong> Autonomous government agency formed in{" "}
                <strong>2010</strong> under the{" "}
                <strong>Bangladesh Hi-Tech Park Authority Act, 2010 (Act No. 8 of 2010)</strong>,
                operating under the <strong>ICT Division</strong> (Ministry of Posts,
                Telecommunications and Information Technology).
              </p>
              <p>
                <strong>2026 Regulatory Status:</strong> Although the{" "}
                <strong>Invest Bangladesh Act, 2026</strong> replaced BIDA, BEZA, and the PPP
                Authority in August 2026, <strong>BHTPA was NOT merged</strong>. It remains an
                independent statutory authority under the 2010 Act with its own approval regime and
                One Stop Service.
              </p>
              <p>
                <strong>Governance:</strong> Board of Governors (chaired by the{" "}
                <strong>Prime Minister</strong>) &amp; Executive Committee (chaired by the{" "}
                <strong>Minister/State Minister for ICT</strong>). Current Managing Director (CEO):{" "}
                <strong>Md. Masud Alam</strong> (joined 07 Dec 2026).
              </p>
              <div className="rounded-lg bg-[var(--bg-page)] border border-[var(--border-subtle)] p-3 text-xs space-y-1">
                <div>
                  <strong>HQ:</strong> ICT Tower (9th/10th Floor), E-14/X, Agargaon, Sher-e-Bangla
                  Nagar, Dhaka-1207
                </div>
                <div>
                  <strong>Portals:</strong> bhtpa.gov.bd • ossbhtpa.gov.bd • bhtpa.teletalk.com.bd
                </div>
                <div>
                  <strong>Contact:</strong> info@bhtpa.gov.bd • md@bhtpa.gov.bd • 02-55006975
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-[#CFD8DC] dark:border-slate-800 border-t-2 border-t-[#455A64] bg-[var(--bg-card)] overflow-hidden">
            <div className="px-6 py-4 bg-[#ECEFF1] dark:bg-slate-900 border-b border-[#CFD8DC] dark:border-slate-800 flex items-center gap-2">
              <EmojiEventsIcon className="text-[#263238] dark:text-slate-200" fontSize="small" />
              <h2 className="text-base font-bold text-[#263238] dark:text-slate-100">
                2. Projects, Awards, OSS &amp; Incentives
              </h2>
            </div>
            <div className="p-6 space-y-3 text-sm text-[var(--text-main)] leading-relaxed">
              <p>
                <strong>Flagship Projects:</strong>{" "}
                <strong>DEIEDP</strong> (Component 4 of PRIDE Project — startups, UIHP university
                innovation hubs, funding &amp; IT/ITES training), plus <strong>BDSET</strong>,{" "}
                <strong>BIFT</strong>, and Hi-Tech City-2 supportive infrastructure.
              </p>
              <p>
                <strong>Awards &amp; Certifications:</strong> Digital Bangladesh Award (2018),{" "}
                <strong>WITSA Global ICT Excellence Award (2019)</strong>, and{" "}
                <strong>ISO 9001:2015</strong>.
              </p>
              <p>
                <strong>One Stop Service (OSS):</strong> <code>ossbhtpa.gov.bd</code> delivers{" "}
                <strong>148 types of investor services</strong> (slated for future single-platform
                integration under Sec. 50 of the Invest Bangladesh Act, 2026).
              </p>
              <ul className="list-disc pl-5 text-xs space-y-1 text-[var(--text-muted)]">
                <li>
                  <strong>Income tax &amp; VAT exemptions</strong> up to 10–12 years for eligible
                  park tenants (subject to operative NBR SROs).
                </li>
                <li>
                  <strong>Duty-free imports</strong> of capital equipment &amp; construction
                  materials + bonded warehouse status.
                </li>
                <li>
                  <strong>50% net export retention</strong> in Bangladesh Bank ERQ accounts.
                </li>
                <li>
                  <strong>1-year free incubation floor</strong> reserved for qualifying startups in
                  every park.
                </li>
              </ul>
            </div>
          </section>
        </div>

        {/* Parks, STPs & Incubation Centers Table */}
        <section className="rounded-xl border border-[#B2DFDB] dark:border-teal-800 border-t-2 border-t-[#00796B] bg-[var(--bg-card)] overflow-hidden">
          <div className="px-6 py-4 bg-[#E0F2F1] dark:bg-teal-950/40 border-b border-[#B2DFDB] dark:border-teal-800 flex items-center gap-2">
            <AutoStoriesIcon className="text-[#004D40] dark:text-teal-200" fontSize="small" />
            <h2 className="text-base font-bold text-[#004D40] dark:text-teal-100">
              3. Parks, Software Technology Parks &amp; Incubation Centers
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  <th className="px-6 py-3 w-56">Category</th>
                  <th className="px-6 py-3">Key Facilities &amp; Locations</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {PARK_GROUPS.map((row) => (
                  <tr key={row.category} className="align-top">
                    <td className="px-6 py-3.5 font-semibold text-[#004D40] dark:text-teal-200">
                      {row.category}
                    </td>
                    <td className="px-6 py-3.5 text-xs sm:text-sm text-[var(--text-main)] leading-relaxed">
                      {row.details}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Circular Snapshot */}
        <section className="rounded-xl border border-[#C8E6C9] dark:border-emerald-900 border-t-2 border-t-[#2E7D32] bg-[var(--bg-card)] p-6 text-xs sm:text-sm text-[var(--text-main)] space-y-2">
          <div className="font-bold text-[#1B5E20] dark:text-emerald-200">
            4. Official Exam Notice &amp; Circular Summary (Memo: 26-265 dated 21 Dec 2026)
          </div>
          <p className="text-[var(--text-muted)] leading-relaxed">
            Per official BHTPA Notice <strong>56.02.0000.000.023.11.0004.26-265</strong> (dated{" "}
            <strong>21 December 2026</strong>, referencing circulars of 08 Oct 2025, 12 Oct 2025,
            and 29 Aug 2026 Memo <code>26-150</code>), the <strong>Written Exam (লিখিত পরীক্ষা)</strong>{" "}
            for all <strong>10 Grade-9 categories</strong> — including{" "}
            <strong>Sl. 10: Assistant Programmer (8 posts, scale Tk 22,000–53,060/-)</strong> and{" "}
            <strong>Sl. 1: Assistant Maintenance Engineer (2 posts)</strong> under the{" "}
            <strong>Government Computer Personnel Recruitment Rules, 2019</strong> — will be held on{" "}
            <strong>Saturday, 02 January 2027 from 10:00 AM to 12:00 PM (2 hours)</strong>.
            Admit card download SMS notifications are sent to eligible applicants via{" "}
            <code>bhtpa.teletalk.com.bd</code>.
          </p>
        </section>
      </div>
    </AppShell>
  );
}
