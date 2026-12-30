import type { ExamPattern, SourceCategory, TrackSlug } from "@/lib/tracks";

export interface SeedQuestionInput {
  questionType?: "mcq" | "short_written" | "coding" | "sql";
  language: "bn" | "en" | "mixed";
  sourceCategory: SourceCategory;
  examPattern?: ExamPattern | null;
  stem: {
    markdown: string;
    code?: string | null;
    codeLang?: string | null;
    hasMath?: boolean;
  };
  options: { key: "A" | "B" | "C" | "D"; markdown: string }[];
  correctKey: "A" | "B" | "C" | "D";
  explanation: { markdown: string };
  subjectSlug: string;
  topicSlugs: string[];
  applicableTracks: TrackSlug[];
  difficulty: "easy" | "medium" | "hard";
  examTags: { org: string; post?: string; year?: number | null; raw: string }[];
  bookSource?: {
    bookTitle?: string;
    chapter?: string;
    section?: string;
    page?: number | null;
    questionNo?: number | null;
  };
}

/**
 * Authentic questions extracted & verified directly from `Compact_IT_CF.pdf`
 * (COMPACT IT Preliminary — 2026 Edition, Chapter 1 & 2: Computer Fundamental).
 */
export const SEED_QUESTIONS_IT_BOOK: SeedQuestionInput[] = [
  {
    language: "mixed",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "নিচের কোন ডিভাইসটি ইনপুট ও আউটপুট ডিভাইস হিসাবে কাজ করে?",
    },
    options: [
      { key: "A", markdown: "Scanner" },
      { key: "B", markdown: "Mouse" },
      { key: "C", markdown: "Touch Screen" },
      { key: "D", markdown: "Projector" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**Note:** Touch Screen একই সাথে ইনপুট ও আউটপুট ডিভাইস হিসেবে কাজ করে। যখন ব্যবহারকারী আঙুল বা স্টাইলাস দিয়ে স্ক্রিনে স্পর্শ করেন, তখন স্পর্শের সেই অবস্থান ও তথ্য ইনপুট হিসেবে গ্রহণ করে; আবার ফলাফল ডিসপ্লে আউটপুট হিসেবে প্রদর্শন করে।",
    },
    subjectSlug: "computer-fundamentals",
    topicSlugs: ["io-devices"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "44th BCS", year: 2022, raw: "44th BCS" }],
    bookSource: {
      bookTitle: "COMPACT IT Preliminary (2026)",
      chapter: "Computer Fundamental/Introduction to Computer Systems",
      section: "Previous Year Questions",
      page: 4,
      questionNo: 1,
    },
  },
  {
    language: "mixed",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown: "How many core/threads does the Intel Core i7-9700K processor have?",
    },
    options: [
      { key: "A", markdown: "6/12" },
      { key: "B", markdown: "4/8" },
      { key: "C", markdown: "8/8" },
      { key: "D", markdown: "8/16" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**Note:** Core হলো CPU-এর ভিতরে একটি স্বতন্ত্র প্রসেসর ইউনিট আর Thread হলো একটি Core-এর মধ্যে একাধিক কাজ একসাথে চালানোর ভার্চুয়াল পদ্ধতি। Intel Core i7-9700K (9th Gen)-এ 8টি Core এবং Hyper-Threading না থাকায় 8টি Thread রয়েছে।\n\n| বৈশিষ্ট্য | Core i5 | Core i7 | Core i9 |\n| :--- | :--- | :--- | :--- |\n| **Target User** | সাধারণ ব্যবহারকারী | Power user / Professional | High-end / Enthusiast |\n| **Cores (সাধারণত)** | 4–6 | 6–8 | 8–24 |\n| **Threads** | 4–12 | 8–16 | 16–32 |\n| **Hyper-Threading** | কিছু মডেলে থাকে | বেশিরভাগে থাকে | সবগুলোতে থাকে |\n| **Cache** | Medium | High | Very High |\n| **Performance** | ভালো | খুব ভালো | সর্বোচ্চ |",
    },
    subjectSlug: "computer-fundamentals",
    topicSlugs: ["cpu-processors"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [
      {
        org: "Combined Bank",
        post: "SO (IT)",
        year: 2021,
        raw: "Combined Bank, SO (IT) 2021",
      },
    ],
    bookSource: {
      bookTitle: "COMPACT IT Preliminary (2026)",
      chapter: "Computer Fundamental/Introduction to Computer Systems",
      section: "Previous Year Questions",
      page: 4,
      questionNo: 2,
    },
  },
  {
    language: "bn",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "কম্পিউটারের মনিটরকে আরেক ভাষায় বলা হয়—",
    },
    options: [
      { key: "A", markdown: "DVU" },
      { key: "B", markdown: "UVD" },
      { key: "C", markdown: "VDU" },
      { key: "D", markdown: "CCTV" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**VDU** এর পূর্ণরূপ হলো **Visual Display Unit**, যা কম্পিউটারের মনিটরকে নির্দেশ করে।",
    },
    subjectSlug: "computer-fundamentals",
    topicSlugs: ["io-devices"],
    applicableTracks: ["computer-ops-11-16", "general-9-11", "technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "SI", year: 2021, raw: "BPSC SI 2021" }],
    bookSource: {
      bookTitle: "COMPACT IT Preliminary (2026)",
      chapter: "Computer Fundamental/Introduction to Computer Systems",
      section: "Previous Year Questions",
      page: 4,
      questionNo: 4,
    },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown: "Which one is not contained in MICR code?",
    },
    options: [
      { key: "A", markdown: "Account number" },
      { key: "B", markdown: "Bank number" },
      { key: "C", markdown: "Cheque number" },
      { key: "D", markdown: "Country code" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "**MICR (Magnetic Ink Character Recognition)** cheque line contains the cheque number, bank/branch routing number, and account number—**not** the country code.",
    },
    subjectSlug: "computer-fundamentals",
    topicSlugs: ["io-devices"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "medium",
    examTags: [
      {
        org: "Combined Bank",
        post: "Officer (IT)",
        year: 2021,
        raw: "Combined Bank O (IT) 2021",
      },
    ],
    bookSource: {
      bookTitle: "COMPACT IT Preliminary (2026)",
      chapter: "Computer Fundamental/Introduction to Computer Systems",
      section: "Previous Year Questions",
      page: 4,
      questionNo: 9,
    },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown:
        "A solid-state drive (SSD) is a newer, faster type of device that stores data on instantly-accessible ______.",
    },
    options: [
      { key: "A", markdown: "Ultra Magnetic Chip" },
      { key: "B", markdown: "Integrated Circuit" },
      { key: "C", markdown: "Random Access Memory" },
      { key: "D", markdown: "High Bandwidth memory" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "SSDs store data persistently using **NAND flash memory integrated circuits** (semiconductor chips) with no moving mechanical parts. *(Note: book key lists `c`, technically NAND flash ICs — verified for exam review!)*",
    },
    subjectSlug: "computer-fundamentals",
    topicSlugs: ["memory-storage"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "medium",
    examTags: [
      {
        org: "Combined Bank",
        post: "AE (IT) / AME",
        year: 2020,
        raw: "Combined Bank AE (IT), AME 2020",
      },
    ],
    bookSource: {
      bookTitle: "COMPACT IT Preliminary (2026)",
      chapter: "Computer Fundamental/Introduction to Computer Systems",
      section: "Previous Year Questions",
      page: 9,
      questionNo: 52,
    },
  },
  {
    language: "mixed",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "Main Memory কোনটি?",
    },
    options: [
      { key: "A", markdown: "RAM" },
      { key: "B", markdown: "ROM" },
      { key: "C", markdown: "HDD" },
      { key: "D", markdown: "Floppy" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**RAM (Random Access Memory)** কম্পিউটারের প্রধান মেমরি (Main/Primary Memory) হিসেবে পরিচিত, যেখানে চলমান প্রোগ্রাম ও ডেটা অস্থায়ীভাবে সংরক্ষিত থাকে।",
    },
    subjectSlug: "computer-fundamentals",
    topicSlugs: ["memory-storage"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "AP", year: 2020, raw: "BPSC AP 2020" }],
    bookSource: {
      bookTitle: "COMPACT IT Preliminary (2026)",
      chapter: "Computer Fundamental/Introduction to Computer Systems",
      section: "Previous Year Questions",
      page: 9,
      questionNo: 53,
    },
  },
  {
    language: "mixed",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "নিচের কোনটি সবচেয়ে দ্রুত data transfer করতে পারে?",
    },
    options: [
      { key: "A", markdown: "RAM" },
      { key: "B", markdown: "Hard disk" },
      { key: "C", markdown: "CD ROM" },
      { key: "D", markdown: "Cache Memory" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "মেমরি হায়ারার্কি অনুযায়ী গতি: **CPU Register > Cache Memory > RAM > SSD > Hard Disk > CD-ROM**। প্রদত্ত অপশনগুলোর মধ্যে **Cache Memory** সবচেয়ে দ্রুত।",
    },
    subjectSlug: "computer-fundamentals",
    topicSlugs: ["memory-storage"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "AP", year: 2020, raw: "BPSC AP 2020" }],
    bookSource: {
      bookTitle: "COMPACT IT Preliminary (2026)",
      chapter: "Computer Fundamental/Introduction to Computer Systems",
      section: "Previous Year Questions",
      page: 9,
      questionNo: 54,
    },
  },
  {
    language: "mixed",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "Virtually memory হিসাবে RAM এর পাশাপাশি কোনটি ব্যবহার হয়?",
    },
    options: [
      { key: "A", markdown: "Cache" },
      { key: "B", markdown: "CPU Register" },
      { key: "C", markdown: "CD-ROM" },
      { key: "D", markdown: "Hard disk" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "RAM পূর্ণ হয়ে গেলে অপারেটিং সিস্টেম **Hard disk (বা SSD)**-এর একটি নির্দিষ্ট অংশ (Paging File / Swap Space) Virtual Memory হিসেবে ব্যবহার করে।",
    },
    subjectSlug: "computer-fundamentals",
    topicSlugs: ["memory-storage"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "ANE", year: 2019, raw: "BPSC ANE 2019" }],
    bookSource: {
      bookTitle: "COMPACT IT Preliminary (2026)",
      chapter: "Computer Fundamental/Introduction to Computer Systems",
      section: "Previous Year Questions",
      page: 9,
      questionNo: 57,
    },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown: "ALU stores the computed result immediately in—",
    },
    options: [
      { key: "A", markdown: "Memory Address registers" },
      { key: "B", markdown: "PC" },
      { key: "C", markdown: "General registers" },
      { key: "D", markdown: "Accumulator" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "The **Accumulator (AC)** is a specialized CPU register that immediately holds intermediate arithmetic and logic results produced by the ALU.",
    },
    subjectSlug: "computer-fundamentals",
    topicSlugs: ["cpu-processors"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [{ org: "Sonali Bank", post: "AE (IT)", year: 2016, raw: "SBL AE(IT) 2016" }],
    bookSource: {
      bookTitle: "COMPACT IT Preliminary (2026)",
      chapter: "Computer Fundamental/Introduction to Computer Systems",
      section: "Previous Year Questions",
      page: 9,
      questionNo: 63,
    },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown: "Which is the faster memory?",
    },
    options: [
      { key: "A", markdown: "RAM" },
      { key: "B", markdown: "Secondary memory" },
      { key: "C", markdown: "DRAM" },
      { key: "D", markdown: "Cache" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "**Cache memory** (built using fast SRAM located inside/next to the CPU) is significantly faster than DRAM/RAM and secondary storage.",
    },
    subjectSlug: "computer-fundamentals",
    topicSlugs: ["memory-storage"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [
      { org: "DESCO", post: "AE", year: 2016, raw: "DESCO AE 2016" },
      { org: "BREB", post: "AGM (IT)", year: 2016, raw: "BREB AGM(IT) 2016" },
    ],
    bookSource: {
      bookTitle: "COMPACT IT Preliminary (2026)",
      chapter: "Computer Fundamental/Introduction to Computer Systems",
      section: "Previous Year Questions",
      page: 9,
      questionNo: 64,
    },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "bank",
    stem: {
      markdown:
        "Consider a magnetic disk packed with 32 surfaces. Each surface is divided into 128 tracks while 256 sectors per track. If the size of a sector is 1024 bytes, then what is the total capacity of the disk?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$2^{30}$ bytes" },
      { key: "B", markdown: "$2^{33}$ bytes" },
      { key: "C", markdown: "$2^{27}$ bytes" },
      { key: "D", markdown: "$2^{20}$ bytes" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Total capacity $= \\text{Surfaces} \\times \\text{Tracks} \\times \\text{Sectors} \\times \\text{Sector Size}$\n\n$= 32 \\times 128 \\times 256 \\times 1024 = 2^5 \\times 2^7 \\times 2^8 \\times 2^{10} = 2^{5+7+8+10} = 2^{30}\\text{ bytes (1 GB)}$.",
    },
    subjectSlug: "computer-fundamentals",
    topicSlugs: ["memory-storage"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: {
      bookTitle: "COMPACT IT Preliminary (2026)",
      chapter: "Computer Fundamental/Introduction to Computer Systems",
      section: "Chapter Model Test",
      page: 22,
      questionNo: 3,
    },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "bank",
    stem: {
      markdown: "Which one works as an output and input device?",
    },
    options: [
      { key: "A", markdown: "Keyboard" },
      { key: "B", markdown: "Mouse" },
      { key: "C", markdown: "Monitor" },
      { key: "D", markdown: "Modem" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "A **Modem (Modulator-Demodulator)** both receives (inputs) incoming network signals and transmits (outputs) outgoing signals.",
    },
    subjectSlug: "computer-fundamentals",
    topicSlugs: ["io-devices"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [],
    bookSource: {
      bookTitle: "COMPACT IT Preliminary (2026)",
      chapter: "Computer Fundamental/Introduction to Computer Systems",
      section: "Chapter Model Test",
      page: 22,
      questionNo: 6,
    },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "bank",
    stem: {
      markdown: "A temporary storage area, attached to the CPU, for I/O operations is a:",
    },
    options: [
      { key: "A", markdown: "chip" },
      { key: "B", markdown: "buffer" },
      { key: "C", markdown: "register" },
      { key: "D", markdown: "core" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A **buffer** temporarily holds data being transferred between fast CPU/memory and slower I/O devices to smooth out speed differences.",
    },
    subjectSlug: "computer-fundamentals",
    topicSlugs: ["memory-storage"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [],
    bookSource: {
      bookTitle: "COMPACT IT Preliminary (2026)",
      chapter: "Computer Fundamental/Introduction to Computer Systems",
      section: "Chapter Model Test",
      page: 22,
      questionNo: 12,
    },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "bank",
    stem: {
      markdown: "The person contributing the idea of the stored program was—",
    },
    options: [
      { key: "A", markdown: "John von Neumann" },
      { key: "B", markdown: "Charles Babbage" },
      { key: "C", markdown: "Howard Aiken" },
      { key: "D", markdown: "Blaise Pascal" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**John von Neumann** proposed the Stored Program Architecture (1945), where both instructions and data reside in the same addressable memory.",
    },
    subjectSlug: "computer-fundamentals",
    topicSlugs: ["cpu-processors"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [],
    bookSource: {
      bookTitle: "COMPACT IT Preliminary (2026)",
      chapter: "Computer Fundamental/Introduction to Computer Systems",
      section: "Chapter Model Test",
      page: 22,
      questionNo: 13,
    },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "bank",
    stem: {
      markdown: "A hard disk is divided into tracks which are further subdivided into:",
    },
    options: [
      { key: "A", markdown: "Clusters" },
      { key: "B", markdown: "Sectors" },
      { key: "C", markdown: "Vectors" },
      { key: "D", markdown: "Strata" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Each concentric track on a magnetic hard disk platter is subdivided into fixed-size **sectors** (typically 512 bytes or 4 KB).",
    },
    subjectSlug: "computer-fundamentals",
    topicSlugs: ["memory-storage"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [],
    bookSource: {
      bookTitle: "COMPACT IT Preliminary (2026)",
      chapter: "Computer Fundamental/Introduction to Computer Systems",
      section: "Chapter Model Test",
      page: 22,
      questionNo: 15,
    },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "bank",
    stem: {
      markdown: "Which of the following devices can be used to directly input printed text?",
    },
    options: [
      { key: "A", markdown: "OCR" },
      { key: "B", markdown: "OMR" },
      { key: "C", markdown: "MICR" },
      { key: "D", markdown: "All of the above" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**OCR (Optical Character Recognition)** reads printed or typed text characters directly into machine-editable digital text. OMR detects pencil marks/bubbles and MICR reads magnetic ink on cheques.",
    },
    subjectSlug: "computer-fundamentals",
    topicSlugs: ["io-devices"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [],
    bookSource: {
      bookTitle: "COMPACT IT Preliminary (2026)",
      chapter: "Computer Fundamental/Introduction to Computer Systems",
      section: "Chapter Model Test",
      page: 23,
      questionNo: 20,
    },
  },
  {
    language: "mixed",
    sourceCategory: "website_practice_mcq",
    examPattern: null,
    stem: {
      markdown: "Which of the following circuit is used as a 'Memory device' in computers?",
    },
    options: [
      { key: "A", markdown: "Rectifier" },
      { key: "B", markdown: "Flip Flop" },
      { key: "C", markdown: "Comparator" },
      { key: "D", markdown: "Attenuator" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Note:** A **Flip-Flop** (or latch) is a bistable sequential circuit with two stable states (`0` and `1`), used to store 1 bit of binary data in SRAM and CPU registers.",
    },
    subjectSlug: "computer-fundamentals",
    topicSlugs: ["memory-storage"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [],
    bookSource: {
      bookTitle: "COMPACT IT Preliminary (2026)",
      chapter: "Computer Fundamental/Introduction to Computer Systems",
      section: "Website Based Practice MCQ",
      page: 24,
      questionNo: 5,
    },
  },
  {
    language: "mixed",
    sourceCategory: "website_practice_mcq",
    examPattern: null,
    stem: {
      markdown: "When was the first e-mail sent?",
    },
    options: [
      { key: "A", markdown: "1963" },
      { key: "B", markdown: "1969" },
      { key: "C", markdown: "1971" },
      { key: "D", markdown: "1974" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**Note:** প্রথম ই-মেইল পাঠান **Ray Tomlinson**। তিনি **1971** সালে **ARPANET** নেটওয়ার্কে প্রথম ই-মেইল পাঠান এবং ই-মেইল ঠিকানায় `@` symbol ব্যবহারের প্রচলন শুরু করেন।",
    },
    subjectSlug: "computer-fundamentals",
    topicSlugs: ["hardware-ports"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [],
    bookSource: {
      bookTitle: "COMPACT IT Preliminary (2026)",
      chapter: "Computer Fundamental/Introduction to Computer Systems",
      section: "Website Based Practice MCQ",
      page: 25,
      questionNo: 16,
    },
  },
  {
    language: "mixed",
    sourceCategory: "website_practice_mcq",
    examPattern: null,
    stem: {
      markdown: "What is the function of Recycle Bin?",
    },
    options: [
      { key: "A", markdown: "Store deleted file" },
      { key: "B", markdown: "Store temporary file" },
      { key: "C", markdown: "Store corrupted file" },
      { key: "D", markdown: "Store Document file" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**Note:** Recycle Bin হলো Windows-এর একটি বিশেষ ফোল্ডার যেখানে delete করা ফাইলগুলো সাময়িকভাবে সংরক্ষণ করা হয়। এর সুবিধা:\n1. ভুল করে delete হওয়া ফাইল পুনরুদ্ধার (Restore) করা যায়।\n2. Permanently delete (`Shift + Delete`) করার আগে ফাইল কিছু সময়ের জন্য নিরাপদে রাখা হয়।",
    },
    subjectSlug: "computer-fundamentals",
    topicSlugs: ["hardware-ports"],
    applicableTracks: ["computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [],
    bookSource: {
      bookTitle: "COMPACT IT Preliminary (2026)",
      chapter: "Computer Fundamental/Introduction to Computer Systems",
      section: "Website Based Practice MCQ",
      page: 32,
      questionNo: 108,
    },
  },
  {
    language: "en",
    sourceCategory: "website_practice_mcq",
    examPattern: null,
    stem: {
      markdown: "The MS-DOS operating system is a ______.",
    },
    options: [
      { key: "A", markdown: "graphical user interface, single-tasking operating system" },
      { key: "B", markdown: "graphical user interface, multi-tasking operating system" },
      { key: "C", markdown: "command-driven interface, single-tasking operating system" },
      { key: "D", markdown: "command-driven interface, multi-tasking operating system" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**MS-DOS** uses a command-line interface (CLI) and runs one user process at a time (**single-user, single-tasking**).",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["scheduling-deadlock"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [],
    bookSource: {
      bookTitle: "COMPACT IT Preliminary (2026)",
      chapter: "Computer Fundamental/Introduction to Computer Systems",
      section: "Website Based Practice MCQ",
      page: 32,
      questionNo: 112,
    },
  },
  {
    language: "en",
    sourceCategory: "website_practice_mcq",
    examPattern: null,
    stem: {
      markdown: "A single packet on a data link is known as—",
    },
    options: [
      { key: "A", markdown: "Path" },
      { key: "B", markdown: "Frame" },
      { key: "C", markdown: "Block" },
      { key: "D", markdown: "Group" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Note:** In the OSI model, the Protocol Data Unit (PDU) at Layer 2 (Data Link Layer) is called a **Frame**. *(Layer 4: Segment, Layer 3: Packet, Layer 2: Frame, Layer 1: Bits.)*",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["osi-tcpip"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [],
    bookSource: {
      bookTitle: "COMPACT IT Preliminary (2026)",
      chapter: "Computer Fundamental/Introduction to Computer Systems",
      section: "Website Based Practice MCQ",
      page: 42,
      questionNo: 228,
    },
  },
  {
    language: "en",
    sourceCategory: "website_practice_mcq",
    examPattern: null,
    stem: {
      markdown: "Which provides the fastest access to large video files?",
    },
    options: [
      { key: "A", markdown: "Optical drives" },
      { key: "B", markdown: "IDE hard drives" },
      { key: "C", markdown: "SCSI hard drives" },
      { key: "D", markdown: "EIDE hard drives" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**Note:** **SCSI** = *Small Computer Scale Interface* (Small Computer System Interface). Among legacy bus interfaces listed, SCSI supports higher throughput and concurrent device operations than IDE/EIDE/Optical drives.",
    },
    subjectSlug: "computer-fundamentals",
    topicSlugs: ["hardware-ports"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: {
      bookTitle: "COMPACT IT Preliminary (2026)",
      chapter: "Computer Fundamental/Introduction to Computer Systems",
      section: "Website Based Practice MCQ",
      page: 53,
      questionNo: 349,
    },
  },
  {
    language: "en",
    sourceCategory: "website_practice_mcq",
    examPattern: null,
    stem: {
      markdown: "RS-232 is a standard that applies to:",
    },
    options: [
      { key: "A", markdown: "serial ports" },
      { key: "B", markdown: "parallel ports" },
      { key: "C", markdown: "game ports" },
      { key: "D", markdown: "networks" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**Note:** **RS-232** (*Recommended Standard 232*) is a standard for serial communication transmission of data, commonly known as a PC **serial port (COM port)**.",
    },
    subjectSlug: "computer-fundamentals",
    topicSlugs: ["hardware-ports"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: {
      bookTitle: "COMPACT IT Preliminary (2026)",
      chapter: "Computer Fundamental/Introduction to Computer Systems",
      section: "Website Based Practice MCQ",
      page: 53,
      questionNo: 354,
    },
  },
];
