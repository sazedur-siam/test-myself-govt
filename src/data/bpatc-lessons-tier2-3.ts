import type { BpatcStudyLesson } from "./bpatc-lessons-tier1";

export const BPATC_LESSONS_TIER_2: BpatcStudyLesson[] = [
  {
    slug: "research-methodology",
    tier: "tier-2",
    shortTitle: "Research Methodology",
    title: "Research Methodology — BPATC Circular Clause (খ) Complete Guide",
    subtitle: "Designs, sampling, H₀/H₁, Type-I/II errors, validity vs reliability & statistical tests",
    summary:
      "Quantitative vs Qualitative vs Mixed-Methods, Stratified vs Cluster sampling, H₀/H₁, Type-I (α) vs Type-II (β), Validity vs Reliability (Cronbach's α ≥ 0.70)",
    readMinutes: 9,
    practiceLinks: [
      { label: "BPATC & Research MCQs", href: "/questions?q=sampling" },
      { label: "Mental Ability Room", href: "/topics/mental-ability" },
    ],
    keyTakeaways: [
      "Circular Clause (খ) explicitly tests Research Methodology for Assistant Programmer (Sl. 2) and Assistant Director (Sl. 1).",
      "Type-I Error (α): rejecting a TRUE H₀ (false positive). Type-II Error (β): failing to reject a FALSE H₀ (false negative); Power = 1 − β.",
      "Stratified Random Sampling divides into HOMOGENEOUS strata & samples inside ALL; Cluster picks WHOLE heterogeneous clusters.",
      "Validity implies Reliability — never the reverse. Cronbach's α ≥ 0.70 confirms Likert-scale internal consistency.",
    ],
    markdown: `## 1. Quantitative vs. Qualitative vs. Mixed-Methods

| Dimension | Quantitative | Qualitative | Mixed-Methods |
| :--- | :--- | :--- | :--- |
| **Data Type** | Numbers, timestamps, Likert surveys | Interviews, FGDs, observations, case studies | **Both** integrated |
| **Goal** | Test hypotheses ($H_0$ vs $H_1$) & quantify effect | Understand *why/how* processes happen | Combine breadth + depth |
| **Tools** | **SPSS, Stata, R, Python** (\`pandas/scipy\`) | KII, FGD, NVivo thematic coding | **Explanatory Sequential** (Quant → Qual) |
| **BPATC Example** | Pre/post \`d-Nothi\` file-disposal time logs | Interviews explaining office bottlenecks | Quant logs first + KIIs second |

---

## 2. Hypothesis Testing, $p$-Value & Error Matrix

- **Null Hypothesis ($H_0$):** Statement of *no effect / no difference* (e.g., $\\mu_{\\text{post}} = \\mu_{\\text{pre}}$).
- **Alternative Hypothesis ($H_1$):** Statement the researcher seeks evidence for (e.g., $\\mu_{\\text{post}} < \\mu_{\\text{pre}}$).
- **Decision Rule:** If **$p < \\alpha$** (typically $\\alpha = 0.05$), **reject $H_0$** (*statistically significant*). If $p \\ge \\alpha$, *fail to reject $H_0$*.

| Reality \\ Decision | Fail to Reject $H_0$ | Reject $H_0$ |
| :--- | :--- | :--- |
| **$H_0$ is actually TRUE** | Correct Decision ($1 - \\alpha$) | **Type-I Error ($\\alpha$)** — *False Positive* |
| **$H_0$ is actually FALSE** | **Type-II Error ($\\beta$)** — *False Negative* | **Correct — Statistical Power ($1 - \\beta$)** |

---

## 3. Probability vs. Non-Probability Sampling

| Category | Method | Exact Description |
| :--- | :--- | :--- |
| **Probability** *(random, generalizable)* | **Simple Random** | Every member has equal chance |
| | **Systematic** | Pick every $k$-th member from ordered list |
| | **Stratified Random** | Split into **homogeneous strata** (e.g., Gr 9–10 vs 11–12), sample randomly inside **every** stratum |
| | **Cluster** | Split into **heterogeneous clusters** (e.g., upazilas/RPATCs), randomly pick **whole** clusters |
| **Non-Probability** *(exploratory)* | **Purposive / Judgmental** | Expert selects specific informative cases |
| | **Convenience** | Easiest/closest available participants |
| | **Snowball** | Current participants refer future hard-to-reach subjects |
| | **Quota** | Fill fixed category counts non-randomly |

---

## 4. Validity vs. Reliability (Top Exam Trap!)

- **Reliability = Consistency / Repeatability:** Same result across repeated measurements.
  - Measured by: Test–retest, Inter-rater, and **Cronbach's Alpha ($\\alpha$)** for multi-item Likert surveys (**$\\alpha \\ge 0.70$** = acceptable).
- **Validity = Accuracy:** Actually measures the intended construct.
  - Types: **Content** (expert review), **Construct** (convergent/discriminant factor analysis), **Criterion**, **Internal/External** validity.

> **Classic Analogy:** A bathroom scale stuck at \`+10 kg\` gives identical readings every morning (**reliable**), but the weight is wrong (**not valid**). Therefore: **Valid $\\implies$ Reliable, NEVER the reverse.**

---

## 5. Choosing the Right Statistical Test

| Research Question | Variable Types | Statistical Test |
| :--- | :--- | :--- |
| Compare mean scores of **2 independent groups** (STEM vs Non-STEM) | Binary $X$ → Continuous $Y$ | **Independent $t$-test** |
| Compare **same officers before vs after** training | Paired Continuous | **Paired $t$-test** *(or **Wilcoxon** if skewed)* |
| Compare means across **≥3 groups** (4 RPATCs) | Multi-category $X$ → Continuous $Y$ | **One-Way ANOVA** |
| Association between **two categorical** vars (Cadre × Pass/Fail) | Categorical × Categorical | **Chi-Square ($\\chi^2$) Test** |
| Predict continuous score from multiple factors | Multiple $X_i$ → Continuous $Y$ | **Multiple Linear Regression** |

---

## 6. Standard Proposal Structure & PDPA 2026 Ethics

1. **Title** → **Background & Problem Statement** → **Objectives / Research Questions / Hypotheses**
2. **Literature Review & Gap** → **Methodology** (design, sampling, instrument, analysis, ethics)
3. **Timeline & Budget** → **References** (typically **APA 7th edition**)
- **Ethics Rule (PDPA 2026):** Obtain informed consent and **truly anonymize** (not merely pseudonymize!) officer IDs and sensitive administrative records.
`,
  },
  {
    slug: "cyber-data-laws-2026",
    tier: "tier-2",
    shortTitle: "2026 Cyber Laws",
    title: "2026 Cyber & Data-Governance Legal Triad — CSA, PDPA & NDMA",
    subtitle: "Why pre-2025 digests are outdated: Act 81, Act 63, Act 80, NRDEX & BB CSF v1.0",
    summary:
      "Cyber Security Act 2026 (Act 81, NCSA), Personal Data Protection Act 2026 (Act 63), National Data Management Act 2026 (Act 80, NRDEX APIs, max fine 25 lakh)",
    readMinutes: 7,
    practiceLinks: [
      { label: "Cyber Security Q-Bank", href: "/topics/cyber-security" },
      { label: "BPATC Legal MCQs", href: "/questions?q=NRDEX" },
    ],
    keyTakeaways: [
      "CSA 2026 (Act No. 81) replaces the 2025 Ordinance & CSA 2023; establishes NCSA under ICT Division.",
      "PDPA 2026 (Act No. 63) is Bangladesh's FIRST standalone personal-data privacy law (rooted in Constitution Art. 43).",
      "NDMA 2026 (Act No. 80) creates the National Data Management Authority & governs NRDEX inter-agency APIs (max fine BDT 25 lakh).",
      "BB Cyber Security Framework v1.0 (deadline 31 Dec 2026) mandates CISO, MFA, and 72-hour critical incident reporting.",
    ],
    markdown: `## 1. Side-by-Side Comparison of Bangladesh's 2026 Legal Triad

> **Important:** Avoid pre-2025 ICT guides referencing the *Digital Security Act 2018* or *CSA 2023* as current law. Always verify nuances against the authentic Bangla gazette text.

| Feature | **Cyber Security Act, 2026** | **Personal Data Protection Act, 2026** | **National Data Management Act, 2026** |
| :--- | :--- | :--- | :--- |
| **Act Number** | **Act No. 81 of 2026** | **Act No. 63 of 2026** | **Act No. 80 of 2026** |
| **Date / Timeline** | Published Apr 2026; amended Jul 2026 (*Act No. 99*, deleting s. 20; AI-content provision) | Dated 10 Apr 2026 (certain sections deferred ~18 months post-Act) | Dated 10 Apr 2026 |
| **Core Agency** | **National Cyber Security Agency (NCSA)** under ICT Division | Regulated by **National Data Management Authority** | **National Data Management Authority (NDMA)** |
| **Core Mandate** | Repeals 2025 Ordinance / CSA 2023; CII protection, annual audits (s. 16(2)), quarterly risk monitoring, prompt reporting to **BGD e-GOV CIRT** | First standalone privacy law (**Article 43**): data fiduciary/processor model, consent withdrawal, access/correction/erasure, child-profiling ban, breach notice (s. 20), CDO, CII/restricted data localisation | Inter-agency data exchange via **NRDEX** secured APIs & **Data Resharing Agreements** (s. 23) |
| **Notable Penalty / Trap** | Removed contentious CSA 2023 ss. 21, 24–29, 31 & 34 (per 2025–26 reports) | Distinguish **anonymization** (irreversible) from **pseudonymization** | Admin fines up to **BDT 25 lakh** (s. 42(2)); 30-day appeal to ICT Act s. 68 tribunal |

---

## 2. Bangladesh Bank Cyber Security Framework v1.0 (2026)

- Issued **29 March 2026**; compliance deadline **31 December 2026** (*distinct from legacy v4.0*).
- Aligned with **NIST CSF** for banks, finance companies, MFS, PSPs, and PSOs.
- Requires: qualified **CISO**, **MFA** across critical systems, real-time monitoring, and **72-hour critical incident reporting** to **Bangladesh Bank** and **BGD e-GOV CIRT**.

---

## 3. What This Means for an Assistant Programmer (Written/Viva Angle)

Whenever asked to design a government portal, API, or database, explicitly mention these **compliance-by-design** practices:
1. **Least-Privilege RBAC + MFA** (never expose admin endpoints or raw DB ports).
2. **Encryption** in transit (**TLS 1.3**) and at rest (**AES-256**).
3. **API Exchange** via **NRDEX-style authenticated gateways** with signed Data Resharing Agreements (NDMA 2026).
4. **Data Minimization & Retention** — collect only necessary personal fields, maintain a processing register, support consent withdrawal (PDPA 2026).
5. **Audit Logging & Incident Escalation** — immutable logs + rapid **BGD e-GOV CIRT / NCSA** reporting path (CSA 2026).
`,
  },
  {
    slug: "bpatc-profile-2027",
    tier: "tier-2",
    shortTitle: "BPATC Profile",
    title: "BPATC Institutional Profile & Oct 2026 Circular (As of Jan 2027)",
    subtitle: "New Rector Md. Ashraful Islam, Act 64/2018, 6 MDS divisions, FTC/ACAD/SSC/PPMC & RPATCs",
    summary:
      "Rector Md. Ashraful Islam (joined 31 Dec 2026), Act 64 of 2018, 6 MDS divisions, FTC (23 mod), ACAD (850 marks), SSC (750 marks, AI & Cyber), PPMC, 4+4 RPATCs",
    readMinutes: 6,
    practiceLinks: [
      { label: "BPATC Profile & Law Drill (18 Qs)", href: "/questions?q=BPATC" },
      { label: "Bangladesh Affairs Room", href: "/topics/bangladesh-affairs" },
    ],
    keyTakeaways: [
      "NEW RECTOR (joined 31 Dec 2026!): Md. Ashraful Islam (BCS Admin 15th Batch) — do NOT cite former Rector Sayeed Mahbub Khan!",
      "Established 28 April 1984 (54 acres, Savar) merging BASC, NIPA, COTA & STI; governed by BPATC Act, 2018 (Act No. 64).",
      "2026–27 Training Calendar: ACAD = 850 marks (updated from 2024's 1,000); SSC = 750 marks (final module: AI & Cybersecurity).",
      "Oct 2026 Circular: Memo 05.01.2672...26.1286 • Sl. 2 Assistant Programmer (Gr-9, 02 posts, BDT 44,000–105,900/-).",
    ],
    markdown: `## 1. Quick-Memorize Institutional Facts

| Fact | Verified Detail (as of January 2027) |
| :--- | :--- |
| **Full Name & HQ** | **Bangladesh Public Administration Training Centre (BPATC)** • Savar, Dhaka-1343 (**54 acres**) |
| **Establishment** | **28 April 1984** (merged **BASC, NIPA, COTA, and STI**) |
| **Governing Statute** | **BPATC Act, 2018 (Act No. 64 of 2018)**, passed 14 Nov 2018 (repeals 1984 Ordinance XXVI) |
| **Ministry** | **Ministry of Public Administration (MoPA)** |
| **Board Chairperson** | A **Minister nominated by the Government** (Sec. 5(1)(a)) |
| **Current Rector (Sec. 8)** | **Md. Ashraful Islam** (ID 6321, **BCS Admin 15th Batch**, joined **31 December 2026**; ex-Rector NADA & ex-Secretary Liberation War Affairs) |
| **Former Rector (Trap!)** | *Sayeed Mahbub Khan* (old banners still show him — **do not cite as current!**) |
| **6 MDS Divisions** | \`P&S\` (Programme & Studies), \`R&C\` (Research & Consultancy), \`M&PA\`, \`D&E\`, \`M&D\`, \`P&D\` |
| **Existing 4 RPATCs** | **Dhaka** (49 New Eskaton, cap 200), **Chattogram**, **Rajshahi** (Kazihata, cap 180), **Khulna** (Soto Boyra, cap 120) |
| **Planned 4 New RPATCs** | **Barishal, Sylhet, Rangpur, Mymensingh** |
| **FY 2025–26 Output** | **39 programmes • 2,412 participants** |
| **Official Journals** | ***Bangladesh Journal of Public Administration (BJPA)*** & ***লোকপ্রশাসন সাময়িকী*** |
| **Hotlines Listed** | \`333\` (Govt Info), \`999\` (Emergency), \`102\` (Fire Service) |

---

## 2. Four Flagship Career Courses (2026–2027 Calendar)

| Acronym | Full Course Name | Target Officers | Key 2026–27 Detail |
| :--- | :--- | :--- | :--- |
| **FTC** | Foundation Training Course | Newly recruited **BCS Cadres** | **23 modules** across **5 thematic areas** |
| **ACAD** | Advanced Course on Administration & Development | **Deputy Secretaries** & equiv. | 60 days BPATC + 10 days overseas • **850 marks** (\`400\` indiv. + \`450\` group) |
| **SSC** | Senior Staff Course | **Joint Secretaries** & equiv. | **750 marks** • Final module: **AI & Cybersecurity** |
| **PPMC** | Policy Planning & Management Course | **Additional Secretaries** | Macro policy formulation & strategic governance |

> **Data Vintage Alert:** BPATC's 2024 handbook listed ACAD on 1,000 marks; the **2026–2027 Training Calendar updates it to 850 marks**.

---

## 3. Your Oct 2026 Circular & Clause (খ) Summary

- **Memo:** \`05.01.2672.000.125.11.0016.26.1286\` (15 Oct 2026 / 30 Ashwin 1433) • **39 total posts** across 9 categories.
- **Sl. 2 — Assistant Programmer:** **02 posts**, **Grade-9**, **BDT 44,000–105,900/-** (9th Pay Scale 2026).
- **Clause (খ):** Assesses **Bangla, English, Information Technology, Research Methodology, Presentation & Communication** across **Written, Viva-voce & Practical (Class/Session)** — **journal publications get preference**.
- **Digital Platforms You Would Support:** **BPATC ERP**, **webmail**, **d-Nothi / e-Nothi**, **E-Library**, **Institutional Repository**, **Online Registration & Payment**, **ICT Roadmap**, **4IR Action Plan**, **GPMS**, **GRS**, **RTI**, **NIS**.
`,
  },
  {
    slug: "egov-focus-session",
    tier: "tier-2",
    shortTitle: "e-Gov & Session",
    title: "e-Governance, Focus Writing, Translation & 10-Min Practical Session",
    subtitle: "d-Nothi, e-GP (BPPA), Focus essay blueprints, B↔E official translations & viva pitch",
    summary:
      "d-Nothi (Doptor/OIDC), e-GP (BPPA / PPR 2026), GPMS, B↔E Admin/ICT Translation, 10-min Practical Micro-Session",
    readMinutes: 8,
    practiceLinks: [
      { label: "View Full Written Bank", href: "/bpatc" },
    ],
    keyTakeaways: [
      "BPPA (Bangladesh Public Procurement Authority) replaced CPTU to regulate mandatory e-GP under PPR 2026.",
      "d-Nothi operates across 19,000+ offices integrated via Doptor API and OpenID Connect SSO.",
      "Practical Session (Clause খ): follow the 6×6 slide rule, open with a 1-min hook, include an interactive check, and finish 30s early.",
      "Always pair English focus essays with concise data/law citations (Act 81, Act 63, Act 80, NRDEX, SSC AI module).",
    ],
    markdown: `## 1. Bangladesh e-Governance Stack (2026 Snapshot)

| Platform | Authority / Core Stack | Key Exam Point |
| :--- | :--- | :--- |
| **\`d-Nothi\` / \`e-Nothi\`** | a2i • **Doptor API + OpenID Connect SSO** | Paperless file management across **19,000+ offices** & 150,000+ users; Central Billing integrates 21,471 registered offices. |
| **\`e-GP\` (\`eprocure.gov.bd\`)** | **BPPA** *(replaced CPTU)* | **PPR 2025–2026** mandates e-GP wherever supported (s. 65(1)) with NID-verified tenderers. |
| **\`GPMS\`** | Cabinet Division / Ministries | Government Performance Monitoring System (replaces legacy APA tracking nomenclature where updated). |
| **\`GRS / RTI / NIS\`** | Transparency Portals | Grievance Redress System, Right to Information, National Integrity Strategy. |

---

## 2. Two Ready Focus-Writing Blueprints (180–250 Words)

### Essay 1: Cybersecurity & Data Governance in Bangladesh's Public Sector (2026)
1. **Hook / Scale:** \`d-Nothi\`, \`e-GP\`, and digital payment portals power daily governance across thousands of offices.
2. **2026 Legal Triad:** Cite **CSA 2026 (Act 81, NCSA)**, **PDPA 2026 (Act 63)**, and **NDMA 2026 (Act 80, NRDEX)**.
3. **Operational Risks:** Unpatched firewalls, phishing, ransomware, and siloed legacy apps.
4. **Controls:** MFA, Zero-Trust APIs, annual pentesting, immutable 3-2-1 backups, and **BPATC-led cyber hygiene training**.

### Essay 2: Artificial Intelligence in Civil Service Training & Governance
1. **Anchor:** BPATC's **Senior Staff Course (SSC)** final module explicitly covers **AI & Cybersecurity**.
2. **Upsides:** Citizen grievance triage, procurement anomaly detection, policy summarization, adaptive LMS learning.
3. **Risks & Guardrails:** Hallucinations, bias, deepfakes, PDPA 2026 leakage → require **human-in-the-loop review**, true anonymization, and compliance with the 2026 AI-content cyber amendment.

---

## 3. Official Public-Admin & ICT Translation Patterns

| Bangla → English Key Phrase | English Equivalent |
| :--- | :--- |
| স্বচ্ছতা ও জবাবদিহিতা নিশ্চিত করতে | *to ensure transparency and accountability* |
| সময়ের দাবি | *a demand of the time* |
| অভিজ্ঞতালব্ধ উপাত্ত | *empirical data* |
| আন্তঃসংযোগ / আন্তঃচালনাযোগ্যতা | *interoperability* |
| সুশাসন | *good governance* |
| গোপনীয়তা ও সাইবার নিরাপত্তা | *confidentiality and cybersecurity* |

---

## 4. 10–12 Minute Practical Class/Session Blueprint (Clause খ)

**Recommended Topics:** *"Cyber Hygiene & Phishing Defense"*, *"PDPA 2026 Basics in Daily Office Work"*, or *"Relational Databases in Plain Language"*.

| Time | Segment | Technique |
| :---: | :--- | :--- |
| **0–1 min** | **Hook** | Open with 1 realistic fake \`d-Nothi\` phishing email screenshot. |
| **1–2 min** | **Objectives** | Show 2–3 measurable outcomes on Slide 1. |
| **2–7 min** | **Visual Demo** | Follow **6×6 rule** (≤6 bullets, ≤6 words, ≥24pt font); do 1 live URL/header inspection. |
| **7–9 min** | **Interactive Check** | Ask the board 1 diagnostic question (adult-learning / andragogy). |
| **9–11 min** | **3-Point Checklist** | *Enable MFA • Check \`.gov.bd\` domain • Report to BGD e-GOV CIRT.* Finish early! |

- **Presenter View Shortcut:** **\`Alt + F5\`** (private notes + timer) • **From Current Slide:** **\`Shift + F5\`**.
- **90-Second Viva Tip:** Bring original NID, degrees, proper-channel NOC (if employed), citizenship certificate, and if published, summarize your paper in *Gap → Data → Method → Metric → Limitation*.
`,
  },
];

