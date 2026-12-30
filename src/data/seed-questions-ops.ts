import type { SeedQuestionInput } from "./seed-questions-it-book";

/**
 * Researched Track B (Computer Operator Gr-11/13, Steno-Typist Gr-14,
 * Office Assistant cum Computer Typist Gr-16) MS Office & Practical ICT questions.
 */
export const SEED_QUESTIONS_OPS: SeedQuestionInput[] = [
  {
    language: "mixed",
    sourceCategory: "custom",
    examPattern: "computer_operator",
    stem: {
      markdown: "MS Word-এ কোনো ডকুমেন্টের একটি নির্দিষ্ট শব্দ খুঁজে বের করে অন্য শব্দ দিয়ে প্রতিস্থাপন (Find and Replace) করার শর্টকাট কী কোনটি?",
    },
    options: [
      { key: "A", markdown: "`Ctrl + F`" },
      { key: "B", markdown: "`Ctrl + H`" },
      { key: "C", markdown: "`Ctrl + R`" },
      { key: "D", markdown: "`Ctrl + G`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- `Ctrl + F`: Find\n- **`Ctrl + H`**: Find & Replace\n- `Ctrl + G`: Go To\n- `Ctrl + R`: Align Right",
    },
    subjectSlug: "ms-office-ict",
    topicSlugs: ["ms-word"],
    applicableTracks: ["computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "Ministry", post: "Computer Operator (Gr-13)", year: 2024, raw: "Computer Operator Pattern" }],
  },
  {
    language: "mixed",
    sourceCategory: "custom",
    examPattern: "computer_operator",
    stem: {
      markdown: "MS Word-এ নতুন Page Break যুক্ত করার কীবোর্ড শর্টকাট কোনটি?",
    },
    options: [
      { key: "A", markdown: "`Shift + Enter`" },
      { key: "B", markdown: "`Ctrl + Enter`" },
      { key: "C", markdown: "`Alt + Enter`" },
      { key: "D", markdown: "`Ctrl + Shift + Enter`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "`Ctrl + Enter` একটি নতুন **Page Break** তৈরি করে। (`Shift + Enter` = Line Break, `Ctrl + Shift + Enter` = Column Break)।",
    },
    subjectSlug: "ms-office-ict",
    topicSlugs: ["ms-word"],
    applicableTracks: ["computer-ops-11-16"],
    difficulty: "easy",
    examTags: [{ org: "Directorate", post: "Office Assistant cum Typist", year: 2024, raw: "Mudrakhorik Pattern" }],
  },
  {
    language: "mixed",
    sourceCategory: "custom",
    examPattern: "computer_operator",
    stem: {
      markdown: "MS Excel-এ যেকোনো Formula শুরু করতে কোন চিহ্নটি অবশ্যই দিতে হয়?",
    },
    options: [
      { key: "A", markdown: "`$`" },
      { key: "B", markdown: "`@`" },
      { key: "C", markdown: "`=`" },
      { key: "D", markdown: "`#`" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "MS Excel-এর সকল ফর্মুলা (যেমন `=SUM(A1:A10)`, `=AVERAGE(B1:B5)`) অবশ্যই সমান চিহ্ন (`=`) দিয়ে শুরু করতে হয়।",
    },
    subjectSlug: "ms-office-ict",
    topicSlugs: ["ms-excel"],
    applicableTracks: ["computer-ops-11-16", "general-9-11", "technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "CIID / Forest Dept", post: "Computer Operator", year: 2024, raw: "Standard Aptitude Pattern" }],
  },
  {
    language: "en",
    sourceCategory: "custom",
    examPattern: "computer_operator",
    stem: {
      markdown: "In MS Excel, which cell reference is an **Absolute Reference** (neither column nor row changes when copied)?",
    },
    options: [
      { key: "A", markdown: "`A1`" },
      { key: "B", markdown: "`$A1`" },
      { key: "C", markdown: "`A$1`" },
      { key: "D", markdown: "`$A$1`" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "`$` locks a row or column. **`$A$1`** locks both column `A` and row `1` (press `F4` in Excel to toggle reference modes).",
    },
    subjectSlug: "ms-office-ict",
    topicSlugs: ["ms-excel"],
    applicableTracks: ["computer-ops-11-16", "technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BCC", post: "Standard Aptitude Test", year: 2024, raw: "BCC Aptitude Pattern" }],
  },
  {
    language: "mixed",
    sourceCategory: "custom",
    examPattern: "computer_operator",
    stem: {
      markdown: "MS PowerPoint-এ **বর্তমান স্লাইড (Current Slide)** থেকে Slide Show শুরু করার শর্টকাট কোনটি?",
    },
    options: [
      { key: "A", markdown: "`F5`" },
      { key: "B", markdown: "`Shift + F5`" },
      { key: "C", markdown: "`Ctrl + F5`" },
      { key: "D", markdown: "`Alt + F5`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- `F5`: প্রথম স্লাইড থেকে Slide Show শুরু করে।\n- **`Shift + F5`**: বর্তমান (Current) স্লাইড থেকে Slide Show শুরু করে।",
    },
    subjectSlug: "ms-office-ict",
    topicSlugs: ["ms-powerpoint"],
    applicableTracks: ["computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "Ministry", post: "Steno-Typist cum CO", year: 2023, raw: "Steno-Typist Pattern" }],
  },
  {
    language: "mixed",
    sourceCategory: "custom",
    examPattern: "computer_operator",
    stem: {
      markdown: "ই-মেইল পাঠানোর ক্ষেত্রে প্রাপকদের ঠিকানা গোপন রেখে কপি পাঠাতে কোন ফিল্ডটি ব্যবহৃত হয়?",
    },
    options: [
      { key: "A", markdown: "To" },
      { key: "B", markdown: "CC" },
      { key: "C", markdown: "BCC" },
      { key: "D", markdown: "Subject" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**BCC (Blind Carbon Copy)** ফিল্ডে থাকা ই-মেইল ঠিকানাগুলো অন্যান্য প্রাপকরা দেখতে পান না। অপরদিকে **CC (Carbon Copy)** সবার কাছে দৃশ্যমান থাকে।",
    },
    subjectSlug: "ms-office-ict",
    topicSlugs: ["windows-email"],
    applicableTracks: ["computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "DSCC / Forest Dept", post: "Office Assistant", year: 2024, raw: "Govt Typist Pattern" }],
  },
  {
    language: "mixed",
    sourceCategory: "custom",
    examPattern: "computer_operator",
    stem: {
      markdown: "Windows-এ সরাসরি **Task Manager** চালু করার শর্টকাট কী কোনটি?",
    },
    options: [
      { key: "A", markdown: "`Ctrl + Shift + Esc`" },
      { key: "B", markdown: "`Ctrl + Alt + Tab`" },
      { key: "C", markdown: "`Win + L`" },
      { key: "D", markdown: "`Alt + F4`" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**`Ctrl + Shift + Esc`** সরাসরি Task Manager খোলে। (`Win + L` স্ক্রিন লক করে, `Alt + F4` সক্রিয় উইন্ডো বন্ধ করে)।",
    },
    subjectSlug: "ms-office-ict",
    topicSlugs: ["windows-email"],
    applicableTracks: ["computer-ops-11-16", "technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "NBR / CIID", post: "Computer Operator", year: 2023, raw: "Computer Operator Pattern" }],
  },
  {
    language: "mixed",
    sourceCategory: "custom",
    examPattern: "computer_operator",
    stem: {
      markdown: "সরকারি প্রতিষ্ঠানের কম্পিউটার পার্সোনেল নিয়োগ বিধিমালা, ২০১৯ অনুযায়ী **কম্পিউটার অপারেটর (গ্রেড-১৩)** পদের বাংলা ও ইংরেজি মুদ্রাক্ষরের ন্যূনতম গতি প্রতি মিনিটে কত শব্দ?",
    },
    options: [
      { key: "A", markdown: "বাংলা ২০ ও ইংরেজি ২০ শব্দ" },
      { key: "B", markdown: "বাংলা ২৫ ও ইংরেজি ৩০ শব্দ" },
      { key: "C", markdown: "বাংলা ৪৫ ও ইংরেজি ৭০ শব্দ" },
      { key: "D", markdown: "বাংলা ৫০ ও ইংরেজি ৮০ শব্দ" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **কম্পিউটার অপারেটর (গ্রেড-১৩):** বাংলা **২৫** ও ইংরেজি **৩০** শব্দ/মিনিট + Standard Aptitude Test।\n- **অফিস সহকারী কাম কম্পিউটার মুদ্রাক্ষরিক (গ্রেড-১৬):** বাংলা ২০ ও ইংরেজি ২০ শব্দ/মিনিট।\n- **সাঁটমুদ্রাক্ষরিক (গ্রেড-১৪):** শর্টহ্যান্ড বাংলা ৪৫/ইংরেজি ৭০, টাইপিং বাংলা ২৫/ইংরেজি ৩০।",
    },
    subjectSlug: "ms-office-ict",
    topicSlugs: ["windows-email"],
    applicableTracks: ["computer-ops-11-16"],
    difficulty: "easy",
    examTags: [{ org: "MOPA", post: "Computer Personnel Rules", year: 2019, raw: "2019 Rules Reference" }],
  },
  {
    language: "en",
    sourceCategory: "custom",
    examPattern: "computer_operator",
    stem: {
      markdown: "In MS Excel, what error appears when a formula attempts to divide a number by zero or an empty cell?",
    },
    options: [
      { key: "A", markdown: "`#NAME?`" },
      { key: "B", markdown: "`#VALUE!`" },
      { key: "C", markdown: "`#DIV/0!`" },
      { key: "D", markdown: "`#REF!`" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "- **`#DIV/0!`**: Division by zero.\n- `#NAME?`: Unrecognized function name.\n- `#REF!`: Invalid deleted cell reference.\n- `#VALUE!`: Wrong data type in formula.",
    },
    subjectSlug: "ms-office-ict",
    topicSlugs: ["ms-excel"],
    applicableTracks: ["computer-ops-11-16", "technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BCC", post: "Data Entry / CO", year: 2023, raw: "BCC Practical Pattern" }],
  },
  {
    language: "mixed",
    sourceCategory: "custom",
    examPattern: "computer_operator",
    stem: {
      markdown: "বাংলাদেশের সরকারি অফিসে বাংলা টাইপিংয়ের জন্য প্রচলিত **বিজয় (Bijoy Classic)** ফন্টের সবচেয়ে পরিচিত নাম কোনটি?",
    },
    options: [
      { key: "A", markdown: "SolaimanLipi" },
      { key: "B", markdown: "SutonnyMJ" },
      { key: "C", markdown: "Nikosh" },
      { key: "D", markdown: "Kalpurush" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**SutonnyMJ** হলো Bijoy Classic (ANSI) লেআউটের বহুল ব্যবহৃত ফন্ট। অন্যদিকে **Nikosh**, **SolaimanLipi**, ও **Kalpurush** হলো Unicode বাংলা ফন্ট।",
    },
    subjectSlug: "ms-office-ict",
    topicSlugs: ["ms-word"],
    applicableTracks: ["computer-ops-11-16"],
    difficulty: "easy",
    examTags: [{ org: "Ministry", post: "Computer Operator / Typist", year: 2024, raw: "Govt Practical Pattern" }],
  },
  {
    language: "en",
    sourceCategory: "custom",
    examPattern: "others",
    stem: {
      markdown: "What does **BIOS** stand for in computer systems?",
    },
    options: [
      { key: "A", markdown: "Binary Input Output System" },
      { key: "B", markdown: "Basic Input Output System" },
      { key: "C", markdown: "Built-In Operating Software" },
      { key: "D", markdown: "Basic Integrated Operating Service" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**BIOS (Basic Input Output System)** is firmware stored on the motherboard ROM/Flash chip that performs POST (Power-On Self-Test) and boots the OS.",
    },
    subjectSlug: "acronyms-it",
    topicSlugs: ["common-acronyms"],
    applicableTracks: ["computer-ops-11-16", "general-9-11", "technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "Non-Cadre", year: 2023, raw: "BPSC Pattern" }],
  },
  {
    language: "en",
    sourceCategory: "custom",
    examPattern: "others",
    stem: {
      markdown: "What is the full form of **DHCP** in computer networking?",
    },
    options: [
      { key: "A", markdown: "Dynamic Host Configuration Protocol" },
      { key: "B", markdown: "Data Host Control Program" },
      { key: "C", markdown: "Distributed Hypertext Control Protocol" },
      { key: "D", markdown: "Dynamic Hardware Communication Port" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**DHCP (Dynamic Host Configuration Protocol)** automatically assigns IP addresses, subnet masks, default gateways, and DNS servers to devices joining a network.",
    },
    subjectSlug: "acronyms-it",
    topicSlugs: ["common-acronyms"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [{ org: "Combined Bank", post: "Officer (IT)", year: 2023, raw: "Bank IT Pattern" }],
  },
];
