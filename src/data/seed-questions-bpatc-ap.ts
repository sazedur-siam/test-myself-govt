import type { SeedQuestionInput } from "./seed-questions-it-book";

/**
 * Special BPATC Assistant Programmer (Grade-9, 2 Posts — Circular 15 Oct 2026, Exam: Sat, 09 Jan 2027)
 * Circular Ref: 05.01.2672.000.125.11.0016.26.1286 • Venue: BPATC School and College, Savar, Dhaka-1343
 * Combines 50 verified high-yield MCQs:
 *  - 18 BPATC Institutional (Rector Md. Ashraful Islam, 6 MDS Divisions, FTC/ACAD 850/SSC 750/PPMC, RPATCs, ERP/GPMS),
 *       Circular Clause (খ) Research Methodology, 2026 Cyber/Data Triad (CSA Act 81, PDPA Act 63, NDMA Act 80 / NRDEX),
 *       9th National Pay Scale 2026 & BPATC Past Bangla/GK Pattern MCQs
 *  - 32 High-Yield Assistant Programmer Technical CSE & Quantitative MCQs (SQL Self-Join/NULL, Subnetting/Delay,
 *       Linear Probing, BST, C/Python/Java, RSA, Code Smells, MAC Flooding, Linux Hardening, Bayes' Latency)
 */
