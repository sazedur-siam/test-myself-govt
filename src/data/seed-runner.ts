import type mongoose from "mongoose";
import { hashSecret, normalizeBdMobile } from "@/lib/auth";
import { computeQuestionContentHash } from "@/lib/scoring";
import { ModelTest } from "@/models/ModelTest";
import { Question } from "@/models/Question";
import { StudyNote } from "@/models/StudyNote";
import { Subject } from "@/models/Subject";
import { User } from "@/models/User";
import { SEED_QUESTIONS_BP_BOOK } from "./seed-questions-bp-book";
import { SEED_QUESTIONS_CSE } from "./seed-questions-cse";
import { SEED_QUESTIONS_GENERAL } from "./seed-questions-general";
import { SEED_QUESTIONS_IT_BOOK, type SeedQuestionInput } from "./seed-questions-it-book";
import { SEED_QUESTIONS_JAVA_BOOK } from "./seed-questions-java-book";
import { SEED_QUESTIONS_OPS } from "./seed-questions-ops";
import { SEED_SUBJECTS } from "./seed-subjects";

export async function runSeed() {
  // 1. Seed default Admin account (if not present)
  const adminMobileRaw = process.env.SEED_ADMIN_MOBILE || "01700000000";
  const adminPassword = process.env.SEED_ADMIN_PASSWORD || "ChangeMe123!";
  const adminName = process.env.SEED_ADMIN_NAME || "Sazedur Rahman";
  const adminPin = process.env.SEED_ADMIN_RECOVERY_PIN || "123456";

  const norm = normalizeBdMobile(adminMobileRaw);
  let adminUserId: mongoose.Types.ObjectId | null = null;

  if (norm) {
    let admin = await User.findOne({ mobileLocal: norm.mobileLocal });
    if (!admin) {
      admin = await User.create({
        name: adminName,
        mobile: norm.mobile,
        mobileLocal: norm.mobileLocal,
        passwordHash: await hashSecret(adminPassword, 10),
        recoveryPinHash: await hashSecret(adminPin, 10),
        role: "super_admin",
        isActive: true,
        targetTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
      });
    } else if (admin.role !== "super_admin") {
      admin.role = "super_admin";
      admin.isActive = true;
      await admin.save();
    }
    adminUserId = admin._id;
  }

  // 2. Upsert Subjects
  for (const s of SEED_SUBJECTS) {
    await Subject.findOneAndUpdate(
      { slug: s.slug },
      { $set: s },
      { upsert: true, new: true }
    );
  }

  // 3. Upsert Questions idempotently via contentHash
  const allQuestions: SeedQuestionInput[] = [
    ...SEED_QUESTIONS_IT_BOOK,
    ...SEED_QUESTIONS_BP_BOOK,
    ...SEED_QUESTIONS_JAVA_BOOK,
    ...SEED_QUESTIONS_CSE,
    ...SEED_QUESTIONS_OPS,
    ...SEED_QUESTIONS_GENERAL,
  ];

  let questionsInserted = 0;
  let questionsUpdated = 0;

  for (const q of allQuestions) {
    const contentHash = computeQuestionContentHash(q.stem.markdown, q.options);
    const exists = await Question.findOne({ contentHash }).select("_id").lean();
    if (!exists) {
      await Question.create({
        questionType: q.questionType ?? "mcq",
        language: q.language,
        sourceCategory: q.sourceCategory,
        examPattern: q.examPattern ?? null,
        stem: {
          markdown: q.stem.markdown,
          code: q.stem.code ?? null,
          codeLang: q.stem.codeLang ?? null,
          imageUrl: null,
          hasMath: Boolean(q.stem.hasMath),
        },
        options: q.options.map((o) => ({
          key: o.key,
          markdown: o.markdown,
          imageUrl: null,
        })),
        correctKey: q.correctKey,
        explanation: {
          markdown: q.explanation.markdown,
          imageUrl: null,
        },
        subjectSlug: q.subjectSlug,
        topicSlugs: q.topicSlugs,
        applicableTracks: q.applicableTracks,
        difficulty: q.difficulty,
        examTags: q.examTags,
        bookSource: q.bookSource ?? {},
        contentHash,
        reviewStatus: "verified",
        status: "published",
        createdBy: adminUserId,
      });
      questionsInserted += 1;
    } else {
      questionsUpdated += 1;
    }
  }

  // 4. Seed Quick Study Notes
  const notes = [
    {
      slug: "typing-speed-benchmarks-bd-govt",
      subjectSlug: "ms-office-ict",
      title: "Bangladesh Govt Typing & Standard Aptitude Speed Rules (2019–2026)",
      markdown:
        "| Post | Grade | English WPM | Bangla WPM | Shorthand |\n| :--- | :--- | :--- | :--- | :--- |\n| **Computer Operator** | Gr-13 | 30 WPM | 25 WPM | Standard Aptitude Test |\n| **Stenographer cum CO** | Gr-13 | 30 WPM | 25 WPM | EN 80 / BN 50 |\n| **Steno-Typist cum CO** | Gr-14 | 30 WPM | 25 WPM | EN 70 / BN 45 |\n| **Office Assistant cum Typist** | Gr-16 | 20 WPM | 20 WPM | None |",
      bookSource: { bookTitle: "2019 Computer Personnel Rules & Circulars", page: 1 },
    },
    {
      slug: "osi-layers-devices-cheat-sheet",
      subjectSlug: "computer-networking",
      title: "OSI 7 Layers, PDUs & Network Devices Cheat Sheet",
      markdown:
        "| Layer | Name | PDU | Key Protocols / Devices |\n| :--- | :--- | :--- | :--- |\n| **7** | Application | Data | HTTP/HTTPS, DNS, SMTP, FTP |\n| **4** | Transport | Segment | TCP (reliable), UDP (fast) |\n| **3** | Network | Packet | IP, ICMP, **Router** |\n| **2** | Data Link | Frame | Ethernet/MAC, **Switch**, Bridge |\n| **1** | Physical | Bits | Cables, **Hub**, Repeater |",
      bookSource: { bookTitle: "COMPACT IT Preliminary (2026)", page: 42 },
    },
    {
      slug: "c-increment-and-getch-comparison",
      subjectSlug: "programming-oop",
      title: "C Quick Reference: ++a vs a++ and getch() vs getche()",
      markdown:
        "### `++a` (Pre-increment) vs `a++` (Post-increment)\n| Feature | `++a` | `a++` |\n| :--- | :--- | :--- |\n| **Operation** | Increment first | Use value first, then increment |\n| **Value Assigned** | After increment | Before increment |\n\n### `getch()` vs `getche()` (`conio.h`)\n| বিষয় | `getch()` | `getche()` |\n| :--- | :--- | :--- |\n| **Output display** | না (hidden / no echo) | হ্যাঁ (visible / echo present) |\n| **Use case** | Password input | Normal char input |",
      bookSource: { bookTitle: "COMPACT IT Preliminary (2026)", page: 89 },
    },
    {
      slug: "java-exceptions-and-threads-cheat-sheet",
      subjectSlug: "programming-java",
      title: "Java Core Cheat Sheet: String Pool, Exceptions & Threads",
      markdown:
        "| Concept | Exam Rule to Remember |\n| :--- | :--- |\n| **String Pool** | Literals share one pooled object (`==` is `true`); `new String(...)` always creates a new Heap object |\n| **`throw` vs `throws`** | `throw` triggers one exception inside body; `throws` declares exceptions in method signature |\n| **Exception Hierarchy** | `Object → Throwable → Error / Exception` (all in `java.lang`) |\n| **Multiple `catch`** | Subclass exception MUST appear before Superclass exception |\n| **Threads** | Extend `Thread` or implement `Runnable`; override `run()`, invoke `start()`, lock with `synchronized` |",
      bookSource: { bookTitle: "COMPACT IT Preliminary (2026)", page: 151 },
    },
  ];
  for (const n of notes) {
    await StudyNote.findOneAndUpdate({ slug: n.slug }, { $set: n }, { upsert: true });
  }

  // 5. Build Preset Model Tests referencing seeded Question IDs
  const allDocs = await Question.find({ status: "published" })
    .select("_id subjectSlug sourceCategory applicableTracks examPattern")
    .lean();

  const pickBy = (fn: (q: (typeof allDocs)[number]) => boolean, max = 30) =>
    allDocs.filter(fn).slice(0, max).map((q) => q._id);

  const presetTests = [
    {
      slug: "compact-it-cf-chapter-test",
      title: "COMPACT IT — Computer Fundamental Drill",
      titleBn: "কম্প্যাক্ট আইটি — কম্পিউটার ফান্ডামেন্টাল অধ্যায় টেস্ট",
      description:
        "Authentic Previous Year, Chapter Model Test, and Website Practice questions directly from COMPACT IT Preliminary (2026).",
      trackSlug: "technical-ict-8-10" as const,
      examPattern: "bank" as const,
      examType: "chapter_model_test" as const,
      durationMinutes: 20,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: false,
      sections: [
        {
          title: "Computer Fundamentals (Book Ch-1 & 2)",
          subjectSlug: "computer-fundamentals",
          questionIds: pickBy(
            (q) =>
              q.subjectSlug === "computer-fundamentals" &&
              q.sourceCategory !== "custom",
            25
          ),
        },
      ],
    },
    {
      slug: "compact-it-programming-oop-test",
      title: "COMPACT IT — Computer Programming (C/C++ & OOP) Test",
      titleBn: "কম্প্যাক্ট আইটি — কম্পিউটার প্রোগ্রামিং (সি/সি++ ও ওওপি) অধ্যায় টেস্ট",
      description:
        "30+ authentic Bank, BPSC & BUET output-tracing C/C++ programs, pointers, macros, and OOP constructor/destructor questions from COMPACT IT (Ch-3 & 4).",
      trackSlug: "technical-ict-8-10" as const,
      examPattern: "buet" as const,
      examType: "chapter_model_test" as const,
      durationMinutes: 30,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: false,
      sections: [
        {
          title: "C/C++ Structured & OOP Programming (Book Ch-3 & 4)",
          subjectSlug: "programming-oop",
          questionIds: pickBy(
            (q) => q.subjectSlug === "programming-oop",
            35
          ),
        },
      ],
    },
    {
      slug: "compact-it-java-chapter-test",
      title: "COMPACT IT — Programming in Java Drill",
      titleBn: "কম্প্যাক্ট আইটি — জাভা প্রোগ্রামিং অধ্যায় টেস্ট",
      description:
        "30+ authentic Java code-tracing & OOP questions covering String Pool, static rules, overloading, Exceptions, and Multithreading (COMPACT IT Ch-5 & 6).",
      trackSlug: "technical-ict-8-10" as const,
      examPattern: "bank" as const,
      examType: "chapter_model_test" as const,
      durationMinutes: 30,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: false,
      sections: [
        {
          title: "Programming in Java (Book Ch-5 & 6)",
          subjectSlug: "programming-java",
          questionIds: pickBy(
            (q) => q.subjectSlug === "programming-java",
            35
          ),
        },
      ],
    },
    {
      slug: "assistant-programmer-prelim-01",
      title: "Assistant Programmer & Bank IT — Model Test #01",
      titleBn: "সহকারী প্রোগ্রামার ও ব্যাংক আইটি — মডেল টেস্ট ০১",
      description:
        "BPSC Non-Cadre (Grade 9) & Combined Bank IT style prelim: Core CSE (DBMS, DSA, OS, Networks, OOP, Digital Logic) + Fundamentals.",
      trackSlug: "technical-ict-8-10" as const,
      examPattern: "bcs_bpsc" as const,
      examType: "preset_model_test" as const,
      durationMinutes: 30,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: false,
      sections: [
        {
          title: "Core CSE (DBMS, DSA, OS, Networks, OOP)",
          subjectSlug: "dbms-sql",
          questionIds: pickBy(
            (q) =>
              [
                "dbms-sql",
                "dsa",
                "operating-system",
                "computer-networking",
                "programming-oop",
                "digital-logic",
                "software-engineering",
                "cyber-security",
                "ai-cloud-iot",
              ].includes(q.subjectSlug),
            22
          ),
        },
        {
          title: "Computer Fundamentals & General/Math",
          subjectSlug: "computer-fundamentals",
          questionIds: pickBy(
            (q) =>
              ["computer-fundamentals", "general-math", "english", "bangladesh-affairs"].includes(
                q.subjectSlug
              ) && q.applicableTracks.includes("technical-ict-8-10"),
            10
          ),
        },
      ],
    },
    {
      slug: "power-sector-buet-ict-01",
      title: "Power Sector AE (ICT) — BUET/MIST Pattern Drill #01",
      titleBn: "পাওয়ার সেক্টর অ্যাসিস্ট্যান্ট ইঞ্জিনিয়ার (আইসিটি) — বুয়েট প্যাটার্ন",
      description:
        "Targeted analytical CSE drill for RNPL, BPDB, PGCB, DESCO & EGCB Assistant Engineer (ICT/CSE) exams.",
      trackSlug: "technical-ict-8-10" as const,
      examPattern: "buet" as const,
      examType: "preset_model_test" as const,
      durationMinutes: 20,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: false,
      sections: [
        {
          title: "BUET/MIST Core Engineering MCQs",
          subjectSlug: "dsa",
          questionIds: pickBy(
            (q) =>
              q.applicableTracks.includes("technical-ict-8-10") &&
              [
                "dbms-sql",
                "dsa",
                "operating-system",
                "computer-networking",
                "programming-oop",
                "cyber-security",
                "digital-logic",
              ].includes(q.subjectSlug),
            18
          ),
        },
      ],
    },
    {
      slug: "computer-operator-gr13-01",
      title: "Computer Operator & Typist (Gr 11–16) — Model Test #01",
      titleBn: "কম্পিউটার অপারেটর ও অফিস সহকারী কাম মুদ্রাক্ষরিক — মডেল টেস্ট ০১",
      description:
        "Aligned with CIID, Forest Dept, DSCC & 2019 Recruitment Rules: MS Office, Hardware, Bangla, English, Math & GK.",
      trackSlug: "computer-ops-11-16" as const,
      examPattern: "computer_operator" as const,
      examType: "preset_model_test" as const,
      durationMinutes: 30,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: false,
      sections: [
        {
          title: "MS Office, Typing Rules & Computer Basics",
          subjectSlug: "ms-office-ict",
          questionIds: pickBy(
            (q) =>
              ["ms-office-ict", "acronyms-it", "computer-fundamentals"].includes(
                q.subjectSlug
              ) && q.applicableTracks.includes("computer-ops-11-16"),
            18
          ),
        },
        {
          title: "Bangla, English, Math & GK",
          subjectSlug: "bangla",
          questionIds: pickBy(
            (q) =>
              ["bangla", "english", "general-math", "bangladesh-affairs"].includes(
                q.subjectSlug
              ) && q.applicableTracks.includes("computer-ops-11-16"),
            12
          ),
        },
      ],
    },
    {
      slug: "general-grade-9-11-01",
      title: "General-Line Officer (Strict Gr 9–11) — Model Test #01",
      titleBn: "সাধারণ লাইন (৯ম–১১তম গ্রেড নন-ক্যাডার, উপকর, অডিটর ও ব্যাংক) — মডেল টেস্ট ০১",
      description:
        "Strict Grade 9–11 general exam simulation (-0.50 BPSC negative marking): Bangla, English, Math, Mental Ability, Constitution/GK, Banking & ICT.",
      trackSlug: "general-9-11" as const,
      examPattern: "general_9_11" as const,
      examType: "preset_model_test" as const,
      durationMinutes: 30,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.5,
      passPercentage: 50,
      shuffleQuestions: false,
      sections: [
        {
          title: "Bangla & English",
          subjectSlug: "bangla",
          questionIds: pickBy(
            (q) =>
              ["bangla", "english"].includes(q.subjectSlug) &&
              q.applicableTracks.includes("general-9-11"),
            10
          ),
        },
        {
          title: "Math, Mental Ability, GK, Banking & ICT",
          subjectSlug: "general-math",
          questionIds: pickBy(
            (q) =>
              [
                "general-math",
                "mental-ability",
                "bangladesh-affairs",
                "international-affairs",
                "general-science",
                "banking-finance",
                "computer-fundamentals",
              ].includes(q.subjectSlug) &&
              q.applicableTracks.includes("general-9-11"),
            16
          ),
        },
      ],
    },
  ];

  for (const t of presetTests) {
    // Deduplicate question IDs across sections within a test
    const seen = new Set<string>();
    const cleanSections = t.sections
      .map((sec) => ({
        ...sec,
        questionIds: sec.questionIds.filter((id) => {
          const s = id.toString();
          if (seen.has(s)) return false;
          seen.add(s);
          return true;
        }),
      }))
      .filter((sec) => sec.questionIds.length > 0);

    const totalMarks = cleanSections.reduce(
      (sum, s) => sum + s.questionIds.length * t.markPerQuestion,
      0
    );

    if (totalMarks === 0) continue;

    await ModelTest.findOneAndUpdate(
      { slug: t.slug },
      {
        $set: {
          ...t,
          sections: cleanSections,
          totalMarks,
          isPublished: true,
        },
      },
      { upsert: true, new: true }
    );
  }

  return {
    subjects: SEED_SUBJECTS.length,
    questionsInserted,
    questionsExisting: questionsUpdated,
    modelTests: presetTests.length,
    adminMobileLocal: norm?.mobileLocal ?? null,
  };
}