export const BPATC_LESSONS_TIER_3: BpatcStudyLesson[] = [
  {
    slug: "bangla-bpatc-grammar",
    tier: "tier-3",
    shortTitle: "Bangla Grammar",
    title: "Bangla Grammar — BPATC 2019 Pattern High-Yield Sheet",
    subtitle: "উপসর্গ, ধ্বনি ও বর্ণ (অন্তঃস্থ/উষ্ম), ণ-ত্ব ও ষ-ত্ব বিধান, সন্ধি, সমাস ও বাক্যশুদ্ধি",
    summary:
      "Bangla (BPATC 2019 Pattern): খাঁটি বাংলা উপসর্গ ('আড়'), অন্তঃস্থ বর্ণ (য, র, ল, ব), ণ-ত্ব ও ষ-ত্ব বিধান (তৎসম), বানান ও বাক্যশুদ্ধি ('কঠোরতম')",
    readMinutes: 7,
    practiceLinks: [
      { label: "Bangla Topic Room", href: "/topics/bangla" },
    ],
    keyTakeaways: [
      "খাঁটি বাংলা উপসর্গ ২১টি ('আড়' যেমন আড়চোখে/আড়পাগলা — BPATC 2019); তৎসম উপসর্গ ২০টি।",
      "অন্তঃস্থ বর্ণ ৪টি: য, র, ল, ব • উষ্ম বর্ণ ৪টি: শ, ষ, স, হ।",
      "ণ-ত্ব ও ষ-ত্ব বিধান কেবল তৎসম শব্দে প্রযোজ্য (খাঁটি বাংলা ও বিদেশি শব্দে কখনো 'ষ' বা 'ণ' হয় না)।",
      "দ্বৈত তুলনামূলক প্রত্যয় ('কঠোরতরতম') ও বাহুল্যদোষ ('সকল সদস্যগণ') পরিহার করুন।",
    ],
    markdown: `## ১. উপসর্গ (Prefix) — সবচেয়ে বেশি আসা প্রশ্ন

- **খাঁটি বাংলা উপসর্গ (২১টি):** *অ, অঘা, অজ, অনা, আ, **আড়**, আন, আব, ইতি, ঊন, কদ, কু, নি, পাতি, বি, ভর, রাম, স, সা, সু, হা*
  - **BPATC 2019 প্রশ্ন:** *‘আড়’ কোন শ্রেণির উপসর্গ?* → **খাঁটি বাংলা উপসর্গ** (যেমন: *আড়চোখে, আড়পাগলা*)।
- **তৎসম / সংস্কৃত উপসর্গ (২০টি):** *প্র, পরা, অপ, সম, নি, অব, অনু, নির, দুর, বি, সু, উৎ, অধি, পরি, প্রতি, অতি, অপি, অভি, উপ, আ*
- **৪টি উপসর্গ উভয় শ্রেণিতেই আছে:** **আ, সু, বি, নি** (*"আসুবি নি"*)।
- **বিদেশি উপসর্গ (ফারসি/আরবি/ইংরেজি):** *কার, দর, না, নিম, ফি, বদ, বে, বর, কম* (ফারসি); *আম, খাস, লা, গর, বাজে* (আরবি); *ফুল, হাফ, হেড, সাব* (ইংরেজি)।

---

## ২. ধ্বনি ও বর্ণ (BPATC 2019 Favorites)

| বর্ণের শ্রেণি | বর্ণসমূহ | সংখ্যা |
| :--- | :--- | :---: |
| **স্পর্শ বর্ণ** | \`ক\` থেকে \`ম\` পর্যন্ত (৫টি বর্গ) | ২৫ |
| **অন্তঃস্থ বর্ণ** | **\`য, র, ল, ব\`** | ৪ |
| **উষ্ম বর্ণ (শিস ধ্বনি)** | **\`শ, ষ, স, হ\`** | ৪ |
| **পরাশ্রয়ী বর্ণ** | \`ং, ঃ, ঁ\` | ৩ |
| **মৌলিক স্বরধ্বনি** | অ, আ, ই, উ, এ, ও, অ্যা | ৭ |

---

## ৩. ণ-ত্ব ও ষ-ত্ব বিধানের মূল নিয়ম

- **মৌলিক শর্ত:** ণ-ত্ব ও ষ-ত্ব বিধান **কেবল তৎসম (সংস্কৃত) শব্দে** প্রযোজ্য!
  - **খাঁটি বাংলা ও বিদেশি শব্দে** \`ষ\` বা \`ণ\` বসে না (যেমন: *কান, রানী, স্টেশন, ফটো, জিনিস, পোশাক*)।
- **ণ-ত্ব বিধানের দ্রুত নিয়ম:**
  1. **ঋ, র, ষ** এবং **রেফ (র্)**-এর পর \`ণ\` হয় (*ঋণ, বর্ণ, ঘৃণা, বর্ষণ, তৃণ*)।
  2. **ট-বর্গের** যুক্তব্যঞ্জনে \`ণ\` হয় (*ঘণ্টা, কণ্ঠ, কাণ্ড, লুণ্ঠন*)।
- **ষ-ত্ব বিধানের দ্রুত নিয়ম:**
  1. **অ/আ** ভিন্ন অন্য স্বর (**ই, ঈ, উ, ঊ, এ, ঐ, ও, ঔ**) বা **ক, র**-এর পর \`ষ\` হয় (*অভিষেক, ভবিষ্যৎ, পরিষ্কার, পুরস্কার নয়—পুরস্কার ব্যতিক্রম!*)।
  2. **ট, ঠ**-এর পূর্বে \`ষ\` হয় (*কষ্ট, বৃষ্টি, নিষ্ঠা, পৃষ্ঠা*)।
- **স্বভাবতই \`ণ\`:** *চাণক্য মাণিক্য গণ, বাণিজ্য লবণ মণ...*
- **স্বভাবতই \`ষ\`:** *ভাষা, আষাঢ়, মানুষ, ঔষধ, কলুষ, পাষাণ, বিষ...*

---

## ৪. বানান ও বাক্যশুদ্ধির কমন ট্র্যাপ

| অশুদ্ধ বাক্য / বানান | শুদ্ধ রূপ | ভুলের ধরন |
| :--- | :--- | :--- |
| অন্যায়কারীকে **কঠোরতরতম** শাস্তি দেওয়া হয়েছে। | অন্যায়কারীকে **কঠোরতম** শাস্তি দেওয়া হয়েছে। | দ্বৈত তুলনামূলক প্রত্যয় |
| **সকল সদস্যগণ** সভায় উপস্থিত ছিলেন। | **সকল সদস্য** / **সদস্যগণ** উপস্থিত ছিলেন। | বাহুল্যদোষ |
| এ কথা **প্রমাণ** হয়েছে। | এ কথা **প্রমাণিত** হয়েছে। | পদপ্রয়োগজনিত ভুল |
| তিনি **স্বস্ত্রীক** এসেছেন। | তিনি **সস্ত্রীক** এসেছেন। | বানান ভুল (*‘স’ = সহিত*) |
| **সমীচিন / পিপিলিকা / মুমুর্ষু** | **সমীচীন / পিপীলিকা / মুমূর্ষু** | ই-কার / ঈ-কার / উ-কার / ঊ-কার |
`,
  },
  {
    slug: "english-math-probability",
    tier: "tier-3",
    shortTitle: "English & Math",
    title: "English Grammar, Work/Pipes, 9th Pay Scale & Bayes' Probability",
    subtitle: "High-frequency grammar traps plus step-by-step no-calculator math formulas",
    summary:
      "English & Quantitative Math: SVA, Prepositions, Clauses, Pipes/Work, 9th Pay Scale 70% phased basic (BDT 37,400) & Bayes' Server Latency (4/7 ≈ 57.14%)",
    readMinutes: 7,
    practiceLinks: [
      { label: "English Topic Room", href: "/topics/english" },
      { label: "General Math Room", href: "/topics/general-math" },
    ],
    keyTakeaways: [
      "With 'along with / as well as / together with', the verb agrees with the FIRST subject; with 'neither...nor', it agrees with the NEAREST subject.",
      "Pipes & Work: Combined fill time = (A × B) / (A + B). Example: 4h & 6h → 24 / 10 = 2.4h (2h 24m).",
      "9th Pay Scale (Jan–Jun 2027, 70% phase): Gr-9 Step-1 (22k → 44k) payable basic = 22,000 + 0.70×22,000 = BDT 37,400.",
      "Bayes' Theorem reverses conditional probability: P(Y | H) = [P(Y)·P(H|Y)] / P(H).",
    ],
    markdown: `## 1. High-Yield English Grammar Rules

| Rule Area | Core Pattern | Quick Example |
| :--- | :--- | :--- |
| **Subject–Verb Agreement** | \`A as well as / along with B\` → agrees with **A** | *The Director, along with the officers, **is** attending.* |
| **Correlative Pairs** | \`Either A or B / Neither A nor B\` → agrees with **B (nearest)** | *Neither the server nor the routers **are** online.* |
| **Gerund after \`to\`** | \`look forward to, used to, accustomed to, object to\` + **V-ing** | *I look forward to **hearing** from you.* |
| **Conditionals** | Type 2: \`If + V2, would + V1\` • Type 3: \`If + had V3, would have V3\` | *If he **had studied**, he **would have passed**.* |
| **Subjunctive** | \`suggest/insist/mandate/vital that + S + V(base)\` | *BPATC requires that every trainee **submit** the report.* |
| **Prepositions** | \`comply WITH\`, \`adhere TO\`, \`proficient IN\`, \`abide BY\`, \`exempt FROM\`, \`conducive TO\` | *Memorize these 6 official-register pairs!* |

---

## 2. Quantitative Math Models (No Calculator Needed!)

### Model 1: Pipes & Work Shortcut
$$T_{\\text{together}} = \\frac{a \\cdot b}{a + b}$$
- **Example:** Pipe A fills in \`4 hr\`, Pipe B in \`6 hr\`:
  $$\\frac{1}{4} + \\frac{1}{6} = \\frac{5}{12} \\implies T = \\frac{12}{5} = 2.4\\text{ hr} = \\mathbf{2\\text{ hr } 24\\text{ min}}$$

### Model 2: 9th Pay Scale 2026 Phased Basic (Jan–Jun 2027)
- 2015 Grade-9 Step-1 = \`BDT 22,000\` • 2026 Grade-9 Step-1 = \`BDT 44,000\`.
- Total increase = $44{,}000 - 22{,}000 =$ **\`BDT 22,000\`**.
- Jan–Jun 2027 phase (**70% of increase**): $0.70 \\times 22{,}000 =$ **\`BDT 15,400\`**.
- Payable phased basic = $22{,}000 + 15{,}400 =$ **\`BDT 37,400\`**.
  *(Jul–Dec 2026 = 40% → 30,800 • Jul 2027 = 100% → 44,000.)*

### Model 3: Bayes' Theorem — Server Latency (Bank AP Classic)
Server \`X\` handles **60%** of traffic (**2%** slow); Server \`Y\` handles **40%** (**4%** slow). Find $P(Y \\mid H)$:
1. Total slow probability:
   $$P(H) = (0.60)(0.02) + (0.40)(0.04) = 0.012 + 0.016 = \\mathbf{0.028\\ (2.8\\%)}$$
2. Posterior probability (came from Server \`Y\`):
   $$P(Y \\mid H) = \\frac{0.016}{0.028} = \\frac{16}{28} = \\mathbf{\\frac{4}{7} \\approx 57.14\\%}$$

### Model 4: Fast Percentage & Profit Tricks
- **Successive $a\\%$ and $b\\%$ change:** Net $= a + b + \\frac{ab}{100}$ (e.g., $+20\\%$ then $-20\\%$ = **$-4\\%$**!).
- **Mental Division Trick:** Cancel common zeros/factors before multiplying (e.g., \`0.016 / 0.028 = 16 / 28 = 4 / 7\`).
`,
  },
  {
    slug: "se-cloud-architecture",
    tier: "tier-3",
    shortTitle: "SE, Cloud & Arch",
    title: "Software Engineering, Cloud, Digital Logic & Computer Architecture",
    subtitle: "Code smells, Docker vs VMs, scaling, universal gates, 2's complement, EAT & Online UPS",
    summary:
      "SE, Cloud & Architecture: Code Smells (Shotgun Surgery, Feature Envy), Horizontal vs Vertical scaling, Docker vs VM, 2's Comp (65₁₆ → 9B₁₆), EAT (20 ns), SRAM/DRAM, Online UPS (0 ms)",
    readMinutes: 8,
    practiceLinks: [
      { label: "Software Eng Room", href: "/topics/software-engineering" },
      { label: "Architecture Room", href: "/topics/computer-architecture" },
      { label: "Digital Logic Room", href: "/topics/digital-logic" },
    ],
    keyTakeaways: [
      "Good design = High Cohesion, Low Coupling. V(G) = E − N + 2P = Predicate Nodes + 1.",
      "Horizontal scaling adds nodes (scale out); Vertical upgrades CPU/RAM on one node (scale up).",
      "Universal gates: NAND and NOR. Online Double-Conversion UPS = 0 ms transfer time (AC → DC → AC).",
      "Sequential EAT = t_c + (1 − h) t_m; CPU cache uses fast refresh-free SRAM, main RAM uses DRAM.",
    ],
    markdown: `## 1. Software Engineering & Code Smells

- **Golden Design Rule:** **High Cohesion** (focused module) & **Low Coupling** (minimal inter-module dependency).
- **Verification vs Validation:** *Building the product right* (meets specs) vs *Building the right product* (meets user needs).
- **Cyclomatic Complexity:** $V(G) = E - N + 2P = \\text{Binary Decisions} + 1$ (basis white-box unit tests).

| Code Smell (BUET-Pattern Favorite) | Exact Meaning |
| :--- | :--- |
| **Shotgun Surgery** | One logical change forces edits across **many different classes**. |
| **Feature Envy** | A method uses **another class's data** more than its own. |
| **Duplicate Code** | Repeated logic across modules risking inconsistent fixes. |
| **Dead Code** | Unreachable branches / unused variables adding maintenance drag. |

---

## 2. Cloud, DevOps & AI/ML Quick Distinctions

| Comparison | Option A | Option B |
| :--- | :--- | :--- |
| **Scaling** | **Horizontal (Scale Out):** add more servers behind LB | **Vertical (Scale Up):** add CPU/RAM to one node |
| **Isolation** | **Docker Container:** shares host OS kernel (fast, lightweight) | **VM:** full guest OS kernel per VM via hypervisor |
| **Cloud Models** | **IaaS:** you manage OS+app • **PaaS:** you manage app+data | **SaaS:** ready-to-use software |
| **ML Paradigm** | **Supervised Binary Classification:** YES/NO labels (LogReg, RF) | **Unsupervised Clustering:** unlabeled groups (K-Means) |

---

## 3. Digital Logic: Universal Gates, De Morgan & 2's Complement

- **Universal Gates:** **\`NAND\`** and **\`NOR\`** (minimum NAND for 2-input \`XOR\` = **4**; min NOR = **5**).
- **De Morgan's Laws:** $\\overline{A \\cdot B} = \\overline{A} + \\overline{B}$ and $\\overline{A + B} = \\overline{A} \\cdot \\overline{B}$.
- **8-bit 2's Complement of \`(65)₁₆\`:**
  - \`(65)₁₆ = 0110 0101₂\` → Invert: \`1001 1010₂\` (\`9A₁₆\`) → Add \`1\`: **\`1001 1011₂ = (9B)₁₆\`** *(check: \`0x65 + 0x9B = 0x100\`)*.

---

## 4. Computer Architecture, Memory & Power Protection

- **Key CPU Registers:** **\`PC\`** (next instruction address), \`IR\` (current instruction), \`MAR\` (memory address), \`MDR\` (memory data), \`SP\` (stack top), \`ACC\` (ALU result).
- **SRAM vs DRAM:** **SRAM** (6T flip-flops, ultra-fast, **no refresh**, expensive → **L1/L2/L3 Cache**) vs **DRAM** (1T1C capacitor, **needs refresh**, dense/cheap → **Main RAM**).
- **Effective Access Time (EAT):**
  - *Sequential lookup:* $\\text{EAT} = t_c + (1 - h)t_m$ (e.g., $h=0.9, t_c=10, t_m=100 \\implies \\mathbf{20\\text{ ns}}$).
  - *Simultaneous lookup:* $\\text{EAT} = h\\cdot t_c + (1-h)t_m$ ($= 19\\text{ ns}$).
- **RISC vs CISC:** RISC uses fixed-length simple instructions + load/store + heavy pipelining (ARM/RISC-V); CISC uses variable-length complex instructions (x86).
- **Offline vs Online UPS:** Offline switches in \`4–10 ms\` during outage; **Online Double-Conversion UPS** powers servers continuously via \`AC → DC → AC\` inverter with **\`0 ms\` transfer time** and clean sine-wave isolation.
`,
  },
  {
    slug: "current-affairs-2026-gk",
    tier: "tier-3",
    shortTitle: "2026 GK & Pay Scale",
    title: "2026 Current Affairs, 9th Pay Scale & Liberation War GK",
    subtitle: "9th National Pay Scale table, 2026 politics/UNGA 81, Nobel 2026 & BPATC 2019 GK classics",
    summary:
      "2026 Current Affairs: 9th Pay Scale (1:7.8, Gr-9 44k–105.9k), UNGA 81 (Dr. Khalilur Rahman), 2026 Nobels (Navi Pillay, Anne Carson, Francis Halzen), Liberation War classics",
    readMinutes: 6,
    practiceLinks: [
      { label: "Bangladesh Affairs Room", href: "/topics/bangladesh-affairs" },
      { label: "International Affairs Room", href: "/topics/international-affairs" },
    ],
    keyTakeaways: [
      "9th National Pay Scale 2026: 1 : 7.8 ratio (BDT 20,000 Gr-20 → BDT 156,000 Gr-1); Grade-9 = BDT 44,000–105,900/-.",
      "UNGA 81 President (elected 2 Jun 2026): Bangladesh's Dr. Khalilur Rahman.",
      "2026 Nobel Peace: Navi Pillay (South Africa) • Literature: Anne Carson (Canada) • Physics: Francis Halzen.",
      "13th JS Election (12 Feb 2026): PM Tarique Rahman; Contested Presidential Election (20 Aug 2026): Mirza Fakhrul Islam Alamgir.",
    ],
    markdown: `## 1. 9th National Pay Scale 2026 (High-Yield GK + Math!)

- **Effective Date:** Retrospective from **1 July 2026** (Gazette 17 Sep 2026; Cabinet approval 31 Aug 2026).
- **Compression Ratio:** **\`1 : 7.8\`** (\`BDT 156,000 ÷ 20,000 = 7.8\`, down from 2015's \`1 : 9.45\`).
- **Key Scales:** **Grade 20** = \`BDT 20,000\` • **Grade 9 (Your Post!)** = **\`BDT 44,000–105,900/-\`** • **Grade 1** = \`BDT 156,000 fixed\` *(Senior Secretary \`164,000\`, Cabinet/Principal Secretary \`172,000\`)*.
- **Grade 1–9 Phased Rollout:** \`40%\` increase (Jul–Dec 2026) → **\`70%\` (Jan–Jun 2027)** → \`100%\` (1 Jul 2027) → revised allowances (1 Jan 2028).
- **House Rent (Gr 9–5):** Dhaka N/S = \`45%\` • Listed City Corps incl. **Savar** & Cox's Bazar = **\`35%\`** • Elsewhere = \`30%\`.

---

## 2. Bangladesh 2026 Political & Diplomatic Milestones

| Event | Date | Key Fact |
| :--- | :--- | :--- |
| **13th Jatiya Sangsad Election** | 12 Feb 2026 | 299 seats contested; BNP landslide; Jamaat-e-Islami 68 seats (main opposition) |
| **New Prime Minister** | 17 Feb 2026 | **Tarique Rahman** assumed office (succeeding CA Muhammad Yunus) |
| **Contested Presidential Election** | 20 Aug 2026 | First in 35 years: **Mirza Fakhrul Islam Alamgir** (255 votes) defeated Oli Ahmad (88) |
| **President of UNGA 81** | 2 Jun 2026 | Bangladesh's **Dr. Khalilur Rahman** elected |

---

## 3. 2026 Nobel Prize Laureates (Complete Table)

| Category | 2026 Laureate(s) | Citation Summary |
| :--- | :--- | :--- |
| **Physics** | **Francis Halzen** | IceCube Neutrino Observatory & high-energy astrophysical neutrinos |
| **Chemistry** | **Henri B. Kagan & Kenso Soai** | Non-linear effects & autocatalysis in asymmetric organic synthesis |
| **Medicine** | **Karl Deisseroth, Peter Hegemann & Georg Nagel** | Light-gated ion channels & **optogenetics** |
| **Literature** | **Anne Carson** *(Canada)* | Bold, inventive oeuvre in dialogue with classical tradition |
| **Peace** | **Navanethem "Navi" Pillay** *(South Africa)* | Peace & international law (ex-UN High Commissioner for Human Rights) |
| **Economics** | **Robert E. Hall & Michael Woodford** | Microeconomic foundations of macroeconomic stabilisation |

---

## 4. Liberation War & History Milestones (BPATC 2019 Set!)

- **Proclamation of Independence (17 Apr 1971, Mujibnagar):** Read by **Professor M. Yusuf Ali**.
- **Bir Sreshtho Ruhul Amin's Gunboat:** **BNS Palash** (martyred 10 Dec 1971 near Khulna).
- **Pakistan Constituent Assembly Recognition of Bangla:** **1954** (7 May 1954; adopted in 1956 Constitution).
- **Pakistan's First National Assembly Election:** **1970** (7 Dec 1970).
- **First Bengali Diplomat Pledging Allegiance to Bangladesh:** **M. Hossain Ali** (Deputy High Commissioner, Kolkata, 18 Apr 1971).
`,
  },
];