export const SEED_QUESTIONS_BPATC_AP: SeedQuestionInput[] = [
  // ======================== Part 1: BPATC Profile, 2026 Cyber Laws, Research (Clause খ) & Past Pattern (18 Qs) ========================
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "On which date was the **Bangladesh Public Administration Training Centre (BPATC)** officially established by merging **BASC, NIPA, COTA, and STI**?",
    },
    options: [
      { key: "A", markdown: "16 December 1972" },
      { key: "B", markdown: "28 April 1984" },
      { key: "C", markdown: "14 November 2018" },
      { key: "D", markdown: "01 July 1991" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**BPATC** was established on **28 April 1984** at Savar, Dhaka-1343 (54-acre campus) by amalgamating four predecessor training institutions: **BASC** (*Bangladesh Administrative Staff College*), **NIPA** (*National Institute of Public Administration*), **COTA** (*Civil Officers' Training Academy*), and **STI** (*Staff Training Institute*).",
    },
    subjectSlug: "bangladesh-affairs",
    topicSlugs: ["constitution-economy"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC Agency & Research" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "Who assumed office as the **Rector (Secretary to the Government)** of **BPATC** on **31 December 2026**, and which **Act** currently governs BPATC?",
    },
    options: [
      {
        key: "A",
        markdown:
          "Md. Ashraful Islam (BCS Admin 15th Batch) • BPATC Act, 2018 (Act No. 64 of 2018)",
      },
      {
        key: "B",
        markdown: "Sayeed Mahbub Khan • BPATC Ordinance, 1972",
      },
      {
        key: "C",
        markdown: "Md. Masud Alam • BHTPA Act, 2010 (Act No. 8 of 2010)",
      },
      {
        key: "D",
        markdown: "Dr. Khalilur Rahman • Public University Act, 1992",
      },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**Md. Ashraful Islam** (ID 6321, BCS Admin 15th Batch; formerly Rector of NADA and Secretary, Ministry of Liberation War Affairs) joined BPATC as **Rector** on **31 December 2026** (succeeding Sayeed Mahbub Khan). BPATC operates under the **Ministry of Public Administration (MoPA)** pursuant to the **BPATC Act, 2018 (Act No. 64 of 2018)**.",
    },
    subjectSlug: "bangladesh-affairs",
    topicSlugs: ["constitution-economy"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC Agency & Research" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "Under **BPATC's Training Calendar 2026–2027**, which statement accurately describes its **four core career courses** (`FTC`, `ACAD`, `SSC`, `PPMC`)?",
    },
    options: [
      {
        key: "A",
        markdown:
          "FTC (23 modules across 5 thematic areas for new BCS cadres); ACAD (60 days BPATC + 10 days overseas, 850 marks for Deputy Secretaries); SSC (750 marks, final module on AI & Cybersecurity for Joint Secretaries); PPMC (Additional Secretaries)",
      },
      {
        key: "B",
        markdown:
          "FTC is for Additional Secretaries; ACAD is a 3-day typing course; SSC has no ICT content",
      },
      {
        key: "C",
        markdown: "All four courses are optional 1-week workshops for Grade-16 staff",
      },
      {
        key: "D",
        markdown: "PPMC is for probationary entry-level officers only",
      },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Per BPATC's **2026–2027 Training Calendar**: **FTC** covers 23 modules across 5 thematic areas; **ACAD** spans 60 days domestic + 10 days overseas evaluated on **850 marks** (`400` individual + `450` group, updated from 2024's 1,000); **SSC** carries **750 marks** and concludes with **Artificial Intelligence and Cybersecurity**; **PPMC** serves Additional Secretaries.",
    },
    subjectSlug: "bangladesh-affairs",
    topicSlugs: ["constitution-economy"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "medium",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC Agency & Research" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "How many **Members Directing Staff (MDS)** divisions supervise BPATC's operations, where are the **4 existing RPATCs** located, and which **4 divisions** are slated for new RPATC expansion?",
    },
    options: [
      {
        key: "A",
        markdown:
          "6 MDS divisions (P&S, R&C, M&PA, D&E, M&D, P&D) • Existing RPATCs: Dhaka, Chattogram, Rajshahi, Khulna • Planned: Barishal, Sylhet, Rangpur, Mymensingh",
      },
      {
        key: "B",
        markdown: "2 MDS divisions • Existing RPATCs: Cox's Bazar & Bhola only",
      },
      {
        key: "C",
        markdown: "10 MDS divisions • Existing RPATCs: Gazipur, Savar, Narayanganj, Tangail",
      },
      {
        key: "D",
        markdown: "4 MDS divisions • No regional centres exist outside Savar",
      },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Beneath the Rector, **6 Members Directing Staff (MDS)** head `P&S`, `R&C`, `M&PA`, `D&E`, `M&D`, and `P&D`. BPATC runs **4 existing RPATCs** (**Dhaka, Chattogram, Rajshahi, Khulna**) with expansion initiatives for **Barishal, Sylhet, Rangpur, and Mymensingh**, and publishes the ***Bangladesh Journal of Public Administration (BJPA)***.",
    },
    subjectSlug: "bangladesh-affairs",
    topicSlugs: ["constitution-economy"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "medium",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC Agency & Research" },
  },
  {
    language: "mixed",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "BPATC-এর ১৫ অক্টোবর ২০২৬ তারিখের নিয়োগ বিজ্ঞপ্তির (`05.01.2672.000.125.11.0016.26.1286`) **শর্তাবলি ‘খ’** অনুযায়ী **সহকারী প্রোগ্রামার (ক্রমিক ২, গ্রেড-৯, বেতন স্কেল ৪৪,০০০–১,০৫,৯০০/-)** পদের প্রার্থীদের বাংলা, ইংরেজি ও তথ্যপ্রযুক্তির পাশাপাশি আর কোন বিষয়ে পারদর্শিতা এবং কোন বিশেষ ব্যবহারিক পরীক্ষার কথা উল্লেখ আছে?",
    },
    options: [
      {
        key: "A",
        markdown:
          "গবেষণা পদ্ধতি (Research Methodology), উপস্থাপনা ও যোগাযোগ দক্ষতা এবং ব্যবহারিক (শ্রেণী/অধিবেশন) পরীক্ষা (দেশি-বিদেশি জার্নালে পাবলিকেশন থাকলে অগ্রাধিকার)",
      },
      { key: "B", markdown: "শুধুমাত্র সাঁটলিপি ও মোটরযান চালনা পরীক্ষা" },
      { key: "C", markdown: "শুধুমাত্র শারীরিক মাপ ও দৌড় পরীক্ষা" },
      { key: "D", markdown: "কোনো লিখিত বা ব্যবহারিক পরীক্ষা নেই" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "বিজ্ঞপ্তির শর্তাবলি **‘খ’** অনুযায়ী ক্রমিক ১ (**সহকারী পরিচালক-প্রশিক্ষণ**) ও ক্রমিক ২ (**সহকারী প্রোগ্রামার**) পদের প্রার্থীদের **বাংলা ও ইংরেজি ভাষা, তথ্যপ্রযুক্তি, গবেষণা পদ্ধতি, উপস্থাপনা ও যোগাযোগ** বিষয়ে পারদর্শিতা থাকতে হবে এবং **লিখিত, মৌখিক ও ব্যবহারিক (শ্রেণী/অধিবেশন)** পরীক্ষায় অংশগ্রহণ করতে হবে।",
    },
    subjectSlug: "bangladesh-affairs",
    topicSlugs: ["constitution-economy"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC Agency & Research" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "Which **three statutes enacted in April 2026** form Bangladesh's updated **cybersecurity and data-governance legal triad**?",
    },
    options: [
      {
        key: "A",
        markdown:
          "Cyber Security Act, 2026 (Act No. 81), National Data Management Act, 2026 (Act No. 80), and Personal Data Protection Act, 2026 (Act No. 63)",
      },
      {
        key: "B",
        markdown: "Digital Security Act, 2018, Telegraph Act, 1885, and Printing Presses Act, 1973",
      },
      {
        key: "C",
        markdown: "GDPR 2018, HIPAA 1996, and SOX 2002",
      },
      {
        key: "D",
        markdown: "Invest Bangladesh Act, 2026, Negotiable Instruments Act, 1881, and Customs Act, 1969",
      },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "In April 2026 Bangladesh enacted its modern digital legal triad:\n- **Cyber Security Act, 2026 (Act No. 81 of 2026)** — establishes the **National Cyber Security Agency (NCSA)** under ICT Division (repealing the 2025 Ordinance / CSA 2023).\n- **Personal Data Protection Act, 2026 (Act No. 63 of 2026)** — Bangladesh's first standalone personal-data law (data fiduciary model, breach reporting, CDO, localisation for CII/restricted data).\n- **National Data Management Act, 2026 (Act No. 80 of 2026)** — creates the **National Data Management Authority** (regulates NDMA & PDPA).",
    },
    subjectSlug: "cyber-security",
    topicSlugs: ["cryptography-attacks"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "medium",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC Agency & Research" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "Under the **National Data Management Act, 2026 (Act No. 80)** and Bangladesh's e-Governance stack, which platform governs **secured inter-agency API data exchange**, and which agency regulates mandatory **e-GP** electronic procurement under PPR 2026?",
    },
    options: [
      {
        key: "A",
        markdown:
          "Inter-agency API exchange: NRDEX (with Data Resharing Agreements, max admin fine BDT 25 lakh) • e-GP Regulator: BPPA (Bangladesh Public Procurement Authority, replacing CPTU)",
      },
      {
        key: "B",
        markdown: "Inter-agency API exchange: SWIFT • e-GP Regulator: BTRC",
      },
      {
        key: "C",
        markdown: "Inter-agency API exchange: Telnet • e-GP Regulator: BSTI",
      },
      {
        key: "D",
        markdown: "Inter-agency API exchange: Usenet • e-GP Regulator: BIWTA",
      },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**NDMA 2026 (Act 80)** governs inter-agency data sharing through **NRDEX** secured APIs under Data Resharing Agreements (administrative fines up to **BDT 25 lakh**). For public procurement, **BPPA** (replacing CPTU) regulates **e-GP** under **PPR 2026**, while **d-Nothi** handles paperless file workflows via Doptor API & OpenID Connect SSO.",
    },
    subjectSlug: "bangladesh-affairs",
    topicSlugs: ["constitution-economy"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "medium",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC Agency & Research" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "Under Bangladesh's **9th National Pay Scale 2026** (*Service (Pay and Allowances) Order, 2026*), what are the **Grade-20 minimum to Grade-1 basic pay ratio** and the **Grade-9 starting basic pay** (also printed on BPATC's Oct 2026 circular)?",
      hasMath: true,
    },
    options: [
      {
        key: "A",
        markdown:
          "Ratio `1 : 7.8` (`BDT 20,000` to `BDT 156,000`) • Grade-9 scale: `BDT 44,000–105,900/-`",
      },
      {
        key: "B",
        markdown: "Ratio `1 : 9.45` (`BDT 8,250` to `BDT 78,000`) • Grade-9 scale: `BDT 11,000–26,590/-`",
      },
      {
        key: "C",
        markdown: "Ratio `1 : 15` (`BDT 10,000` to `BDT 150,000`) • Grade-9 scale: `BDT 25,000–50,000/-`",
      },
      {
        key: "D",
        markdown: "Ratio `1 : 4` (`BDT 50,000` to `BDT 200,000`) • Grade-9 scale: `BDT 80,000–120,000/-`",
      },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Under the **9th National Pay Scale 2026** (effective retrospectively from 1 Jul 2026), Grade 20 starts at **BDT 20,000** and Grade 1 is **BDT 156,000 fixed** ($156{,}000 / 20{,}000 = 7.8$, compressed from 2015's $1:9.45$). **Grade-9** runs **BDT 44,000–105,900/-** (with phased Grade 1–9 increase rollout: `40%` Jul–Dec 2026, **`70%` Jan–Jun 2027 → BDT 37,400** for a Step-1 officer from 22,000, and `100%` from 1 Jul 2027).",
    },
    subjectSlug: "bangladesh-affairs",
    topicSlugs: ["constitution-economy"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "medium",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC Agency & Research" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "Who was elected **President of the 81st Session of the UN General Assembly (UNGA 81)** on **2 June 2026**, representing Bangladesh?",
    },
    options: [
      { key: "A", markdown: "Dr. Khalilur Rahman" },
      { key: "B", markdown: "Navi Pillay" },
      { key: "C", markdown: "António Guterres" },
      { key: "D", markdown: "Philemon Yang" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Bangladesh's candidate **Dr. Khalilur Rahman** was elected **President of the 81st Session of the UN General Assembly** on **2 June 2026**.",
    },
    subjectSlug: "international-affairs",
    topicSlugs: ["global-orgs"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC Agency & Research" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "Which pair correctly matches the **2026 Nobel Peace Prize** and **2026 Nobel Prize in Literature** laureates?",
    },
    options: [
      {
        key: "A",
        markdown:
          "Peace: Navanethem 'Navi' Pillay (South Africa) • Literature: Anne Carson (Canada)",
      },
      {
        key: "B",
        markdown: "Peace: Nihon Hidankyo • Literature: Han Kang",
      },
      {
        key: "C",
        markdown: "Peace: Francis Halzen • Literature: Robert E. Hall",
      },
      {
        key: "D",
        markdown: "Peace: Karl Deisseroth • Literature: Kenso Soai",
      },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**2026 Nobel Laureates Quick Recap:**\n- **Peace:** **Navi Pillay** (South Africa, international law & human rights)\n- **Literature:** **Anne Carson** (Canada)\n- **Physics:** **Francis Halzen** (IceCube high-energy neutrinos)\n- **Chemistry:** **Henri B. Kagan & Kenso Soai** (asymmetric autocatalysis)\n- **Medicine:** **Karl Deisseroth, Peter Hegemann & Georg Nagel** (optogenetics)\n- **Economics:** **Robert E. Hall & Michael Woodford** (macroeconomic stabilisation)",
    },
    subjectSlug: "international-affairs",
    topicSlugs: ["global-orgs"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "medium",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC Agency & Research" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "In **Research Methodology & Hypothesis Testing** (required under BPATC Circular Clause `খ`), rejecting a **true Null Hypothesis ($H_0$)** at $p = 0.03$ ($\\alpha = 0.05$) commits which error?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "Type-I Error (False Positive, probability $\\alpha$)" },
      { key: "B", markdown: "Type-II Error (False Negative, probability $\\beta$)" },
      { key: "C", markdown: "Sampling Frame Bias" },
      { key: "D", markdown: "Multicollinearity" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "- **Type-I Error ($\\alpha$):** Falsely rejecting a **true** $H_0$ (*False Positive*).\n- **Type-II Error ($\\beta$):** Failing to reject a **false** $H_0$ (*False Negative*).\n- **Statistical Power** $= 1 - \\beta$.",
    },
    subjectSlug: "mental-ability",
    topicSlugs: ["logical-series"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC Agency & Research" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "Which **probability sampling technique** divides a heterogeneous population (e.g., government officers across Grades 9–10 vs 11–12 and ministry vs field offices) into homogeneous **subgroups** and draws random samples within each subgroup?",
    },
    options: [
      { key: "A", markdown: "Snowball Sampling" },
      { key: "B", markdown: "Stratified Random Sampling" },
      { key: "C", markdown: "Convenience Sampling" },
      { key: "D", markdown: "Purposive / Judgmental Sampling" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Stratified Random Sampling** partitions the population into homogeneous strata and samples randomly inside every stratum (unlike **Cluster Sampling**, which randomly selects entire heterogeneous clusters, or non-probability methods like *Purposive, Convenience, and Snowball*).",
    },
    subjectSlug: "mental-ability",
    topicSlugs: ["logical-series"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC Agency & Research" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "In psychometrics & survey research, what is the exact relationship between **Reliability** (e.g., Cronbach's $\\alpha \\ge 0.70$) and **Validity** of a measurement instrument?",
      hasMath: true,
    },
    options: [
      {
        key: "A",
        markdown:
          "Reliability measures consistency/repeatability; Validity measures accuracy of the target construct — a valid instrument is necessarily reliable, but a reliable instrument is NOT necessarily valid",
      },
      {
        key: "B",
        markdown: "A reliable instrument is always 100% valid, even if it measures the wrong construct",
      },
      {
        key: "C",
        markdown: "Cronbach's Alpha measures network bandwidth rather than internal consistency",
      },
      {
        key: "D",
        markdown: "Validity and Reliability are unrelated to Likert-scale surveys",
      },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "A broken scale that consistently adds $+10\\text{ kg}$ is **reliable** (consistent) but **not valid** (inaccurate). Hence **Validity $\\implies$ Reliability**, never the converse. **Cronbach's $\\alpha \\ge 0.70$** verifies internal-consistency reliability across multi-item Likert scales.",
    },
    subjectSlug: "mental-ability",
    topicSlugs: ["logical-series"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "medium",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC Agency & Research" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "In **MS PowerPoint** (used during BPATC's Practical Class/Session Presentation test), which shortcut starts a slide show **from the current slide**, and which view displays **speaker notes & timer privately** to the presenter?",
    },
    options: [
      { key: "A", markdown: "`Shift + F5` (from current slide) and **Presenter View** (`Alt + F5`)" },
      { key: "B", markdown: "`Ctrl + W` and Slide Sorter View" },
      { key: "C", markdown: "`Alt + F4` and Draft View" },
      { key: "D", markdown: "`Ctrl + Z` and Outline Print View" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "`F5` starts from Slide 1; **`Shift + F5`** starts from the **current slide**; **Presenter View** (`Alt + F5`) displays speaker notes, elapsed timer, and next-slide preview privately on the lectern monitor.",
    },
    subjectSlug: "ms-office-ict",
    topicSlugs: ["ms-powerpoint"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC Agency & Research" },
  },
  {
    language: "bn",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "**‘আড়’** (যেমন: *আড়চোখে, আড়পাগলা*) কোন শ্রেণির উপসর্গ এবং বাংলা বর্ণমালায় **অন্তঃস্থ বর্ণ** কোন চারটি?",
    },
    options: [
      { key: "A", markdown: "খাঁটি বাংলা উপসর্গ • অন্তঃস্থ বর্ণ ৪টি: য, র, ল, ব" },
      { key: "B", markdown: "তৎসম উপসর্গ • অন্তঃস্থ বর্ণ ৪টি: শ, ষ, স, হ" },
      { key: "C", markdown: "ফারসি উপসর্গ • অন্তঃস্থ বর্ণ ৪টি: ক, খ, গ, ঘ" },
      { key: "D", markdown: "ইংরেজি উপসর্গ • অন্তঃস্থ বর্ণ ৪টি: ঙ, ঞ, ণ, ন" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "BPATC ২০১৯ নিয়োগ পরীক্ষার প্রশ্নধারা অনুযায়ী: **‘আড়’** খাঁটি বাংলা উপসর্গ (মোট ২১টি খাঁটি বাংলা উপসর্গ), এবং **য, র, ল, ব** হলো ৪টি **অন্তঃস্থ বর্ণ** (*শ, ষ, স, হ* হলো উষ্ম বর্ণ)। এ ছাড়া **ণ-ত্ব ও ষ-ত্ব বিধান কেবল তৎসম শব্দে** প্রযোজ্য (খাঁটি বাংলা ও বিদেশি শব্দে `ষ` বা `ণ` হয় না)।",
    },
    subjectSlug: "bangla",
    topicSlugs: ["bangla-grammar"],
    applicableTracks: ["technical-ict-8-10", "general-9-11", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [{ org: "BPATC", post: "Recruitment Exam", year: 2019, raw: "BPATC 2019" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC Agency & Research" },
  },
  {
    language: "bn",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "নিচের কোন বাক্যটি **ব্যাকরণগতভাবে শুদ্ধ**?",
    },
    options: [
      { key: "A", markdown: "অন্যায়কারীকে কঠোরতম শাস্তি দেওয়া হয়েছে।" },
      { key: "B", markdown: "অন্যায়কারীকে কঠোরতরতম শাস্তি দেওয়া হয়েছে।" },
      { key: "C", markdown: "সকল সদস্যগণ সভায় উপস্থিত ছিলেন।" },
      { key: "D", markdown: "এ কথা প্রমাণ হয়েছে।" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "`কঠোরতরতম` দ্বৈত তুলনামূলক প্রত্যয়জনিত ভুল — শুদ্ধ রূপ **‘কঠোরতম’**। (`সকল সদস্য` বা `সদস্যগণ` হবে; `প্রমাণ` নয়, `প্রমাণিত হয়েছে` হবে।)",
    },
    subjectSlug: "bangla",
    topicSlugs: ["bangla-grammar"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC Agency & Research" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "During Bangladesh's **1971 Liberation War**, who read out the **Proclamation of Independence** at Mujibnagar on 17 April 1971, and aboard which gunboat was **Bir Sreshtho Engine Room Artificer Ruhul Amin** martyred?",
    },
    options: [
      { key: "A", markdown: "Professor M. Yusuf Ali • Gunboat BNS Palash" },
      { key: "B", markdown: "Tajuddin Ahmad • Frigate BNS Padma" },
      { key: "C", markdown: "Syed Nazrul Islam • BNS Bangabandhu" },
      { key: "D", markdown: "M. A. G. Osmani • BNS Surma" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Both facts appeared in BPATC's 2019 GK paper: **Professor M. Yusuf Ali** read the Proclamation of Independence at Baidyanathtala (Mujibnagar) on **17 April 1971**, and **Bir Sreshtho Ruhul Amin** was martyred aboard **BNS Palash** on 10 December 1971 near Khulna.",
    },
    subjectSlug: "bangladesh-affairs",
    topicSlugs: ["liberation-war"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BPATC", post: "Recruitment Exam", year: 2019, raw: "BPATC 2019" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC Agency & Research" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Server `X` handles **$60\\%$** of BPATC portal requests (with a **$2\\%$** high-latency rate) and Server `Y` handles **$40\\%$** (with a **$4\\%$** high-latency rate). Given that a request experienced **high latency**, what is the **Bayes posterior probability** that it came from **Server `Y`**?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$\\frac{4}{7} \\approx 57.14\\%$" },
      { key: "B", markdown: "$\\frac{3}{7} \\approx 42.86\\%$" },
      { key: "C", markdown: "$2.80\\%$" },
      { key: "D", markdown: "$40.00\\%$" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Total high-latency probability: $$P(H) = 0.60(0.02) + 0.40(0.04) = 0.012 + 0.016 = 0.028.$$ By Bayes' Theorem: $$P(Y \\mid H) = \\frac{0.016}{0.028} = \\frac{16}{28} = \\frac{4}{7} \\approx 57.14\\%.$$",
    },
    subjectSlug: "general-math",
    topicSlugs: ["algebra-geometry"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "medium",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC Agency & Research" },
  },

  // ======================== Part 2: BPATC AP Technical CSE & Quantitative Core (32 Qs) ========================
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "Consider `Trainees(id, name, dept_id)` and `Departments(dept_id, dept_name)` where some trainees have **`dept_id IS NULL`**. Which SQL query lists **ALL trainees** along with their department name (displaying `'Unassigned'` when `dept_id` is `NULL`)?",
      code: "SELECT t.name, COALESCE(d.dept_name, 'Unassigned') AS department\nFROM Trainees t\nLEFT JOIN Departments d ON t.dept_id = d.dept_id;",
      codeLang: "sql",
    },
    options: [
      { key: "A", markdown: "The `LEFT JOIN` + `COALESCE` query shown above" },
      { key: "B", markdown: "`INNER JOIN Departments d ON t.dept_id = d.dept_id` (drops `NULL` rows)" },
      { key: "C", markdown: "`WHERE t.dept_id = NULL` (evaluates to UNKNOWN in SQL)" },
      { key: "D", markdown: "`NATURAL JOIN` (drops `NULL` `dept_id` rows)" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "`INNER JOIN` and `= NULL` drop rows where `dept_id IS NULL` because `NULL = NULL` is `UNKNOWN` in SQL three-valued logic. **`LEFT JOIN`** keeps every trainee row and **`COALESCE`** substitutes `'Unassigned'`.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Given a single table `employees(emp_id, full_name, region, manager_id, salary)`, which SQL construct finds all employees working in the **exact same `region` as their manager**?",
    },
    options: [
      {
        key: "A",
        markdown:
          "Self-Join: `FROM employees e INNER JOIN employees m ON e.manager_id = m.emp_id WHERE e.region = m.region`",
      },
      { key: "B", markdown: "`CROSS JOIN` without a `WHERE` clause" },
      { key: "C", markdown: "`GROUP BY manager_id HAVING region = region`" },
      { key: "D", markdown: "`TRUNCATE TABLE employees`" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Because `manager_id` references `emp_id` within the **same** `employees` relation, aliasing the table twice (`e` for employee, `m` for manager) in a **Self-Join** compares `e.region = m.region` cleanly.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "In a **DBMS**, why is a **B+ Tree** preferred over a **Hash Index** for columns queried with `BETWEEN`, `<`, `>`, or `ORDER BY`?",
    },
    options: [
      {
        key: "A",
        markdown:
          "B+ Tree leaf nodes are stored in sorted key order and linked sequentially for fast range scans, whereas Hash Indexes only support exact equality (`=`) lookups",
      },
      { key: "B", markdown: "Hash Indexes sort keys alphabetically in linked leaves" },
      { key: "C", markdown: "B+ Trees require $O(n^2)$ time for point lookups" },
      { key: "D", markdown: "Hash Indexes cannot perform equality (`=`) searches" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**Hash indexing** gives $O(1)$ average exact-match lookup (`WHERE id = 501`) but scatters adjacent keys across buckets, making range queries (`BETWEEN 70 AND 90`) impossible without a full scan. **B+ Trees** handle both logarithmic equality and fast sequential leaf-linked range queries.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["transactions-acid"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "If **`172.16.0.0/16`** is divided into **8 equal subnets**, what are the **CIDR prefix**, **3rd subnet's network address**, and **usable hosts per subnet**?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "`/19` (mask `255.255.224.0`) • 3rd subnet `172.16.64.0/19` • `8,190` usable hosts" },
      { key: "B", markdown: "`/24` (mask `255.255.255.0`) • 3rd subnet `172.16.3.0/24` • `254` usable hosts" },
      { key: "C", markdown: "`/18` (mask `255.255.192.0`) • 3rd subnet `172.16.128.0/18` • `16,382` usable hosts" },
      { key: "D", markdown: "`/20` (mask `255.255.240.0`) • 3rd subnet `172.16.32.0/20` • `4,094` usable hosts" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Borrow $\\log_2(8) = 3$ bits $\\implies /16 + 3 =$ **`/19`** (`255.255.224.0`), block increment $= 256 - 224 = 32$ in the 3rd octet (`0`, `32`, **`64`** for 3rd subnet `172.16.64.0/19`, broadcast `172.16.95.255`). Host bits $= 32 - 19 = 13 \\implies 2^{13} - 2 =$ **`8,190`** usable hosts.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["ip-subnetting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "A **`2.5 KB`** ($1\\text{ KB} = 1024\\text{ B}$) message is sent over a **`1 Gbps`** ($10^9\\text{ bps}$) fiber link of length **`12,000 km`** with propagation speed **$2.4 \\times 10^8\\text{ m/s}$**. What are the **transmission time ($t_{\\text{trans}}$)** and **propagation time ($t_{\\text{prop}}$)**?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$t_{\\text{trans}} = 20.48\\ \\mu\\text{s}$ and $t_{\\text{prop}} = 50\\text{ ms}$" },
      { key: "B", markdown: "$t_{\\text{trans}} = 50\\text{ ms}$ and $t_{\\text{prop}} = 20.48\\ \\mu\\text{s}$" },
      { key: "C", markdown: "$t_{\\text{trans}} = 2.5\\text{ ms}$ and $t_{\\text{prop}} = 5\\text{ ms}$" },
      { key: "D", markdown: "$t_{\\text{trans}} = 1\\text{ s}$ and $t_{\\text{prop}} = 1\\text{ s}$" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Bits $L = 2.5 \\times 1024 \\times 8 = 20{,}480\\text{ bits}$.\n- $$t_{\\text{trans}} = \\frac{L}{R} = \\frac{20{,}480}{10^9} = 20.48\\ \\mu\\text{s}.$$\n- $$t_{\\text{prop}} = \\frac{d}{v} = \\frac{1.2 \\times 10^7\\text{ m}}{2.4 \\times 10^8\\text{ m/s}} = 0.05\\text{ s} = 50\\text{ ms}.$$",
    },
    subjectSlug: "data-communication",
    topicSlugs: ["transmission-media"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Keys **`10, 3, 6, 16, 17, 19`** are inserted in order into an empty hash table of size **$m = 13$** using $h(k) = k \\bmod 13$ with **linear probing** $(h(k) + i) \\bmod 13$. At which indices do **`16`, `17`, and `19`** land?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "`16 → index 4`, `17 → index 5`, `19 → index 7`" },
      { key: "B", markdown: "`16 → index 3`, `17 → index 4`, `19 → index 6`" },
      { key: "C", markdown: "`16 → index 1`, `17 → index 2`, `19 → index 8`" },
      { key: "D", markdown: "`16 → index 11`, `17 → index 12`, `19 → index 0`" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "- `10 → [10]`, `3 → [3]`, `6 → [6]`.\n- `16 mod 13 = 3` (occupied by `3`) $\\implies$ probes **`[4]`**.\n- `17 mod 13 = 4` (occupied by `16`) $\\implies$ probes **`[5]`**.\n- `19 mod 13 = 6` (occupied by `6`) $\\implies$ probes **`[7]`** *(illustrating primary clustering across indices 3–7)*.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["complexity-sorting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Keys **`8, 3, 10, 1, 6, 14, 4, 7, 13`** are inserted sequentially into an empty **Binary Search Tree (BST)**. What is the output of a custom **`(Right → Left → Root)`** recursive traversal?",
    },
    options: [
      { key: "A", markdown: "`13, 14, 10, 7, 4, 6, 1, 3, 8`" },
      { key: "B", markdown: "`1, 3, 4, 6, 7, 8, 10, 13, 14`" },
      { key: "C", markdown: "`8, 3, 1, 6, 4, 7, 10, 14, 13`" },
      { key: "D", markdown: "`1, 4, 7, 6, 3, 13, 14, 10, 8`" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Root is `8`. Visiting **Right subtree of 8** (`10` with right child `14` having left child `13`) in `R → L → Root` order yields `13, 14, 10`. Visiting **Left subtree of 8** (`3` with left `1` and right `6[4,7]`) yields `7, 4, 6` (right of `3`), then `1` (left of `3`), then `3`. Finally visit root **`8`** $\\implies$ **`13, 14, 10, 7, 4, 6, 1, 3, 8`**.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "hard",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "In **RSA cryptography**, given primes **$p = 11$**, **$q = 13$**, and public exponent **$e = 7$**, what are the **private exponent $d$** and the **ciphertext $C$** for plaintext **$M = 9$**?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$d = 103$ and $C = 48$ (with modulus $n = 143$)" },
      { key: "B", markdown: "$d = 17$ and $C = 81$ (with modulus $n = 143$)" },
      { key: "C", markdown: "$d = 7$ and $C = 9$ (with modulus $n = 120$)" },
      { key: "D", markdown: "$d = 23$ and $C = 14$ (with modulus $n = 143$)" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "$n = 11 \\times 13 = 143$ and $\\phi(n) = 10 \\times 12 = 120$. Solve $7d \\equiv 1 \\pmod{120}$: since $7 \\times 103 = 721 = 6(120) + 1$, **$d = 103$**. Ciphertext $C = 9^7 \\bmod 143$: $9^3 = 729 \\equiv 14$, $9^6 \\equiv 196 \\equiv 53$, so $9^7 \\equiv 53 \\times 9 = 477 \\equiv$ **`48`** $\\pmod{143}$.",
    },
    subjectSlug: "cyber-security",
    topicSlugs: ["cryptography-attacks"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In **Software Engineering & Refactoring** (tested in BUET-pattern AP exams like BCIC AP 2025), which **code smell** occurs when **a single logical requirement change forces you to make many small edits across numerous different classes**?",
    },
    options: [
      { key: "A", markdown: "Shotgun Surgery" },
      { key: "B", markdown: "Feature Envy" },
      { key: "C", markdown: "Dead Code" },
      { key: "D", markdown: "Belady's Anomaly" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "- **Shotgun Surgery:** One change requires modifying many classes scattered across the codebase.\n- **Feature Envy:** A method accesses another object's data more than its own.\n- **Duplicate Code:** Copy-pasted logic.\n- **Dead Code:** Unreachable/unused code.",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BCIC", post: "Assistant Programmer", year: 2025, raw: "BCIC AP 2025" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Which Layer-2 LAN attack floods an Ethernet switch with thousands of bogus source MAC addresses to overflow its **CAM table**, forcing the switch to **fail-open and broadcast traffic like a hub**?",
    },
    options: [
      { key: "A", markdown: "MAC Flooding (mitigated via Switch Port Security & sticky/max MAC limits)" },
      { key: "B", markdown: "SQL Injection" },
      { key: "C", markdown: "BGP Route Hijacking" },
      { key: "D", markdown: "Cross-Site Request Forgery (CSRF)" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**MAC Flooding** fills the switch's fixed-size **CAM (Content Addressable Memory)** table so unknown unicast frames flood out all ports, enabling packet sniffing. Enabling **Port Security** (limiting max learned MACs per access port) blocks it.",
    },
    subjectSlug: "cyber-security",
    topicSlugs: ["cryptography-attacks"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "What is the **8-bit 2's complement** representation of hexadecimal **`(65)₁₆`**?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "`(9B)₁₆` (`10011011₂`)" },
      { key: "B", markdown: "`(9A)₁₆` (`10011010₂`)" },
      { key: "C", markdown: "`(65)₁₆` (`01100101₂`)" },
      { key: "D", markdown: "`(E5)₁₆` (`11100101₂`)" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "`(65)₁₆ = 0110 0101₂`. Invert bits (1's complement): `1001 1010₂` (`9A₁₆`). Add `1`: **`1001 1011₂ = (9B)₁₆`** (Quick check: `0x65 + 0x9B = 0x100`).",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["number-systems"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "A production government web server exhibits **very high response latency**, yet monitoring shows **both CPU utilization ($<15\\%$) and RAM usage ($<40\\%$) are low**. What is the most likely root cause?",
    },
    options: [
      {
        key: "A",
        markdown:
          "I/O or lock contention bottleneck (slow disk I/O, unindexed DB lock waits, or upstream network/API timeout)",
      },
      { key: "B", markdown: "ALU floating-point clock saturation" },
      { key: "C", markdown: "Out-of-Memory (OOM) kernel panic" },
      { key: "D", markdown: "L1 instruction cache overheating" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "When threads spend most of their wall-clock time **blocked waiting** on disk I/O, database row/table locks, or slow external network calls, CPU stays idle while request latency spikes.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["scheduling-deadlock"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BCIC", post: "Assistant Programmer", year: 2025, raw: "BCIC AP 2025" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown: "What is the exact output of the following **C program**?",
      code: "#include <stdio.h>\nint main(void) {\n    int a[] = {10, 20, 30, 40, 50};\n    int *p = a;\n    printf(\"%d %d\", *(p + 2), *p + 2);\n    return 0;\n}",
      codeLang: "c",
    },
    options: [
      { key: "A", markdown: "`30 12`" },
      { key: "B", markdown: "`30 30`" },
      { key: "C", markdown: "`20 12`" },
      { key: "D", markdown: "`12 30`" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "`*(p + 2)` accesses `a[2] = 30`, while `*p + 2` dereferences `*p` (`a[0] = 10`) first due to operator precedence and adds `2` $\\implies$ **`30 12`**.",
    },
    subjectSlug: "programming-oop",
    topicSlugs: ["c-cpp-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In C, what is the asymptotic time complexity of computing $\\sum_{i=1}^{N} \\frac{i}{i!}$ using a **single loop that updates a running factorial `fact *= i`**, and what value does this infinite series converge to as $N \\to \\infty$?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$O(N)$ time • converges to Euler's number $e \\approx 2.71828$" },
      { key: "B", markdown: "$O(N^2)$ time • converges to $\\pi \\approx 3.14159$" },
      { key: "C", markdown: "$O(2^N)$ time • diverges to $\\infty$" },
      { key: "D", markdown: "$O(\\log N)$ time • converges to $1.0$" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Maintaining `fact *= i` computes the sum in **$O(N)$** time and $O(1)$ space. Mathematically, $\\sum_{i=1}^{\\infty} \\frac{i}{i!} = \\sum_{i=1}^{\\infty} \\frac{1}{(i-1)!} = \\sum_{k=0}^{\\infty} \\frac{1}{k!} = e \\approx 2.71828$.",
    },
    subjectSlug: "programming-oop",
    topicSlugs: ["c-cpp-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "Which **data structure** implements a **Priority Queue** most efficiently (`insert` and `extract-min/max` in $O(\\log n)$, `peek` in $O(1)$), and which graph search guarantees the **shortest path in an unweighted grid**?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "Priority Queue: Binary Heap • Unweighted Shortest Path: Breadth-First Search (BFS)" },
      { key: "B", markdown: "Priority Queue: Unsorted Linked List • Unweighted Shortest Path: DFS" },
      { key: "C", markdown: "Priority Queue: Stack • Unweighted Shortest Path: Bubble Sort" },
      { key: "D", markdown: "Priority Queue: Hash Table • Unweighted Shortest Path: Kruskal's MST" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "A **Binary Heap** provides $O(1)$ peek and $O(\\log n)$ insertion/deletion for priority queues. **BFS** explores unweighted graphs layer-by-layer via a FIFO Queue, guaranteeing shortest hop count in $O(V + E)$.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "How can a **FIFO Queue** be implemented using **two LIFO Stacks** (`S_in` and `S_out`) so that every `enqueue` and `dequeue` operation runs in **amortized $O(1)$** time?",
      hasMath: true,
    },
    options: [
      {
        key: "A",
        markdown:
          "Push new items onto `S_in`; on `dequeue`, pop from `S_out` (if `S_out` is empty, pop all items from `S_in` into `S_out` once, reversing their order)",
      },
      { key: "B", markdown: "Copy both stacks into a new array and sort on every push" },
      { key: "C", markdown: "Always pop directly from `S_in` without using `S_out`" },
      { key: "D", markdown: "It is mathematically impossible to simulate a Queue with two Stacks" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Each element is pushed onto `S_in` once, moved to `S_out` once, and popped from `S_out` once—total 3 stack operations per element, giving **$O(1)$ amortized** time.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "BPATC's Savar campus allocates **`172.16.40.0/26`** for an ICT training lab. What are the **subnet mask** and **number of usable host IP addresses**?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "Mask `255.255.255.192` • `62` usable hosts" },
      { key: "B", markdown: "Mask `255.255.255.224` • `30` usable hosts" },
      { key: "C", markdown: "Mask `255.255.255.128` • `126` usable hosts" },
      { key: "D", markdown: "Mask `255.255.255.240` • `14` usable hosts" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Host bits $h = 32 - 26 = 6 \\implies 2^6 - 2 =$ **`62`** usable hosts; mask $= 255.255.255.(256-64) =$ **`255.255.255.192`**.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["ip-subnetting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "To securely interconnect BPATC's headquarters in **Savar** with its **4 RPATCs** over the internet at **OSI Layer 3**, and to tag multiple **VLANs** across campus switch trunks at **Layer 2**, which standards are used?",
    },
    options: [
      { key: "A", markdown: "Layer 3 WAN: IPsec VPN (ESP Tunnel Mode) • Layer 2 Trunking: IEEE 802.1Q" },
      { key: "B", markdown: "Layer 3 WAN: Plaintext Telnet • Layer 2 Trunking: IEEE 754" },
      { key: "C", markdown: "Layer 3 WAN: POP3 • Layer 2 Trunking: ASCII" },
      { key: "D", markdown: "Layer 3 WAN: FTP • Layer 2 Trunking: SMTP" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**Site-to-Site IPsec VPN (ESP Tunnel Mode)** encrypts full IP packets between Savar HQ and RPATC branch routers at Layer 3, while **IEEE 802.1Q** adds 4-byte VLAN tags across campus trunk links at Layer 2.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["protocols-routing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "In **Linux server hardening**, why should **`PermitRootLogin no`** be set in `/etc/ssh/sshd_config`, and which `crontab` line runs an `rsync` backup daily at **3:00 PM**?",
    },
    options: [
      {
        key: "A",
        markdown:
          "Blocks direct SSH brute-force against `root` and enforces individual `sudo` audit trails • Cron: `0 15 * * *`",
      },
      {
        key: "B",
        markdown: "Disables the Linux kernel firewall • Cron: `15 0 * * *`",
      },
      {
        key: "C",
        markdown: "Allows passwordless anonymous root login • Cron: `0 3 * * *`",
      },
      {
        key: "D",
        markdown: "Deletes `/var/log/auth.log` • Cron: `* * 15 0 *`",
      },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "`PermitRootLogin no` stops attackers from targeting the known `root` account over SSH and forces named admins to authenticate with SSH keys and escalate via `sudo` (logged per user). In 24-hour cron (`min hour dom mon dow`), **3:00 PM = 15:00** $\\implies$ **`0 15 * * *`**.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["linux-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "In **Operating Systems**, which algorithm checks for a **safe sequence** before granting resource requests to avoid deadlock, and which anomalous effect causes **FIFO page replacement** to suffer *more* page faults when given *more* frames?",
    },
    options: [
      { key: "A", markdown: "Deadlock Avoidance: Banker's Algorithm • FIFO Paging Trap: Belady's Anomaly" },
      { key: "B", markdown: "Deadlock Avoidance: Dijkstra's MST • FIFO Paging Trap: Thrashing Free" },
      { key: "C", markdown: "Deadlock Avoidance: Bubble Sort • FIFO Paging Trap: Amdahl's Law" },
      { key: "D", markdown: "Deadlock Avoidance: CRC-32 • FIFO Paging Trap: Moore's Law" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Edsger Dijkstra's **Banker's Algorithm** avoids deadlock by verifying a **safe state** before allocation. **Belady's Anomaly** occurs in non-stack page replacement (**FIFO**), whereas stack algorithms (**LRU, Optimal**) never exhibit it.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["virtual-memory"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "In **Object-Oriented Programming (C++/Java)**, which feature represents **Compile-Time Polymorphism** vs **Run-Time Polymorphism**, and what is a **`friend` function** in C++?",
    },
    options: [
      {
        key: "A",
        markdown:
          "Compile-time: Method/Operator Overloading • Run-time: Method Overriding • C++ `friend` function: a non-member function granted access to a class's `private` and `protected` members",
      },
      {
        key: "B",
        markdown: "Compile-time: Method Overriding • Run-time: `#define` • `friend` function: inherited by subclasses",
      },
      { key: "C", markdown: "Java supports `friend` functions and multiple class inheritance" },
      { key: "D", markdown: "Overriding requires changing parameter types at compile time" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**Overloading** resolves at compile time; **Overriding** resolves at run time via virtual dispatch. In C++, a **`friend` function** is *not* a member of the class (and friendship is neither inherited nor transitive), yet can access private/protected members.",
    },
    subjectSlug: "programming-oop",
    topicSlugs: ["oop-concepts"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown: "What does the following **Python** snippet print?",
      code: "nums = [1, 2, 3, 4, 5]\nres = [x * x for x in nums if x % 2 == 1]\nprint(res[-1], sum(res))",
      codeLang: "python",
    },
    options: [
      { key: "A", markdown: "`25 35`" },
      { key: "B", markdown: "`16 20`" },
      { key: "C", markdown: "`5 9`" },
      { key: "D", markdown: "`25 55`" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Odd elements `1, 3, 5` square to `res = [1, 9, 25]`. `res[-1]` is **`25`**, and `sum(res)` $= 1 + 9 + 25 =$ **`35`**.",
    },
    subjectSlug: "programming-oop",
    topicSlugs: ["c-cpp-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "In **Java**, why must a class that overrides **`equals(Object o)`** also override **`hashCode()`**?",
    },
    options: [
      {
        key: "A",
        markdown:
          "Equal objects MUST produce identical hash codes so hash-based collections (`HashMap`, `HashSet`) route them to the same bucket",
      },
      { key: "B", markdown: "`javac` refuses to compile any class without `hashCode()`" },
      { key: "C", markdown: "`hashCode()` encrypts heap memory" },
      { key: "D", markdown: "Overriding `hashCode()` disables garbage collection" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Java's contract requires `a.equals(b) == true` $\\implies$ `a.hashCode() == b.hashCode()`. Otherwise `HashMap.get()` / `HashSet.contains()` looks in the wrong hash bucket.",
    },
    subjectSlug: "programming-java",
    topicSlugs: ["jvm-collections"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "In **Web & API Security**, distinguish **HTTP `401` vs `403` vs `500`**, and choose the strongest defense stack against **Stored XSS** in an HTML-enabled CMS:",
    },
    options: [
      {
        key: "A",
        markdown:
          "`401` = Unauthenticated, `403` = Forbidden (no permission), `500` = Internal Server Error • XSS Defense: Allowlist HTML sanitization + Output Encoding + strict `CSP` + `HttpOnly` cookies",
      },
      {
        key: "B",
        markdown: "`401` = Server Crash, `500` = Redirect • XSS Defense: disabling HTTPS",
      },
      {
        key: "C",
        markdown: "`403` = OK, `500` = Cache Hit • XSS Defense: storing passwords in Base64",
      },
      {
        key: "D",
        markdown: "All three codes mean DNS failure",
      },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "`401` = AuthN missing/invalid; `403` = AuthZ denied; `500` = unhandled server-side exception. Preventing Stored XSS in rich-text CMS inputs requires **allowlist sanitization** (e.g., DOMPurify), context-aware **output encoding**, a nonce/strict **`Content-Security-Policy`**, and **`HttpOnly; Secure; SameSite`** session cookies.",
    },
    subjectSlug: "web-technology",
    topicSlugs: ["http-frontend-backend"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "When issuing an official **Digital Signature** on a BPATC e-certificate, which key **signs** the hash and which key **verifies** it?",
    },
    options: [
      { key: "A", markdown: "Signed with Sender's Private Key; verified with Sender's Public Key" },
      { key: "B", markdown: "Signed with Receiver's Public Key; verified with Receiver's Private Key" },
      { key: "C", markdown: "Signed and verified using plain ASCII without keys" },
      { key: "D", markdown: "Signed with DHCP; verified with ARP" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Signing the SHA-256 digest with the **Sender's Private Key** guarantees **authentication, integrity, and non-repudiation**; anyone verifies it with the **Sender's Public Key**.",
    },
    subjectSlug: "cyber-security",
    topicSlugs: ["cryptography-attacks"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "In **Cloud, DevOps & Distributed Systems**, contrast **Horizontal vs Vertical Scaling** and **Docker Containers vs Virtual Machines (VMs)**:",
    },
    options: [
      {
        key: "A",
        markdown:
          "Horizontal scaling adds more nodes (scale out) while Vertical upgrades CPU/RAM on one node (scale up); Containers share the host OS kernel (lightweight) while VMs virtualize hardware with a full guest OS per VM",
      },
      {
        key: "B",
        markdown: "Horizontal scaling adds RAM to one server; Docker requires a separate guest BIOS and kernel per container",
      },
      {
        key: "C",
        markdown: "Vertical scaling adds 100 servers behind a load balancer; VMs cannot run Linux",
      },
      {
        key: "D",
        markdown: "Containers and VMs are both Layer-1 physical cables",
      },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**Scale Out (Horizontal)** adds stateless app instances behind a load balancer; **Scale Up (Vertical)** increases CPU/RAM of one machine. **Docker containers** isolate processes via Linux namespaces/cgroups sharing the host kernel, whereas **VMs** run full guest OS kernels atop a hypervisor.",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Which **Machine Learning** paradigm is appropriate for predicting a **YES / NO** outcome (e.g., whether a trainee completes an online e-Governance module on time based on historical attendance & quiz logs)?",
    },
    options: [
      {
        key: "A",
        markdown:
          "Supervised Binary Classification (e.g., Logistic Regression, Decision Tree, Random Forest, Gradient Boosting)",
      },
      { key: "B", markdown: "Unsupervised K-Means Clustering without labels" },
      { key: "C", markdown: "Apriori Market-Basket Association Only" },
      { key: "D", markdown: "Dijkstra's Shortest Path" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Predicting a discrete two-class target (`Yes/No`, `0/1`) from labeled historical examples is **Supervised Binary Classification**.",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BCIC", post: "Assistant Programmer", year: 2025, raw: "BCIC AP 2025" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "A CPU has a **$90\\%$ cache hit ratio**, cache access time **$t_c = 10\\text{ ns}$**, and main memory access time **$t_m = 100\\text{ ns}$** (sequential lookup: main memory accessed *only* on a miss). What is the **Effective Access Time (EAT)**, and which memory type (**SRAM vs DRAM**) builds CPU cache?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$\\text{EAT} = 20\\text{ ns}$ • CPU Cache uses **SRAM** (flip-flops, fast, no refresh needed)" },
      { key: "B", markdown: "$\\text{EAT} = 110\\text{ ns}$ • CPU Cache uses **DRAM** (capacitors needing periodic refresh)" },
      { key: "C", markdown: "$\\text{EAT} = 55\\text{ ns}$ • CPU Cache uses magnetic tape" },
      { key: "D", markdown: "$\\text{EAT} = 10\\text{ ns}$ • CPU Cache uses EEPROM" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "$$\\text{EAT} = t_c + (1 - h)t_m = 10 + 0.10 \\times 100 = 20\\text{ ns}.$$ **SRAM** (6-transistor latches, no refresh, low latency) builds L1/L2/L3 CPU cache, while **DRAM** (1T1C capacitor cells needing refresh, high density) builds main RAM.",
    },
    subjectSlug: "computer-architecture",
    topicSlugs: ["pipelining-cache"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "In **Computer Architecture & Power Protection**, which CPU register holds the **address of the next instruction to be fetched**, and why does a server room use an **Online Double-Conversion UPS** instead of an Offline UPS?",
    },
    options: [
      {
        key: "A",
        markdown:
          "Program Counter (`PC`) • Online UPS delivers **zero transfer time ($0\\text{ ms}$)** and clean isolated sine-wave power continuously via `AC → DC → AC`",
      },
      {
        key: "B",
        markdown: "Accumulator (`ACC`) • Offline UPS has $0\\text{ ms}$ transfer time",
      },
      {
        key: "C",
        markdown: "Stack Pointer (`SP`) • Online UPS turns on only 5 minutes after a blackout",
      },
      {
        key: "D",
        markdown: "Instruction Register (`IR`) • Offline UPS isolates servers from voltage spikes continuously",
      },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "The **Program Counter (`PC` / `IP`)** points to the next instruction address. An **Online Double-Conversion UPS** continuously powers critical servers from its inverter (`AC → DC → Inverter AC`), giving **`0 ms` switchover time** (unlike Offline/Standby UPS units which take `4–10 ms`).",
    },
    subjectSlug: "computer-fundamentals",
    topicSlugs: ["cpu-processors"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "Which two logic gates are **Universal Gates**, and what does **De Morgan's Law** state for $\\overline{A \\cdot B}$ and $\\overline{A + B}$?",
      hasMath: true,
    },
    options: [
      {
        key: "A",
        markdown:
          "`NAND` and `NOR` • $\\overline{A \\cdot B} = \\overline{A} + \\overline{B}$ and $\\overline{A + B} = \\overline{A} \\cdot \\overline{B}$",
      },
      {
        key: "B",
        markdown: "`AND` and `OR` • $\\overline{A \\cdot B} = \\overline{A} \\cdot \\overline{B}$",
      },
      {
        key: "C",
        markdown: "`XOR` and `XNOR` • $\\overline{A + B} = A + B$",
      },
      {
        key: "D",
        markdown: "`NOT` and `BUFFER` • $\\overline{A \\cdot B} = A + B$",
      },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**NAND** and **NOR** are **universal gates** because any Boolean function can be constructed using either gate type alone. De Morgan's theorems break the bar and flip the operator (`AND ↔ OR`).",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "In **Software Engineering**, what is **McCabe's Cyclomatic Complexity** $V(G)$ for a single function containing **4 binary `if/while` decision predicates**, and what does $V(G)$ bound?",
      hasMath: true,
    },
    options: [
      {
        key: "A",
        markdown:
          "$V(G) = 4 + 1 = 5$ • gives the number of linearly independent paths (upper bound of basis white-box unit tests)",
      },
      { key: "B", markdown: "$V(G) = 2^4 = 16$ • measures disk storage in MB" },
      { key: "C", markdown: "$V(G) = 4 - 1 = 3$ • counts CSS stylesheets" },
      { key: "D", markdown: "$V(G) = 0$ • only applies to HTML static pages" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "By McCabe's formula $V(G) = E - N + 2P = \\text{Predicate Nodes} + 1 = 4 + 1 =$ **`5`** independent basis paths for white-box testing.",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "In **Compiler Design & Automata Theory**, which compiler phase uses a **Deterministic Finite Automaton (DFA)**, which uses a **Context-Free Grammar (CFG)**, and how does an **Interpreter** differ from a **Compiler**?",
    },
    options: [
      {
        key: "A",
        markdown:
          "Lexical Analyzer uses DFA; Syntax Parser uses CFG; Compiler translates the whole program ahead-of-time whereas Interpreter translates/executes statement-by-statement at runtime",
      },
      {
        key: "B",
        markdown: "Lexical Analyzer uses Turing Machine; Syntax Parser uses Regular Expressions",
      },
      {
        key: "C",
        markdown: "Interpreter produces standalone native ELF machine binaries without source code at runtime",
      },
      {
        key: "D",
        markdown: "Compiler cannot detect syntax errors before execution",
      },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**Scanner / Lexical Analysis** recognizes tokens via Regular Expressions & **DFA**; **Syntax Analysis (Parser)** validates hierarchical grammar via **CFG / PDA**.",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["theory-core"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPATC", post: "Assistant Programmer", year: 2027, raw: "BPATC AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BPATC Special", section: "BPATC AP Technical" },
  },
];
