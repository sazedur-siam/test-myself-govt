import type { SeedQuestionInput } from "./seed-questions-it-book";

type Key = "A" | "B" | "C" | "D";

function mkFresh(
  language: "bn" | "en",
  subjectSlug: string,
  topicSlug: string,
  stem: string,
  opts: [string, string, string, string],
  correctKey: Key,
  section: string,
  difficulty: "easy" | "medium" | "hard",
  explanation: string,
  hasMath = false
): SeedQuestionInput {
  return {
    language,
    sourceCategory: "practice_mcq",
    examPattern: "general_9_11",
    stem: { markdown: stem, hasMath },
    options: [
      { key: "A", markdown: opts[0] },
      { key: "B", markdown: opts[1] },
      { key: "C", markdown: opts[2] },
      { key: "D", markdown: opts[3] },
    ],
    correctKey,
    explanation: { markdown: explanation },
    subjectSlug,
    topicSlugs: [topicSlug],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty,
    examTags: [{ org: "High-Yield Set", post: section, year: 2027, raw: section }],
    bookSource: { bookTitle: "", chapter: "Fresh Exam Rotation Pack", section },
  };
}

/**
 * 100 Fresh, Original, Non-Duplicate Questions for Exam Rotation:
 *   - 20 Bangla (Grammar, Literature, Spelling, Idioms)
 *   - 20 English (Grammar, Vocab, Idioms, Voice, Narration, Spelling)
 *   - 20 General Math (Arithmetic, Algebra, Geometry, Probability)
 *   - 15 General Knowledge (8 BD Affairs + 7 Intl Affairs)
 *   - 10 Everyday Science
 *   - 15 Mental Ability / Analytical IQ (brings mental-ability from 5 → 20 Qs)
 *
 * Explanations intentionally avoid hardcoded option letters (A/B/C/D) so they
 * remain accurate under per-attempt option shuffling.
 */
