import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowForwardIcon,
  AssignmentIcon,
  CheckCircleIcon,
  KeyboardIcon,
  MenuBookIcon,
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
      {/* Calm Demo D Top Navbar */}
      <header className="border-t-2 border-t-[#00796B] border-b border-[#B2DFDB] dark:border-slate-800 bg-[#E0F2F1] dark:bg-slate-900 text-[#004D40] dark:text-teal-100 sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img
              src="/logo.jpg"
              alt="GovByte BD Logo"
              className="h-10 w-10 rounded-lg object-cover border border-[#80CBC4] dark:border-teal-700 shrink-0"
            />
            <div>
              <div className="font-bold text-base leading-none">GovByte BD</div>
              <div className="text-xs text-[#00695C] dark:text-teal-300 mt-0.5">
                BD Govt IT &amp; Grade 9–11 Exam Prep
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <Link
              href="/login"
              className="px-4 py-2 rounded-lg text-sm font-semibold border border-[#80CBC4] bg-white dark:bg-slate-800 text-[#00695C] dark:text-teal-200 hover:bg-[#F0FDF9] transition-colors"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 rounded-lg text-sm font-bold bg-[#00796B] text-white hover:bg-[#00695C] transition-colors"
            >
              Register
            </Link>
          </div>
        </div>
      </header>

      {/* Soft Tinted Demo D Hero Card */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <div className="rounded-2xl bg-[#E0F2F1] dark:bg-teal-950/40 text-[#004D40] dark:text-teal-100 border border-[#B2DFDB] dark:border-teal-800 border-t-2 border-t-[#00796B] p-7 sm:p-10 shadow-xs">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white dark:bg-slate-900 border border-[#B2DFDB] dark:border-teal-800 text-[#00695C] dark:text-teal-200 text-xs font-semibold mb-4">
              <CheckCircleIcon sx={{ fontSize: 16 }} />
              Bangladesh Govt IT, Computer Operator &amp; Strict Grade 9–11 Preparation
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight text-[#004D40] dark:text-white">
              Simple, distraction-free model tests for your target government job exams.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#00695C] dark:text-teal-200 leading-relaxed font-bangla">
              সহকারী প্রোগ্রামার, পাওয়ার সেক্টর AE (ICT), কম্পিউটার অপারেটর, অফিস সহকারী কাম
              কম্পিউটার মুদ্রাক্ষরিক এবং ৯ম–১১তম গ্রেডের সাধারণ সরকারি চাকরির প্রস্তুতির জন্য
              সহজ ও পরিচ্ছন্ন মডেল টেস্ট প্ল্যাটফর্ম।
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#00796B] text-white text-sm font-bold hover:bg-[#00695C] transition-colors"
              >
                Get Started
                <ArrowForwardIcon sx={{ fontSize: 18 }} />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#80CBC4] bg-white dark:bg-slate-900 text-[#00695C] dark:text-teal-200 text-sm font-semibold hover:bg-[#F0FDF9] transition-colors"
              >
                Login with Mobile Number
              </Link>
            </div>
          </div>
        </div>

        {/* 3 Target Track Cards — Demo D Soft MUI Tinted Headers */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {EXAM_TRACKS.map((track, idx) => {
            const accent =
              idx === 0
                ? {
                    border: "border border-[#B2DFDB] border-t-2 border-t-[#00796B] dark:border-teal-800 dark:border-t-teal-500",
                    header: "bg-[#E0F2F1] dark:bg-teal-950/50 text-[#004D40] dark:text-teal-100 border-b border-[#B2DFDB] dark:border-teal-900",
                    sub: "text-[#00695C] dark:text-teal-300",
                    bullet: "text-[#00796B]",
                  }
                : idx === 1
                ? {
                    border: "border border-[#C8E6C9] border-t-2 border-t-[#2E7D32] dark:border-emerald-800 dark:border-t-emerald-500",
                    header: "bg-[#E8F5E9] dark:bg-emerald-950/50 text-[#1B5E20] dark:text-emerald-100 border-b border-[#C8E6C9] dark:border-emerald-900",
                    sub: "text-[#2E7D32] dark:text-emerald-300",
                    bullet: "text-[#2E7D32]",
                  }
                : {
                    border: "border border-[#CFD8DC] border-t-2 border-t-[#455A64] dark:border-slate-700 dark:border-t-slate-400",
                    header: "bg-[#ECEFF1] dark:bg-slate-800/70 text-[#263238] dark:text-slate-100 border-b border-[#CFD8DC] dark:border-slate-700",
                    sub: "text-[#455A64] dark:text-slate-300",
                    bullet: "text-[#455A64]",
                  };
            return (
              <div
                key={track.slug}
                className={`rounded-xl overflow-hidden bg-[var(--bg-card)] ${accent.border} shadow-xs flex flex-col`}
              >
                <div className={`px-5 py-3.5 ${accent.header}`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border border-black/10">
                      {track.gradeRange}
                    </span>
                    <span className={`text-xs font-mono-code font-semibold ${accent.sub}`}>
                      Neg: -{track.defaultNegativeMark}
                    </span>
                  </div>
                  <h2 className="text-base font-bold mt-2.5">{track.titleEn}</h2>
                  <p className={`text-xs font-bangla mt-0.5 ${accent.sub}`}>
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

        {/* 4 Demo D Soft Tinted Feature Cards */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              Icon: AssignmentIcon,
              header: "bg-[#E0F2F1] dark:bg-teal-950/50 text-[#004D40] dark:text-teal-100 border-b border-[#B2DFDB] dark:border-teal-900",
              border: "border-[#B2DFDB] border-t-2 border-t-[#00796B] dark:border-teal-800",
              title: "Full-Page Timed Exams",
              desc: "All questions at once with strict timers in both Main & Practice tests—answers revealed only after Submit.",
            },
            {
              Icon: MenuBookIcon,
              header: "bg-[#E8F5E9] dark:bg-emerald-950/50 text-[#1B5E20] dark:text-emerald-100 border-b border-[#C8E6C9] dark:border-emerald-900",
              border: "border-[#C8E6C9] border-t-2 border-t-[#2E7D32] dark:border-emerald-800",
              title: "Curated Question Bank",
              desc: "Clean Bangla + English MCQs, tables, math formulas, code blocks, exam tags, and bulk JSON import.",
            },
            {
              Icon: KeyboardIcon,
              header: "bg-[#E0F7FA] dark:bg-cyan-950/50 text-[#006064] dark:text-cyan-100 border-b border-[#B2EBF2] dark:border-cyan-900",
              border: "border-[#B2EBF2] border-t-2 border-t-[#00838F] dark:border-cyan-800",
              title: "Typing Simulator",
              desc: "20/25/30 WPM government typing benchmarks with 5-char word rule, Net WPM, and accuracy tracking.",
            },
            {
              Icon: VerifiedUserIcon,
              header: "bg-[#ECEFF1] dark:bg-slate-800/70 text-[#263238] dark:text-slate-100 border-b border-[#CFD8DC] dark:border-slate-700",
              border: "border-[#CFD8DC] border-t-2 border-t-[#455A64] dark:border-slate-700",
              title: "Mistake Bank & QA",
              desc: "Wrong answers save automatically, plus one-click issue reporting to Super Admin for fixing typos.",
            },
          ].map(({ Icon, header, border, title, desc }) => (
            <div
              key={title}
              className={`rounded-xl overflow-hidden bg-[var(--bg-card)] border ${border} shadow-xs`}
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
