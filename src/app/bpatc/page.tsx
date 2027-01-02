"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/AppShell";
import {
  AccessTimeIcon,
  ArrowForwardIcon,
  AssignmentIcon,
  AutoAwesomeIcon,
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
  BPATC_LEARNED_STORAGE_KEY,
  BPATC_LESSON_TIERS,
  BPATC_STUDY_LESSONS,
} from "@/data/bpatc-study-lessons";
import {
  BPATC_BENCHMARK_MATRIX,
  BPATC_SPRINT_PLAN,
  BPATC_WRITTEN_CATEGORIES,
  BPATC_WRITTEN_QUESTIONS,
  type BpatcWrittenCategory,
} from "@/data/bpatc-written-bank";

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

type MockCategory = "All" | "Full Mocks" | "Technical Drills" | "Clause (খ) & Non-Tech";

const MOCK_CATEGORIES: MockCategory[] = [
  "All",
  "Full Mocks",
  "Technical Drills",
  "Clause (খ) & Non-Tech",
];

const BPATC_TEST_META: Record<
  string,
  {
    category: Exclude<MockCategory, "All">;
    guides: { label: string; slug: string }[];
  }
> = {
  "bpatc-ap-prelim-100-simulation-2027": {
    category: "Full Mocks",
    guides: [
      { label: "DBMS & SQL", slug: "dbms-sql-mastery" },
      { label: "Research (Clause খ)", slug: "research-methodology" },
    ],
  },
  "bpatc-buet-style-75-cs-mock-2027": {
    category: "Full Mocks",
    guides: [
      { label: "Networks & Security", slug: "networks-security-mastery" },
      { label: "DSA & Algorithms", slug: "dsa-mastery" },
    ],
  },
  "bpatc-ap-technical-50-mock-2027": {
    category: "Full Mocks",
    guides: [
      { label: "BPATC Profile", slug: "bpatc-profile-2027" },
      { label: "2026 Cyber Laws", slug: "cyber-data-laws-2026" },
    ],
  },
  "49th-bcs-special-cse-971": {
    category: "Full Mocks",
    guides: [
      { label: "Programming & OOP", slug: "programming-oop-mastery" },
      { label: "SE, Cloud & Arch", slug: "se-cloud-architecture" },
    ],
  },
  "bpatc-dbms-sql-deep-drill": {
    category: "Technical Drills",
    guides: [{ label: "DBMS & SQL Lesson", slug: "dbms-sql-mastery" }],
  },
  "bpatc-networks-security-drill": {
    category: "Technical Drills",
    guides: [
      { label: "Networks & Security", slug: "networks-security-mastery" },
      { label: "2026 Cyber Laws", slug: "cyber-data-laws-2026" },
    ],
  },
  "bpatc-dsa-programming-os-drill": {
    category: "Technical Drills",
    guides: [
      { label: "DSA & Algorithms", slug: "dsa-mastery" },
      { label: "OS & Linux", slug: "os-linux-mastery" },
    ],
  },
  "bpatc-se-arch-dld-ai-drill": {
    category: "Technical Drills",
    guides: [{ label: "SE, Cloud & Arch", slug: "se-cloud-architecture" }],
  },
  "bpatc-agency-research-laws-drill": {
    category: "Clause (খ) & Non-Tech",
    guides: [
      { label: "Research Methodology", slug: "research-methodology" },
      { label: "BPATC Profile", slug: "bpatc-profile-2027" },
      { label: "2026 Cyber Laws", slug: "cyber-data-laws-2026" },
    ],
  },
  "bpatc-nontech-language-math-gk-01": {
    category: "Clause (খ) & Non-Tech",
    guides: [
      { label: "Bangla Grammar", slug: "bangla-bpatc-grammar" },
      { label: "English & Math", slug: "english-math-probability" },
    ],
  },
  "bpatc-nontech-language-math-gk-02": {
    category: "Clause (খ) & Non-Tech",
    guides: [
      { label: "2026 GK & Pay Scale", slug: "current-affairs-2026-gk" },
      { label: "e-Gov & Session", slug: "egov-focus-session" },
    ],
  },
};

const BPATC_TEST_ORDER = Object.keys(BPATC_TEST_META);

interface DynamicBlueprint {
  id: string;
  label: string;
  description: string;
  count: number;
  durationMinutes: number;
  negativeMarkPerWrong: number;
  subjectSlugs: string[];
  guideSlug: string;
  guideLabel: string;
}