export const SEED_FRESH_BANGLA: SeedQuestionInput[] = [
  mkFresh(
    "bn",
    "bangla",
    "bangla-grammar",
    "বাংলা বর্ণমালায় পূর্ণমাত্রার বর্ণ মোট কয়টি?",
    ["২৬টি", "৩২টি", "৩৯টি", "৮টি"],
    "B",
    "Fresh Pack Bangla",
    "easy",
    "বাংলা বর্ণমালায় মোট ৫০টি বর্ণের মধ্যে পূর্ণমাত্রার বর্ণ **৩২টি** (স্বরবর্ণ ৬টি + ব্যঞ্জনবর্ণ ২৬টি), অর্ধমাত্রার ৮টি ও মাত্রাহীন ১০টি।"
  ),
  mkFresh(
    "bn",
    "bangla",
    "bangla-grammar",
    "‘উপসর্গ’ শব্দের আগে বসে কী সৃষ্টি করে?",
    ["নতুন অর্থবোধক শব্দ", "বিভক্তিযুক্ত পদ", "কারক সম্পর্ক", "ক্রিয়ার কাল"],
    "A",
    "Fresh Pack Bangla",
    "easy",
    "উপসর্গ ধাতু বা শব্দের পূর্বে বসে **নতুন অর্থবোধক শব্দ** গঠন করে এবং অর্থের সংকোচন, সম্প্রসারণ বা পরিবর্তন ঘটায়।"
  ),
  mkFresh(
    "bn",
    "bangla",
    "bangla-grammar",
    "নিচের কোনটি **‘আকাশ’** শব্দের সমার্থক শব্দ **নয়**?",
    ["গগন", "অম্বর", "ব্যোম", "ধরণী"],
    "D",
    "Fresh Pack Bangla",
    "easy",
    "গগন, অম্বর ও ব্যোম অর্থ আকাশ; কিন্তু **ধরণী** শব্দের অর্থ পৃথিবী।"
  ),
  mkFresh(
    "bn",
    "bangla",
    "bangla-grammar",
    "‘নিরাকার’ শব্দের বিপরীত শব্দ কোনটি?",
    ["সাকার", "বিকার", "আকারহীন", "অবয়ব"],
    "A",
    "Fresh Pack Bangla",
    "easy",
    "**নিরাকার** (আকার নেই যার) এর সঠিক বিপরীত শব্দ **সাকার** (আকার আছে যার)।"
  ),
  mkFresh(
    "bn",
    "bangla",
    "bangla-grammar",
    "‘ক্ষুৎপিপাসা’ শব্দের সঠিক সন্ধি-বিচ্ছেদ কোনটি?",
    ["ক্ষুধা + পিপাসা", "ক্ষুধ্ + পিপাসা", "ক্ষুৎ + পিপাসা", "ক্ষুদ + পিপাসা"],
    "B",
    "Fresh Pack Bangla",
    "medium",
    "ব্যঞ্জনসন্ধির নিয়মে **ক্ষুধ্ + পিপাসা = ক্ষুৎপিপাসা** (‘ধ্’ এর পর ‘প’ থাকলে ‘ৎ’ হয়)।"
  ),
  mkFresh(
    "bn",
    "bangla",
    "bangla-grammar",
    "‘দিগন্ত’ শব্দের সঠিক সন্ধি-বিচ্ছেদ কী?",
    ["দিগ্ + অন্ত", "দিক্ + অন্ত", "দিক + অন্ত", "দিগ + অন্ত"],
    "B",
    "Fresh Pack Bangla",
    "easy",
    "ব্যঞ্জনসন্ধির নিয়মে ক্ + স্বরবর্ণ = গ হয় → **দিক্ + অন্ত = দিগন্ত**।"
  ),
  mkFresh(
    "bn",
    "bangla",
    "bangla-grammar",
    "‘মনোরম’ শব্দের সঠিক সন্ধি-বিচ্ছেদ কোনটি?",
    ["মন + রম", "মনঃ + রম", "মনো + রম", "মনস্ + রম"],
    "B",
    "Fresh Pack Bangla",
    "easy",
    "বিসর্গ সন্ধির নিয়মে **মনঃ + রম = মনোরম** (অ-কারের পর বিসর্গ + র থাকলে ও-কার হয়)।"
  ),
  mkFresh(
    "bn",
    "bangla",
    "bangla-grammar",
    "‘উপশহর’ শব্দটি কোন সমাসের উদাহরণ?",
    ["দ্বন্দ্ব", "অব্যয়ীভাব", "দ্বিগু", "কর্মধারয়"],
    "B",
    "Fresh Pack Bangla",
    "easy",
    "‘শহরের সদৃশ = উপশহর’ — সাদৃশ্য অর্থে গঠিত **অব্যয়ীভাব সমাস**।"
  ),
  mkFresh(
    "bn",
    "bangla",
    "bangla-grammar",
    "‘পুষ্পসৌরভ’ কোন সমাস?",
    ["ষষ্ঠী তৎপুরুষ", "পঞ্চমী তৎপুরুষ", "তৃতীয়া তৎপুরুষ", "সপ্তমী তৎপুরুষ"],
    "A",
    "Fresh Pack Bangla",
    "medium",
    "‘পুষ্পের সৌরভ = পুষ্পসৌরভ’ — ‘এর’ বিভক্তি লোপ পাওয়ায় এটি **ষষ্ঠী তৎপুরুষ সমাস**।"
  ),
  mkFresh(
    "bn",
    "bangla",
    "bangla-grammar",
    "‘নবগ্রহ’ কোন সমাসের অন্তর্গত?",
    ["কর্মধারয়", "দ্বিগু", "বহুব্রীহি", "অব্যয়ীভাব"],
    "B",
    "Fresh Pack Bangla",
    "easy",
    "সংখ্যাবাচক শব্দ পূর্বে থেকে সমাহার বোঝালে (**নব গ্রহের সমাহার**) সেটি **দ্বিগু সমাস**।"
  ),
  mkFresh(
    "bn",
    "bangla",
    "bangla-grammar",
    "‘গুরুজনে ভক্তি করো’ — বাক্যে **‘গুরুজনে’** কোন কারকে কোন বিভক্তি?",
    ["কর্মে ৭মী", "সম্প্রদানে ৭মী", "করণে ৭মী", "অপাদানে ৭মী"],
    "B",
    "Fresh Pack Bangla",
    "medium",
    "ভক্তি, শ্রদ্ধা বা দান বোঝালে **সম্প্রদান কারক** হয় → ‘গুরুজনে’ সম্প্রদানে ৭মী বিভক্তি।"
  ),
  mkFresh(
    "bn",
    "bangla",
    "bangla-grammar",
    "‘পাপে বিরত হও’ — বাক্যে **‘পাপে’** কোন কারকে কোন বিভক্তি?",
    ["অপাদানে ৭মী", "করণে ৭মী", "অধিকরণে ৭মী", "কর্মে ৭মী"],
    "A",
    "Fresh Pack Bangla",
    "medium",
    "বিরত, ভীত, মুক্ত বোঝালে **অপাদান কারক** হয় → ‘পাপে’ অপাদানে ৭মী বিভক্তি।"
  ),
  mkFresh(
    "bn",
    "bangla",
    "bangla-grammar",
    "‘যার দুই হাত সমান চলে’ — এক কথায় কী বলে?",
    ["সব্যসাচী", "সমানহস্ত", "দ্বিহস্ত", "দক্ষহস্ত"],
    "A",
    "Fresh Pack Bangla",
    "easy",
    "যার দুই হাত সমানভাবে কাজ করে তাকে এক কথায় **সব্যসাচী** বলে।"
  ),
  mkFresh(
    "bn",
    "bangla",
    "bangla-grammar",
    "‘যা পূর্বে শোনা যায়নি’ — এক কথায় প্রকাশ কোনটি?",
    ["অশ্রুতপূর্ব", "অভূতপূর্ব", "অনুশোচনীয়", "অপ্রকাশিত"],
    "A",
    "Fresh Pack Bangla",
    "easy",
    "‘যা পূর্বে শোনা যায়নি’ = **অশ্রুতপূর্ব**; আর ‘যা পূর্বে ঘটেনি’ = অভূতপূর্ব।"
  ),
  mkFresh(
    "bn",
    "bangla",
    "bangla-grammar",
    "‘অহিনকুল সম্পর্ক’ বাগধারার অর্থ কী?",
    ["ঘনিষ্ঠ বন্ধুত্ব", "চরম শত্রুতা", "মধুর সম্পর্ক", "ক্ষণস্থায়ী সম্পর্ক"],
    "B",
    "Fresh Pack Bangla",
    "easy",
    "‘অহি’ (সাপ) ও ‘নকুল’ (বেজি) এর মতো **চরম শত্রুতা**কে ‘অহিনকুল সম্পর্ক’ বলে।"
  ),
  mkFresh(
    "bn",
    "bangla",
    "bangla-grammar",
    "‘ব্যাঙের আধুলি’ বাগধারার সঠিক অর্থ কী?",
    ["অমূল্য সম্পদ", "সামান্য অর্থ", "গুপ্তধন", "অপচয়"],
    "B",
    "Fresh Pack Bangla",
    "easy",
    "**ব্যাঙের আধুলি** বাগধারার অর্থ **সামান্য অর্থ বা নগণ্য সঞ্চয়**।"
  ),
  mkFresh(
    "bn",
    "bangla",
    "bangla-grammar",
    "নিচের কোন বানানটি **শুদ্ধ**?",
    ["শিরোচ্ছেদ", "শিরচ্ছেদ", "শিরঃচ্ছেদ", "শিরচ্ছেধ"],
    "B",
    "Fresh Pack Bangla",
    "medium",
    "শিরঃ + ছেদ = **শিরচ্ছেদ** (সন্ধিজাত ‘চ’ যুক্ত হয়; বাংলা একাডেমির প্রমিত বানান)।"
  ),
  mkFresh(
    "bn",
    "bangla",
    "bangla-literature",
    "‘কবর’ নাটকের রচয়িতা কে?",
    ["মুনীর চৌধুরী", "জহির রায়হান", "সৈয়দ ওয়ালীউল্লাহ", "শওকত ওসমান"],
    "A",
    "Fresh Pack Bangla",
    "easy",
    "ভাষা আন্দোলনের পটভূমিতে ১৯৫৩ সালে কারাগারে বসে **মুনীর চৌধুরী** ‘কবর’ নাটক রচনা করেন।"
  ),
  mkFresh(
    "bn",
    "bangla",
    "bangla-literature",
    "‘লালসালু’ উপন্যাসের লেখক কে?",
    ["সৈয়দ ওয়ালীউল্লাহ", "আখতারুজ্জামান ইলিয়াস", "শামসুর রাহমান", "হুমায়ূন আহমেদ"],
    "A",
    "Fresh Pack Bangla",
    "easy",
    "১৯৪৮ সালে প্রকাশিত বিখ্যাত সামাজিক উপন্যাস **‘লালসালু’** এর রচয়িতা **সৈয়দ ওয়ালীউল্লাহ**।"
  ),
  mkFresh(
    "bn",
    "bangla",
    "bangla-literature",
    "বাংলা সাহিত্যের প্রথম সার্থক উপন্যাস ‘দুর্গেশনন্দিনী’ কত সালে প্রকাশিত হয়?",
    ["১৮৫৮", "১৮৬৫", "১৮৭৩", "১৮৮২"],
    "B",
    "Fresh Pack Bangla",
    "medium",
    "বঙ্কিমচন্দ্র চট্টোপাধ্যায় রচিত বাংলা সাহিত্যের প্রথম সার্থক উপন্যাস **দুর্গেশনন্দিনী** প্রকাশিত হয় **১৮৬৫** সালে।"
  ),
];

