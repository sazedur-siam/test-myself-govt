import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowForwardIcon,
  AssignmentIcon,
  CheckCircleIcon,
  KeyboardIcon,
  MenuBookIcon,
  SchoolIcon,
  VerifiedUserIcon,
} from "@/components/Icons";
import { getSessionPayload } from "@/lib/auth";
import { EXAM_TRACKS } from "@/lib/tracks";

export default async function HomePage() {
  const session = await getSessionPayload();
  if (session) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-main)]">
      {/* Clean Flat Top Navbar */}
      <header className="border-b border-[var(--border-subtle)] bg-[var(--bg-card)] sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-lg bg-blue-600 text-white flex items-center justify-center">
              <SchoolIcon fontSize="small" />
            </div>
            <div>
              <div className="font-bold text-base leading-none">Test Myself Govt</div>
              <div className="text-xs text-[var(--text-muted)] mt-0.5">
                BD Govt IT &amp; Grade 9–11 Exam Prep
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <Link
              href="/login"
              className="px-4 py-2 rounded-lg text-sm font-medium border border-[var(--border-subtle)] bg-[var(--bg-card)] hover:bg-[var(--bg-subtle)] transition-colors"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 rounded-lg text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors"
            >
              Register
            </Link>
          </div>
        </div>
      </header>

      {/* Simple, High-Contrast Hero */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs font-semibold mb-5">
            <CheckCircleIcon sx={{ fontSize: 16 }} />
            Bangladesh Govt IT, Computer Operator &amp; Strict Grade 9–11 Preparation
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
            Simple, distraction-free model tests for your target government job exams.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[var(--text-muted)] leading-relaxed font-bangla">
            সহকারী প্রোগ্রামার, পাওয়ার সেক্টর AE (ICT), কম্পিউটার অপারেটর, অফিস সহকারী কাম
            কম্পিউটার মুদ্রাক্ষরিক এবং ৯ম–১১তম গ্রেডের সাধারণ সরকারি চাকরির প্রস্তুতির জন্য
            সহজ ও পরিচ্ছন্ন মডেল টেস্ট প্ল্যাটফর্ম।
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors"
            >
              Get Started
              <ArrowForwardIcon sx={{ fontSize: 18 }} />
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-sm font-semibold hover:bg-[var(--bg-subtle)] transition-colors"
            >
              Login with Mobile Number
            </Link>
          </div>
        </div>

        {/* 3 Target Track Cards */}
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {EXAM_TRACKS.map((track) => (
            <div
              key={track.slug}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 flex flex-col"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-[var(--bg-subtle)] text-[var(--text-main)]">
                  {track.gradeRange}
                </span>
                <span className="text-xs text-[var(--text-muted)] font-mono-code">
                  Neg: -{track.defaultNegativeMark}
                </span>
              </div>
              <h2 className="text-base font-bold">{track.titleEn}</h2>
              <p className="text-sm text-[var(--text-muted)] font-bangla mt-0.5">
                {track.titleBn}
              </p>
              <p className="text-sm text-[var(--text-muted)] mt-3 leading-relaxed">
                {track.description}
              </p>
              <ul className="mt-4 space-y-1.5 text-xs text-[var(--text-main)] border-t border-[var(--border-subtle)] pt-3.5">
                {track.targetPosts.slice(0, 4).map((post) => (
                  <li key={post} className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold">•</span>
                    <span>{post}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* 4 Simple Feature Cards */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              Icon: AssignmentIcon,
              title: "Strict Exam Mode",
              desc: "Server countdown timer, configurable negative marking, question palette, and instant subject scorecards.",
            },
            {
              Icon: MenuBookIcon,
              title: "Book Question Bank",
              desc: "Clean Bangla + English MCQs, tables, math formulas, code blocks, exam tags, and bulk JSON import.",
            },
            {
              Icon: KeyboardIcon,
              title: "Typing Simulator",
              desc: "20/25/30 WPM government typing benchmarks with 5-char word rule, Net WPM, and accuracy tracking.",
            },
            {
              Icon: VerifiedUserIcon,
              title: "Mistake Bank",
              desc: "Wrong answers save automatically until you solve them correctly twice in a row.",
            },
          ].map(({ Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5"
            >
              <div className="text-blue-600 dark:text-blue-400 mb-2.5">
                <Icon fontSize="small" />
              </div>
              <h3 className="font-semibold text-sm">{title}</h3>
              <p className="text-xs text-[var(--text-muted)] mt-1.5 leading-relaxed">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