const DYNAMIC_BLUEPRINTS: DynamicBlueprint[] = [
  {
    id: "balanced-100",
    label: "Balanced Prelim (100 Qs)",
    description: "Smart mix of Core CSE, Bangla, English, Math, IQ & BD/Intl GK",
    count: 100,
    durationMinutes: 60,
    negativeMarkPerWrong: 0.5,
    subjectSlugs: [
      "dbms-sql",
      "computer-networking",
      "dsa",
      "programming-oop",
      "operating-system",
      "cyber-security",
      "bangla",
      "english",
      "general-math",
      "mental-ability",
      "bangladesh-affairs",
      "international-affairs",
    ],
    guideSlug: "research-methodology",
    guideLabel: "Research Methodology (Clause খ)",
  },
  {
    id: "buet-cse-60",
    label: "BUET-Style CSE (60 Qs)",
    description: "Pure applied CSE across DBMS, Networks, DSA, C/Java, OS, Arch, DLD & SE",
    count: 60,
    durationMinutes: 45,
    negativeMarkPerWrong: 0.25,
    subjectSlugs: [
      "dbms-sql",
      "computer-networking",
      "data-communication",
      "dsa",
      "programming-oop",
      "programming-java",
      "operating-system",
      "cyber-security",
      "software-engineering",
      "computer-architecture",
      "digital-logic",
      "web-technology",
      "ai-cloud-iot",
    ],
    guideSlug: "dsa-mastery",
    guideLabel: "DSA & Algorithms",
  },
  {
    id: "dbms-net-sec-40",
    label: "DBMS + Net + Security (40 Qs)",
    description: "Fresh SQL, Normalization, Subnetting, Protocols & OWASP/Cyber Laws",
    count: 40,
    durationMinutes: 30,
    negativeMarkPerWrong: 0.25,
    subjectSlugs: ["dbms-sql", "computer-networking", "data-communication", "cyber-security"],
    guideSlug: "dbms-sql-mastery",
    guideLabel: "DBMS & SQL Mastery",
  },
  {
    id: "dsa-code-os-40",
    label: "DSA + Code + OS/Linux (40 Qs)",
    description: "Fresh Trees, Graphs, C/Java OOP, Deadlocks, Paging & Linux Hardening",
    count: 40,
    durationMinutes: 30,
    negativeMarkPerWrong: 0.25,
    subjectSlugs: ["dsa", "programming-oop", "programming-java", "operating-system"],
    guideSlug: "os-linux-mastery",
    guideLabel: "OS & Linux Hardening",
  },
  {
    id: "nontech-50",
    label: "Bangla + Eng + Math + GK (50 Qs)",
    description: "Fresh Grade-9 Non-Technical speed drill with -0.50 BPSC penalty",
    count: 50,
    durationMinutes: 35,
    negativeMarkPerWrong: 0.5,
    subjectSlugs: [
      "bangla",
      "english",
      "general-math",
      "mental-ability",
      "bangladesh-affairs",
      "international-affairs",
    ],
    guideSlug: "bangla-bpatc-grammar",
    guideLabel: "Bangla Grammar (BPATC 2019)",
  },
  {
    id: "se-arch-ai-35",
    label: "SE + Arch + DLD + AI (35 Qs)",
    description: "Fresh SDLC/Code Smells, Cache/EAT, Universal Gates, Cloud/ML & Web",
    count: 35,
    durationMinutes: 25,
    negativeMarkPerWrong: 0.25,
    subjectSlugs: [
      "software-engineering",
      "computer-architecture",
      "digital-logic",
      "ai-cloud-iot",
      "web-technology",
    ],
    guideSlug: "se-cloud-architecture",
    guideLabel: "SE, Cloud & Architecture",
  },
];

const EXAM_DATE_ISO = "2027-01-09T10:00:00+06:00";
const EXAM_END_ISO = "2027-01-09T12:00:00+06:00";

const QUICK_FACTS = [
  {
    label: "Target Post (Sl. 2)",
    value: "Assistant Programmer (Gr-9)",
    sub: "02 Vacancies • Scale 44,000–105,900/-",
  },
  {
    label: "Circular Memo",
    value: "05.01.2672...26.1286",
    sub: "15 Oct 2026 • 39 total posts (9 cats)",
  },
  {
    label: "Exam Date & Venue",
    value: "Sat, 09 Jan 2027",
    sub: "BPATC School & College, Savar, Dhaka",
  },
  {
    label: "Clause (খ) Edge",
    value: "IT + Research + Session",
    sub: "Bangla, Eng, IT, Research, Presentation",
  },
  {
    label: "Admit & Hall Rules",
    value: "Roll 12001205 • HKGJ359P",
    sub: "Color Admit + NID + Black Pen • No Calc",
  },
];

const STUDY_CHECKLIST = [
  {
    title: "BPATC, Laws & Research MCQs",
    note: "Rector Md. Ashraful Islam, Act 64 of 2018, CSA/PDPA/NDMA 2026 & Sampling/H₀",
    href: "/questions?q=BPATC",
  },
  {
    title: "DBMS, Self-Join & NULL SQL",
    note: "1NF–BCNF, ACID, B+ vs Hash Index, LEFT JOIN COALESCE, HAVING & DENSE_RANK()",
    href: "/topics/dbms-sql",
  },
  {
    title: "Subnetting, VLSM & Delay Math",
    note: "/16 → 8 subnets (/19), /22 VLSM table, Propagation vs Transmission & IPsec/802.1Q",
    href: "/topics/computer-networking",
  },
  {
    title: "DSA, BST & Linear Probing",
    note: "Custom (R→L→Root) BST, h(k) mod 13 probing, BFS/DFS, Queue via 2 Stacks & Sorting",
    href: "/topics/dsa",
  },
  {
    title: "C Pointers, my_atoi & OOP",
    note: "Overflow-safe atoi, O(N) i/i! series, static recursion, friend fn & Java equals/hashCode",
    href: "/topics/programming-oop",
  },
  {
    title: "Security, Linux & Code Smells",
    note: "RSA (p=11,q=13), Stored XSS + CSP, MAC Flooding, PermitRootLogin no & rsync cron",
    href: "/topics/cyber-security",
  },
];