export const SEED_FRESH_ENGLISH: SeedQuestionInput[] = [
  mkFresh(
    "en",
    "english",
    "english-grammar",
    "He is very good ______ solving complex mathematical puzzles.",
    ["at", "in", "for", "with"],
    "A",
    "Fresh Pack English",
    "easy",
    "The adjective **good** takes the preposition **at** when referring to a skill or activity (good **at** solving)."
  ),
  mkFresh(
    "en",
    "english",
    "english-grammar",
    "The manager insisted ______ seeing the original invoice immediately.",
    ["on", "for", "to", "about"],
    "A",
    "Fresh Pack English",
    "easy",
    "The verb **insist** is followed by the preposition **on** + gerund (**insisted on seeing**)."
  ),
  mkFresh(
    "en",
    "english",
    "english-grammar",
    "Neither the director nor the accountants ______ ready to approve the draft.",
    ["is", "are", "was", "has been"],
    "B",
    "Fresh Pack English",
    "medium",
    "With **neither ... nor**, the verb agrees with the nearer subject (**accountants**, plural) → **are**."
  ),
  mkFresh(
    "en",
    "english",
    "english-grammar",
    "If I ______ you, I would double-check every figure before submitting.",
    ["am", "was", "were", "had been"],
    "C",
    "Fresh Pack English",
    "easy",
    "Second conditional (hypothetical present advice) always uses **were** for all subjects: *If I **were** you, I would...*"
  ),
  mkFresh(
    "en",
    "english",
    "english-grammar",
    "Hardly had the train left the station ______ it started to rain heavily.",
    ["than", "when", "then", "until"],
    "B",
    "Fresh Pack English",
    "medium",
    "**Hardly / Scarcely ... when** is the correct correlative conjunction (*No sooner ... than*)."
  ),
  mkFresh(
    "en",
    "english",
    "english-grammar",
    "Choose the correct passive voice of: *\"Someone has stolen my bicycle.\"*",
    [
      "My bicycle was stolen.",
      "My bicycle has been stolen.",
      "My bicycle is being stolen.",
      "My bicycle had been stolen.",
    ],
    "B",
    "Fresh Pack English",
    "easy",
    "Present perfect active (`has stolen`) becomes present perfect passive (`has been stolen`)."
  ),
  mkFresh(
    "en",
    "english",
    "english-grammar",
    "Choose the correct indirect speech: *She said to me, \"Do you like classical music?\"*",
    [
      "She asked me if I liked classical music.",
      "She asked me that I like classical music.",
      "She told me if I liked classical music.",
      "She asked me did I like classical music.",
    ],
    "A",
    "Fresh Pack English",
    "medium",
    "Yes/No interrogative narration uses **asked + if/whether + statement order + past tense** (`if I liked`)."
  ),
  mkFresh(
    "en",
    "english",
    "english-grammar",
    "It is high time we ______ our outdated backup procedures.",
    ["update", "updated", "will update", "have updated"],
    "B",
    "Fresh Pack English",
    "medium",
    "The phrase **It is high time + subject** is followed by the **past simple** verb (**updated**) to express urgency."
  ),
  mkFresh(
    "en",
    "english",
    "english-grammar",
    "The luggage ______ been checked in at counter number four.",
    ["have", "has", "are", "were"],
    "B",
    "Fresh Pack English",
    "easy",
    "**Luggage** is an uncountable singular noun, so it takes the singular auxiliary **has**."
  ),
  mkFresh(
    "en",
    "english",
    "english-grammar",
    "She prefers reading technical journals ______ watching television.",
    ["than", "from", "to", "over"],
    "C",
    "Fresh Pack English",
    "easy",
    "The correct comparative pattern with gerunds/nouns is **prefer X to Y** (*prefers reading ... **to** watching*)."
  ),
  mkFresh(
    "en",
    "english",
    "english-vocab",
    "What is the synonym of **‘PRAGMATIC’**?",
    ["Practical", "Idealistic", "Reckless", "Ambiguous"],
    "A",
    "Fresh Pack English",
    "medium",
    "**Pragmatic** means dealing with things sensibly and realistically → **Practical**."
  ),
  mkFresh(
    "en",
    "english",
    "english-vocab",
    "What is the antonym of **‘MITIGATE’**?",
    ["Alleviate", "Aggravate", "Soften", "Relieve"],
    "B",
    "Fresh Pack English",
    "medium",
    "**Mitigate** means to make less severe; its antonym is **Aggravate** (to make worse)."
  ),
  mkFresh(
    "en",
    "english",
    "english-vocab",
    "What is the synonym of **‘VERBOSE’**?",
    ["Concise", "Wordy", "Silent", "Logical"],
    "B",
    "Fresh Pack English",
    "medium",
    "**Verbose** means using more words than needed → **Wordy** (opposite: concise)."
  ),
  mkFresh(
    "en",
    "english",
    "english-vocab",
    "What is the antonym of **‘EPHEMERAL’**?",
    ["Fleeting", "Temporary", "Permanent", "Fragile"],
    "C",
    "Fresh Pack English",
    "medium",
    "**Ephemeral** means lasting for a very short time; its opposite is **Permanent**."
  ),
  mkFresh(
    "en",
    "english",
    "english-vocab",
    "What does the idiom **‘burn the midnight oil’** mean?",
    [
      "Waste valuable fuel",
      "Study or work late into the night",
      "Start a heated argument",
      "Spend money carelessly",
    ],
    "B",
    "Fresh Pack English",
    "easy",
    "**Burn the midnight oil** means to **study or work late into the night**."
  ),
  mkFresh(
    "en",
    "english",
    "english-vocab",
    "What does the idiom **‘break the ice’** mean?",
    [
      "End a friendship suddenly",
      "Initiate conversation in a tense or awkward setting",
      "Make a costly mistake",
      "Postpone an important decision",
    ],
    "B",
    "Fresh Pack English",
    "easy",
    "**Break the ice** means to **start a conversation and ease tension** in an unfamiliar or awkward social setting."
  ),
  mkFresh(
    "en",
    "english",
    "english-vocab",
    "A person who looks on the bright side of things is called an ______.",
    ["Optimist", "Pessimist", "Altruist", "Agnostic"],
    "A",
    "Fresh Pack English",
    "easy",
    "An **Optimist** expects positive outcomes; a pessimist expects the worst."
  ),
  mkFresh(
    "en",
    "english",
    "english-vocab",
    "One-word substitution for *\"a government run by a small group of powerful people\"* is:",
    ["Democracy", "Oligarchy", "Monarchy", "Theocracy"],
    "B",
    "Fresh Pack English",
    "medium",
    "**Oligarchy** means rule by a few powerful individuals or families."
  ),
  mkFresh(
    "en",
    "english",
    "english-vocab",
    "Identify the correctly spelled word referring to a **line of waiting people**:",
    ["Queu", "Queue", "Qeue", "Qeuue"],
    "B",
    "Fresh Pack English",
    "easy",
    "Correct spelling: **Queue** (`q-u-e-u-e`)."
  ),
  mkFresh(
    "en",
    "english",
    "english-vocab",
    "Identify the correctly spelled word meaning **a sudden disaster**:",
    ["Catastrophy", "Catastrophe", "Catastrophie", "Catestrophe"],
    "B",
    "Fresh Pack English",
    "easy",
    "Correct spelling: **Catastrophe** (`c-a-t-a-s-t-r-o-p-h-e`)."
  ),
];

