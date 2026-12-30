import type { TrackSlug } from "@/lib/tracks";

export interface SeedSubjectInput {
  slug: string;
  nameEn: string;
  nameBn: string;
  category: "general" | "ict_basic" | "cse_core";
  applicableTracks: TrackSlug[];
  order: number;
  topics: { slug: string; nameEn: string; nameBn: string }[];
}

export const SEED_SUBJECTS: SeedSubjectInput[] = [
  // --- Basic / Operational ICT ---
  {
    slug: "computer-fundamentals",
    nameEn: "Computer Fundamentals & Hardware",
    nameBn: "কম্পিউটার ফান্ডামেন্টালস ও হার্ডওয়্যার",
    category: "ict_basic",
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    order: 1,
    topics: [
      { slug: "io-devices", nameEn: "Input & Output Devices", nameBn: "ইনপুট ও আউটপুট ডিভাইস" },
      { slug: "memory-storage", nameEn: "Memory & Storage (RAM/ROM/SSD/HDD)", nameBn: "মেমরি ও স্টোরেজ" },
      { slug: "cpu-processors", nameEn: "CPU, Bus & Processors", nameBn: "সিপিইউ ও প্রসেসর" },
      { slug: "hardware-ports", nameEn: "Hardware, Ports & Troubleshooting", nameBn: "হার্ডওয়্যার ও পোর্ট" },
    ],
  },
  {
    slug: "ms-office-ict",
    nameEn: "MS Office, Internet & Practical ICT",
    nameBn: "এমএস অফিস, ইন্টারনেট ও ব্যবহারিক আইসিটি",
    category: "ict_basic",
    applicableTracks: ["computer-ops-11-16", "general-9-11", "technical-ict-8-10"],
    order: 2,
    topics: [
      { slug: "ms-word", nameEn: "MS Word & Formatting", nameBn: "এমএস ওয়ার্ড" },
      { slug: "ms-excel", nameEn: "MS Excel & Formulas", nameBn: "এমএস এক্সেল ও ফর্মুলা" },
      { slug: "ms-powerpoint", nameEn: "MS PowerPoint & Access", nameBn: "পাওয়ারপয়েন্ট ও অ্যাক্সেস" },
      { slug: "windows-email", nameEn: "Windows OS, Email & Shortcuts", nameBn: "উইন্ডোজ, ইমেইল ও শর্টকাট" },
    ],
  },

  // --- Core CSE / IT (COMPACT IT Preliminary 2026 Taxonomy) ---
  {
    slug: "programming-oop",
    nameEn: "Computer Programming (C/C++ & OOP)",
    nameBn: "প্রোগ্রামিং (সি/সি++ ও ওওপি)",
    category: "cse_core",
    applicableTracks: ["technical-ict-8-10"],
    order: 10,
    topics: [
      { slug: "c-cpp-basics", nameEn: "C/C++ Pointers & Syntax", nameBn: "সি/সি++ ও পয়েন্টার" },
      { slug: "oop-concepts", nameEn: "OOP (Inheritance, Polymorphism)", nameBn: "অবজেক্ট ওরিয়েন্টেড প্রোগ্রামিং" },
    ],
  },
  {
    slug: "programming-java",
    nameEn: "Programming in Java",
    nameBn: "জাভা প্রোগ্রামিং",
    category: "cse_core",
    applicableTracks: ["technical-ict-8-10"],
    order: 11,
    topics: [
      { slug: "jvm-collections", nameEn: "JVM, Collections & Exceptions", nameBn: "জেভিএম ও কালেকশন" },
    ],
  },
  {
    slug: "dsa",
    nameEn: "Data Structures & Algorithms",
    nameBn: "ডেটা স্ট্রাকচার ও অ্যালগরিদম",
    category: "cse_core",
    applicableTracks: ["technical-ict-8-10"],
    order: 12,
    topics: [
      { slug: "complexity-sorting", nameEn: "Complexity & Sorting", nameBn: "কমপ্লেক্সিটি ও সর্টিং" },
      { slug: "trees-graphs", nameEn: "Trees, Graphs, Stack & Queue", nameBn: "ট্রি, গ্রাফ, স্ট্যাক ও কিউ" },
    ],
  },
  {
    slug: "dbms-sql",
    nameEn: "DBMS & SQL Queries",
    nameBn: "ডাটাবেস ম্যানেজমেন্ট ও এসকিউএল",
    category: "cse_core",
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    order: 13,
    topics: [
      { slug: "normalization", nameEn: "Normalization & Keys", nameBn: "নরমালাইজেশন ও কী" },
      { slug: "sql-queries", nameEn: "SQL Queries & Joins", nameBn: "এসকিউএল কুয়েরি" },
      { slug: "transactions-acid", nameEn: "Transactions, ACID & Indexing", nameBn: "ট্রানজেকশন ও ইনডেক্সিং" },
    ],
  },
  {
    slug: "data-communication",
    nameEn: "Data Communication",
    nameBn: "ডেটা কমিউনিকেশন",
    category: "cse_core",
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    order: 14,
    topics: [
      { slug: "transmission-media", nameEn: "Modulation, Multiplexing & Media", nameBn: "ট্রান্সমিশন মিডিয়া" },
    ],
  },
  {
    slug: "computer-networking",
    nameEn: "Computer Networking",
    nameBn: "কম্পিউটার নেটওয়ার্কিং",
    category: "cse_core",
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    order: 15,
    topics: [
      { slug: "osi-tcpip", nameEn: "OSI & TCP/IP Layers", nameBn: "ওএসআই ও টিসিপি/আইপি" },
      { slug: "ip-subnetting", nameEn: "IPv4/IPv6 & Subnetting", nameBn: "আইপি ও সাবনেটিং" },
      { slug: "protocols-routing", nameEn: "Protocols, DNS, HTTP & Routing", nameBn: "প্রোটোকল ও রাউটিং" },
    ],
  },
  {
    slug: "digital-logic",
    nameEn: "Digital Logic Design (DLD) & Number Systems",
    nameBn: "ডিজিটাল লজিক ও সংখ্যা পদ্ধতি",
    category: "cse_core",
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    order: 16,
    topics: [
      { slug: "number-systems", nameEn: "Binary, Octal, Hex & 2's Complement", nameBn: "সংখ্যা পদ্ধতি" },
      { slug: "boolean-gates", nameEn: "Boolean Algebra, Gates & Flip-Flops", nameBn: "বুলিয়ান অ্যালজেবরা ও গেট" },
    ],
  },
  {
    slug: "operating-system",
    nameEn: "Operating System & Basic Linux",
    nameBn: "অপারেটিং সিস্টেম ও বেসিক লিনাক্স",
    category: "cse_core",
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    order: 17,
    topics: [
      { slug: "scheduling-deadlock", nameEn: "CPU Scheduling, Sync & Deadlock", nameBn: "শিডিউলিং ও ডেডলক" },
      { slug: "virtual-memory", nameEn: "Paging & Page Replacement", nameBn: "ভার্চুয়াল মেমরি ও পেজিং" },
      { slug: "linux-basics", nameEn: "Linux Commands & Permissions", nameBn: "লিনাক্স কমান্ড" },
    ],
  },
  {
    slug: "software-engineering",
    nameEn: "Software Engineering & Architecture",
    nameBn: "সফটওয়্যার ইঞ্জিনিয়ারিং ও আর্কিটেকচার",
    category: "cse_core",
    applicableTracks: ["technical-ict-8-10"],
    order: 18,
    topics: [
      { slug: "sdlc-testing", nameEn: "SDLC, Agile, UML & Testing", nameBn: "এসডিএলসি ও টেস্টিং" },
    ],
  },
  {
    slug: "computer-architecture",
    nameEn: "Computer Architecture & Microprocessor",
    nameBn: "কম্পিউটার আর্কিটেকচার ও মাইক্রোপ্রসেসর",
    category: "cse_core",
    applicableTracks: ["technical-ict-8-10"],
    order: 19,
    topics: [
      { slug: "pipelining-cache", nameEn: "Cache, Pipelining & 8086 Assembly", nameBn: "ক্যাশ, পাইপলাইনিং ও অ্যাসেম্বলি" },
    ],
  },
  {
    slug: "web-technology",
    nameEn: "Web Technology (HTML, CSS, JS, PHP)",
    nameBn: "ওয়েব টেকনোলজি",
    category: "cse_core",
    applicableTracks: ["technical-ict-8-10"],
    order: 20,
    topics: [
      { slug: "http-frontend-backend", nameEn: "HTML/CSS/JS, REST & HTTP", nameBn: "এইচটিএমএল, জেএস ও এইচটিটিপি" },
    ],
  },
  {
    slug: "cyber-security",
    nameEn: "Cyber Security & Information Security",
    nameBn: "সাইবার নিরাপত্তা ও ইনফরমেশন সিকিউরিটি",
    category: "cse_core",
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    order: 21,
    topics: [
      { slug: "cryptography-attacks", nameEn: "Cryptography, Firewalls & Attacks", nameBn: "ক্রিপ্টোগ্রাফি ও সাইবার অ্যাটাক" },
    ],
  },
  {
    slug: "ai-cloud-iot",
    nameEn: "AI, Cloud Computing & IoT",
    nameBn: "এআই, ক্লাউড কম্পিউটিং ও আইওটি",
    category: "cse_core",
    applicableTracks: ["technical-ict-8-10"],
    order: 22,
    topics: [
      { slug: "cloud-ai-iot", nameEn: "Cloud Models (IaaS/PaaS/SaaS), AI & IoT", nameBn: "ক্লাউড, এআই ও আইওটি" },
    ],
  },
  {
    slug: "discrete-automata-compiler",
    nameEn: "Discrete Math, Automata & Compiler Design",
    nameBn: "ডিসক্রিট ম্যাথ, অটোমাটা ও কম্পাইলার",
    category: "cse_core",
    applicableTracks: ["technical-ict-8-10"],
    order: 23,
    topics: [
      { slug: "theory-core", nameEn: "Graph Theory, DFA/NFA & Compiler Phases", nameBn: "গ্রাফ থিওরি ও কম্পাইলার" },
    ],
  },
  {
    slug: "acronyms-it",
    nameEn: "IT Acronyms & Standards",
    nameBn: "আইটি পূর্ণরূপ (Acronyms)",
    category: "ict_basic",
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    order: 24,
    topics: [
      { slug: "common-acronyms", nameEn: "Core ICT & Govt IT Acronyms", nameBn: "গুরুত্বপূর্ণ পূর্ণরূপ" },
    ],
  },

  // --- General-Line & Operational Subjects (Tracks B & C — Strict Grade 9-11 General) ---
  {
    slug: "bangla",
    nameEn: "Bangla Language & Literature",
    nameBn: "বাংলা ভাষা ও সাহিত্য",
    category: "general",
    applicableTracks: ["general-9-11", "computer-ops-11-16", "technical-ict-8-10"],
    order: 30,
    topics: [
      { slug: "bangla-grammar", nameEn: "Grammar (সন্ধি, সমাস, কারক, বানান)", nameBn: "বাংলা ব্যাকরণ" },
      { slug: "bangla-literature", nameEn: "Bangla Literature & Liberation War Works", nameBn: "বাংলা সাহিত্য" },
    ],
  },
  {
    slug: "english",
    nameEn: "English Language & Literature",
    nameBn: "ইংরেজি ভাষা ও সাহিত্য",
    category: "general",
    applicableTracks: ["general-9-11", "computer-ops-11-16", "technical-ict-8-10"],
    order: 31,
    topics: [
      { slug: "english-grammar", nameEn: "Prepositions, Voice, Narration, Correction", nameBn: "ইংরেজি গ্রামার" },
      { slug: "english-vocab", nameEn: "Synonyms, Antonyms, Idioms & Phrases", nameBn: "ভোকাবুলারি ও বাগধারা" },
    ],
  },
  {
    slug: "general-math",
    nameEn: "General Mathematics",
    nameBn: "গাণিতিক যুক্তি (সাধারণ গণিত)",
    category: "general",
    applicableTracks: ["general-9-11", "computer-ops-11-16", "technical-ict-8-10"],
    order: 32,
    topics: [
      { slug: "arithmetic", nameEn: "Percentage, Profit-Loss, Interest, Ratio", nameBn: "পাটিগণিত" },
      { slug: "algebra-geometry", nameEn: "Algebra, Logarithms & Geometry", nameBn: "বীজগণিত ও জ্যামিতি" },
    ],
  },
  {
    slug: "mental-ability",
    nameEn: "Mental Ability & Analytical Reasoning",
    nameBn: "মানসিক দক্ষতা ও বিশ্লেষণমূলক যুক্তি",
    category: "general",
    applicableTracks: ["general-9-11", "technical-ict-8-10"],
    order: 33,
    topics: [
      { slug: "logical-series", nameEn: "Series, Coding-Decoding & Syllogism", nameBn: "ধারা ও যৌক্তিক দক্ষতা" },
    ],
  },
  {
    slug: "bangladesh-affairs",
    nameEn: "Bangladesh Affairs & Constitution",
    nameBn: "বাংলাদেশ বিষয়াবলি ও সংবিধান",
    category: "general",
    applicableTracks: ["general-9-11", "computer-ops-11-16", "technical-ict-8-10"],
    order: 34,
    topics: [
      { slug: "liberation-war", nameEn: "Liberation War & History", nameBn: "মুক্তিযুদ্ধ ও ইতিহাস" },
      { slug: "constitution-economy", nameEn: "Constitution, NBR, Economy & Governance", nameBn: "সংবিধান ও অর্থনীতি" },
    ],
  },
  {
    slug: "international-affairs",
    nameEn: "International Affairs",
    nameBn: "আন্তর্জাতিক বিষয়াবলি",
    category: "general",
    applicableTracks: ["general-9-11", "computer-ops-11-16", "technical-ict-8-10"],
    order: 35,
    topics: [
      { slug: "global-orgs", nameEn: "UN, Bretton Woods, Treaties & Geography", nameBn: "আন্তর্জাতিক সংস্থা ও ভূ-রাজনীতি" },
    ],
  },
  {
    slug: "general-science",
    nameEn: "Everyday Science & Environment",
    nameBn: "দৈনন্দিন বিজ্ঞান ও পরিবেশ",
    category: "general",
    applicableTracks: ["general-9-11", "computer-ops-11-16"],
    order: 36,
    topics: [
      { slug: "physics-bio-chem", nameEn: "Physics, Chemistry & Biology Basics", nameBn: "পদার্থ, রসায়ন ও জীববিজ্ঞান" },
    ],
  },
  {
    slug: "banking-finance",
    nameEn: "Banking, Finance & Audit Basics",
    nameBn: "ব্যাংকিং, অর্থায়ন ও অডিট পরিচিতি",
    category: "general",
    applicableTracks: ["general-9-11", "technical-ict-8-10"],
    order: 37,
    topics: [
      { slug: "central-banking", nameEn: "Bangladesh Bank, RTGS, BEFTN & Audit", nameBn: "ব্যাংকিং ও আর্থিক ব্যবস্থা" },
    ],
  },
];
