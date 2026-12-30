import type { SeedQuestionInput } from "./seed-questions-it-book";

/**
 * Researched Track C (Strict Grades 9–11 General-Line Posts:
 * BPSC Non-Cadre Gr 9–11, DSCC Sub-Tax Officer Gr-9, CAG Auditor Gr-11,
 * Bank Senior Officer Gr-9, BCS Prelim foundation) + shared subjects for Track B.
 */
export const SEED_QUESTIONS_GENERAL: SeedQuestionInput[] = [
  // --- Bangla Language & Literature ---
  {
    language: "bn",
    sourceCategory: "custom",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "নিচের কোন বানানটি শুদ্ধ?",
    },
    options: [
      { key: "A", markdown: "মুমূর্ষু" },
      { key: "B", markdown: "মুমুর্ষু" },
      { key: "C", markdown: "মুমূর্ষূ" },
      { key: "D", markdown: "মূমুর্ষু" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "সঠিক বানান হলো **মুমূর্ষু** (প্রথমটিতে `ু`, দ্বিতীয়টিতে `ূ`, তৃতীয়টিতে `ু` — মনে রাখার কৌশল: `ু-ূ-ু`)। এটি বিসিএস ও নন-ক্যাডার পরীক্ষায় সর্বাধিক পুনরাবৃত্ত বানান।",
    },
    subjectSlug: "bangla",
    topicSlugs: ["bangla-grammar"],
    applicableTracks: ["general-9-11", "computer-ops-11-16", "technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "BCS / Non-Cadre Gr 9-11", year: 2024, raw: "BPSC Pattern" }],
  },
  {
    language: "bn",
    sourceCategory: "custom",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "‘সঞ্চয়’ শব্দের সঠিক সন্ধি বিচ্ছেদ কোনটি?",
    },
    options: [
      { key: "A", markdown: "সন্ + চয়" },
      { key: "B", markdown: "সম্ + চয়" },
      { key: "C", markdown: "সং + চয়" },
      { key: "D", markdown: "সঞ্চ + অয়" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "`ম্`-এর পর স্পর্শধ্বনি থাকলে `ম্` স্থানে সেই বর্গের নাসিক্য ধ্বনি হয়। তাই **সম্ + চয় = সঞ্চয়** (একইভাবে সম্ + তাপ = সন্তাপ, সম্ + গীত = সঙ্গীত)।",
    },
    subjectSlug: "bangla",
    topicSlugs: ["bangla-grammar"],
    applicableTracks: ["general-9-11", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "Non-Cadre / Auditor", year: 2023, raw: "BPSC Non-Cadre Pattern" }],
  },
  {
    language: "bn",
    sourceCategory: "custom",
    examPattern: "general_9_11",
    stem: {
      markdown: "‘উপকূল’ কোন সমাসের উদাহরণ?",
    },
    options: [
      { key: "A", markdown: "দ্বন্দ্ব সমাস" },
      { key: "B", markdown: "অব্যয়ীভাব সমাস" },
      { key: "C", markdown: "বহুব্রীহি সমাস" },
      { key: "D", markdown: "কর্মধারয় সমাস" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "‘কূলের সমীপে = উপকূল’ — এখানে পূর্বপদে `উপ` অব্যয় সামীপ্য অর্থে প্রাধান্য পেয়েছে, তাই এটি **অব্যয়ীভাব সমাস**।",
    },
    subjectSlug: "bangla",
    topicSlugs: ["bangla-grammar"],
    applicableTracks: ["general-9-11", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "Grade 9-11 General", year: 2024, raw: "General Gr 9-11 Pattern" }],
  },
  {
    language: "bn",
    sourceCategory: "custom",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "মুক্তিযুদ্ধভিত্তিক উপন্যাস **‘রাইফেল রোটি আওরাত’**-এর রচয়িতা কে?",
    },
    options: [
      { key: "A", markdown: "শওকত ওসমান" },
      { key: "B", markdown: "আনোয়ার পাশা" },
      { key: "C", markdown: "সৈয়দ শামসুল হক" },
      { key: "D", markdown: "সেলিনা হোসেন" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "শহীদ বুদ্ধিজীবী **আনোয়ার পাশা** ১৯৭১ সালে মুক্তিযুদ্ধ চলাকালে রচিত প্রথম মুক্তিযুদ্ধভিত্তিক উপন্যাস **‘রাইফেল রোটি আওরাত’** লেখেন।",
    },
    subjectSlug: "bangla",
    topicSlugs: ["bangla-literature"],
    applicableTracks: ["general-9-11", "computer-ops-11-16", "technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "BCS & Non-Cadre", year: 2023, raw: "BPSC Pattern" }],
  },
  {
    language: "bn",
    sourceCategory: "custom",
    examPattern: "general_9_11",
    stem: {
      markdown: "‘টাকায় টাকা হয়’ — বাক্যে **‘টাকায়’** কোন কারকে কোন বিভক্তি?",
    },
    options: [
      { key: "A", markdown: "করণ কারকে ৭মী" },
      { key: "B", markdown: "অপাদান কারকে ৭মী" },
      { key: "C", markdown: "অধিকরণ কারকে ৭মী" },
      { key: "D", markdown: "কর্ম কারকে ৭মী" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "যা থেকে কিছু বিচ্যুত, জাত বা উৎপন্ন হয় তাকে **অপাদান কারক** বলে। এখানে ‘টাকা থেকে টাকা উৎপন্ন হয়’ অর্থে **অপাদান কারকে ৭মী** বিভক্তি।",
    },
    subjectSlug: "bangla",
    topicSlugs: ["bangla-grammar"],
    applicableTracks: ["general-9-11", "computer-ops-11-16"],
    difficulty: "medium",
    examTags: [{ org: "CAG", post: "Auditor (Gr-11)", year: 2023, raw: "Auditor Gr-11 Pattern" }],
  },

  // --- English Language & Grammar ---
  {
    language: "en",
    sourceCategory: "custom",
    examPattern: "general_9_11",
    stem: {
      markdown: "Neither the director nor the officers ______ present at the briefing yesterday.",
    },
    options: [
      { key: "A", markdown: "was" },
      { key: "B", markdown: "were" },
      { key: "C", markdown: "has been" },
      { key: "D", markdown: "is" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "With `Neither ... nor` / `Either ... or`, the verb agrees with the **nearest subject** (`the officers` — plural) and past marker `yesterday` requires **`were`**.",
    },
    subjectSlug: "english",
    topicSlugs: ["english-grammar"],
    applicableTracks: ["general-9-11", "computer-ops-11-16", "technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "Non-Cadre Gr 9-11", year: 2024, raw: "BPSC Pattern" }],
  },
  {
    language: "en",
    sourceCategory: "custom",
    examPattern: "bank",
    stem: {
      markdown: "The committee refused to accede ______ the unreasonable demands.",
    },
    options: [
      { key: "A", markdown: "with" },
      { key: "B", markdown: "to" },
      { key: "C", markdown: "for" },
      { key: "D", markdown: "on" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Accede to** (something) is a fixed appropriate preposition meaning *to agree to a demand, request, or treaty*.",
    },
    subjectSlug: "english",
    topicSlugs: ["english-grammar"],
    applicableTracks: ["general-9-11", "computer-ops-11-16", "technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BSCS", post: "Bank Senior Officer", year: 2024, raw: "Bank SO Pattern" }],
  },
  {
    language: "en",
    sourceCategory: "custom",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "Choose the correct passive form of: **\"Who taught you English?\"**",
    },
    options: [
      { key: "A", markdown: "By whom were you taught English?" },
      { key: "B", markdown: "By whom was you taught English?" },
      { key: "C", markdown: "Who were you taught English by?" },
      { key: "D", markdown: "By whom are you taught English?" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "In formal exam grammar, `Who` changes to `By whom` + auxiliary (`were` for plural/you in Past Indefinite) + subject (`you`) + past participle (`taught`) + retained object (`English`).",
    },
    subjectSlug: "english",
    topicSlugs: ["english-grammar"],
    applicableTracks: ["general-9-11", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "Non-Cadre / BCS", year: 2023, raw: "BPSC Pattern" }],
  },
  {
    language: "en",
    sourceCategory: "custom",
    examPattern: "bank",
    stem: {
      markdown: "What is the meaning of the idiom **\"A white elephant\"**?",
    },
    options: [
      { key: "A", markdown: "A rare and precious gift" },
      { key: "B", markdown: "A very costly and burdensome possession with little usefulness" },
      { key: "C", markdown: "A symbol of peaceful diplomacy" },
      { key: "D", markdown: "An unexpected financial profit" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**A white elephant** refers to an expensive possession that requires heavy maintenance cost out of proportion to its usefulness.",
    },
    subjectSlug: "english",
    topicSlugs: ["english-vocab"],
    applicableTracks: ["general-9-11", "computer-ops-11-16", "technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "DSCC / BPSC", post: "Sub-Tax Officer / SO", year: 2024, raw: "General Gr 9-11" }],
  },
  {
    language: "en",
    sourceCategory: "custom",
    examPattern: "bank",
    stem: {
      markdown: "Select the word that is most nearly **opposite (Antonym)** in meaning to **PRAGMATIC**:",
    },
    options: [
      { key: "A", markdown: "Practical" },
      { key: "B", markdown: "Realistic" },
      { key: "C", markdown: "Idealistic" },
      { key: "D", markdown: "Sensible" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**Pragmatic** means dealing with things sensibly and realistically; its direct antonym is **Idealistic** (or impractical).",
    },
    subjectSlug: "english",
    topicSlugs: ["english-vocab"],
    applicableTracks: ["general-9-11", "technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BSCS", post: "Senior Officer", year: 2024, raw: "Bank SO Pattern" }],
  },

  // --- General Math & Mental Ability ---
  {
    language: "en",
    sourceCategory: "custom",
    examPattern: "bank",
    stem: {
      markdown: "If $x + \\frac{1}{x} = 4$, what is the value of $x^2 + \\frac{1}{x^2}$?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "12" },
      { key: "B", markdown: "14" },
      { key: "C", markdown: "16" },
      { key: "D", markdown: "18" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Using the algebraic identity:\n\n$$x^2 + \\frac{1}{x^2} = \\left(x + \\frac{1}{x}\\right)^2 - 2 = 4^2 - 2 = 16 - 2 = \\mathbf{14}$$",
    },
    subjectSlug: "general-math",
    topicSlugs: ["algebra-geometry"],
    applicableTracks: ["general-9-11", "computer-ops-11-16", "technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "Non-Cadre / BCS", year: 2024, raw: "BPSC Pattern" }],
  },
  {
    language: "mixed",
    sourceCategory: "custom",
    examPattern: "general_9_11",
    stem: {
      markdown: "একটি দ্রব্য ২০% লাভে ৭২০ টাকায় বিক্রি করা হলে দ্রব্যটির ক্রয়মূল্য কত?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "৫৫০ টাকা" },
      { key: "B", markdown: "৬০০ টাকা" },
      { key: "C", markdown: "৬২০ টাকা" },
      { key: "D", markdown: "৬৪০ টাকা" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "২০% লাভে বিক্রয়মূল্য $= 120\\%$।\n\n$$\\text{ক্রয়মূল্য} = \\frac{720 \\times 100}{120} = \\mathbf{600\\text{ টাকা}}$$",
    },
    subjectSlug: "general-math",
    topicSlugs: ["arithmetic"],
    applicableTracks: ["general-9-11", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [{ org: "CAG / Ministry", post: "Auditor / CO", year: 2024, raw: "Govt Math Pattern" }],
  },
  {
    language: "en",
    sourceCategory: "custom",
    examPattern: "bank",
    stem: {
      markdown: "A can complete a job in 12 days and B can complete it in 18 days. Working together, how many days will they take to finish the job?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "6.5 days" },
      { key: "B", markdown: "7.2 days" },
      { key: "C", markdown: "7.5 days" },
      { key: "D", markdown: "8 days" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Combined 1-day work $= \\frac{1}{12} + \\frac{1}{18} = \\frac{3 + 2}{36} = \\frac{5}{36}$.\n\nTotal days $= \\frac{36}{5} = \\mathbf{7.2\\text{ days}}$.",
    },
    subjectSlug: "general-math",
    topicSlugs: ["arithmetic"],
    applicableTracks: ["general-9-11", "computer-ops-11-16", "technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BSCS", post: "Bank SO / Officer", year: 2024, raw: "Bank Math Pattern" }],
  },
  {
    language: "en",
    sourceCategory: "custom",
    examPattern: "general_9_11",
    stem: {
      markdown: "Find the next number in the series: **3, 7, 15, 31, 63, ?**",
    },
    options: [
      { key: "A", markdown: "125" },
      { key: "B", markdown: "127" },
      { key: "C", markdown: "129" },
      { key: "D", markdown: "131" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Each term follows $a_{n} = 2a_{n-1} + 1$ (differences double: $+4, +8, +16, +32, +64$).\n\nNext term $= 63 \\times 2 + 1 = \\mathbf{127}$.",
    },
    subjectSlug: "mental-ability",
    topicSlugs: ["logical-series"],
    applicableTracks: ["general-9-11", "technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "BCS / Non-Cadre", year: 2024, raw: "Mental Ability Pattern" }],
  },
  {
    language: "en",
    sourceCategory: "custom",
    examPattern: "bank",
    stem: {
      markdown: "If `AUDIT` is coded as `BVEJU`, how is `TAXES` coded in the same language?",
    },
    options: [
      { key: "A", markdown: "`UBYFT`" },
      { key: "B", markdown: "`UZYFR`" },
      { key: "C", markdown: "`UBXFS`" },
      { key: "D", markdown: "`SZWDR`" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Each letter shifts forward by `+1`: `T→U`, `A→B`, `X→Y`, `E→F`, `S→T` ⇒ **`UBYFT`**.",
    },
    subjectSlug: "mental-ability",
    topicSlugs: ["logical-series"],
    applicableTracks: ["general-9-11", "technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BSCS", post: "Bank SO", year: 2023, raw: "Analytical Reasoning" }],
  },

  // --- Bangladesh Affairs, International Affairs, General Science & Banking ---
  {
    language: "bn",
    sourceCategory: "custom",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "গণপ্রজাতন্ত্রী বাংলাদেশের সংবিধানের কোন অনুচ্ছেদে **‘আইনের দৃষ্টিতে সমতা’** (Equality before law) নিশ্চিত করা হয়েছে?",
    },
    options: [
      { key: "A", markdown: "অনুচ্ছেদ ১৭" },
      { key: "B", markdown: "অনুচ্ছেদ ২৭" },
      { key: "C", markdown: "অনুচ্ছেদ ৩২" },
      { key: "D", markdown: "অনুচ্ছেদ ৭০" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- অনুচ্ছেদ ১৭: অবৈতনিক ও বাধ্যতামূলক শিক্ষা\n- **অনুচ্ছেদ ২৭:** আইনের দৃষ্টিতে সমতা\n- অনুচ্ছেদ ৩২: জীবন ও ব্যক্তি-স্বাধীনতার অধিকার\n- অনুচ্ছেদ ৭০: রাজনৈতিক দল হতে পদত্যাগ বা বিপক্ষে ভোটদান সংক্রান্ত আসন শূন্যতা",
    },
    subjectSlug: "bangladesh-affairs",
    topicSlugs: ["constitution-economy"],
    applicableTracks: ["general-9-11", "computer-ops-11-16", "technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "BCS & Non-Cadre Gr 9-11", year: 2024, raw: "BPSC Constitution" }],
  },
  {
    language: "bn",
    sourceCategory: "custom",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "১৯৭১ সালের মুক্তিযুদ্ধে **ঢাকা শহর** কত নম্বর সেক্টরের অধীনে ছিল?",
    },
    options: [
      { key: "A", markdown: "১ নং সেক্টর" },
      { key: "B", markdown: "২ নং সেক্টর" },
      { key: "C", markdown: "৩ নং সেক্টর" },
      { key: "D", markdown: "১১ নং সেক্টর" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "মুক্তিযুদ্ধে ঢাকা, কুমিল্লা, ফরিদপুর ও নোয়াখালীর অংশ **২ নং সেক্টরের** অধীনে ছিল। সেক্টর কমান্ডার ছিলেন **মেজর খালেদ মোশাররফ** ও পরে **মেজর এ টি এম হায়দার**।",
    },
    subjectSlug: "bangladesh-affairs",
    topicSlugs: ["liberation-war"],
    applicableTracks: ["general-9-11", "computer-ops-11-16", "technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC / Ministry", post: "General & CO", year: 2024, raw: "Liberation War GK" }],
  },
  {
    language: "bn",
    sourceCategory: "custom",
    examPattern: "general_9_11",
    stem: {
      markdown: "বাংলাদেশের সংবিধানের কোন অনুচ্ছেদ অনুযায়ী **মহা হিসাব-নিরীক্ষক ও নিয়ন্ত্রক (CAG)** নিযুক্ত হন?",
    },
    options: [
      { key: "A", markdown: "অনুচ্ছেদ ১১৮" },
      { key: "B", markdown: "অনুচ্ছেদ ১২৭" },
      { key: "C", markdown: "অনুচ্ছেদ ১৩৭" },
      { key: "D", markdown: "অনুচ্ছেদ ১৪১" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- অনুচ্ছেদ ১১৮: নির্বাচন কমিশন\n- **অনুচ্ছেদ ১২৭:** মহা হিসাব-নিরীক্ষক ও নিয়ন্ত্রক (CAG) পদের প্রতিষ্ঠা\n- অনুচ্ছেদ ১৩৭: সরকারি কর্ম কমিশন (BPSC)",
    },
    subjectSlug: "bangladesh-affairs",
    topicSlugs: ["constitution-economy"],
    applicableTracks: ["general-9-11"],
    difficulty: "medium",
    examTags: [{ org: "CAG", post: "Auditor (Gr-11)", year: 2024, raw: "Auditor Gr-11 Pattern" }],
  },
  {
    language: "en",
    sourceCategory: "custom",
    examPattern: "general_9_11",
    stem: {
      markdown: "Where is the permanent secretariat of **BIMSTEC** located?",
    },
    options: [
      { key: "A", markdown: "Kathmandu, Nepal" },
      { key: "B", markdown: "Dhaka, Bangladesh" },
      { key: "C", markdown: "Bangkok, Thailand" },
      { key: "D", markdown: "Colombo, Sri Lanka" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "The permanent Secretariat of **BIMSTEC** (*Bay of Bengal Initiative for Multi-Sectoral Technical and Economic Cooperation*) was established in **Dhaka, Bangladesh** in 2014. *(SAARC secretariat is in Kathmandu.)*",
    },
    subjectSlug: "international-affairs",
    topicSlugs: ["global-orgs"],
    applicableTracks: ["general-9-11", "computer-ops-11-16", "technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "Non-Cadre Gr 9-11", year: 2024, raw: "International GK" }],
  },
  {
    language: "en",
    sourceCategory: "custom",
    examPattern: "general_9_11",
    stem: {
      markdown: "Which two international financial institutions are known as the **Bretton Woods Twins**?",
    },
    options: [
      { key: "A", markdown: "WTO and ADB" },
      { key: "B", markdown: "IMF and World Bank (IBRD)" },
      { key: "C", markdown: "UNDP and UNESCO" },
      { key: "D", markdown: "AIIB and NDB" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Established at the **1944 Bretton Woods Conference**, the **IMF** and **World Bank (IBRD)** are called the Bretton Woods Institutions (headquartered in Washington, D.C.).",
    },
    subjectSlug: "international-affairs",
    topicSlugs: ["global-orgs"],
    applicableTracks: ["general-9-11", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [{ org: "BSCS / BPSC", post: "Bank SO / Non-Cadre", year: 2023, raw: "International Affairs" }],
  },
  {
    language: "bn",
    sourceCategory: "custom",
    examPattern: "general_9_11",
    stem: {
      markdown: "মানবদেহে রক্ত জমাট বাঁধতে কোন ভিটামিন সবচেয়ে গুরুত্বপূর্ণ ভূমিকা পালন করে?",
    },
    options: [
      { key: "A", markdown: "ভিটামিন এ" },
      { key: "B", markdown: "ভিটামিন সি" },
      { key: "C", markdown: "ভিটামিন ডি" },
      { key: "D", markdown: "ভিটামিন কে" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "**ভিটামিন K** যকৃতে প্রোথ্রম্বিন (Prothrombin) তৈরিতে সহায়তা করে, যা রক্ত জমাট বাঁধার (Blood Clotting) জন্য অত্যাবশ্যক।",
    },
    subjectSlug: "general-science",
    topicSlugs: ["physics-bio-chem"],
    applicableTracks: ["general-9-11", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "BCS / Non-Cadre", year: 2023, raw: "General Science" }],
  },
  {
    language: "en",
    sourceCategory: "custom",
    examPattern: "bank",
    stem: {
      markdown: "In Bangladesh's interbank payment ecosystem, what does **RTGS** stand for?",
    },
    options: [
      { key: "A", markdown: "Real Time Gross Settlement" },
      { key: "B", markdown: "Rapid Transaction Gateway System" },
      { key: "C", markdown: "Reserve Treasury General System" },
      { key: "D", markdown: "Real Time Global Switch" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**BD-RTGS (Bangladesh Real Time Gross Settlement)** enables instant, high-value interbank fund transfers operated by Bangladesh Bank (typically for transactions of BDT 1,00,000 and above).",
    },
    subjectSlug: "banking-finance",
    topicSlugs: ["central-banking"],
    applicableTracks: ["general-9-11", "technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bangladesh Bank", post: "AD / Senior Officer", year: 2025, raw: "Banking ICT & Finance" }],
  },
  {
    language: "en",
    sourceCategory: "custom",
    examPattern: "bank",
    stem: {
      markdown: "Which monetary policy tool represents the minimum percentage of deposits that commercial banks must hold in cash with **Bangladesh Bank**?",
    },
    options: [
      { key: "A", markdown: "Repo Rate" },
      { key: "B", markdown: "CRR (Cash Reserve Ratio)" },
      { key: "C", markdown: "Reverse Repo Rate" },
      { key: "D", markdown: "Call Money Rate" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**CRR (Cash Reserve Ratio)** is the portion of demand and time liabilities commercial banks must maintain as cash with the central bank, whereas **SLR (Statutory Liquidity Ratio)** includes approved liquid assets/securities.",
    },
    subjectSlug: "banking-finance",
    topicSlugs: ["central-banking"],
    applicableTracks: ["general-9-11"],
    difficulty: "medium",
    examTags: [{ org: "BSCS", post: "Bank Senior Officer (Gr-9)", year: 2024, raw: "Bank SO Pattern" }],
  },
];