export const SEED_FRESH_MATH: SeedQuestionInput[] = [
  mkFresh(
    "en",
    "general-math",
    "arithmetic",
    "A price is increased by 20% and then reduced by 20%. What is the net percentage change?",
    ["0% (No change)", "4% decrease", "4% increase", "2% decrease"],
    "B",
    "Fresh Pack Math",
    "easy",
    "Successive change $= +20 - 20 + \\frac{(20)(-20)}{100} = -4\\%$, i.e., a **4% decrease**.",
    true
  ),
  mkFresh(
    "en",
    "general-math",
    "arithmetic",
    "A shopkeeper marks an article 40% above cost price and offers a 25% discount. What is his net **profit percentage**?",
    ["5%", "10%", "15%", "12.5%"],
    "A",
    "Fresh Pack Math",
    "medium",
    "Let CP $= 100$. Marked price $= 140$. SP $= 140 \\times 0.75 = 105$. Profit $= 105 - 100 =$ **5%**.",
    true
  ),
  mkFresh(
    "en",
    "general-math",
    "arithmetic",
    "If the ratio of boys to girls in a class is $3 : 5$ and there are 40 students, how many girls are there?",
    ["15", "20", "25", "30"],
    "C",
    "Fresh Pack Math",
    "easy",
    "Total parts $= 3 + 5 = 8$. Girls $= \\frac{5}{8} \\times 40 =$ **25**.",
    true
  ),
  mkFresh(
    "en",
    "general-math",
    "arithmetic",
    "A 40-liter mixture contains milk and water in the ratio $3 : 1$. How many liters of **water** must be added to make the ratio $2 : 1$?",
    ["4 liters", "5 liters", "6 liters", "8 liters"],
    "B",
    "Fresh Pack Math",
    "medium",
    "Milk $= 30\\text{ L}$, Water $= 10\\text{ L}$. For $2:1$, water needed $= 15\\text{ L}$, so add $15 - 10 =$ **5 liters**.",
    true
  ),
  mkFresh(
    "en",
    "general-math",
    "arithmetic",
    "12 workers can build a wall in 18 days. How many days will **16 workers** take to build the same wall at the same rate?",
    ["12 days", "13.5 days", "14 days", "15 days"],
    "B",
    "Fresh Pack Math",
    "easy",
    "Inverse proportion: $12 \\times 18 = 16 \\times d \\implies d = \\frac{216}{16} =$ **13.5 days**.",
    true
  ),
  mkFresh(
    "en",
    "general-math",
    "arithmetic",
    "Two cyclists start from the same point in opposite directions at 14 km/h and 16 km/h. After how long will they be **90 km apart**?",
    ["2 hours", "2.5 hours", "3 hours", "3.5 hours"],
    "C",
    "Fresh Pack Math",
    "easy",
    "Relative speed $= 14 + 16 = 30\\text{ km/h}$. Time $= \\frac{90}{30} =$ **3 hours**.",
    true
  ),
  mkFresh(
    "en",
    "general-math",
    "arithmetic",
    "A student scored 72 marks out of 90 in Math and 84 out of 110 in English. What is his **overall percentage**?",
    ["76%", "78%", "80%", "75%"],
    "B",
    "Fresh Pack Math",
    "easy",
    "Total $= 72 + 84 = 156$ out of $90 + 110 = 200 \\implies \\frac{156}{200} \\times 100 =$ **78%**.",
    true
  ),
  mkFresh(
    "en",
    "general-math",
    "arithmetic",
    "By selling an item for Tk 450, a seller loses 10%. What should the selling price be to gain **20%**?",
    ["Tk 550", "Tk 580", "Tk 600", "Tk 620"],
    "C",
    "Fresh Pack Math",
    "medium",
    "Cost $= \\frac{450}{0.90} = 500$. For 20% gain: $500 \\times 1.20 =$ **Tk 600**.",
    true
  ),
  mkFresh(
    "en",
    "general-math",
    "arithmetic",
    "At what rate of **simple interest** per annum will a sum of money double itself in 8 years?",
    ["10%", "12%", "12.5%", "15%"],
    "C",
    "Fresh Pack Math",
    "easy",
    "Interest $= P \\implies r = \\frac{100}{t} = \\frac{100}{8} =$ **12.5%**.",
    true
  ),
  mkFresh(
    "en",
    "general-math",
    "algebra-geometry",
    "What is the **discriminant** of the quadratic equation $2x^2 - 5x + 3 = 0$?",
    ["1", "4", "7", "25"],
    "A",
    "Fresh Pack Math",
    "medium",
    "Discriminant $D = b^2 - 4ac = (-5)^2 - 4(2)(3) = 25 - 24 =$ **1** (two distinct real roots).",
    true
  ),
  mkFresh(
    "en",
    "general-math",
    "algebra-geometry",
    "Three partners A, B, and C invest Tk 20,000, Tk 30,000, and Tk 50,000 respectively. What is **B's share** of a Tk 40,000 profit?",
    ["Tk 8,000", "Tk 12,000", "Tk 15,000", "Tk 20,000"],
    "B",
    "Fresh Pack Math",
    "easy",
    "Ratio $= 2:3:5$ (total 10 parts). B's share $= \\frac{3}{10} \\times 40,000 =$ **Tk 12,000**.",
    true
  ),
  mkFresh(
    "en",
    "general-math",
    "algebra-geometry",
    "What is the **median** of the data set: `14, 7, 22, 9, 18, 11, 5`?",
    ["9", "11", "14", "18"],
    "B",
    "Fresh Pack Math",
    "easy",
    "Sorted ascending: `5, 7, 9, 11, 14, 18, 22`. The middle (4th) value is **11**."
  ),
  mkFresh(
    "en",
    "general-math",
    "algebra-geometry",
    "A bag holds 4 red and 6 blue marbles. One marble is drawn at random. What is the probability it is **NOT blue**?",
    ["2/5", "3/5", "1/2", "1/4"],
    "A",
    "Fresh Pack Math",
    "easy",
    "Not blue = red $= \\frac{4}{4 + 6} = \\frac{4}{10} =$ **2/5**.",
    true
  ),
  mkFresh(
    "en",
    "general-math",
    "algebra-geometry",
    "If two dice are tossed simultaneously, how many outcomes in the sample space give a **sum of 7**?",
    ["4", "5", "6", "7"],
    "C",
    "Fresh Pack Math",
    "medium",
    "Pairs summing to 7: `(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)` → **6 outcomes**."
  ),
  mkFresh(
    "en",
    "general-math",
    "algebra-geometry",
    "If the perimeter of a square is 36 cm, what is its **area**?",
    ["64 sq cm", "72 sq cm", "81 sq cm", "90 sq cm"],
    "C",
    "Fresh Pack Math",
    "easy",
    "Side $= \\frac{36}{4} = 9\\text{ cm}$. Area $= 9^2 =$ **81 sq cm**.",
    true
  ),
  mkFresh(
    "en",
    "general-math",
    "algebra-geometry",
    "The sum of the interior angles of a regular **hexagon** (6 sides) is:",
    ["540°", "600°", "720°", "900°"],
    "C",
    "Fresh Pack Math",
    "easy",
    "$(n - 2) \\times 180^\\circ = (6 - 2) \\times 180^\\circ =$ **720°**.",
    true
  ),
  mkFresh(
    "en",
    "general-math",
    "algebra-geometry",
    "If the radius of a circle is doubled, by what factor does its **area** increase?",
    ["2 times", "3 times", "4 times", "8 times"],
    "C",
    "Fresh Pack Math",
    "easy",
    "Area $\\propto r^2$. Doubling $r$ multiplies the area by $2^2 =$ **4 times**.",
    true
  ),
  mkFresh(
    "en",
    "general-math",
    "algebra-geometry",
    "How many **diagonals** does a regular pentagon (5 sides) have?",
    ["4", "5", "6", "10"],
    "B",
    "Fresh Pack Math",
    "medium",
    "Formula: $\\frac{n(n-3)}{2} = \\frac{5 \\times 2}{2} =$ **5 diagonals**.",
    true
  ),
  mkFresh(
    "en",
    "general-math",
    "algebra-geometry",
    "In a right-angled triangle, the two legs measure 9 cm and 12 cm. What is the length of the **hypotenuse**?",
    ["14 cm", "15 cm", "16 cm", "18 cm"],
    "B",
    "Fresh Pack Math",
    "easy",
    "$\\sqrt{9^2 + 12^2} = \\sqrt{81 + 144} = \\sqrt{225} =$ **15 cm** (3-4-5 triplet scaled by 3).",
    true
  ),
  mkFresh(
    "en",
    "general-math",
    "arithmetic",
    "A tank is 60% full. Adding 24 liters makes it 80% full. What is the **total capacity** of the tank?",
    ["100 liters", "120 liters", "140 liters", "160 liters"],
    "B",
    "Fresh Pack Math",
    "medium",
    "$80\\% - 60\\% = 20\\% = 24\\text{ L} \\implies 100\\% = 24 \\times 5 =$ **120 liters**.",
    true
  ),
];

