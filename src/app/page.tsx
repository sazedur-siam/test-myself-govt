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
      {/* Solid Blue EdTech Top Navbar */}
      <header className="border-b-2 border-blue-800 bg-blue-700 text-white sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-lg bg-white text-blue-700 flex items-center justify-center">
              <SchoolIcon fontSize="small" />
            </div>
            <div>
              <div className="font-bold text-base leading-none">Test Myself Govt</div>
              <div className="text-xs text-blue-100 mt-0.5">
                BD Govt IT &amp; Grade 9–11 Exam Prep
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <Link
              href="/login"
              className="px-4 py-2 rounded-lg text-sm font-semibold border border-blue-400 bg-blue-600 text-white hover:bg-blue-800 transition-colors"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 rounded-lg text-sm font-bold bg-amber-400 text-slate-950 hover:bg-amber-300 transition-colors"
            >
              Register
            </Link>
          </div>
        </div>
      </header>

      {/* Solid Color Hero Card */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <div className="rounded-2xl bg-blue-700 text-white border-2 border-blue-800 p-7 sm:p-10 shadow-sm">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-blue-800 border border-blue-500 text-blue-100 text-xs font-semibold mb-4">
              <CheckCircleIcon sx={{ fontSize: 16 }} />
              Bangladesh Govt IT, Computer Operator &amp; Strict Grade 9–11 Preparation
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
              Simple, distraction-free model tests for your target government job exams.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-blue-100 leading-relaxed font-bangla">
              সহকারী প্রোগ্রামার, পাওয়ার সেক্টর AE (ICT), কম্পিউটার অপারেটর, অফিস সহকারী কাম
              কম্পিউটার মুদ্রাক্ষরিক এবং ৯ম–১১তম গ্রেডের সাধারণ সরকারি চাকরির প্রস্তুতির জন্য
              সহজ ও পরিচ্ছন্ন মডেল টেস্ট প্ল্যাটফর্ম।
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-amber-400 text-slate-950 text-sm font-bold hover:bg-amber-300 transition-colors"
              >
                Get Started
                <ArrowForwardIcon sx={{ fontSize: 18 }} />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border-2 border-white/80 bg-blue-600 text-white text-sm font-semibold hover:bg-blue-800 transition-colors"
              >
                Login with Mobile Number
              </Link>
            </div>
          </div>
        </div>

        {/* 3 Target Track Cards — Solid Color-Header EdTech Style */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {EXAM_TRACKS.map((track, idx) => {
            const accent =
              idx === 0
                ? { border: "border-2 border-blue-600", header: "bg-blue-600 text-white", bullet: "text-blue-600" }
                : idx === 1
                ? { border: "border-2 border-teal-600", header: "bg-teal-600 text-white", bullet: "text-teal-600" }
                : { border: "border-2 border-indigo-600", header: "bg-indigo-600 text-white", bullet: "text-indigo-600" };
            return (
              <div
                key={track.slug}
                className={`rounded-xl overflow-hidden bg-[var(--bg-card)] ${accent.border} shadow-xs flex flex-col`}
              >
                <div className={`px-5 py-3.5 ${accent.header}`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded bg-white text-slate-900">
                      {track.gradeRange}
                    </span>
                    <span className="text-xs font-mono-code font-semibold text-white/90">
                      Neg: -{track.defaultNegativeMark}
                    </span>
                  </div>
                  <h2 className="text-base font-bold mt-2.5">{track.titleEn}</h2>
                  <p className="text-xs text-white/85 font-bangla mt-0.5">
                    {track.titleBn}
                  </p>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    {track.description}
                  </p>
                  <ul className="mt-4 space-y-1.5 text-xs text-[var(--text-main)] border-t border-[var(--border-subtle)] pt-3.5">
                    {track.targetPosts.slice(0, 4).map((post) => (
                      <li key={post} className="flex items-start gap-2">
                        <span className={`${accent.bullet} font-bold`}>•</span>
                        <span>{post}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* 4 Solid Color-Header Feature Cards */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              Icon: AssignmentIcon,
              header: "bg-blue-600 text-white",
              border: "border-blue-600",
              title: "Full-Page Timed Exams",
              desc: "All questions at once with strict timers in both Main & Practice tests—answers revealed only after Submit.",
            },
            {
              Icon: MenuBookIcon,
              header: "bg-teal-600 text-white",
              border: "border-teal-600",
              title: "Curated Question Bank",
              desc: "Clean Bangla + English MCQs, tables, math formulas, code blocks, exam tags, and bulk JSON import.",
            },
            {
              Icon: KeyboardIcon,
              header: "bg-indigo-600 text-white",
              border: "border-indigo-600",
              title: "Typing Simulator",
              desc: "20/25/30 WPM government typing benchmarks with 5-char word rule, Net WPM, and accuracy tracking.",
            },
            {
              Icon: VerifiedUserIcon,
              header: "bg-orange-600 text-white",
              border: "border-orange-600",
              title: "Mistake Bank & QA",
              desc: "Wrong answers save automatically, plus one-click issue reporting to Super Admin for fixing typos.",
            },
          ].map(({ Icon, header, border, title, desc }) => (
            <div
              key={title}
              className={`rounded-xl overflow-hidden bg-[var(--bg-card)] border-2 ${border} shadow-xs`}
            >
              <div className={`px-4 py-2.5 flex items-center gap-2 ${header}`}>
                <Icon fontSize="small" />
                <h3 className="font-bold text-xs tracking-wide">{title}</h3>
              </div>
              <p className="p-4 text-xs text-[var(--text-muted)] leading-relaxed">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