const CYBER_DATA_LAWS_2026 = [
  {
    law: "Cyber Security Act, 2026 (Act No. 81)",
    regulator: "NCSA (ICT Division) & BGD e-GOV CIRT",
    summary:
      "Repeals 2025 Ordinance / CSA 2023 (amended 1 Jul 2026 via Act 99). Mandates annual CII audits, quarterly risk monitoring, and immediate incident reporting to BGD e-GOV CIRT.",
  },
  {
    law: "Personal Data Protection Act, 2026 (Act No. 63)",
    regulator: "Regulated by National Data Management Authority",
    summary:
      "First standalone privacy statute (Art. 43): data fiduciary/processor model, consent withdrawal, child-profiling ban, breach notification, Chief Data Officer, and CII/restricted data localisation.",
  },
  {
    law: "National Data Management Act, 2026 (Act No. 80)",
    regulator: "National Data Management Authority (NDMA)",
    summary:
      "Governs inter-agency data sharing via NRDEX secured APIs and Data Resharing Agreements (s. 23); administrative fines up to BDT 25 lakh.",
  },
  {
    law: "BB Cyber Security Framework v1.0 & PPR 2026",
    regulator: "Bangladesh Bank • BPPA (e-GP) • a2i (d-Nothi)",
    summary:
      "BB CSF v1.0 (deadline 31 Dec 2026): NIST-aligned, CISO, MFA, 72-hr incident report. BPPA (replaced CPTU) mandates e-GP under PPR 2026; d-Nothi spans 19,000+ offices via Doptor/OIDC SSO.",
  },
];