export const SEED_FRESH_GK_AND_SCIENCE: SeedQuestionInput[] = [
  // Bangladesh Affairs (8)
  mkFresh(
    "bn",
    "bangladesh-affairs",
    "constitution-economy",
    "বাংলাদেশের সংবিধানে **‘আইনের দৃষ্টিতে সমতা’** কত নম্বর অনুচ্ছেদে বলা হয়েছে?",
    ["অনুচ্ছেদ ২৬", "অনুচ্ছেদ ২৭", "অনুচ্ছেদ ২৮", "অনুচ্ছেদ ৩১"],
    "B",
    "Fresh Pack GK",
    "easy",
    "বাংলাদেশের সংবিধানের **অনুচ্ছেদ ২৭**-এ বলা হয়েছে: ‘সকল নাগরিক আইনের দৃষ্টিতে সমান এবং আইনের সমান আশ্রয় লাভের অধিকারী’।"
  ),
  mkFresh(
    "bn",
    "bangladesh-affairs",
    "constitution-economy",
    "বাংলাদেশ সংবিধান কার্যকর হয় কোন তারিখে?",
    ["৪ নভেম্বর ১৯৭২", "১৬ ডিসেম্বর ১৯৭২", "২৬ মার্চ ১৯৭৩", "১০ জানুয়ারি ১৯৭২"],
    "B",
    "Fresh Pack GK",
    "easy",
    "সংবিধান গৃহীত হয় ৪ নভেম্বর ১৯৭২ এবং **কার্যকর হয় ১৬ ডিসেম্বর ১৯৭২**।"
  ),
  mkFresh(
    "bn",
    "bangladesh-affairs",
    "liberation-war",
    "বাংলাদেশের মুক্তিযুদ্ধে মোট কয়টি সেক্টর ছিল?",
    ["৯টি", "১০টি", "১১টি", "১২টি"],
    "C",
    "Fresh Pack GK",
    "easy",
    "১৯৭১ সালের মহান মুক্তিযুদ্ধে বাংলাদেশকে **১১টি** সেক্টরে ভাগ করা হয়েছিল (১০ নম্বর ছিল নৌ সেক্টর)।"
  ),
  mkFresh(
    "bn",
    "bangladesh-affairs",
    "constitution-economy",
    "বাংলাদেশের বৃহত্তম স্থলবন্দর কোনটি?",
    ["হিলি", "বেনাপোল", "সোনামসজিদ", "আখাউড়া"],
    "B",
    "Fresh Pack GK",
    "easy",
    "যশোর জেলার **বেনাপোল** বাংলাদেশের বৃহত্তম ও ব্যস্ততম স্থলবন্দর।"
  ),
  mkFresh(
    "bn",
    "bangladesh-affairs",
    "constitution-economy",
    "বাংলাদেশের একমাত্র প্রবাল দ্বীপ কোনটি?",
    ["মহেশখালী", "সেন্টমার্টিন", "কুতুবদিয়া", "সন্দ্বীপ"],
    "B",
    "Fresh Pack GK",
    "easy",
    "**সেন্টমার্টিন (নারিকেল জিঞ্জিরা)** বাংলাদেশের একমাত্র প্রবাল দ্বীপ; একমাত্র পাহাড়ি দ্বীপ মহেশখালী।"
  ),
  mkFresh(
    "bn",
    "bangladesh-affairs",
    "constitution-economy",
    "বাংলাদেশ ব্যাংক কবে প্রতিষ্ঠিত হয়?",
    ["২৬ মার্চ ১৯৭১", "১৬ ডিসেম্বর ১৯৭১", "১ জানুয়ারি ১৯৭২", "৩১ মার্চ ১৯৭২"],
    "B",
    "Fresh Pack GK",
    "medium",
    "বাংলাদেশ ব্যাংক অর্ডার ১৯৭২ অনুযায়ী এর প্রতিষ্ঠা কার্যকর ধরা হয় **১৬ ডিসেম্বর ১৯৭১**।"
  ),
  mkFresh(
    "bn",
    "bangladesh-affairs",
    "constitution-economy",
    "কর্কটক্রান্তি রেখা বাংলাদেশের কোন জেলার ওপর দিয়ে অতিক্রম করেছে?",
    ["ঢাকা ও কুমিল্লা", "সিলেট ও ময়মনসিংহ", "রংপুর ও দিনাজপুর", "বরিশাল ও ভোলা"],
    "A",
    "Fresh Pack GK",
    "medium",
    "কর্কটক্রান্তি রেখা ($23.5^\\circ$ উত্তর) বাংলাদেশের মধ্যভাগ দিয়ে (যেমন **ঢাকা, কুমিল্লা, ফরিদপুর, চুয়াডাঙ্গা, মুন্সিগঞ্জ**) অতিক্রম করেছে।"
  ),
  mkFresh(
    "bn",
    "bangladesh-affairs",
    "constitution-economy",
    "বাংলাদেশের জাতীয় সংসদ ভবনের স্থপতি কে?",
    ["এফ আর খান", "লুই আই কান", "মাজহারুল ইসলাম", "নভেরা আহমেদ"],
    "B",
    "Fresh Pack GK",
    "easy",
    "জাতীয় সংসদ ভবনের স্থপতি মার্কিন স্থপতি **লুই আই কান**।"
  ),

  // International Affairs (7)
  mkFresh(
    "en",
    "international-affairs",
    "global-orgs",
    "Where is the headquarters of the **International Monetary Fund (IMF)** located?",
    ["Geneva, Switzerland", "Washington, D.C., USA", "New York, USA", "Paris, France"],
    "B",
    "Fresh Pack GK",
    "easy",
    "Both the **IMF** and the **World Bank** are headquartered in **Washington, D.C., USA**."
  ),
  mkFresh(
    "en",
    "international-affairs",
    "global-orgs",
    "How many **permanent members** (with veto power) sit on the UN Security Council?",
    ["3", "5", "7", "10"],
    "B",
    "Fresh Pack GK",
    "easy",
    "The UNSC has **5 permanent members (P5)**: China, France, Russia, the UK, and the USA (plus 10 rotating non-permanent members)."
  ),
  mkFresh(
    "en",
    "international-affairs",
    "global-orgs",
    "Which organization awards the **Nobel Peace Prize**?",
    [
      "Swedish Academy",
      "Norwegian Nobel Committee",
      "United Nations Secretariat",
      "Royal Swedish Academy of Sciences",
    ],
    "B",
    "Fresh Pack GK",
    "medium",
    "All Nobel Prizes are awarded in Stockholm, Sweden, **except** the Peace Prize, awarded in Oslo by the **Norwegian Nobel Committee**."
  ),
  mkFresh(
    "en",
    "international-affairs",
    "global-orgs",
    "The **International Court of Justice (ICJ)** is located in which city?",
    ["Geneva", "The Hague", "Vienna", "New York"],
    "B",
    "Fresh Pack GK",
    "easy",
    "The ICJ sits at the Peace Palace in **The Hague, Netherlands**."
  ),
  mkFresh(
    "en",
    "international-affairs",
    "global-orgs",
    "Which **canal** links the Atlantic Ocean directly to the Pacific Ocean?",
    ["Suez Canal", "Panama Canal", "Kiel Canal", "Corinth Canal"],
    "B",
    "Fresh Pack GK",
    "easy",
    "The **Panama Canal** cuts across the Isthmus of Panama to connect the **Atlantic and Pacific** Oceans."
  ),
  mkFresh(
    "en",
    "international-affairs",
    "global-orgs",
    "Which city serves as the capital of **Switzerland** (federal city)?",
    ["Zurich", "Geneva", "Bern", "Basel"],
    "C",
    "Fresh Pack GK",
    "medium",
    "**Bern** is the federal capital of Switzerland (Zurich is the largest city, Geneva hosts many UN bodies)."
  ),
  mkFresh(
    "en",
    "international-affairs",
    "global-orgs",
    "The **Kyoto Protocol** (1997) primarily focuses on reducing what?",
    [
      "Cross-border nuclear weapons",
      "Greenhouse gas emissions",
      "Maritime piracy",
      "Digital trade tariffs",
    ],
    "B",
    "Fresh Pack GK",
    "easy",
    "The **Kyoto Protocol** is an international treaty aimed at curbing **greenhouse gas emissions**."
  ),

  // Everyday Science (10)
  mkFresh(
    "en",
    "general-science",
    "physics-bio-chem",
    "What is the SI unit of **frequency**?",
    ["Newton", "Hertz", "Pascal", "Joule"],
    "B",
    "Fresh Pack Science",
    "easy",
    "Frequency (cycles per second) is measured in **Hertz (Hz)**."
  ),
  mkFresh(
    "en",
    "general-science",
    "physics-bio-chem",
    "Which gas makes up approximately **78%** of Earth's atmosphere?",
    ["Oxygen", "Nitrogen", "Carbon dioxide", "Argon"],
    "B",
    "Fresh Pack Science",
    "easy",
    "Dry air contains about **78% Nitrogen** and 21% Oxygen."
  ),
  mkFresh(
    "en",
    "general-science",
    "physics-bio-chem",
    "Which vitamin is primarily produced by human skin upon exposure to **sunlight**?",
    ["Vitamin A", "Vitamin C", "Vitamin D", "Vitamin K"],
    "C",
    "Fresh Pack Science",
    "easy",
    "UV-B rays trigger synthesis of **Vitamin D** in the skin."
  ),
  mkFresh(
    "en",
    "general-science",
    "physics-bio-chem",
    "What is the chemical formula of **baking soda** (sodium bicarbonate)?",
    ["NaCl", "NaHCO3", "Na2CO3", "NaOH"],
    "B",
    "Fresh Pack Science",
    "easy",
    "Baking soda is sodium bicarbonate: **`NaHCO3`** (`Na2CO3` is washing soda)."
  ),
  mkFresh(
    "en",
    "general-science",
    "physics-bio-chem",
    "Which organelle is known as the **powerhouse of the cell**?",
    ["Ribosome", "Mitochondria", "Golgi body", "Lysosome"],
    "B",
    "Fresh Pack Science",
    "easy",
    "**Mitochondria** generate most of the cell's ATP energy."
  ),
  mkFresh(
    "en",
    "general-science",
    "physics-bio-chem",
    "What is the **pH value** of pure neutral water at 25°C?",
    ["0", "5", "7", "14"],
    "C",
    "Fresh Pack Science",
    "easy",
    "Pure neutral water has a **pH of 7** (below 7 is acidic, above 7 is basic/alkaline)."
  ),
  mkFresh(
    "en",
    "general-science",
    "physics-bio-chem",
    "Which is the **hardest naturally occurring substance** on Earth?",
    ["Quartz", "Diamond", "Corundum", "Graphite"],
    "B",
    "Fresh Pack Science",
    "easy",
    "**Diamond** (pure carbon in tetrahedral lattice) ranks 10 on the Mohs hardness scale."
  ),
  mkFresh(
    "en",
    "general-science",
    "physics-bio-chem",
    "At what temperature are the **Celsius and Fahrenheit** scales equal?",
    ["0°", "-32°", "-40°", "32°"],
    "C",
    "Fresh Pack Science",
    "medium",
    "Solving $C = \\frac{5}{9}(C \\cdot \\frac{9}{5} + 32)$ gives **$C = F = -40^\\circ$**.",
    true
  ),
  mkFresh(
    "en",
    "general-science",
    "physics-bio-chem",
    "In which layer of Earth's atmosphere is the protective **ozone layer** primarily located?",
    ["Troposphere", "Stratosphere", "Mesosphere", "Thermosphere"],
    "B",
    "Fresh Pack Science",
    "medium",
    "Most atmospheric ozone sits in the **Stratosphere**, absorbing harmful ultraviolet (UV) radiation."
  ),
  mkFresh(
    "en",
    "general-science",
    "physics-bio-chem",
    "Which gas do green plants absorb from the air during **photosynthesis**?",
    ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
    "C",
    "Fresh Pack Science",
    "easy",
    "During photosynthesis, plants absorb **Carbon dioxide ($\\text{CO}_2$)** and release Oxygen ($\\text{O}_2$)."
  ),
];

