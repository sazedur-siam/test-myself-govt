import type { SeedQuestionInput } from "./seed-questions-it-book";

/**
 * 50th BCS (General) Prelim 2026 + 47th–40th BCS ICT Highlights + Researched BPSC AP Questions
 * 32 verified & researched MCQs across Track A, Track B, and Track C (Strict Grade 9–11).
 */
export const SEED_QUESTIONS_BCS_PRELIM_2026: SeedQuestionInput[] = [
  // ======================== 50th BCS (General) Preliminary Exam: 2026 ========================
  {
    language: "bn",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "স্মার্টফোনে **GPS** ব্যবহারের জন্য নিচের কোনটি অপরিহার্য?",
    },
    options: [
      { key: "A", markdown: "DHCP" },
      { key: "B", markdown: "Accelerometer" },
      { key: "C", markdown: "Gyroscope" },
      { key: "D", markdown: "Satellite Signal" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "**GPS (Global Positioning System)** অবস্থান নির্ণয়ের জন্য কক্ষপথের **স্যাটেলাইট সিগন্যাল (Satellite Signal)** গ্রহণ করে। Accelerometer/Gyroscope শুধু গতি ও দিকনির্দেশনায় সহায়তা করে।",
    },
    subjectSlug: "computer-fundamentals",
    topicSlugs: ["hardware-memory"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "50th BCS Preliminary", year: 2026, raw: "50th BCS Prelim 2026" }],
    bookSource: { bookTitle: "", chapter: "BCS Preliminary ICT", section: "50th BCS 2026" },
  },
  {
    language: "bn",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "মোবাইল অপারেটর কোন অ্যালগরিদম/পদ্ধতি ব্যবহার করে গ্রাহকের **লোকেশন ট্র্যাক** করে?",
    },
    options: [
      { key: "A", markdown: "Shortest Path" },
      { key: "B", markdown: "Triangulation" },
      { key: "C", markdown: "Nearest-neighbour" },
      { key: "D", markdown: "Encryption" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "মোবাইল অপারেটর একাধিক **সেল টাওয়ারের** সিগন্যাল শক্তি ও সময়-পার্থক্য ব্যবহার করে **Triangulation (ত্রিকোণমিতিক অবস্থান নির্ণয়)** পদ্ধতিতে ব্যবহারকারীর অবস্থান শনাক্ত করে।",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["protocols-routing"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "medium",
    examTags: [{ org: "BPSC", post: "50th BCS Preliminary", year: 2026, raw: "50th BCS Prelim 2026" }],
    bookSource: { bookTitle: "", chapter: "BCS Preliminary ICT", section: "50th BCS 2026" },
  },
  {
    language: "bn",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "**`0x1234`** হেক্সাডেসিমেল সংখ্যার সঠিক **বাইনারি রূপ** কোনটি?",
    },
    options: [
      { key: "A", markdown: "`001010011100`" },
      { key: "B", markdown: "`0010010010100`" },
      { key: "C", markdown: "`1110101111001011`" },
      { key: "D", markdown: "`0001001000110100`" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "প্রতিটি হেক্স অঙ্ককে ৪-বিট বাইনারিতে রূপান্তর করলে: `1 = 0001`, `2 = 0010`, `3 = 0011`, `4 = 0100` → **`0001001000110100`**।",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["number-systems"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "50th BCS Preliminary", year: 2026, raw: "50th BCS Prelim 2026" }],
    bookSource: { bookTitle: "", chapter: "BCS Preliminary ICT", section: "50th BCS 2026" },
  },
  {
    language: "bn",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "**ক্লাউড কম্পিউটিং** প্রধানত কোন পরিষেবা প্রদান করে?",
    },
    options: [
      { key: "A", markdown: "শুধুমাত্র লোকাল স্টোরেজ" },
      { key: "B", markdown: "ভার্চুয়াল কম্পিউটিং রিসোর্স" },
      { key: "C", markdown: "শুধুমাত্র মাত্রাবৃত্ত স্টোরেজ" },
      { key: "D", markdown: "উপরের সবগুলো" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "ক্লাউড কম্পিউটিং ইন্টারনেটের মাধ্যমে অন-ডিমান্ড **ভার্চুয়াল কম্পিউটিং রিসোর্স** (সার্ভার, স্টোরেজ, নেটওয়ার্ক, সফটওয়্যার) প্রদান করে।",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "50th BCS Preliminary", year: 2026, raw: "50th BCS Prelim 2026" }],
    bookSource: { bookTitle: "", chapter: "BCS Preliminary ICT", section: "50th BCS 2026" },
  },
  {
    language: "bn",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "**OCR** প্রযুক্তি কী রূপান্তরের জন্য ব্যবহৃত হয়?",
    },
    options: [
      { key: "A", markdown: "অডিও হতে টেক্সট" },
      { key: "B", markdown: "ইমেজ হতে টেক্সট" },
      { key: "C", markdown: "ভিডিও হতে টেক্সট" },
      { key: "D", markdown: "বাইনারি হতে ডেসিমেল" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**OCR (Optical Character Recognition)** স্ক্যান করা **ইমেজ বা ডকুমেন্টের ছবি থেকে সম্পাদনাযোগ্য টেক্সট** বের করে।",
    },
    subjectSlug: "computer-fundamentals",
    topicSlugs: ["hardware-memory"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "50th BCS Preliminary", year: 2026, raw: "50th BCS Prelim 2026" }],
    bookSource: { bookTitle: "", chapter: "BCS Preliminary ICT", section: "50th BCS 2026" },
  },
  {
    language: "bn",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "একটি **৪-বিট বাইনারি সিস্টেমে শূন্য (`0000`)**-এর **`2's complement`**-এর ডেসিমেল মান কত হবে?",
    },
    options: [
      { key: "A", markdown: "1" },
      { key: "B", markdown: "0" },
      { key: "C", markdown: "2" },
      { key: "D", markdown: "কোনোটিই নয়" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "`0000` → `1's complement = 1111` → `+ 1 = (1)0000`। ৪-বিটে ক্যারি বাদ দিলে মান থাকে **`0000 = 0`** (2's complement-এ শূন্যের একটিই উপস্থাপনা)।",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["number-systems"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "medium",
    examTags: [{ org: "BPSC", post: "50th BCS Preliminary", year: 2026, raw: "50th BCS Prelim 2026" }],
    bookSource: { bookTitle: "", chapter: "BCS Preliminary ICT", section: "50th BCS 2026" },
  },
  {
    language: "bn",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "**TCP (Transmission Control Protocol)** OSI রেফারেন্স মডেলের কোন লেয়ারের প্রোটোকল?",
    },
    options: [
      { key: "A", markdown: "অ্যাপ্লিকেশন লেয়ার" },
      { key: "B", markdown: "নেটওয়ার্ক লেয়ার" },
      { key: "C", markdown: "ট্রান্সপোর্ট লেয়ার" },
      { key: "D", markdown: "ডেটালিংক লেয়ার" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**TCP** ও **UDP** হলো OSI মডেলের **ট্রান্সপোর্ট লেয়ার (Layer 4)** প্রোটোকল।",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["osi-tcpip"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "50th BCS Preliminary", year: 2026, raw: "50th BCS Prelim 2026" }],
    bookSource: { bookTitle: "", chapter: "BCS Preliminary ICT", section: "50th BCS 2026" },
  },
  {
    language: "bn",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "**`HTTPS`**-এর **`S`** কোন বৈশিষ্ট্যটিকে নির্দেশ করে?",
    },
    options: [
      { key: "A", markdown: "Security" },
      { key: "B", markdown: "Standardization" },
      { key: "C", markdown: "Software" },
      { key: "D", markdown: "Sense" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**HTTPS (Hypertext Transfer Protocol Secure)**-এ `S` মানে **Secure / Security**, যা TLS এনক্রিপশনের মাধ্যমে ডেটা সুরক্ষিত করে।",
    },
    subjectSlug: "web-technology",
    topicSlugs: ["http-frontend-backend"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "50th BCS Preliminary", year: 2026, raw: "50th BCS Prelim 2026" }],
    bookSource: { bookTitle: "", chapter: "BCS Preliminary ICT", section: "50th BCS 2026" },
  },
  {
    language: "bn",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "**`GHz` (Gigahertz)** কিসের একক?",
    },
    options: [
      { key: "A", markdown: "মেমোরির আকার" },
      { key: "B", markdown: "প্রসেসরের গতি" },
      { key: "C", markdown: "তথ্য স্থানান্তরের গতি" },
      { key: "D", markdown: "তথ্য উৎপাদনের পরিমাণ" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**GHz (Gigahertz)** CPU/প্রসেসরের **ক্লক স্পিড (গতি)** পরিমাপের একক ($1\\,\\text{GHz} = 10^9$ cycles/sec)।",
    },
    subjectSlug: "computer-fundamentals",
    topicSlugs: ["hardware-memory"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "50th BCS Preliminary", year: 2026, raw: "50th BCS Prelim 2026" }],
    bookSource: { bookTitle: "", chapter: "BCS Preliminary ICT", section: "50th BCS 2026" },
  },
  {
    language: "bn",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "**`Pixel`** শব্দটির পূর্ণরূপ বা অর্থ কী?",
    },
    options: [
      { key: "A", markdown: "Pixie land" },
      { key: "B", markdown: "Person length" },
      { key: "C", markdown: "Pixure length" },
      { key: "D", markdown: "Picture element" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "**Pixel = Picture Element** — ডিজিটাল ডিসপ্লে বা ছবির ক্ষুদ্রতম ঠিকানাযোগ্য বিন্দু।",
    },
    subjectSlug: "computer-fundamentals",
    topicSlugs: ["hardware-memory"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "50th BCS Preliminary", year: 2026, raw: "50th BCS Prelim 2026" }],
    bookSource: { bookTitle: "", chapter: "BCS Preliminary ICT", section: "50th BCS 2026" },
  },
  {
    language: "bn",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "নিচের কোনটি **কম্বিনেশনাল লজিক সার্কিট নয়**?",
    },
    options: [
      { key: "A", markdown: "রেজিস্টার" },
      { key: "B", markdown: "ডিকোডার" },
      { key: "C", markdown: "মাল্টিপ্লেক্সার" },
      { key: "D", markdown: "NAND গেট" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**রেজিস্টার (Register)** হলো ফ্লিপ-ফ্লপ নির্মিত **সিকোয়েনশিয়াল সার্কিট** (মেমোরি থাকে)। ডিকোডার, মাল্টিপ্লেক্সার ও NAND গেট হলো কম্বিনেশনাল সার্কিট।",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "50th BCS Preliminary", year: 2026, raw: "50th BCS Prelim 2026" }],
    bookSource: { bookTitle: "", chapter: "BCS Preliminary ICT", section: "50th BCS 2026" },
  },
  {
    language: "bn",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "একটি প্রোগ্রামের কর্মদক্ষতা (performance) বৃদ্ধির জন্য নিচের কোন উপায়টি **সর্বোত্তম**?",
    },
    options: [
      { key: "A", markdown: "প্রোগ্রামটির জন্য এমন একটি অ্যালগরিদম তৈরি করা যা asymptotically faster" },
      { key: "B", markdown: "পিসির কনফিগারেশন উন্নত করা" },
      { key: "C", markdown: "খুব দ্রুত গতির I/O ডিভাইস লাগানো" },
      { key: "D", markdown: "খ এবং গ উভয়ই" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "হার্ডওয়্যার আপগ্রেড করলে শুধু ধ্রুবক ফ্যাক্টর কমে, কিন্তু **asymptotically faster অ্যালগরিদম** (যেমন $O(n^2) \\to O(n \\log n)$) বড় ইনপুটে অসাধারণ গতিবৃদ্ধি দেয়।",
    },
    subjectSlug: "dsa",
    topicSlugs: ["complexity-sorting"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "medium",
    examTags: [{ org: "BPSC", post: "50th BCS Preliminary", year: 2026, raw: "50th BCS Prelim 2026" }],
    bookSource: { bookTitle: "", chapter: "BCS Preliminary ICT", section: "50th BCS 2026" },
  },

  // ======================== 47th, 45th, 44th, 43rd, 41st, 40th BCS Highlights ========================
  {
    language: "bn",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "ক্লাউড কম্পিউটিং-এর কোন মডেলটি অ্যাপ্লিকেশন তৈরি করার জন্য প্রোগ্রামারদের প্ল্যাটফর্ম সরবরাহ করে?",
    },
    options: [
      { key: "A", markdown: "IaaS" },
      { key: "B", markdown: "SaaS" },
      { key: "C", markdown: "PaaS" },
      { key: "D", markdown: "DaaS" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**PaaS (Platform as a Service)** ডেভেলপারদের কোড ডেপ্লয় করার জন্য রানটাইম, ডাটাবেস ও প্ল্যাটফর্ম দেয়। (IaaS = VM/স্টোরেজ, SaaS = ব্যবহারযোগ্য সফটওয়্যার।)",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "47th BCS Preliminary", year: 2025, raw: "47th BCS Prelim 2025" }],
    bookSource: { bookTitle: "", chapter: "BCS Preliminary ICT", section: "47th BCS 2025" },
  },
  {
    language: "bn",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "নিচের কোনটি **IPv4**-এ গুগল (Google)-এর পাবলিক **DNS সার্ভার IP**?",
    },
    options: [
      { key: "A", markdown: "`8.8.7.6`" },
      { key: "B", markdown: "`8.7.8.6`" },
      { key: "C", markdown: "`8.8.8.6`" },
      { key: "D", markdown: "`8.8.8.8`" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "Google Public DNS IPv4 হলো **`8.8.8.8`** (প্রাইমারি) ও **`8.8.4.4`** (সেকেন্ডারি)। (Cloudflare = `1.1.1.1`।)",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["protocols-routing"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "45th BCS Preliminary", year: 2023, raw: "45th BCS Prelim 2023" }],
    bookSource: { bookTitle: "", chapter: "BCS Preliminary ICT", section: "45th BCS 2023" },
  },
  {
    language: "bn",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "**`2 KB` (কিলোবাইট)** মেমোরি অ্যাড্রেস করার জন্য কয়টি **অ্যাড্রেস লাইন** দরকার?",
    },
    options: [
      { key: "A", markdown: "10" },
      { key: "B", markdown: "11" },
      { key: "C", markdown: "12" },
      { key: "D", markdown: "14" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "$2\\,\\text{KB} = 2 \\times 1024 = 2048 = 2^{11}$ বাইট → **`11`টি অ্যাড্রেস লাইন** প্রয়োজন।",
    },
    subjectSlug: "computer-architecture",
    topicSlugs: ["cpu-cache-pipeline"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "45th BCS Preliminary", year: 2023, raw: "45th BCS Prelim 2023" }],
    bookSource: { bookTitle: "", chapter: "BCS Preliminary ICT", section: "45th BCS 2023" },
  },
  {
    language: "bn",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "**`SCSI`**-এর পূর্ণরূপ কী?",
    },
    options: [
      { key: "A", markdown: "Small Computer System Interface" },
      { key: "B", markdown: "Small Computer Software Interface" },
      { key: "C", markdown: "Small Computer Storage Interface" },
      { key: "D", markdown: "Small Computer Standard Interface" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**SCSI (Small Computer System Interface)** হলো কম্পিউটার ও পেরিফেরাল ডিভাইস (ড্রাইভ/স্ক্যানার) সংযোগের প্যারালাল ইন্টারফেস স্ট্যান্ডার্ড।",
    },
    subjectSlug: "acronyms-it",
    topicSlugs: ["common-acronyms"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "44th BCS Preliminary", year: 2022, raw: "44th BCS Prelim 2022" }],
    bookSource: { bookTitle: "", chapter: "BCS Preliminary ICT", section: "44th BCS 2022" },
  },
  {
    language: "bn",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "নিচের কোন সাইবার আক্রমণে আক্রান্ত হলে গ্রাহক নিজ কম্পিউটার ব্যবহার করতে পারেন না এবং পুনরুদ্ধারের জন্য অর্থ দাবি করা হয়?",
    },
    options: [
      { key: "A", markdown: "Phishing" },
      { key: "B", markdown: "Denial of Service" },
      { key: "C", markdown: "Ransomware" },
      { key: "D", markdown: "Man-in-the-Middle" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**Ransomware** ভুক্তভোগীর ফাইল এনক্রিপ্ট করে অচল করে দেয় এবং ডিক্রিপশন চাবির বিনিময়ে মুক্তিপণ (ransom) দাবি করে।",
    },
    subjectSlug: "cyber-security",
    topicSlugs: ["cryptography-attacks"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "44th BCS Preliminary", year: 2022, raw: "44th BCS Prelim 2022" }],
    bookSource: { bookTitle: "", chapter: "BCS Preliminary ICT", section: "44th BCS 2022" },
  },
  {
    language: "bn",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "**`Bluetooth`**-এর IEEE স্ট্যান্ডার্ড কোনটি?",
    },
    options: [
      { key: "A", markdown: "IEEE 802.15" },
      { key: "B", markdown: "IEEE 802.1" },
      { key: "C", markdown: "IEEE 802.3" },
      { key: "D", markdown: "IEEE 802.11" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**Bluetooth = `IEEE 802.15.1`**, **Ethernet = `802.3`**, **Wi-Fi = `802.11`**, **WiMAX = `802.16`**।",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["protocols-routing"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "43rd BCS Preliminary", year: 2021, raw: "43rd BCS Prelim 2021" }],
    bookSource: { bookTitle: "", chapter: "BCS Preliminary ICT", section: "43rd BCS 2021" },
  },
  {
    language: "bn",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "নিচের কোন **Job Scheduling Policy** **Starvation** থেকে সম্পূর্ণ মুক্ত?",
    },
    options: [
      { key: "A", markdown: "Priority Scheduling" },
      { key: "B", markdown: "Shortest Job First" },
      { key: "C", markdown: "Shortest Remaining Time" },
      { key: "D", markdown: "Round-robin" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "**Round-Robin** প্রতিটি প্রসেসকে পর্যায়ক্রমে নির্দিষ্ট **time quantum** বরাদ্দ দেয়, ফলে কোনো প্রসেস অনির্দিষ্টকাল অপেক্ষা (Starvation) করে না।",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["os-scheduling-deadlock"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "43rd BCS Preliminary", year: 2021, raw: "43rd BCS Prelim 2021" }],
    bookSource: { bookTitle: "", chapter: "BCS Preliminary ICT", section: "43rd BCS 2021" },
  },
  {
    language: "bn",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "CPU কোন ধরনের **অ্যাড্রেস জেনারেট** করে?",
    },
    options: [
      { key: "A", markdown: "Physical address" },
      { key: "B", markdown: "Logical address" },
      { key: "C", markdown: "Both physical and logical" },
      { key: "D", markdown: "MAC address" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "CPU সর্বদা **Logical (Virtual) address** তৈরি করে; এরপর **MMU (Memory Management Unit)** সেটিকে RAM-এর **Physical address**-এ রূপান্তর করে।",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["os-memory-paging"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "40th BCS Preliminary", year: 2019, raw: "40th BCS Prelim 2019" }],
    bookSource: { bookTitle: "", chapter: "BCS Preliminary ICT", section: "40th BCS 2019" },
  },
  {
    language: "bn",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "**`RFID`** বলতে কী বোঝায়?",
    },
    options: [
      { key: "A", markdown: "Random Frequency Identification" },
      { key: "B", markdown: "Random Frequency Information" },
      { key: "C", markdown: "Radio Frequency Information" },
      { key: "D", markdown: "Radio Frequency Identification" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "**RFID (Radio Frequency Identification)** রেডিও তরঙ্গ ব্যবহার করে স্বয়ংক্রিয়ভাবে ট্যাগযুক্ত বস্তু শনাক্ত ও ট্র্যাক করে।",
    },
    subjectSlug: "acronyms-it",
    topicSlugs: ["common-acronyms"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "43rd BCS Preliminary", year: 2021, raw: "43rd BCS Prelim 2021" }],
    bookSource: { bookTitle: "", chapter: "BCS Preliminary ICT", section: "43rd BCS 2021" },
  },
  {
    language: "bn",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "**`8255 PPI`** (Programmable Peripheral Interface)-এর কোন মোডটি **Handshake I/O** সমর্থন করে?",
    },
    options: [
      { key: "A", markdown: "Mode 0" },
      { key: "B", markdown: "Mode 1" },
      { key: "C", markdown: "Mode 2" },
      { key: "D", markdown: "None of the above" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**8255 PPI Modes:**\n- `Mode 0`: Simple/Basic I/O (no handshaking)\n- **`Mode 1`: Strobed / Handshake I/O**\n- `Mode 2`: Bidirectional Bus I/O (Port A only)",
    },
    subjectSlug: "computer-architecture",
    topicSlugs: ["cpu-cache-pipeline"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BPSC", post: "BPSC CSE Pattern", year: 2025, raw: "BPSC Pattern" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "Microprocessor" },
  },

  // ======================== Researched High-Yield BPSC AP / Non-Cadre (10 Qs) ========================
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "In **Strict Two-Phase Locking (Strict 2PL)**, when does a transaction release its **exclusive (write) locks**?",
    },
    options: [
      { key: "A", markdown: "Immediately after each write operation" },
      { key: "B", markdown: "Only after the transaction commits or aborts" },
      { key: "C", markdown: "Before acquiring shared (read) locks" },
      { key: "D", markdown: "Only during database backup" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Strict 2PL** holds all exclusive (write) locks until **commit or abort**, guaranteeing **strict serializability** and preventing cascading aborts.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["transactions-indexing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BPSC", post: "Assistant Programmer", year: 2025, raw: "BPSC AP High-Yield" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "DBMS Concurrency" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "What is the **average search time** for a **hash table** using **separate chaining** with load factor $\\alpha = n/m$?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$O(1 + \\alpha)$" },
      { key: "B", markdown: "$O(\\alpha^2)$" },
      { key: "C", markdown: "$O(\\log \\alpha)$" },
      { key: "D", markdown: "$O(n)$" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Computing the hash takes $O(1)$ and scanning the bucket's linked list averages $\\alpha = n/m$ elements → **`O(1 + α)`**.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["complexity-sorting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BPSC", post: "Assistant Programmer", year: 2025, raw: "BPSC AP High-Yield" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "Hashing" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "In **worst-case** behavior (reverse-sorted input), approximately how many **key comparisons** does **Insertion Sort** perform on $n$ elements?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$n(n + 1)$" },
      { key: "B", markdown: "$n \\log n$" },
      { key: "C", markdown: "$n(n - 1)/2$" },
      { key: "D", markdown: "$n(n - 1)/4$" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "In reverse-sorted order, element $i$ compares with all $i-1$ preceding elements: $1 + 2 + \\dots + (n - 1) =$ **`n(n - 1)/2`** ($O(n^2)$).",
    },
    subjectSlug: "dsa",
    topicSlugs: ["complexity-sorting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "Assistant Programmer", year: 2025, raw: "BPSC AP High-Yield" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "Sorting" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "Which **simple connected planar graph** inequality holds for $V \\ge 3$ vertices and $E$ edges?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$E \\le 3V - 6$" },
      { key: "B", markdown: "$E \\ge 3V$" },
      { key: "C", markdown: "$E \\le V - 1$" },
      { key: "D", markdown: "$E \\ge V^2$" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "From Euler's formula ($V - E + F = 2$) and $3F \\le 2E$ (each face has $\\ge 3$ edges), any simple planar graph with $V \\ge 3$ satisfies **$E \\le 3V - 6$**.",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["discrete-logic-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BPSC", post: "Assistant Programmer", year: 2025, raw: "BPSC AP High-Yield" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "Planar Graphs" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "In **C++**, which declaration defines a **pure virtual function**, making its class an **abstract class**?",
    },
    options: [
      { key: "A", markdown: "`virtual void f() = 0;`" },
      { key: "B", markdown: "`virtual void f();`" },
      { key: "C", markdown: "`void f() = 0;`" },
      { key: "D", markdown: "`pure virtual f();`" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "`virtual void f() = 0;` declares a **pure virtual function** in C++. Any class containing at least one pure virtual function is abstract and cannot be instantiated directly.",
    },
    subjectSlug: "programming-oop",
    topicSlugs: ["oop-concepts"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "Assistant Programmer", year: 2025, raw: "BPSC AP High-Yield" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "OOP / C++" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "In **Java**, which keyword prevents a **method** from being **overridden** in a subclass?",
    },
    options: [
      { key: "A", markdown: "`const`" },
      { key: "B", markdown: "`final`" },
      { key: "C", markdown: "`static`" },
      { key: "D", markdown: "`synchronized`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Declaring a method **`final`** in Java forbids subclasses from overriding it. (Declaring a class `final` prevents inheritance altogether.)",
    },
    subjectSlug: "programming-java",
    topicSlugs: ["java-core"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "Assistant Programmer", year: 2025, raw: "BPSC AP High-Yield" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "Java" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "Which **SQL** command permanently removes **all rows** from a table **while preserving its schema/structure** and cannot typically be rolled back in MySQL/Oracle?",
    },
    options: [
      { key: "A", markdown: "`ALTER`" },
      { key: "B", markdown: "`DELETE`" },
      { key: "C", markdown: "`DROP`" },
      { key: "D", markdown: "`TRUNCATE`" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "**`TRUNCATE`** is a DDL operation that rapidly clears **all rows** while keeping the table structure intact. `DELETE` removes rows row-by-row (DML, rollback-safe); `DROP` destroys both data and schema.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "SQL" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "In **Shannon's Channel Capacity formula**, what is the maximum capacity (in **kbps**) of a Gaussian channel with bandwidth **`16 kHz`** and **`SNR = 15`** (linear ratio)?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "32 kbps" },
      { key: "B", markdown: "64 kbps" },
      { key: "C", markdown: "18 kbps" },
      { key: "D", markdown: "128 kbps" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "$$C = B \\log_2(1 + \\text{SNR}) = 16000 \\times \\log_2(1 + 15) = 16000 \\times \\log_2(16) = 16000 \\times 4 = \\mathbf{64\\,\\text{kbps}}$$",
    },
    subjectSlug: "data-communication",
    topicSlugs: ["transmission-media"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "Assistant Programmer", year: 2025, raw: "BPSC AP High-Yield" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "Shannon Capacity" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "What is the **main drawback** of the **Hill Climbing** local search algorithm in AI?",
    },
    options: [
      { key: "A", markdown: "Exponential memory requirement" },
      { key: "B", markdown: "Can get stuck in local optima, plateaus, or ridges" },
      { key: "C", markdown: "Expands every node in the search tree" },
      { key: "D", markdown: "Cannot accept heuristic functions" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Hill Climbing** greedily moves to a better neighbor without backtracking, so it frequently gets trapped in **local optima**, **plateaus**, or **ridges**.",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "Assistant Programmer", year: 2025, raw: "BPSC AP High-Yield" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "AI Search" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "Which property guarantees that once a transaction is recorded in a **Blockchain** ledger, it **cannot be altered or deleted**?",
    },
    options: [
      { key: "A", markdown: "Consensus mechanism" },
      { key: "B", markdown: "Smart contract" },
      { key: "C", markdown: "Immutability" },
      { key: "D", markdown: "Tokenization" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**Immutability** (enforced by cryptographic hash chaining across blocks) ensures historical blockchain records cannot be tampered with retroactively.",
    },
    subjectSlug: "cyber-security",
    topicSlugs: ["cryptography-attacks"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "Assistant Programmer", year: 2025, raw: "BPSC AP High-Yield" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "Blockchain" },
  },
];