export default function BpatcSpecialPage() {
  const router = useRouter();
  const [tests, setTests] = useState<ModelTestItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [startingId, setStartingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [countdown, setCountdown] = useState("");
  const [writtenFilter, setWrittenFilter] = useState<"All" | BpatcWrittenCategory>("All");
  const [mockFilter, setMockFilter] = useState<MockCategory>("All");
  const [selectedBlueprintId, setSelectedBlueprintId] = useState<string>(DYNAMIC_BLUEPRINTS[0].id);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [guideOpenIds, setGuideOpenIds] = useState<Record<string, boolean>>({});
  const [learnedSlugs, setLearnedSlugs] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(BPATC_LEARNED_STORAGE_KEY);
      if (raw) setLearnedSlugs(JSON.parse(raw));
    } catch {}
  }, []);

  const learnedCount = learnedSlugs.filter((s) =>
    BPATC_STUDY_LESSONS.some((l) => l.slug === s)
  ).length;

  const filteredWritten =
    writtenFilter === "All"
      ? BPATC_WRITTEN_QUESTIONS
      : BPATC_WRITTEN_QUESTIONS.filter((q) => q.category === writtenFilter);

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
          list
            .filter((t) => BPATC_TEST_ORDER.includes(t.slug))
            .sort(
              (a, b) =>
                BPATC_TEST_ORDER.indexOf(a.slug) - BPATC_TEST_ORDER.indexOf(b.slug)
            )
        );
      })
      .finally(() => setLoading(false));
  }, []);

  const selectedBlueprint =
    DYNAMIC_BLUEPRINTS.find((b) => b.id === selectedBlueprintId) ??
    DYNAMIC_BLUEPRINTS[0];

  const filteredTests =
    mockFilter === "All"
      ? tests
      : tests.filter((t) => BPATC_TEST_META[t.slug]?.category === mockFilter);

  const startFreshDynamicMock = async (mode: "exam" | "practice") => {
    setError("");
    setStartingId(`dynamic:${selectedBlueprint.id}:${mode}`);
    try {
      const res = await fetch("/api/attempts/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          customConfig: {
            title: `BPATC Fresh Mock — ${selectedBlueprint.label}`,
            subjectSlugs: selectedBlueprint.subjectSlugs,
            pool: "all",
            count: selectedBlueprint.count,
            durationMinutes: selectedBlueprint.durationMinutes,
            negativeMarkPerWrong: selectedBlueprint.negativeMarkPerWrong,
            passPercentage: 50,
          },
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Could not generate fresh mock exam");
        return;
      }
      router.push(`/exams/${json.attemptId}`);
    } finally {
      setStartingId(null);
    }
  };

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

        {/* Hero Banner (Demo D Soft Teal Header — Zero Gradients) */}
        <section className="rounded-xl border border-[#B2DFDB] dark:border-teal-800 border-t-2 border-t-[#00796B] bg-[#E0F2F1] dark:bg-teal-950/40 p-6 sm:p-7">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white dark:bg-slate-900 border border-[#80CBC4] dark:border-teal-700 text-[#00695C] dark:text-teal-200 text-xs font-bold">
                <TrackChangesIcon sx={{ fontSize: 15 }} />
                BPATC SPECIAL PREP HUB — ASSISTANT PROGRAMMER (GRADE-9)
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#004D40] dark:text-white tracking-tight">
                Bangladesh Public Administration Training Centre — Exam Hub
              </h1>
              <p className="text-sm text-[#00695C] dark:text-teal-200 leading-relaxed font-bangla">
                সহকারী প্রোগ্রামার (গ্রেড-৯ম, ক্রমিক ২ • ০২টি পদ • বেতন স্কেল ৪৪,০০০–১,০৫,৯০০/- •
                স্মারক: ০৫.০১.২৬৭২.০০০.১২৫.১১.০০১৬.২৬.১২৮৬, ১৫ অক্টোবর ২০২৬) — পরীক্ষা:{" "}
                <strong>০৯ জানুয়ারি ২০২৭ (শনিবার), বিপিএটিসি স্কুল এন্ড কলেজ, সাভার, ঢাকা-১৩৪৩</strong>।
                বিজ্ঞপ্তির শর্ত <strong>‘খ’</strong> অনুযায়ী Core CSE/IT, গবেষণা পদ্ধতি (Research
                Methodology), ২০২৬ সাইবার ও উপাত্ত আইন, উপস্থাপনা ও মডেল টেস্ট এক জায়গায়।
              </p>
            </div>
            <div className="shrink-0 rounded-xl bg-white dark:bg-slate-900 border border-[#80CBC4] dark:border-teal-700 px-5 py-4 text-center">
              <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[#00695C] dark:text-teal-300">
                {countdown === "Exam Finished" ? (
                  <CheckCircleIcon sx={{ fontSize: 15 }} />
                ) : (
                  <AccessTimeIcon sx={{ fontSize: 15 }} />
                )}
                Sat, 09 Jan 2027 • Savar
              </div>
              <div className="mt-1 text-xl font-bold font-mono-code text-[#004D40] dark:text-teal-100">
                {countdown || "Loading..."}
              </div>
              <div className="mt-1 text-[11px] text-[var(--text-muted)]">
                Re-verify updated admit slot on bpatc.teletalk.com.bd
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

        {/* Dedicated BPATC Mock Tests + Dynamic Fresh Generator */}
        <section
          id="bpatc-mocks"
          className="rounded-xl border border-[#C8E6C9] dark:border-emerald-900 border-t-2 border-t-[#2E7D32] bg-[var(--bg-card)] overflow-hidden scroll-mt-6"
        >
          <div className="px-6 py-4 bg-[#E8F5E9] dark:bg-emerald-950/40 border-b border-[#C8E6C9] dark:border-emerald-900 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <AssignmentIcon className="text-[#1B5E20] dark:text-emerald-200" fontSize="small" />
              <div>
                <h2 className="text-base font-bold text-[#1B5E20] dark:text-emerald-100">
                  BPATC Mock Tests ({tests.length} Preset Sets) &amp; Unlimited Fresh Generator
                </h2>
                <p className="text-xs text-[#2E7D32] dark:text-emerald-300">
                  Every exam links directly to its paired Study Book lesson • Strict timer • Zero spoilers before Submit
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/bpatc/learn"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B5E20] dark:text-emerald-200 hover:underline"
              >
                <AutoStoriesIcon sx={{ fontSize: 15 }} />
                Study Book (13 Lessons)
              </Link>
              <Link
                href="/questions?q=BPATC"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B5E20] dark:text-emerald-200 hover:underline"
              >
                <MenuBookIcon sx={{ fontSize: 15 }} />
                Browse BPATC Qs
              </Link>
            </div>
          </div>

          {/* One-Click Dynamic Fresh Mock Launcher */}
          <div className="p-5 sm:p-6 border-b border-[#C8E6C9] dark:border-emerald-900/70 bg-[#F4FBF5] dark:bg-emerald-950/20 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div className="flex items-center gap-2">
                <AutoAwesomeIcon className="text-[#2E7D32] dark:text-emerald-300" sx={{ fontSize: 18 }} />
                <div>
                  <h3 className="text-sm font-bold text-[#1B5E20] dark:text-emerald-100">
                    One-Click Fresh Mock Generator (Anti-Repeat Engine)
                  </h3>
                  <p className="text-[11px] text-[#2E7D32] dark:text-emerald-300">
                    Automatically pulls unseen &amp; least-attempted questions from all 1,771 DB items on every launch
                  </p>
                </div>
              </div>
              <Link
                href={`/bpatc/learn/${selectedBlueprint.guideSlug}`}
                className="shrink-0 inline-flex items-center gap-1 rounded-md bg-white dark:bg-slate-900 border border-[#80CBC4] dark:border-teal-700 px-2.5 py-1 text-[11px] font-bold text-[#00695C] dark:text-teal-200 hover:bg-[#E0F2F1] transition-colors"
              >
                <AutoStoriesIcon sx={{ fontSize: 13 }} />
                Learn first: {selectedBlueprint.guideLabel} →
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
              {DYNAMIC_BLUEPRINTS.map((bp) => {
                const active = bp.id === selectedBlueprintId;
                return (
                  <button
                    key={bp.id}
                    type="button"
                    onClick={() => setSelectedBlueprintId(bp.id)}
                    className={`rounded-lg border px-2.5 py-2 text-left transition-colors cursor-pointer ${
                      active
                        ? "bg-[#E8F5E9] border-[#2E7D32] text-[#1B5E20] dark:bg-emerald-950 dark:border-emerald-500 dark:text-emerald-100"
                        : "bg-white dark:bg-slate-900 border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[#81C784]"
                    }`}
                  >
                    <div className="text-[11px] font-bold leading-tight">{bp.label}</div>
                    <div className="mt-0.5 text-[10px] font-mono-code opacity-80">
                      {bp.durationMinutes}m • -{bp.negativeMarkPerWrong}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-lg border border-[#C8E6C9] dark:border-emerald-900 bg-white dark:bg-slate-900 px-4 py-3">
              <div className="text-xs text-[var(--text-main)]">
                <strong className="text-[#1B5E20] dark:text-emerald-200">
                  {selectedBlueprint.label}:
                </strong>{" "}
                <span className="text-[var(--text-muted)]">
                  {selectedBlueprint.description}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => startFreshDynamicMock("exam")}
                  disabled={startingId !== null}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#00796B] hover:bg-[#00695C] text-white text-xs font-bold transition-colors disabled:opacity-60 cursor-pointer"
                >
                  <PlayArrowIcon sx={{ fontSize: 16 }} />
                  {startingId === `dynamic:${selectedBlueprint.id}:exam`
                    ? "Generating..."
                    : "Start Fresh Exam"}
                </button>
                <button
                  type="button"
                  onClick={() => startFreshDynamicMock("practice")}
                  disabled={startingId !== null}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-[#80CBC4] text-[#00695C] dark:text-teal-200 hover:bg-[#E0F2F1] dark:hover:bg-teal-950/50 text-xs font-semibold transition-colors disabled:opacity-60 cursor-pointer"
                >
                  Practice
                </button>
              </div>
            </div>
          </div>

          {/* Preset Filter Tabs */}
          <div className="px-6 pt-4 pb-2 flex flex-wrap items-center gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-page)]">
            {MOCK_CATEGORIES.map((cat) => {
              const active = mockFilter === cat;
              const count =
                cat === "All"
                  ? tests.length
                  : tests.filter((t) => BPATC_TEST_META[t.slug]?.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setMockFilter(cat)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#E8F5E9] border-[#2E7D32] text-[#1B5E20] dark:bg-emerald-950 dark:border-emerald-600 dark:text-emerald-100"
                      : "bg-white dark:bg-slate-900 border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[#A5D6A7]"
                  }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          <div className="p-6">
            {loading ? (
              <div className="text-sm text-[var(--text-muted)]">Loading BPATC mock tests...</div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredTests.map((t) => {
                  const meta = BPATC_TEST_META[t.slug];
                  return (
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

                      {meta?.guides && meta.guides.length > 0 && (
                        <div className="mt-3 flex flex-wrap items-center gap-1.5">
                          <span className="text-[10px] font-bold uppercase tracking-wide text-[#00695C] dark:text-teal-300">
                            Guided Learning:
                          </span>
                          {meta.guides.map((g) => (
                            <Link
                              key={g.slug}
                              href={`/bpatc/learn/${g.slug}`}
                              className="inline-flex items-center gap-1 rounded-md bg-[#E0F2F1] dark:bg-teal-950/60 border border-[#B2DFDB] dark:border-teal-800 px-2 py-0.5 text-[11px] font-semibold text-[#004D40] dark:text-teal-200 hover:border-[#00796B] transition-colors"
                            >
                              <AutoStoriesIcon sx={{ fontSize: 12 }} />
                              {g.label}
                            </Link>
                          ))}
                        </div>
                      )}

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
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* 3-Tier Study Priority Matrix + Benchmark Comparison */}
        <section className="rounded-xl border border-[#B2DFDB] dark:border-teal-800 border-t-2 border-t-[#00796B] bg-[var(--bg-card)] overflow-hidden">
          <div className="px-6 py-4 bg-[#E0F2F1] dark:bg-teal-950/40 border-b border-[#B2DFDB] dark:border-teal-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <TrackChangesIcon className="text-[#004D40] dark:text-teal-200" fontSize="small" />
              <div>
                <h2 className="text-base font-bold text-[#004D40] dark:text-teal-100">
                  Inferred Syllabus Priority Matrix &amp; Interactive Study Book
                </h2>
                <p className="text-xs text-[#00695C] dark:text-teal-300">
                  Click any topic below to open its full in-app lesson (tables, formulas, code &amp; exam traps)
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-white dark:bg-slate-900 border border-[#80CBC4] dark:border-teal-700 px-2.5 py-1 text-[11px] font-bold font-mono-code text-[#004D40] dark:text-teal-200">
                {learnedCount}/{BPATC_STUDY_LESSONS.length} Learned
              </span>
              <Link
                href="/bpatc/learn"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#00796B] hover:bg-[#00695C] text-white px-3 py-1.5 text-xs font-bold transition-colors"
              >
                <AutoStoriesIcon sx={{ fontSize: 15 }} />
                Open Study Book
              </Link>
            </div>
          </div>

          <div className="p-6 space-y-5">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {BPATC_LESSON_TIERS.map((tier) => (
                <div
                  key={tier.id}
                  className="rounded-xl border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-card)] flex flex-col"
                >
                  <div className={`px-4 py-3 border-b flex items-center justify-between gap-2 ${tier.headerBg}`}>
                    <h3 className={`text-xs sm:text-sm font-bold ${tier.titleColor}`}>{tier.tierLabel}</h3>
                    <span className={`shrink-0 rounded-md border px-2 py-0.5 text-[10px] font-bold ${tier.badgeCls}`}>
                      {tier.badge}
                    </span>
                  </div>
                  <div className="p-3 space-y-2">
                    {tier.lessons.map((lesson) => {
                      const isDone = learnedSlugs.includes(lesson.slug);
                      return (
                        <Link
                          key={lesson.slug}
                          href={`/bpatc/learn/${lesson.slug}`}
                          className={`group block rounded-lg border p-3 transition-colors ${
                            isDone
                              ? "border-[#A5D6A7] dark:border-emerald-800 bg-[#F4FBF5] dark:bg-emerald-950/20"
                              : "border-[var(--border-subtle)] bg-[var(--bg-page)]/60 hover:bg-[#E0F2F1]/50 dark:hover:bg-teal-950/30 hover:border-[#80CBC4]"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-xs font-bold text-[var(--text-main)] group-hover:text-[#00695C] dark:group-hover:text-teal-200 leading-snug">
                              {lesson.shortTitle}
                            </span>
                            {isDone ? (
                              <span className="shrink-0 inline-flex items-center gap-0.5 rounded bg-[#E8F5E9] dark:bg-emerald-950 border border-[#A5D6A7] dark:border-emerald-800 px-1.5 py-0.5 text-[10px] font-bold text-[#1B5E20] dark:text-emerald-200">
                                <CheckCircleIcon sx={{ fontSize: 11 }} />
                                Done
                              </span>
                            ) : (
                              <span className="shrink-0 inline-flex items-center gap-0.5 text-[10px] font-bold text-[#00796B] dark:text-teal-300 group-hover:translate-x-0.5 transition-transform">
                                Learn →
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-[11px] text-[var(--text-muted)] font-bangla leading-relaxed">
                            {lesson.summary}
                          </p>
                          <div className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-mono-code text-[var(--text-muted)]">
                            <AccessTimeIcon sx={{ fontSize: 11 }} />
                            {lesson.readMinutes} min lesson
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="overflow-x-auto rounded-xl border border-[var(--border-subtle)]">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-[#ECEFF1] dark:bg-slate-900 text-[#263238] dark:text-slate-200 border-b border-[#CFD8DC] dark:border-slate-800">
                    <th className="px-4 py-2.5 font-bold">Benchmark Exam</th>
                    <th className="px-4 py-2.5 font-bold">Stage / Format</th>
                    <th className="px-4 py-2.5 font-bold">Technical CSE</th>
                    <th className="px-4 py-2.5 font-bold">Non-Technical</th>
                    <th className="px-4 py-2.5 font-bold">Strategic Implication</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {BPATC_BENCHMARK_MATRIX.map((row) => (
                    <tr key={row.exam} className="hover:bg-[var(--bg-page)]">
                      <td className="px-4 py-2.5 font-semibold text-[var(--text-main)]">{row.exam}</td>
                      <td className="px-4 py-2.5 font-mono-code text-[var(--text-muted)]">{row.format}</td>
                      <td className="px-4 py-2.5 font-mono-code font-bold text-[#00695C] dark:text-teal-300">
                        {row.techShare}
                      </td>
                      <td className="px-4 py-2.5 text-[var(--text-muted)]">{row.nonTechShare}</td>
                      <td className="px-4 py-2.5 text-[var(--text-main)] font-bangla">{row.takeaway}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 6-Day Final Sprint Plan (02 Jan – 08 Jan 2027) */}
        <section className="rounded-xl border border-[#B2EBF2] dark:border-cyan-900 border-t-2 border-t-[#00838F] bg-[var(--bg-card)] overflow-hidden">
          <div className="px-6 py-4 bg-[#E0F7FA] dark:bg-cyan-950/40 border-b border-[#B2EBF2] dark:border-cyan-900 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <AccessTimeIcon className="text-[#006064] dark:text-cyan-200" fontSize="small" />
              <div>
                <h2 className="text-base font-bold text-[#006064] dark:text-cyan-100">
                  7-Day Sprint Plan to Exam Morning (02 Jan → 09 Jan 2027)
                </h2>
                <p className="text-xs text-[#00838F] dark:text-cyan-300">
                  Hand-write SQL, C code &amp; subnet tables on blank paper • Stop new topics by Friday 6:00 PM
                </p>
              </div>
            </div>
            <span className="rounded-md bg-white dark:bg-slate-900 border border-[#80DEEA] dark:border-cyan-800 px-2.5 py-1 text-[11px] font-bold font-mono-code text-[#006064] dark:text-cyan-200">
              Color Admit + NID + Black Ballpoint Pens
            </span>
          </div>
          <div className="p-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {BPATC_SPRINT_PLAN.map((slot) => (
              <div
                key={slot.day}
                className="rounded-lg border border-[#B2EBF2] dark:border-cyan-900/70 bg-[var(--bg-page)] p-4 space-y-1.5"
              >
                <div className="text-xs font-bold font-mono-code text-[#00838F] dark:text-cyan-300">
                  {slot.day}
                </div>
                <div className="text-xs font-semibold text-[#006064] dark:text-cyan-100 leading-snug">
                  <strong>Tech:</strong> {slot.tech}
                </div>
                <div className="text-[11px] text-[var(--text-muted)] leading-snug font-bangla">
                  <strong>Clause (খ) &amp; GK:</strong> {slot.nontech}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Worked Written, Coding, SQL, Research & Practical Session Bank */}
        <section className="rounded-xl border border-[#B2DFDB] dark:border-teal-800 border-t-2 border-t-[#00796B] bg-[var(--bg-card)] overflow-hidden">
          <div className="px-6 py-4 bg-[#E0F2F1] dark:bg-teal-950/40 border-b border-[#B2DFDB] dark:border-teal-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <MenuBookIcon className="text-[#004D40] dark:text-teal-200" fontSize="small" />
              <div>
                <h2 className="text-base font-bold text-[#004D40] dark:text-teal-100">
                  Worked Written, Coding, Research &amp; Session Playbook ({BPATC_WRITTEN_QUESTIONS.length} Model Solutions)
                </h2>
                <p className="text-xs text-[#00695C] dark:text-teal-300">
                  Self-Join &amp; NULL SQL, my_atoi, Custom BST, Linear Probing, /19 &amp; /22 VLSM, Delay Math, RSA, d-Nothi Research Proposal, 2026 Laws &amp; 10-Min Micro-Session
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
            {BPATC_WRITTEN_CATEGORIES.map((cat) => {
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
                          Q{idx + 1}
                        </span>
                        <span className="rounded bg-[#ECEFF1] dark:bg-slate-800 border border-[#CFD8DC] dark:border-slate-700 px-2 py-0.5 text-[11px] font-semibold text-[#37474F] dark:text-slate-200">
                          {item.category}
                        </span>
                        <span className="text-[11px] font-mono-code text-[var(--text-muted)]">
                          ~{item.marksHint}
                        </span>
                        {item.guide && (
                          <span className="rounded bg-[#E0F7FA] dark:bg-cyan-950 border border-[#B2EBF2] dark:border-cyan-800 px-2 py-0.5 text-[11px] font-semibold text-[#006064] dark:text-cyan-200">
                            With Rubric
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

        {/* High-Yield Revision Rooms */}
        <section className="rounded-xl border border-[#B2EBF2] dark:border-cyan-900 border-t-2 border-t-[#00838F] bg-[var(--bg-card)] overflow-hidden">
          <div className="px-6 py-4 bg-[#E0F7FA] dark:bg-cyan-950/40 border-b border-[#B2EBF2] dark:border-cyan-900 flex items-center gap-2.5">
            <CheckCircleIcon className="text-[#006064] dark:text-cyan-200" fontSize="small" />
            <div>
              <h2 className="text-base font-bold text-[#006064] dark:text-cyan-100">
                High-Yield Topic Study Rooms &amp; Cheat Sheets
              </h2>
              <p className="text-xs text-[#00838F] dark:text-cyan-300">
                Jump directly into Study Mode cheat sheets &amp; topic-wise OMR drills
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

        {/* BPATC Institutional Briefing + 2026 Cyber/Data Legal Triad */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="rounded-xl border border-[#CFD8DC] dark:border-slate-800 border-t-2 border-t-[#455A64] bg-[var(--bg-card)] overflow-hidden">
            <div className="px-6 py-4 bg-[#ECEFF1] dark:bg-slate-900 border-b border-[#CFD8DC] dark:border-slate-800 flex items-center gap-2">
              <VerifiedUserIcon className="text-[#263238] dark:text-slate-200" fontSize="small" />
              <h2 className="text-base font-bold text-[#263238] dark:text-slate-100">
                1. BPATC Institutional Profile (Verified Jan 2027)
              </h2>
            </div>
            <div className="p-6 space-y-3 text-sm text-[var(--text-main)] leading-relaxed">
              <p>
                <strong>Founding &amp; Legal Charter:</strong> Established on{" "}
                <strong>28 April 1984</strong> on a <strong>54-acre campus in Savar, Dhaka-1343</strong>{" "}
                by merging <strong>BASC, NIPA, COTA, and STI</strong>. Governed by the{" "}
                <strong>BPATC Act, 2018 (Act No. 64 of 2018)</strong> under the{" "}
                <strong>Ministry of Public Administration (MoPA)</strong>.
              </p>
              <p>
                <strong>Rector &amp; 6 MDS Divisions:</strong> Current Rector (Secretary):{" "}
                <strong>Md. Ashraful Islam</strong> (ID 6321, BCS Admin 15th Batch; joined{" "}
                <strong>31 December 2026</strong>, succeeding Sayeed Mahbub Khan). Board of Governors
                is chaired by a Government-nominated Minister (Sec. 5), with{" "}
                <strong>6 Members Directing Staff (MDS)</strong> leading{" "}
                <code>P&amp;S</code>, <code>R&amp;C</code>, <code>M&amp;PA</code>,{" "}
                <code>D&amp;E</code>, <code>M&amp;D</code>, and <code>P&amp;D</code>.
              </p>
              <p>
                <strong>Core Courses (2026–27) &amp; RPATCs:</strong>{" "}
                <strong>FTC</strong> (23 modules across 5 thematic areas),{" "}
                <strong>ACAD</strong> (60d domestic + 10d overseas, <strong>850 marks</strong>),{" "}
                <strong>SSC</strong> (<strong>750 marks</strong>, final module on{" "}
                <em>AI &amp; Cybersecurity</em>), and <strong>PPMC</strong>. Existing 4 RPATCs:{" "}
                <strong>Dhaka, Chattogram, Rajshahi, Khulna</strong> (planned 4: Barishal, Sylhet,
                Rangpur, Mymensingh). FY 2025–26 output: <strong>39 programmes, 2,412 trainees</strong>.
              </p>
              <div className="rounded-lg bg-[var(--bg-page)] border border-[var(--border-subtle)] p-3 text-xs space-y-1">
                <div>
                  <strong>Journals:</strong> <em>Bangladesh Journal of Public Administration (BJPA)</em>{" "}
                  (Vol. 32, No. 2) &amp; <em>লোকপ্রশাসন সাময়িকী</em>
                </div>
                <div>
                  <strong>Digital Stack:</strong> BPATC ERP, d-Nothi, E-Library, Online Registration
                  &amp; Payment, ICT Roadmap, 4IR Action Plan, GPMS, GRS, RTI, NIS
                </div>
                <div>
                  <strong>Portals &amp; Signatory:</strong> bpatc.gov.bd • bpatc.teletalk.com.bd •
                  Director (Admin): Md. Rafiqul Islam
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-[#CFD8DC] dark:border-slate-800 border-t-2 border-t-[#455A64] bg-[var(--bg-card)] overflow-hidden">
            <div className="px-6 py-4 bg-[#ECEFF1] dark:bg-slate-900 border-b border-[#CFD8DC] dark:border-slate-800 flex items-center gap-2">
              <EmojiEventsIcon className="text-[#263238] dark:text-slate-200" fontSize="small" />
              <h2 className="text-base font-bold text-[#263238] dark:text-slate-100">
                2. 2026 Cyber &amp; Data Laws + 9th Pay Scale Brief
              </h2>
            </div>
            <div className="p-6 space-y-3 text-xs sm:text-sm text-[var(--text-main)] leading-relaxed">
              {CYBER_DATA_LAWS_2026.map((item) => (
                <div
                  key={item.law}
                  className="rounded-lg bg-[var(--bg-page)] border border-[var(--border-subtle)] p-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <span className="font-bold text-[#263238] dark:text-slate-100">{item.law}</span>
                    <span className="text-[11px] font-mono-code text-[#00695C] dark:text-teal-300">
                      {item.regulator}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[var(--text-muted)] leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              ))}
              <div className="rounded-lg bg-[#E0F2F1]/60 dark:bg-teal-950/30 border border-[#B2DFDB] dark:border-teal-800 p-3 text-xs">
                <strong>9th National Pay Scale 2026 &amp; 2026 GK Snapshot:</strong> Ratio{" "}
                <code>1 : 7.8</code> (<code>20,000</code> Gr-20 to <code>156,000</code> Gr-1);{" "}
                <strong>Grade-9 = BDT 44,000–105,900/-</strong> (70% Jan–Jun 2027 phase ={" "}
                <code>BDT 37,400</code>). Savar house rent (Gr 9–5): <code>35%</code>.{" "}
                <strong>UNGA 81 President:</strong> Dr. Khalilur Rahman (2 Jun 2026).{" "}
                <strong>2026 Nobels:</strong> Navi Pillay (Peace), Anne Carson (Lit), Francis Halzen
                (Physics).
              </div>
            </div>
          </section>
        </div>
      </div>
    </AppShell>
  );
}