export const SEED_FRESH_MENTAL_ABILITY: SeedQuestionInput[] = [
  mkFresh(
    "en",
    "mental-ability",
    "logical-series",
    "Find the next number in the series: **2, 6, 12, 20, 30, ?**",
    ["36", "40", "42", "44"],
    "C",
    "Fresh Pack IQ",
    "easy",
    "Differences increase by 2 (`+4, +6, +8, +10, +12`): $30 + 12 =$ **42** ($n(n+1)$).",
    true
  ),
  mkFresh(
    "en",
    "mental-ability",
    "logical-series",
    "Find the missing number: **3, 9, 27, 81, ?**",
    ["162", "216", "243", "324"],
    "C",
    "Fresh Pack IQ",
    "easy",
    "Each term is multiplied by 3: $81 \\times 3 =$ **243** ($3^5$).",
    true
  ),
  mkFresh(
    "en",
    "mental-ability",
    "logical-series",
    "If **CAT = 24** and **DOG = 26**, then **BAT = ?** (using A=1, B=2, ..., Z=26)",
    ["21", "22", "23", "25"],
    "C",
    "Fresh Pack IQ",
    "easy",
    "B=2, A=1, T=20 → $2 + 1 + 20 =$ **23**."
  ),
  mkFresh(
    "en",
    "mental-ability",
    "logical-series",
    "What is the **angle** between the hour and minute hands of a clock at **3:30**?",
    ["60°", "75°", "80°", "90°"],
    "B",
    "Fresh Pack IQ",
    "medium",
    "Formula: $|30H - 5.5M| = |30(3) - 5.5(30)| = |90 - 165| =$ **75°**.",
    true
  ),
  mkFresh(
    "en",
    "mental-ability",
    "logical-series",
    "A man walks **4 km North**, then turns right and walks **3 km East**. How far is he from his starting point?",
    ["5 km", "6 km", "7 km", "8 km"],
    "A",
    "Fresh Pack IQ",
    "easy",
    "By Pythagoras theorem: $\\sqrt{4^2 + 3^2} = \\sqrt{25} =$ **5 km**.",
    true
  ),
  mkFresh(
    "en",
    "mental-ability",
    "logical-series",
    "If today is **Wednesday**, what day of the week will it be after **64 days**?",
    ["Wednesday", "Thursday", "Friday", "Saturday"],
    "B",
    "Fresh Pack IQ",
    "easy",
    "$64 \\bmod 7 = 1$. One day after Wednesday is **Thursday**."
  ),
  mkFresh(
    "en",
    "mental-ability",
    "logical-series",
    "Find the **odd one out**: Square, Rectangle, Triangle, Circle",
    ["Square", "Rectangle", "Triangle", "Circle"],
    "D",
    "Fresh Pack IQ",
    "easy",
    "Square, Rectangle, and Triangle are **polygons** made of straight line segments; **Circle** is curved."
  ),
  mkFresh(
    "en",
    "mental-ability",
    "logical-series",
    "**Book : Reading :: Fork : ?**",
    ["Cooking", "Eating", "Washing", "Drawing"],
    "B",
    "Fresh Pack IQ",
    "easy",
    "A book is used for reading; a fork is used for **eating**."
  ),
  mkFresh(
    "en",
    "mental-ability",
    "logical-series",
    "Pointing to a photograph, Arif says, *\"She is the daughter of my father's only son.\"* How is the girl related to Arif?",
    ["Sister", "Niece", "Daughter", "Cousin"],
    "C",
    "Fresh Pack IQ",
    "medium",
    "‘My father's only son’ refers to Arif himself. So the girl is Arif's **Daughter**."
  ),
  mkFresh(
    "en",
    "mental-ability",
    "logical-series",
    "If **CLOCK** is coded as **DMPDL**, how is **WATCH** coded using the same rule?",
    ["XBUDI", "XZSBG", "XBVDI", "WBUCI"],
    "A",
    "Fresh Pack IQ",
    "easy",
    "Each letter shifts forward by `+1`: W→X, A→B, T→U, C→D, H→I → **`XBUDI`**."
  ),
  mkFresh(
    "en",
    "mental-ability",
    "logical-series",
    "In a row of 25 students, Nadia is **9th from the left**. What is her position from the **right**?",
    ["15th", "16th", "17th", "18th"],
    "C",
    "Fresh Pack IQ",
    "easy",
    "Position from right $= (25 - 9) + 1 =$ **17th**."
  ),
  mkFresh(
    "en",
    "mental-ability",
    "logical-series",
    "Find the next letter in the pattern: **A, C, F, J, O, ?**",
    ["S", "T", "U", "V"],
    "C",
    "Fresh Pack IQ",
    "medium",
    "Gaps increase (`+2, +3, +4, +5, +6`): O(15) + 6 = 21 → **U**."
  ),
  mkFresh(
    "en",
    "mental-ability",
    "logical-series",
    "How many times in **24 hours** do the hands of a clock coincide (overlap completely)?",
    ["11", "22", "24", "12"],
    "B",
    "Fresh Pack IQ",
    "medium",
    "Clock hands coincide 11 times every 12 hours, so **22 times** in 24 hours."
  ),
  mkFresh(
    "en",
    "mental-ability",
    "logical-series",
    "If **1st January 2025** was a Wednesday, what day was **1st January 2026**?",
    ["Wednesday", "Thursday", "Friday", "Saturday"],
    "B",
    "Fresh Pack IQ",
    "easy",
    "2025 is a non-leap year (365 days = $52 \\times 7 + 1$). Moving +1 day from Wednesday gives **Thursday**."
  ),
  mkFresh(
    "en",
    "mental-ability",
    "logical-series",
    "If all **roses** are flowers and some **flowers** fade quickly, which statement MUST be true?",
    [
      "All roses fade quickly",
      "Some roses definitely fade quickly",
      "All roses belong to the group of flowers",
      "No flowers last long",
    ],
    "C",
    "Fresh Pack IQ",
    "medium",
    "From premise 1 alone, **all roses belong to the group of flowers**. Whether any rose is among the ‘some flowers’ that fade quickly is not guaranteed."
  ),
];

export const SEED_QUESTIONS_FRESH_NONDEPT: SeedQuestionInput[] = [
  ...SEED_FRESH_BANGLA,
  ...SEED_FRESH_ENGLISH,
  ...SEED_FRESH_MATH,
  ...SEED_FRESH_GK_AND_SCIENCE,
  ...SEED_FRESH_MENTAL_ABILITY,
];
