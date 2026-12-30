import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  GraduationCap,
  Keyboard,
  ShieldCheck,
} from "lucide-react";
import { getSessionPayload } from "@/lib/auth";
import { EXAM_TRACKS } from "@/lib/tracks";

export default async function HomePage() {
  const session = await getSessionPayload();
  if (session) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-main)]">
      {/* Top Navbar */}
      <header className="border-b border-[var(--border-subtle)] bg-[var(--bg-card)]/90 backdrop-blur sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-emerald-700 text-white flex items-center justify-center">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <div className="font-bold text-base leading-none">Test Myself Govt</div>
              <div className="text-[11px] text-[var(--text-muted)] mt-0.5">
                Bangladesh Govt IT &amp; Grade 9–11 Prep
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="px-4 py-2 rounded-lg text-sm font-medium border border-[var(--border-subtle)] hover:bg-[var(--bg-subtle)] transition-colors"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 rounded-lg text-sm font-semibold bg-emerald-700 text-white hover:bg-emerald-800 transition-colors"
            >
              Register
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-semibold mb-6">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Built for Bangladesh Govt IT, Computer Operator &amp; Strict Grade 9–11 Exams
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Exam-realistic model tests, mistake tracking, and typing drills —{" "}
            <span className="text-emerald-700 dark:text-emerald-400">
              tailored to your target posts.
            </span>
          </h1>
          <p className="mt-5 text-lg text-[var(--text-muted)] leading-relaxed font-bangla">
            সহকারী প্রোগ্রামার, পাওয়ার সেক্টর AE (ICT), কম্পিউটার অপারেটর, অফিস সহকারী কাম
            কম্পিউটার মুদ্রাক্ষরিক এবং ৯ম–১১তম গ্রেডের সাধারণ সরকারি চাকরির প্রস্তুতির জন্য
            পূর্ণাঙ্গ মডেল টেস্ট প্ল্যাটফর্ম।
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-700 text-white font-semibold hover:bg-emerald-800 transition-colors shadow-sm"
            >
              Start Practicing Free
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] font-semibold hover:bg-[var(--bg-subtle)] transition-colors"
            >
              Login with Mobile Number
            </Link>
          </div>
        </div>

        {/* 3 Target Track Cards */}
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {EXAM_TRACKS.map((track) => (
            <div
              key={track.slug}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-xs flex flex-col"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[var(--bg-subtle)] text-emerald-700 dark:text-emerald-400">
                  {track.gradeRange}
                </span>
                <span className="text-xs text-[var(--text-muted)] font-mono-code">
                  Neg: -{track.defaultNegativeMark}
                </span>
              </div>
              <h2 className="text-lg font-bold">{track.titleEn}</h2>
              <p className="text-sm text-[var(--text-muted)] font-bangla mt-0.5">
                {track.titleBn}
              </p>
              <p className="text-xs text-[var(--text-muted)] mt-3 leading-relaxed">
                {track.description}
              </p>
              <ul className="mt-4 space-y-1.5 text-xs text-[var(--text-main)] border-t border-[var(--border-subtle)] pt-4">
                {track.targetPosts.slice(0, 4).map((post) => (
                  <li key={post} className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">•</span>
                    <span>{post}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Core Feature Highlights */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: ClipboardCheck,
              title: "Strict Exam Engine",
              desc: "Server-enforced countdown timers, negative marking (-0.25 / -0.50), question palette, and instant subject scorecards.",
            },
            {
              icon: BookOpen,
              title: "Book-Ready Question Bank",
              desc: "Bilingual Bangla+English MCQs, GFM tables, KaTeX math formulas, code blocks, exam tags, and bulk JSON import.",
            },
            {
              icon: Keyboard,
              title: "BCC Typing Simulator",
              desc: "Calibrated for 20/25/30 WPM government typing benchmarks with 5-char word rule, Net WPM, and accuracy gating.",
            },
            {
              icon: ShieldCheck,
              title: "Automatic Mistake Bank",
              desc: "Every wrong answer is captured automatically until you answer it right twice in a row during targeted re-tests.",
            },
          ].map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5"
              >
                <Icon className="h-5 w-5 text-emerald-700 dark:text-emerald-400 mb-3" />
                <h3 className="font-semibold text-sm">{feat.title}</h3>
                <p className="text-xs text-[var(--text-muted)] mt-1.5 leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
