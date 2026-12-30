import type { SeedQuestionInput } from "./seed-questions-it-book";

/**
 * MIST / Power Sector / BHTPA / Grade 9–11 Past Exam Non-Tech MCQs (48 verified questions)
 * Covers Bangla (10), English (10), General Math & Analytical Ability (12),
 * Bangladesh & ICT Sector Affairs (9), International Affairs (4), and General Science (3).
 * Authentic exam tags: BHTPA 2021, DWASA 2019, BTRC 2021, BRPL 2021, DNCC 2021/2022/2025,
 * PGCB 2017, BREB 2018, WZPDCL 2016, DMTCL 2025, BIWTA 2026, SREDA 2015.
 */
export const SEED_QUESTIONS_MIST_NONTECH_ALL: SeedQuestionInput[] = [
  // ======================== BANGLA (10 Qs) ========================
  {
    language: "bn",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown: "নিচের কোন বানানটি **শুদ্ধ**?",
    },
    options: [
      { key: "A", markdown: "বিভিষীকা" },
      { key: "B", markdown: "বিভীষিকা" },
      { key: "C", markdown: "বীভিষিকা" },
      { key: "D", markdown: "বিভীষীকা" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "শুদ্ধ বানান হলো **বিভীষিকা** (বি + ভী + ষি + কা)। প্রথম ‘বি’-তে হ্রস্ব-ই, ‘ভী’-তে দীর্ঘ-ঈ, ‘ষি’-তে হ্রস্ব-ই।",
    },
    subjectSlug: "bangla",
    topicSlugs: ["bangla-grammar"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "DWASA", post: "AE / Officer", year: 2019, raw: "DWASA 2019" }],
    bookSource: { bookTitle: "", chapter: "Bangla Grammar", section: "বানান শুদ্ধি" },
  },
  {
    language: "bn",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown: "বাংলা ভাষায় **মৌলিক স্বরধ্বনি** কয়টি?",
    },
    options: [
      { key: "A", markdown: "৬টি" },
      { key: "B", markdown: "৭টি" },
      { key: "C", markdown: "৯টি" },
      { key: "D", markdown: "১১টি" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "বাংলা ভাষায় **মৌলিক স্বরধ্বনি ৭টি**: অ, আ, ই, উ, এ, ও, অ্যা। (স্বরবর্ণ মোট ১১টি।)",
    },
    subjectSlug: "bangla",
    topicSlugs: ["bangla-grammar"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "DWASA", post: "AE / Officer", year: 2019, raw: "DWASA 2019" }],
    bookSource: { bookTitle: "", chapter: "Bangla Grammar", section: "ধ্বনিতত্ত্ব" },
  },
  {
    language: "bn",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown: "বাংলা বর্ণমালায় **মাত্রাহীন ব্যঞ্জনবর্ণ** কয়টি?",
    },
    options: [
      { key: "A", markdown: "৪টি" },
      { key: "B", markdown: "৬টি" },
      { key: "C", markdown: "৮টি" },
      { key: "D", markdown: "১০টি" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "বাংলা বর্ণমালায় মোট মাত্রাহীন বর্ণ **১০টি** — এর মধ্যে **স্বরবর্ণ ৪টি** (এ, ঐ, ও, ঔ) এবং **ব্যঞ্জনবর্ণ ৬টি** (ঙ, ঞ, ৎ, ং, ঃ, ঁ)।",
    },
    subjectSlug: "bangla",
    topicSlugs: ["bangla-grammar"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "medium",
    examTags: [{ org: "PGCB", post: "AE / Officer", year: 2017, raw: "PGCB 2017" }],
    bookSource: { bookTitle: "", chapter: "Bangla Grammar", section: "ধ্বনিতত্ত্ব ও বর্ণ" },
  },
  {
    language: "bn",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown: "যুক্তবর্ণ **‘ক্ষ’** কোন দুটি বর্ণের সমন্বয়ে গঠিত?",
    },
    options: [
      { key: "A", markdown: "ক + খ" },
      { key: "B", markdown: "ক + ষ" },
      { key: "C", markdown: "খ + ষ" },
      { key: "D", markdown: "হ + ম" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**ক্ষ = ক্ + ষ** (যেমন: পরীক্ষা, ক্ষমা)। বাংলা পরীক্ষায় এটি অত্যন্ত জনপ্রিয় প্রশ্ন।",
    },
    subjectSlug: "bangla",
    topicSlugs: ["bangla-grammar"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "DNCC", post: "Officer / AE", year: 2025, raw: "DNCC 2025" }],
    bookSource: { bookTitle: "", chapter: "Bangla Grammar", section: "যুক্তবর্ণ" },
  },
  {
    language: "bn",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown: "**‘অহরহ’** শব্দের সঠিক সন্ধি-বিচ্ছেদ কোনটি?",
    },
    options: [
      { key: "A", markdown: "অহ + অহ" },
      { key: "B", markdown: "অহঃ + অহ" },
      { key: "C", markdown: "অহর্ + অহ" },
      { key: "D", markdown: "অহঃ + রহ" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "বিসর্গ সন্ধির নিয়মে **অহঃ + অহ = অহরহ**। একইভাবে **দিক্ + অন্ত = দিগন্ত**, **সতী + ঈশ = সতীশ**।",
    },
    subjectSlug: "bangla",
    topicSlugs: ["bangla-grammar"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "medium",
    examTags: [{ org: "BTRC", post: "AD / Officer", year: 2021, raw: "BTRC 2021" }],
    bookSource: { bookTitle: "", chapter: "Bangla Grammar", section: "সন্ধি" },
  },
  {
    language: "bn",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown: "**‘ঢেঁকিছাঁটা’** কোন সমাসের উদাহরণ?",
    },
    options: [
      { key: "A", markdown: "দ্বিতীয়া তৎপুরুষ" },
      { key: "B", markdown: "তৃতীয়া তৎপুরুষ" },
      { key: "C", markdown: "পঞ্চমী তৎপুরুষ" },
      { key: "D", markdown: "বহুব্রীহি" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**ঢেঁকি দ্বারা ছাঁটা = ঢেঁকিছাঁটা** — এখানে তৃতীয়া বিভক্তি (‘দ্বারা’) লোপ পেয়েছে, তাই এটি **তৃতীয়া তৎপুরুষ সমাস**।",
    },
    subjectSlug: "bangla",
    topicSlugs: ["bangla-grammar"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "medium",
    examTags: [{ org: "BTRC", post: "AD / Officer", year: 2021, raw: "BTRC 2021" }],
    bookSource: { bookTitle: "", chapter: "Bangla Grammar", section: "সমাস" },
  },
  {
    language: "bn",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown: "‘কাক নিদ্রা’ বাগধারাটির সঠিক অর্থ কী?",
    },
    options: [
      { key: "A", markdown: "গভীর ঘুম" },
      { key: "B", markdown: "অগভীর সতর্ক নিদ্রা" },
      { key: "C", markdown: "রাত জাগা" },
      { key: "D", markdown: "অলস স্বভাব" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**কাক নিদ্রা** অর্থ **অগভীর সতর্ক নিদ্রা** (সামান্য শব্দেই যে ঘুম ভেঙে যায়)।",
    },
    subjectSlug: "bangla",
    topicSlugs: ["bangla-grammar"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "DWASA", post: "AE / Officer", year: 2019, raw: "DWASA 2019" }],
    bookSource: { bookTitle: "", chapter: "Bangla Grammar", section: "বাগধারা" },
  },
  {
    language: "bn",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown: "**বাক্যের মৌলিক উপাদান** বা একক কোনটি?",
    },
    options: [
      { key: "A", markdown: "ধ্বনি" },
      { key: "B", markdown: "বর্ণ" },
      { key: "C", markdown: "শব্দ" },
      { key: "D", markdown: "অক্ষর" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "ভাষার মূল উপকরণ **বাক্য**, আর **বাক্যের মৌলিক উপাদান হলো শব্দ** (এবং শব্দের মূল উপাদান ধ্বনি)।",
    },
    subjectSlug: "bangla",
    topicSlugs: ["bangla-grammar"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BTRC", post: "AD / Officer", year: 2021, raw: "BTRC 2021" }],
    bookSource: { bookTitle: "", chapter: "Bangla Grammar", section: "বাক্যতত্ত্ব" },
  },
  {
    language: "bn",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown: "রবীন্দ্রনাথ ঠাকুরের **‘শেষের কবিতা’** কোন ধরনের রচনা?",
    },
    options: [
      { key: "A", markdown: "কাব্যগ্রন্থ" },
      { key: "B", markdown: "কাব্যধর্মী রোমান্টিক উপন্যাস" },
      { key: "C", markdown: "নাটক" },
      { key: "D", markdown: "ছোটগল্প সংকলন" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "নামে ‘কবিতা’ থাকলেও **‘শেষের কবিতা’** (১৯২৯) রবীন্দ্রনাথ ঠাকুরের বিখ্যাত **কাব্যধর্মী উপন্যাস** (প্রধান চরিত্র অমিত ও লাবণ্য)।",
    },
    subjectSlug: "bangla",
    topicSlugs: ["bangla-literature"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "DWASA", post: "AE / Officer", year: 2019, raw: "DWASA 2019" }],
    bookSource: { bookTitle: "", chapter: "Bangla Literature", section: "আধুনিক যুগ" },
  },
  {
    language: "bn",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown: "মুক্তিযুদ্ধভিত্তিক স্মৃতিকথা **‘একাত্তরের দিনগুলি’** কার রচনা?",
    },
    options: [
      { key: "A", markdown: "সেলিনা হোসেন" },
      { key: "B", markdown: "জাহানারা ইমাম" },
      { key: "C", markdown: "সুফিয়া কামাল" },
      { key: "D", markdown: "শওকত ওসমান" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "শহীদ জননী **জাহানারা ইমাম** ১৯৭১ সালের দিনলিপি অবলম্বনে **‘একাত্তরের দিনগুলি’** (১৯৮৬) রচনা করেন।",
    },
    subjectSlug: "bangla",
    topicSlugs: ["bangla-literature"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BTRC", post: "AD / Officer", year: 2021, raw: "BTRC 2021" }],
    bookSource: { bookTitle: "", chapter: "Bangla Literature", section: "মুক্তিযুদ্ধ সাহিত্য" },
  },

  // ======================== ENGLISH (10 Qs) ========================
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown: "Choose the correct preposition: *He prides himself ____ his technical precision.*",
    },
    options: [
      { key: "A", markdown: "in" },
      { key: "B", markdown: "on" },
      { key: "C", markdown: "with" },
      { key: "D", markdown: "for" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "The standard reflexive idiom is **`pride oneself on`** something (whereas *take pride **in*** and *proud **of*** take different prepositions).",
    },
    subjectSlug: "english",
    topicSlugs: ["english-grammar"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "DWASA", post: "AE / Officer", year: 2019, raw: "DWASA 2019" }],
    bookSource: { bookTitle: "", chapter: "English Grammar", section: "Appropriate Prepositions" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown: "Choose the correct preposition: *All contractors must comply ____ the safety regulations.*",
    },
    options: [
      { key: "A", markdown: "to" },
      { key: "B", markdown: "with" },
      { key: "C", markdown: "for" },
      { key: "D", markdown: "by" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**`comply with`** (a rule/request), **`alternative to`**, and **`prefer A to B`** are among the most frequently tested prepositions in Bangladesh govt exams.",
    },
    subjectSlug: "english",
    topicSlugs: ["english-grammar"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BTRC", post: "AD / Officer", year: 2021, raw: "BTRC 2021" }],
    bookSource: { bookTitle: "", chapter: "English Grammar", section: "Appropriate Prepositions" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown: "Fill in the blank: *She is used to ____ early in the morning.*",
    },
    options: [
      { key: "A", markdown: "get up" },
      { key: "B", markdown: "getting up" },
      { key: "C", markdown: "got up" },
      { key: "D", markdown: "have got up" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "After **`be used to`**, **`look forward to`**, **`with a view to`**, and **`object to`**, `to` is a preposition and must be followed by a **gerund (`verb + ing`)** → **`getting up`**.",
    },
    subjectSlug: "english",
    topicSlugs: ["english-grammar"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "WZPDCL", post: "AE / Officer", year: 2016, raw: "WZPDCL 2016" }],
    bookSource: { bookTitle: "", chapter: "English Grammar", section: "Right Form of Verbs" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown: "Complete the sentence: *The train ____ before we reached the station.*",
    },
    options: [
      { key: "A", markdown: "left" },
      { key: "B", markdown: "had left" },
      { key: "C", markdown: "has left" },
      { key: "D", markdown: "was leaving" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Rule for **`before`**: **Past Perfect (`had + V3`)** + `before` + **Past Indefinite (`V2`)**. (For `after`, the order reverses: Past Indefinite + `after` + Past Perfect.)",
    },
    subjectSlug: "english",
    topicSlugs: ["english-grammar"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "DNCC", post: "AE / Officer", year: 2021, raw: "DNCC 2021" }],
    bookSource: { bookTitle: "", chapter: "English Grammar", section: "Tense Sequence" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown: "Select the correct article: *This is ____ unique opportunity for young engineers.*",
    },
    options: [
      { key: "A", markdown: "an" },
      { key: "B", markdown: "a" },
      { key: "C", markdown: "the" },
      { key: "D", markdown: "no article" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Although `unique` begins with the vowel letter `u`, it is pronounced with a consonant **`/juː/`** ('yoo') sound, so it takes **`a`** (`a unique`, `a university`, `a European`).",
    },
    subjectSlug: "english",
    topicSlugs: ["english-grammar"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "DNCC", post: "AE / Officer", year: 2022, raw: "DNCC 2022" }],
    bookSource: { bookTitle: "", chapter: "English Grammar", section: "Articles" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown: "What is the **plural form** of the Latin-derived noun **`Memorandum`**?",
    },
    options: [
      { key: "A", markdown: "Memorandums only" },
      { key: "B", markdown: "Memoranda" },
      { key: "C", markdown: "Memorandi" },
      { key: "D", markdown: "Memorandae" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Standard classical plural of **`memorandum`** is **`memoranda`** (like *datum → data*, *medium → media*, *criterion → criteria*, *phenomenon → phenomena*).",
    },
    subjectSlug: "english",
    topicSlugs: ["english-grammar"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "WZPDCL", post: "AE / Officer", year: 2016, raw: "WZPDCL 2016" }],
    bookSource: { bookTitle: "", chapter: "English Grammar", section: "Number" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown: "Choose the **ANTONYM** of **CONCISE**:",
    },
    options: [
      { key: "A", markdown: "Brief" },
      { key: "B", markdown: "Lengthy" },
      { key: "C", markdown: "Compact" },
      { key: "D", markdown: "Succinct" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Concise** means brief and to the point (synonyms: *succinct, compact, brief*). Its antonym is **`Lengthy`** (or *verbose/prolix*).",
    },
    subjectSlug: "english",
    topicSlugs: ["english-vocab"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "DWASA", post: "AE / Officer", year: 2019, raw: "DWASA 2019" }],
    bookSource: { bookTitle: "", chapter: "English Vocabulary", section: "Antonyms" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown: "Choose the **SYNONYM** of **ABOLISH**:",
    },
    options: [
      { key: "A", markdown: "Establish" },
      { key: "B", markdown: "Abrogate" },
      { key: "C", markdown: "Preserve" },
      { key: "D", markdown: "Endorse" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Abolish** means to formally end or repeal a law/system; its high-frequency exam synonym is **`Abrogate`** (or *repeal/annul*).",
    },
    subjectSlug: "english",
    topicSlugs: ["english-vocab"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "medium",
    examTags: [{ org: "BTRC", post: "AD / Officer", year: 2021, raw: "BTRC 2021" }],
    bookSource: { bookTitle: "", chapter: "English Vocabulary", section: "Synonyms" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown: "Choose the **ANTONYM** of **METICULOUS**:",
    },
    options: [
      { key: "A", markdown: "Thorough" },
      { key: "B", markdown: "Careless" },
      { key: "C", markdown: "Precise" },
      { key: "D", markdown: "Diligent" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Meticulous** means showing great attention to detail; its direct opposite is **`Careless`** (or *sloppy/negligent*).",
    },
    subjectSlug: "english",
    topicSlugs: ["english-vocab"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "DMTCL", post: "AE / Officer", year: 2025, raw: "DMTCL 2025" }],
    bookSource: { bookTitle: "", chapter: "English Vocabulary", section: "Antonyms" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown: "What does the idiom **'Turn a deaf ear to'** mean?",
    },
    options: [
      { key: "A", markdown: "Listen very carefully" },
      { key: "B", markdown: "Refuse to listen or pay attention to" },
      { key: "C", markdown: "Suffer from hearing loss" },
      { key: "D", markdown: "Agree unconditionally" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Turn a deaf ear to** means to **deliberately ignore or refuse to listen** to advice, warnings, or requests.",
    },
    subjectSlug: "english",
    topicSlugs: ["english-vocab"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "DNCC", post: "AE / Officer", year: 2022, raw: "DNCC 2022" }],
    bookSource: { bookTitle: "", chapter: "English Vocabulary", section: "Idioms & Phrases" },
  },

  // ======================== GENERAL MATH & ANALYTICAL (12 Qs) ========================
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown:
        "Find the **Mean Deviation from the arithmetic mean** for the data set: **`5, 8, 9, 11, 12, 14, 15, 15`**.",
    },
    options: [
      { key: "A", markdown: "2.500" },
      { key: "B", markdown: "2.875" },
      { key: "C", markdown: "3.125" },
      { key: "D", markdown: "3.500" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Sum $= 89$, $n = 8 \\Rightarrow \\bar{x} = \\frac{89}{8} = 11.125$. Sum of absolute deviations $\\sum |x_i - 11.125| = 6.125 + 3.125 + 2.125 + 0.125 + 0.875 + 2.875 + 3.875 + 3.875 = 23$. Mean Deviation $= \\frac{23}{8} =$ **`2.875`**.",
    },
    subjectSlug: "general-math",
    topicSlugs: ["arithmetic"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "hard",
    examTags: [{ org: "BHTPA", post: "Assistant Director / Programmer", year: 2021, raw: "BHTPA 2021" }],
    bookSource: { bookTitle: "", chapter: "General Math", section: "Statistics" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown:
        "In how many ways can the letters of the word **`REMAINS`** be arranged so that the **vowels occupy only the odd positions**?",
    },
    options: [
      { key: "A", markdown: "144" },
      { key: "B", markdown: "288" },
      { key: "C", markdown: "576" },
      { key: "D", markdown: "720" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "`REMAINS` has $7$ distinct letters: $3$ vowels (`E, A, I`) and $4$ consonants (`R, M, N, S`). There are $4$ odd positions ($1, 3, 5, 7$). Ways to place $3$ vowels in $4$ odd positions $= {}^4P_3 = 24$. Ways to arrange $4$ consonants in the remaining $4$ spots $= 4! = 24$. Total $= 24 \\times 24 =$ **`576`**.",
    },
    subjectSlug: "general-math",
    topicSlugs: ["algebra-geometry"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "hard",
    examTags: [{ org: "BHTPA", post: "Assistant Director / Programmer", year: 2021, raw: "BHTPA 2021" }],
    bookSource: { bookTitle: "", chapter: "General Math", section: "Permutations & Combinations" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown:
        "Two successive discounts of **20%** and **15%** are equivalent to what **single net discount**?",
    },
    options: [
      { key: "A", markdown: "35%" },
      { key: "B", markdown: "32%" },
      { key: "C", markdown: "30%" },
      { key: "D", markdown: "28%" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Net discount $= 20 + 15 - \\frac{20 \\times 15}{100} = 35 - 3 =$ **`32%`** (or $1 - 0.80 \\times 0.85 = 0.32$).",
    },
    subjectSlug: "general-math",
    topicSlugs: ["arithmetic"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BREB", post: "AE / Officer", year: 2018, raw: "BREB 2018" }],
    bookSource: { bookTitle: "", chapter: "General Math", section: "Percentage & Discount" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown:
        "If an offer lets you buy **5 movie tickets for the price of 3**, what percentage of the regular price do you **save**?",
    },
    options: [
      { key: "A", markdown: "25%" },
      { key: "B", markdown: "33.33%" },
      { key: "C", markdown: "40%" },
      { key: "D", markdown: "60%" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "You get $2$ tickets free out of $5$ tickets total: $\\text{Savings} = \\frac{5 - 3}{5} \\times 100\\% =$ **`40%`**.",
    },
    subjectSlug: "general-math",
    topicSlugs: ["arithmetic"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BREB", post: "AE / Officer", year: 2018, raw: "BREB 2018" }],
    bookSource: { bookTitle: "", chapter: "General Math", section: "Percentage & Discount" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown:
        "If each side of a square is increased by **$3\\,\\text{cm}$**, its area increases by **$33\\,\\text{cm}^2$**. What was the **original side length**?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "3 cm" },
      { key: "B", markdown: "4 cm" },
      { key: "C", markdown: "5 cm" },
      { key: "D", markdown: "6 cm" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "$(x + 3)^2 - x^2 = 33 \\Rightarrow 6x + 9 = 33 \\Rightarrow 6x = 24 \\Rightarrow x =$ **`4 cm`**.",
    },
    subjectSlug: "general-math",
    topicSlugs: ["algebra-geometry"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "DWASA", post: "AE / Officer", year: 2019, raw: "DWASA 2019" }],
    bookSource: { bookTitle: "", chapter: "General Math", section: "Mensuration" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown:
        "Which of the following numbers **cannot** be written as the **sum of two prime numbers**?",
    },
    options: [
      { key: "A", markdown: "19" },
      { key: "B", markdown: "23" },
      { key: "C", markdown: "26" },
      { key: "D", markdown: "31" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "To sum two primes to an **odd** number, one prime must be **`2`** (the only even prime). Checking: $19 = 2 + 17$ (prime), $31 = 2 + 29$ (prime), $26 = 13 + 13$ (prime), but $23 - 2 = 21$ ($3 \\times 7$, composite). Thus **`23`** cannot be expressed as the sum of two primes.",
    },
    subjectSlug: "general-math",
    topicSlugs: ["arithmetic"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "medium",
    examTags: [{ org: "DWASA", post: "AE / Officer", year: 2019, raw: "DWASA 2019" }],
    bookSource: { bookTitle: "", chapter: "General Math", section: "Number Theory" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown: "Evaluate the complex product: **$\\sqrt{-4} \\times \\sqrt{-4}$**",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$4$" },
      { key: "B", markdown: "$-4$" },
      { key: "C", markdown: "$4i$" },
      { key: "D", markdown: "$-4i$" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Exam Trap:** Do NOT multiply under one radical ($\\sqrt{16} = 4$ is invalid for negative radicands!). Instead: $\\sqrt{-4} = 2i$, so $(2i)(2i) = 4i^2 = 4(-1) =$ **`-4`**.",
    },
    subjectSlug: "general-math",
    topicSlugs: ["algebra-geometry"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "medium",
    examTags: [{ org: "BTRC", post: "AD / Officer", year: 2021, raw: "BTRC 2021" }],
    bookSource: { bookTitle: "", chapter: "General Math", section: "Complex Numbers" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown: "Solve for real $x$: **$2^x + 2^{1-x} = 3$**",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$x = 0$ or $x = 1$" },
      { key: "B", markdown: "$x = 1$ or $x = 2$" },
      { key: "C", markdown: "$x = -1$ or $x = 2$" },
      { key: "D", markdown: "$x = 0$ or $x = 2$" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Let $u = 2^x > 0$. Then $u + \\frac{2}{u} = 3 \\Rightarrow u^2 - 3u + 2 = 0 \\Rightarrow (u-1)(u-2)=0 \\Rightarrow u = 1, 2 \\Rightarrow x =$ **`0` or `1`**.",
    },
    subjectSlug: "general-math",
    topicSlugs: ["algebra-geometry"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "medium",
    examTags: [{ org: "BTRC", post: "AD / Officer", year: 2021, raw: "BTRC 2021" }],
    bookSource: { bookTitle: "", chapter: "General Math", section: "Exponents & Algebra" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown:
        "In an 80-mark MCQ exam (**+1** for each right answer and **−0.25** for each wrong answer), a candidate answered **60 questions** and scored **45 marks**. How many answers were **wrong**?",
    },
    options: [
      { key: "A", markdown: "10" },
      { key: "B", markdown: "12" },
      { key: "C", markdown: "15" },
      { key: "D", markdown: "16" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Let $W$ be wrong answers; then right answers $= 60 - W$. Score: $(60 - W) - 0.25W = 45 \\Rightarrow 1.25W = 15 \\Rightarrow W =$ **`12`**.",
    },
    subjectSlug: "general-math",
    topicSlugs: ["arithmetic"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "DMTCL", post: "AE / Officer", year: 2025, raw: "DMTCL 2025" }],
    bookSource: { bookTitle: "", chapter: "General Math", section: "Linear Equations" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown:
        "How many times does the digit **`9`** appear when writing all integers from **`0` to `99`**?",
    },
    options: [
      { key: "A", markdown: "10" },
      { key: "B", markdown: "18" },
      { key: "C", markdown: "19" },
      { key: "D", markdown: "20" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "`9` appears **10 times** in the units place (`9, 19, ..., 99`) and **10 times** in the tens place (`90, 91, ..., 99`) — total **`20`** occurrences (note `99` contributes two `9`s).",
    },
    subjectSlug: "mental-ability",
    topicSlugs: ["logical-series"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "DMTCL", post: "AE / Officer", year: 2025, raw: "DMTCL 2025" }],
    bookSource: { bookTitle: "", chapter: "Mental Ability", section: "Counting & Puzzles" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown:
        "What is the **smaller angle** between the hour hand and minute hand of a standard clock at **`8:30`**?",
    },
    options: [
      { key: "A", markdown: "60°" },
      { key: "B", markdown: "75°" },
      { key: "C", markdown: "80°" },
      { key: "D", markdown: "90°" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Using the clock formula $\\theta = |30H - 5.5M|$: $|30(8) - 5.5(30)| = |240 - 165| =$ **`75°`**.",
    },
    subjectSlug: "mental-ability",
    topicSlugs: ["logical-series"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BRPL", post: "AE / Officer", year: 2021, raw: "BRPL 2021" }],
    bookSource: { bookTitle: "", chapter: "Mental Ability", section: "Clock Angles" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown:
        "Four people take **`1, 2, 7, and 10 minutes`** respectively to cross a dark bridge with a single torch. At most two cross at a time (at the slower person's speed), and someone must carry the torch back. What is the **minimum total time** for all four to cross?",
    },
    options: [
      { key: "A", markdown: "17 minutes" },
      { key: "B", markdown: "19 minutes" },
      { key: "C", markdown: "20 minutes" },
      { key: "D", markdown: "21 minutes" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Optimal strategy (pair the two slowest together):\n1. `1 & 2` cross (**2 min**)\n2. `1` returns (**1 min**)\n3. `7 & 10` cross (**10 min**)\n4. `2` returns (**2 min**)\n5. `1 & 2` cross (**2 min**)\nTotal $= 2 + 1 + 10 + 2 + 2 =$ **`17 minutes`**.",
    },
    subjectSlug: "mental-ability",
    topicSlugs: ["logical-series"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "medium",
    examTags: [{ org: "BRPL", post: "AE / Officer", year: 2021, raw: "BRPL 2021" }],
    bookSource: { bookTitle: "", chapter: "Mental Ability", section: "Analytical Puzzles" },
  },

  // ======================== BANGLADESH & ICT SECTOR AFFAIRS (9 Qs) ========================
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "others",
    stem: {
      markdown:
        "In which year was the **Bangladesh Hi-Tech Park Authority (BHTPA)** established by an Act of Parliament, and in which year was the **first computer** brought to Bangladesh (IBM 1620 at Atomic Energy Centre)?",
    },
    options: [
      { key: "A", markdown: "BHTPA: 2010; First Computer: 1964" },
      { key: "B", markdown: "BHTPA: 2005; First Computer: 1971" },
      { key: "C", markdown: "BHTPA: 2015; First Computer: 1980" },
      { key: "D", markdown: "BHTPA: 2008; First Computer: 1958" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "The **Bangladesh Hi-Tech Park Authority Act** was enacted in **`2010`**, and the first computer in East Pakistan/Bangladesh (an **IBM 1620**) was installed at the Atomic Energy Centre, Dhaka in **`1964`**.",
    },
    subjectSlug: "bangladesh-affairs",
    topicSlugs: ["constitution-economy"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BHTPA", post: "Assistant Director / Programmer", year: 2025, raw: "BHTPA Syllabus" }],
    bookSource: { bookTitle: "", chapter: "Bangladesh ICT Affairs", section: "ICT Milestones" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "others",
    stem: {
      markdown:
        "How many **transponders** does **Bangladesh Satellite-1** (launched `12 May 2018`) carry, and where are its **two ground control stations** located?",
    },
    options: [
      { key: "A", markdown: "40 transponders (26 Ku-band + 14 C-band); Ground stations at Gazipur (primary) and Betbunia, Rangamati (secondary)" },
      { key: "B", markdown: "20 transponders (10 Ku + 10 C); Ground stations at Sylhet and Khulna" },
      { key: "C", markdown: "60 transponders (40 Ka + 20 C); Ground stations at Chattogram and Rajshahi" },
      { key: "D", markdown: "16 transponders; Ground station only in France" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**Bangladesh Satellite-1** (orbital slot $119.1^\\circ\\text{E}$, launched `12 May 2018`) carries **`40` transponders (`26 Ku-band + 14 C-band`)** and is controlled from **Gazipur** (primary) and **Betbunia, Rangamati** (secondary).",
    },
    subjectSlug: "bangladesh-affairs",
    topicSlugs: ["constitution-economy"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Bangladesh ICT Affairs", section: "Space & Telecom" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "others",
    stem: {
      markdown:
        "When did Bangladesh first connect to the international submarine fiber-optic cable **`SEA-ME-WE 4`**, and what was Bangladesh's **first nano-satellite** launched in 2017?",
    },
    options: [
      { key: "A", markdown: "21 May 2006; BRAC Onnesha" },
      { key: "B", markdown: "16 December 2010; Dhaka Cube-1" },
      { key: "C", markdown: "26 March 2001; Padma Sat" },
      { key: "D", markdown: "1 January 2015; BHTPA Nano" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Bangladesh joined **`SEA-ME-WE 4`** (Cox's Bazar landing station) on **`21 May 2006`** (later `SEA-ME-WE 5` at Kuakata in 2017), and **`BRAC Onnesha`** became Bangladesh's first nano-satellite in **`2017`**.",
    },
    subjectSlug: "bangladesh-affairs",
    topicSlugs: ["constitution-economy"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Bangladesh ICT Affairs", section: "Space & Telecom" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "others",
    stem: {
      markdown:
        "What is the total planned electricity generation capacity and reactor model of the **Rooppur Nuclear Power Plant** (Pabna)?",
    },
    options: [
      { key: "A", markdown: "1200 MW; BWR-600" },
      { key: "B", markdown: "2400 MW (2 × 1200 MW); Russian VVER-1200 (Gen III+)" },
      { key: "C", markdown: "3600 MW; CANDU-900" },
      { key: "D", markdown: "1000 MW; EPR-500" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Rooppur Nuclear Power Plant** comprises **2 × 1200 MW = 2400 MW** Russian **VVER-1200** Generation III+ pressurized water reactors with 5 safety barriers, and spent nuclear fuel is taken back by Russia.",
    },
    subjectSlug: "bangladesh-affairs",
    topicSlugs: ["constitution-economy"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Bangladesh Affairs", section: "Mega Projects" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "others",
    stem: {
      markdown:
        "What are the **main length**, **number of spans**, and **number of pillars** of the **Padma Multipurpose Bridge**?",
    },
    options: [
      { key: "A", markdown: "Length: 6.15 km, Spans: 41, Pillars: 42" },
      { key: "B", markdown: "Length: 4.80 km, Spans: 40, Pillars: 41" },
      { key: "C", markdown: "Length: 6.15 km, Spans: 42, Pillars: 41" },
      { key: "D", markdown: "Length: 5.50 km, Spans: 38, Pillars: 39" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "The double-deck steel truss **Padma Bridge** is **`6.15 km`** long (18.10 m wide) with **`41` spans** supported on **`42` main pillars** (connecting Mawa, Munshiganj and Jajira, Shariatpur).",
    },
    subjectSlug: "bangladesh-affairs",
    topicSlugs: ["constitution-economy"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Bangladesh Affairs", section: "Mega Projects" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown:
        "Which traction power supply and signaling system does **Dhaka Metro Rail (MRT Line-6, DMTCL)** use?",
    },
    options: [
      { key: "A", markdown: "1500 V DC overhead catenary + CBTC (Communications-Based Train Control)" },
      { key: "B", markdown: "25 kV AC third rail + Manual Flag Signaling" },
      { key: "C", markdown: "220 V AC diesel-electric + Morse Telegraph" },
      { key: "D", markdown: "600 V DC battery-only + Analog Semaphore" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**MRT Line-6 (Uttara–Motijheel)** operated by **DMTCL** runs on **`1500 V DC`** overhead traction power with modern **`CBTC` (Communications-Based Train Control)** automated signaling.",
    },
    subjectSlug: "bangladesh-affairs",
    topicSlugs: ["constitution-economy"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "medium",
    examTags: [{ org: "DMTCL", post: "AE / Officer", year: 2025, raw: "DMTCL 2025" }],
    bookSource: { bookTitle: "", chapter: "Bangladesh Affairs", section: "Mega Projects" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown:
        "How many **Indian states** share a land border with Bangladesh, and how many **transboundary (common) rivers** flow between Bangladesh and India?",
    },
    options: [
      { key: "A", markdown: "4 states; 57 rivers" },
      { key: "B", markdown: "5 states (West Bengal, Assam, Meghalaya, Tripura, Mizoram); 54 common rivers" },
      { key: "C", markdown: "6 states; 48 common rivers" },
      { key: "D", markdown: "5 states; 35 common rivers" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Bangladesh borders **5 Indian states** (*West Bengal, Assam, Meghalaya, Tripura, Mizoram*) and shares **57 total transboundary rivers** (**54 with India** + **3 with Myanmar**: Naf, Sangu, Matamuhuri).",
    },
    subjectSlug: "bangladesh-affairs",
    topicSlugs: ["constitution-economy"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BIWTA", post: "Officer", year: 2026, raw: "BIWTA 2026" }],
    bookSource: { bookTitle: "", chapter: "Bangladesh Affairs", section: "Geography" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown:
        "How many **domes** does the UNESCO World Heritage **Sixty Dome Mosque (Shat Gombuj Masjid)** in Bagerhat actually have?",
    },
    options: [
      { key: "A", markdown: "60" },
      { key: "B", markdown: "77" },
      { key: "C", markdown: "81" },
      { key: "D", markdown: "64" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "Built by Khan Jahan Ali in the 15th century, the **Sixty Dome Mosque** has **60 pillars** and **`81` domes** in total (**77** low domes over the prayer hall + **4** corner tower domes).",
    },
    subjectSlug: "bangladesh-affairs",
    topicSlugs: ["constitution-economy"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Bangladesh Affairs", section: "Heritage & History" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown:
        "During the **1971 Liberation War of Bangladesh**, which sector had **no regular sector commander** and operated primarily as the **Naval Commando sector**, and which country was the **first to recognize** independent Bangladesh (`6 December 1971`)?",
    },
    options: [
      { key: "A", markdown: "Sector 10; Bhutan" },
      { key: "B", markdown: "Sector 11; India" },
      { key: "C", markdown: "Sector 2; Nepal" },
      { key: "D", markdown: "Sector 1; Soviet Union" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**Sector 10** was the specialized **Naval Commando sector** (under HQ direct command, no regular sector commander). **Bhutan** recognized Bangladesh first on **`6 December 1971`** (followed hours later by India on the same day). Total gallantry awardees: **676**.",
    },
    subjectSlug: "bangladesh-affairs",
    topicSlugs: ["liberation-war"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Bangladesh Affairs", section: "Liberation War 1971" },
  },

  // ======================== INTERNATIONAL AFFAIRS (4 Qs) ========================
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "others",
    stem: {
      markdown:
        "Following the formal accession of **Timor-Leste** in **October 2025**, how many member states belong to **ASEAN**?",
    },
    options: [
      { key: "A", markdown: "10" },
      { key: "B", markdown: "11" },
      { key: "C", markdown: "12" },
      { key: "D", markdown: "8" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Timor-Leste** officially became ASEAN's **11th member state** in October 2025 (ASEAN Secretariat is in **Jakarta, Indonesia**).",
    },
    subjectSlug: "international-affairs",
    topicSlugs: ["global-orgs"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "International Affairs", section: "Regional Organizations" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown:
        "How many **Goals** and **Targets** comprise the United Nations **2030 Sustainable Development Goals (SDGs)**?",
    },
    options: [
      { key: "A", markdown: "8 Goals and 21 Targets" },
      { key: "B", markdown: "17 Goals and 169 Targets" },
      { key: "C", markdown: "15 Goals and 120 Targets" },
      { key: "D", markdown: "20 Goals and 200 Targets" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Adopted in September 2015 (effective 2016–2030), the UN **SDGs** consist of **`17` Goals** and **`169` Targets** (succeeding the 8 MDGs).",
    },
    subjectSlug: "international-affairs",
    topicSlugs: ["global-orgs"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "International Affairs", section: "UN & Global Goals" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown:
        "Which vital maritime chokepoint separates the **Malay Peninsula** from the Indonesian island of **Sumatra**, linking the Indian Ocean and the South China Sea?",
    },
    options: [
      { key: "A", markdown: "Strait of Hormuz" },
      { key: "B", markdown: "Strait of Malacca" },
      { key: "C", markdown: "Strait of Gibraltar" },
      { key: "D", markdown: "Bering Strait" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "The **Strait of Malacca** is one of the world's busiest shipping lanes connecting the Andaman Sea (Indian Ocean) and South China Sea between Malaysia/Singapore and Sumatra (Indonesia).",
    },
    subjectSlug: "international-affairs",
    topicSlugs: ["global-orgs"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "International Affairs", section: "World Geography" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "others",
    stem: {
      markdown:
        "Which statement accurately contrasts the **ICJ (International Court of Justice)** and the **ICC (International Criminal Court)**—both seated in **The Hague**?",
    },
    options: [
      { key: "A", markdown: "ICJ is a principal UN organ settling legal disputes between States; ICC is an independent treaty court (Rome Statute) prosecuting individuals for genocide, war crimes, and crimes against humanity" },
      { key: "B", markdown: "ICC settles maritime boundary disputes; ICJ prosecutes individual criminals" },
      { key: "C", markdown: "ICJ is located in Geneva; ICC is located in New York" },
      { key: "D", markdown: "Both are commercial arbitration courts for private corporations" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Both sit in **The Hague, Netherlands**, but **ICJ** (UN principal organ) hears **State-vs-State** disputes, while **ICC** (Rome Statute) prosecutes **individuals** for atrocity crimes. (Bangladesh's 2014 maritime boundary verdict with India came from the **PCA** — Permanent Court of Arbitration.)",
    },
    subjectSlug: "international-affairs",
    topicSlugs: ["global-orgs"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "International Affairs", section: "International Courts" },
  },

  // ======================== GENERAL SCIENCE (3 Qs) ========================
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown:
        "In engineering & everyday science, **`1 Horsepower (hp)`** and **`1 kWh`** are equal to:",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$746\\,\\text{W}$ and $3.6 \\times 10^6\\,\\text{J}$" },
      { key: "B", markdown: "$1000\\,\\text{W}$ and $3.6 \\times 10^3\\,\\text{J}$" },
      { key: "C", markdown: "$550\\,\\text{W}$ and $1.0 \\times 10^6\\,\\text{J}$" },
      { key: "D", markdown: "$746\\,\\text{W}$ and $3.6 \\times 10^5\\,\\text{J}$" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Key power-sector conversions:\n- **$1\\,\\text{hp} = 746\\,\\text{W}$**\n- **$1\\,\\text{kWh} = 1000\\,\\text{W} \\times 3600\\,\\text{s} = 3.6 \\times 10^6\\,\\text{J}$**\n- **$1\\,\\text{Ton of Refrigeration (TR)} = 12,000\\,\\text{BTU/h} \\approx 3.517\\,\\text{kW}$**",
    },
    subjectSlug: "general-science",
    topicSlugs: ["physics-bio-chem"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "SREDA", post: "AE / Officer", year: 2015, raw: "SREDA 2015" }],
    bookSource: { bookTitle: "", chapter: "General Science", section: "Units & Energy" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown:
        "What is Earth's **escape velocity**, and which atmospheric layer reflects long-distance **HF radio waves** back to Earth?",
    },
    options: [
      { key: "A", markdown: "11.2 km/s; Ionosphere" },
      { key: "B", markdown: "9.8 km/s; Troposphere" },
      { key: "C", markdown: "7.9 km/s; Stratosphere" },
      { key: "D", markdown: "3.0 × 10⁸ m/s; Mesosphere" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Earth's **escape velocity** is **`11.2 km/s`** ($\\sqrt{2gR}$), and the electrically charged **Ionosphere** (within the Thermosphere) reflects HF radio signals enabling skywave communication.",
    },
    subjectSlug: "general-science",
    topicSlugs: ["physics-bio-chem"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "General Science", section: "Physics & Atmosphere" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown:
        "Which instrument is used to measure the **depth of the ocean/sea** using sound waves (SONAR echo)?",
    },
    options: [
      { key: "A", markdown: "Barometer" },
      { key: "B", markdown: "Fathometer" },
      { key: "C", markdown: "Hygrometer" },
      { key: "D", markdown: "Anemometer" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A **Fathometer** measures ocean depth via acoustic echoes (`1 fathom = 6 feet`). (Barometer = air pressure, Hygrometer = humidity, Anemometer = wind speed.)",
    },
    subjectSlug: "general-science",
    topicSlugs: ["physics-bio-chem"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "General Science", section: "Scientific Instruments" },
  },
];
