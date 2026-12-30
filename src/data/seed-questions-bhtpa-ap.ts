import type { SeedQuestionInput } from "./seed-questions-it-book";

/**
 * Special BHTPA Assistant Programmer (Grade-9, 8 Posts — Circular 29 Aug 2026, Exam: 02 Jan 2027)
 * Combines:
 *  - 12 BHTPA Agency, Legal Framework, Parks, OSS, Incentives & Circular MCQs
 *  - 16 High-Yield Assistant Programmer Technical CSE MCQs (2019 Rules / MIST–BUET Pattern)
 *  - 4 Quick BHTPA ICT/Math/English Drill MCQs
 */
export const SEED_QUESTIONS_BHTPA_AP: SeedQuestionInput[] = [
  // ======================== BHTPA Agency, Act, Parks, OSS & Circular (12 Qs) ========================
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "others",
    stem: {
      markdown:
        "Under which **Act of Parliament** was the **Bangladesh Hi-Tech Park Authority (BHTPA)** established in 2010?",
    },
    options: [
      { key: "A", markdown: "Information and Communication Technology Act, 2006" },
      { key: "B", markdown: "Bangladesh Hi-Tech Park Authority Act, 2010 (Act No. 8 of 2010)" },
      { key: "C", markdown: "Digital Security Act, 2018" },
      { key: "D", markdown: "Invest Bangladesh Act, 2026" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "BHTPA is an autonomous statutory body established under the **Bangladesh Hi-Tech Park Authority Act, 2010 (Act No. 8 of 2010)** under the ICT Division.",
    },
    subjectSlug: "bangladesh-affairs",
    topicSlugs: ["constitution-economy"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BHTPA", post: "Assistant Programmer", year: 2027, raw: "BHTPA AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BHTPA Special", section: "BHTPA Agency & OSS" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "others",
    stem: {
      markdown:
        "Which statement accurately describes **BHTPA's 2026 regulatory status** following the enactment of the **Invest Bangladesh Act, 2026** in August 2026?",
    },
    options: [
      { key: "A", markdown: "BHTPA was dissolved and fully merged into the Invest Bangladesh Authority" },
      { key: "B", markdown: "BHTPA was NOT merged; it remains an independent statutory authority under its 2010 Act with its own approval regime and One Stop Service" },
      { key: "C", markdown: "BHTPA was transferred under the Ministry of Finance" },
      { key: "D", markdown: "BHTPA was privatized under a foreign consortium" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "While the **Invest Bangladesh Act, 2026** replaced BIDA, BEZA, and the PPP Authority with the Invest Bangladesh Authority, **BHTPA was NOT merged** and continues independently under the 2010 Act (though Section 50 plans eventual digital portal integration).",
    },
    subjectSlug: "bangladesh-affairs",
    topicSlugs: ["constitution-economy"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "medium",
    examTags: [{ org: "BHTPA", post: "Assistant Programmer", year: 2027, raw: "BHTPA AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BHTPA Special", section: "BHTPA Agency & OSS" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "others",
    stem: {
      markdown:
        "Who serves as the **Chair of BHTPA's Board of Governors**, and who chairs its **Executive Committee**?",
    },
    options: [
      { key: "A", markdown: "Board: Finance Minister; Executive Committee: Bangladesh Bank Governor" },
      { key: "B", markdown: "Board: Prime Minister; Executive Committee: Minister/State Minister for ICT" },
      { key: "C", markdown: "Board: Chief Justice; Executive Committee: Cabinet Secretary" },
      { key: "D", markdown: "Board: Managing Director; Executive Committee: Mayor of DNCC" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Policy direction comes from the **Board of Governors** (chaired by the **Prime Minister**) and the **Executive Committee** (chaired by the **Minister/State Minister for ICT**), while the Managing Director serves as CEO.",
    },
    subjectSlug: "bangladesh-affairs",
    topicSlugs: ["constitution-economy"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BHTPA", post: "Assistant Programmer", year: 2027, raw: "BHTPA AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BHTPA Special", section: "BHTPA Agency & OSS" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "others",
    stem: {
      markdown:
        "Who is the **Managing Director (CEO)** of **BHTPA** as of December 2026 (joined 07 December 2026)?",
    },
    options: [
      { key: "A", markdown: "Md. Fazlur Rahman" },
      { key: "B", markdown: "Md. Masud Alam" },
      { key: "C", markdown: "Dr. Khalilur Rahman" },
      { key: "D", markdown: "Md. Mostaqur Rahman" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "According to the official BHTPA portal, **Md. Masud Alam** is the Managing Director (joined **07 December 2026**, HQ: ICT Tower, E-14/X, Agargaon, Dhaka-1207).",
    },
    subjectSlug: "bangladesh-affairs",
    topicSlugs: ["constitution-economy"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BHTPA", post: "Assistant Programmer", year: 2027, raw: "BHTPA AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BHTPA Special", section: "BHTPA Agency & OSS" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "others",
    stem: {
      markdown:
        "What is the total area of BHTPA's **flagship Hi-Tech Park at Kaliakoir, Gazipur**?",
    },
    options: [
      { key: "A", markdown: "12.13 acres" },
      { key: "B", markdown: "171.07 acres" },
      { key: "C", markdown: "355 acres" },
      { key: "D", markdown: "500 acres" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "Key park sizes: **Kaliakoir Hi-Tech Park, Gazipur = 355 acres** (flagship); **Sylhet (Companiganj) = 171.07 acres**; **Jashore STP = 12.13 acres**; **Chattogram STP (Agrabad) = 89,000 sq ft**.",
    },
    subjectSlug: "bangladesh-affairs",
    topicSlugs: ["constitution-economy"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "medium",
    examTags: [{ org: "BHTPA", post: "Assistant Programmer", year: 2027, raw: "BHTPA AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BHTPA Special", section: "BHTPA Agency & OSS" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "others",
    stem: {
      markdown:
        "How many types of investor services does BHTPA's **One Stop Service (OSS)** portal (`ossbhtpa.gov.bd`) offer?",
    },
    options: [
      { key: "A", markdown: "48" },
      { key: "B", markdown: "96" },
      { key: "C", markdown: "148" },
      { key: "D", markdown: "210" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "BHTPA operates `ossbhtpa.gov.bd`, providing **148 types of services** for local and foreign tech investors.",
    },
    subjectSlug: "bangladesh-affairs",
    topicSlugs: ["constitution-economy"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "medium",
    examTags: [{ org: "BHTPA", post: "Assistant Programmer", year: 2027, raw: "BHTPA AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BHTPA Special", section: "BHTPA Agency & OSS" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "others",
    stem: {
      markdown:
        "Which active flagship BHTPA project (Component 4 of the PRIDE Project) focuses on **startup growth, university innovation hubs (UIHP), funding, and IT/ITES training**?",
    },
    options: [
      { key: "A", markdown: "DEIEDP (Digital Entrepreneurship and Innovation Eco-System Development Project)" },
      { key: "B", markdown: "BEFTN" },
      { key: "C", markdown: "BACPS" },
      { key: "D", markdown: "MRT Line-6" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**DEIEDP** (Component 4 of the PRIDE Project) is BHTPA's active flagship startup & innovation ecosystem initiative, alongside `BDSET` and `BIFT`.",
    },
    subjectSlug: "bangladesh-affairs",
    topicSlugs: ["constitution-economy"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BHTPA", post: "Assistant Programmer", year: 2027, raw: "BHTPA AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BHTPA Special", section: "BHTPA Agency & OSS" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "others",
    stem: {
      markdown:
        "Which fiscal incentive package is offered to eligible Hi-Tech Park investors/tenants (subject to operative NBR SROs)?",
    },
    options: [
      { key: "A", markdown: "Income tax & VAT exemptions for up to 10–12 years, duty-free capital equipment imports, and 50% net export retention in ERQ accounts" },
      { key: "B", markdown: "Mandatory 50% export surcharge" },
      { key: "C", markdown: "Zero access to foreign exchange accounts" },
      { key: "D", markdown: "Prohibition of private software companies" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "BHTPA park incentives include **10–12 years income tax & VAT exemptions**, **duty-free import of capital equipment & construction materials**, bonded warehouse status, **50% ERQ retention**, and **1-year free incubation floor** for qualifying startups.",
    },
    subjectSlug: "bangladesh-affairs",
    topicSlugs: ["constitution-economy"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BHTPA", post: "Assistant Programmer", year: 2027, raw: "BHTPA AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BHTPA Special", section: "BHTPA Agency & OSS" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "others",
    stem: {
      markdown:
        "Which pair lists **Software Technology Parks (STPs)** operated by BHTPA?",
    },
    options: [
      { key: "A", markdown: "Janata Tower STP (Dhaka), Jashore STP, and Chattogram STP (Agrabad)" },
      { key: "B", markdown: "Teknaf STP, Kuakata STP, and Saint Martin's STP" },
      { key: "C", markdown: "Rooppur STP, Padma STP, and Matarbari STP" },
      { key: "D", markdown: "Motijheel STP, Gulshan STP, and Banani STP" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "BHTPA's primary public STPs are **Janata Tower STP** (Karwan Bazar, Dhaka), **Jashore STP** (12.13 acres), and **Chattogram STP** (Agrabad, 89,000 sq ft).",
    },
    subjectSlug: "bangladesh-affairs",
    topicSlugs: ["constitution-economy"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BHTPA", post: "Assistant Programmer", year: 2027, raw: "BHTPA AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BHTPA Special", section: "BHTPA Agency & OSS" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "others",
    stem: {
      markdown:
        "Which global ICT award and quality management certification did **BHTPA** earn in **2019** (alongside the Digital Bangladesh Award 2018)?",
    },
    options: [
      { key: "A", markdown: "WITSA Global ICT Excellence Award (2019) & ISO 9001:2015" },
      { key: "B", markdown: "Turing Award & ISO 14001" },
      { key: "C", markdown: "Fields Medal & IEEE 802.11" },
      { key: "D", markdown: "Nobel Peace Prize & PCI-DSS" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "BHTPA received the **Digital Bangladesh Award (2018)**, the **WITSA Global ICT Excellence Award (2019)**, and **ISO 9001:2015** certification.",
    },
    subjectSlug: "bangladesh-affairs",
    topicSlugs: ["constitution-economy"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BHTPA", post: "Assistant Programmer", year: 2027, raw: "BHTPA AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BHTPA Special", section: "BHTPA Agency & OSS" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "others",
    stem: {
      markdown:
        "Under the **August 2026 BHTPA recruitment circular** (Memo ending `26-150`), which **Recruitment Rules** govern the **Assistant Programmer (Grade-9, 8 posts)** and **Assistant Maintenance Engineer (2 posts)** positions?",
    },
    options: [
      { key: "A", markdown: "Government Computer Personnel Recruitment Rules, 2019" },
      { key: "B", markdown: "Bangladesh Bank Service Rules, 2012" },
      { key: "C", markdown: "Civil Service Seniority Rules, 1981" },
      { key: "D", markdown: "Private Park Leasing Rules, 2022" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Both **Assistant Programmer (8 posts)** and **Assistant Maintenance Engineer (2 posts)** in the 29 Aug 2026 BHTPA circular (pay scale **Tk 22,000–53,060/-**) are recruited under the **Government Computer Personnel Recruitment Rules, 2019**.",
    },
    subjectSlug: "computer-fundamentals",
    topicSlugs: ["hardware-memory"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BHTPA", post: "Assistant Programmer", year: 2027, raw: "BHTPA AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BHTPA Special", section: "BHTPA Agency & OSS" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "others",
    stem: {
      markdown:
        "For BHTPA's **Grade-9 non-IT/technical posts (Sl. 2–9)** in the 29 August 2026 circular, what is the **total marks** and **minimum written pass percentage**?",
    },
    options: [
      { key: "A", markdown: "100 marks (80 written + 20 viva); 40% pass" },
      { key: "B", markdown: "200 marks (170 written in 120 min + 30 viva); 50% minimum pass mark" },
      { key: "C", markdown: "150 marks (120 written + 30 viva); 33% pass" },
      { key: "D", markdown: "300 marks (250 written + 50 viva); 60% pass" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Per Section 2(j) of the circular: Grade-9 posts carry **200 marks** (`170` written in `120` min: Bangla 45, English 45, Math/Technical 50, GK 30 + `30` viva) with a **50% minimum pass mark**.",
    },
    subjectSlug: "bangladesh-affairs",
    topicSlugs: ["constitution-economy"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "medium",
    examTags: [{ org: "BHTPA", post: "Assistant Programmer", year: 2027, raw: "BHTPA AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BHTPA Special", section: "BHTPA Agency & OSS" },
  },

  // ======================== BHTPA AP Technical CSE Focus (16 Qs) ========================
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In **Bangladesh's National Tier-IV Data Center** at **Kaliakoir Hi-Tech City** (under BHTPA/BCC ecosystem), what approximate **annual uptime availability** does **Tier-IV certification** guarantee?",
    },
    options: [
      { key: "A", markdown: "99.671%" },
      { key: "B", markdown: "99.741%" },
      { key: "C", markdown: "99.982%" },
      { key: "D", markdown: "99.995% (≤26.3 minutes downtime/year)" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "**Tier IV (Fault Tolerant)** delivers **`99.995%`** availability (max ~26.3 min downtime/year) with 2N+1 independent power/cooling paths.",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BHTPA", post: "Assistant Programmer", year: 2027, raw: "BHTPA AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BHTPA Special", section: "BHTPA AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In a **RESTful government e-service API** (such as `ossbhtpa.gov.bd`), which HTTP method + status code pair correctly represents **creating a new investor application**?",
    },
    options: [
      { key: "A", markdown: "`GET` → `304 Not Modified`" },
      { key: "B", markdown: "`POST` → `201 Created`" },
      { key: "C", markdown: "`DELETE` → `401 Unauthorized`" },
      { key: "D", markdown: "`HEAD` → `502 Bad Gateway`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Creating a new resource uses **`POST`**, and the server responds with **`201 Created`** (ideally including a `Location` header for the new resource).",
    },
    subjectSlug: "web-technology",
    topicSlugs: ["http-frontend-backend"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BHTPA", post: "Assistant Programmer", year: 2027, raw: "BHTPA AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BHTPA Special", section: "BHTPA AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Which **SQL clause** filters **aggregated groups** *after* `GROUP BY` has executed (unlike `WHERE`, which filters individual rows *before* grouping)?",
    },
    options: [
      { key: "A", markdown: "`DISTINCT`" },
      { key: "B", markdown: "`HAVING`" },
      { key: "C", markdown: "`ORDER BY`" },
      { key: "D", markdown: "`LIMIT`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Logical SQL order: `FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT`. **`HAVING`** filters aggregated groups (e.g., `HAVING COUNT(*) > 5`).",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BHTPA", post: "Assistant Programmer", year: 2027, raw: "BHTPA AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BHTPA Special", section: "BHTPA AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Which **normal form** eliminates **transitive functional dependencies** (non-key attribute depending on another non-key attribute)?",
    },
    options: [
      { key: "A", markdown: "1NF" },
      { key: "B", markdown: "2NF" },
      { key: "C", markdown: "3NF" },
      { key: "D", markdown: "4NF" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "`1NF` removes repeating groups, `2NF` removes **partial** dependencies, **`3NF`** removes **transitive** dependencies, `BCNF` requires every determinant to be a superkey.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["normalization-keys"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BHTPA", post: "Assistant Programmer", year: 2027, raw: "BHTPA AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BHTPA Special", section: "BHTPA AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "What is the **worst-case time complexity** of **Quick Sort** versus **Merge Sort**?",
    },
    options: [
      { key: "A", markdown: "Quick Sort: $O(n \\log n)$; Merge Sort: $O(n^2)$" },
      { key: "B", markdown: "Quick Sort: $O(n^2)$; Merge Sort: $O(n \\log n)$" },
      { key: "C", markdown: "Both are $O(n)$" },
      { key: "D", markdown: "Both are $O(n^2)$" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Quick Sort** degrades to **$O(n^2)$** on bad pivot splits (e.g., already sorted with first-element pivot), whereas **Merge Sort** guarantees **$O(n \\log n)$** in best, average, and worst cases (using $O(n)$ extra space).",
    },
    subjectSlug: "dsa",
    topicSlugs: ["complexity-sorting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BHTPA", post: "Assistant Programmer", year: 2027, raw: "BHTPA AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BHTPA Special", section: "BHTPA AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Which **shortest-path algorithm** correctly handles **negative edge weights** and detects **negative-weight cycles**?",
    },
    options: [
      { key: "A", markdown: "Dijkstra's algorithm" },
      { key: "B", markdown: "Bellman-Ford algorithm" },
      { key: "C", markdown: "Prim's algorithm" },
      { key: "D", markdown: "BFS" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Bellman-Ford** ($O(VE)$) supports negative weights and flags negative cycles on the $V$-th relaxation pass. Dijkstra requires non-negative edge weights.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BHTPA", post: "Assistant Programmer", year: 2027, raw: "BHTPA AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BHTPA Special", section: "BHTPA AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In **Operating Systems**, which condition is **NOT** one of the four **Coffman conditions** required for a **Deadlock**?",
    },
    options: [
      { key: "A", markdown: "Mutual Exclusion" },
      { key: "B", markdown: "Hold and Wait" },
      { key: "C", markdown: "No Preemption" },
      { key: "D", markdown: "Starvation-Free Round Robin" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "The 4 Coffman deadlock conditions are: **Mutual Exclusion**, **Hold and Wait**, **No Preemption**, and **Circular Wait**.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["os-scheduling-deadlock"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BHTPA", post: "Assistant Programmer", year: 2027, raw: "BHTPA AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BHTPA Special", section: "BHTPA AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In **Linux**, what numeric permission mode does **`umask 022`** assign to newly created **files** and **directories** respectively?",
    },
    options: [
      { key: "A", markdown: "Files `644` (`rw-r--r--`); Directories `755` (`rwxr-xr-x`)" },
      { key: "B", markdown: "Files `777`; Directories `666`" },
      { key: "C", markdown: "Files `600`; Directories `700`" },
      { key: "D", markdown: "Files `755`; Directories `644`" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Default base permissions: files **`666`**, directories **`777`**. Subtracting `umask 022` gives files **`644`** and directories **`755`**.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["linux-cli"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BHTPA", post: "Assistant Programmer", year: 2027, raw: "BHTPA AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BHTPA Special", section: "BHTPA AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "How many **usable host IP addresses** are available inside a **`/27`** IPv4 subnet?",
    },
    options: [
      { key: "A", markdown: "14" },
      { key: "B", markdown: "30" },
      { key: "C", markdown: "62" },
      { key: "D", markdown: "126" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Host bits $= 32 - 27 = 5$. Usable hosts $= 2^5 - 2 = 32 - 2 =$ **`30`** (mask `255.255.255.224`).",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["ip-subnetting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BHTPA", post: "Assistant Programmer", year: 2027, raw: "BHTPA AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BHTPA Special", section: "BHTPA AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Which **primary security control** prevents **SQL Injection** attacks on web portals built by an Assistant Programmer?",
    },
    options: [
      { key: "A", markdown: "Parameterized Queries (Prepared Statements)" },
      { key: "B", markdown: "Disabling CSS stylesheets" },
      { key: "C", markdown: "Using GET instead of POST" },
      { key: "D", markdown: "Changing the port from 443 to 8080" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**Prepared Statements / Parameterized Queries** bind untrusted input as data literals rather than executable SQL syntax.",
    },
    subjectSlug: "cyber-security",
    topicSlugs: ["cryptography-attacks"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BHTPA", post: "Assistant Programmer", year: 2027, raw: "BHTPA AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BHTPA Special", section: "BHTPA AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In **Software Engineering**, what is the golden rule for maintainable modular design?",
    },
    options: [
      { key: "A", markdown: "Low Cohesion, High Coupling" },
      { key: "B", markdown: "High Cohesion, Low Coupling" },
      { key: "C", markdown: "Zero Cohesion, Zero Functions" },
      { key: "D", markdown: "Content Coupling everywhere" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Good architecture maximizes **Cohesion** (each module focuses on one clear task) and minimizes **Coupling** (modules depend lightly on one another).",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["design-patterns-arch"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BHTPA", post: "Assistant Programmer", year: 2027, raw: "BHTPA AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BHTPA Special", section: "BHTPA AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In a **C program**, if `fork()` is called **`3` times** consecutively inside `main()`, how many **total processes** (including the original parent) exist?",
    },
    options: [
      { key: "A", markdown: "3" },
      { key: "B", markdown: "4" },
      { key: "C", markdown: "6" },
      { key: "D", markdown: "8" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "Calling `fork()` $n$ times yields $2^n$ total processes: $2^3 =$ **`8` total processes** (`7` newly created children).",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["os-scheduling-deadlock"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BHTPA", post: "Assistant Programmer", year: 2027, raw: "BHTPA AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BHTPA Special", section: "BHTPA AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In **Java**, what is the exact difference between **`==`** and **`.equals()`** when comparing two `String` objects?",
    },
    options: [
      { key: "A", markdown: "`==` compares object memory references; `.equals()` compares character contents" },
      { key: "B", markdown: "`==` compares contents; `.equals()` compares hash buckets" },
      { key: "C", markdown: "Both always compare memory references" },
      { key: "D", markdown: "`.equals()` only works on primitives like `int`" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "For reference types like `String`, **`==`** tests reference identity (same heap/pool address), whereas **`.equals()`** compares actual character values.",
    },
    subjectSlug: "programming-java",
    topicSlugs: ["java-core"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BHTPA", post: "Assistant Programmer", year: 2027, raw: "BHTPA AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BHTPA Special", section: "BHTPA AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In **RAID storage**, which RAID level combines **striping with distributed parity**, requiring at least **3 disks** and tolerating **1 disk failure**?",
    },
    options: [
      { key: "A", markdown: "RAID 0" },
      { key: "B", markdown: "RAID 1" },
      { key: "C", markdown: "RAID 5" },
      { key: "D", markdown: "JBOD" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**RAID 5** stripes data and distributes parity across ≥3 disks, surviving 1 failed drive (`RAID 0` = no redundancy; `RAID 1` = mirroring).",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["os-memory-paging"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BHTPA", post: "Assistant Programmer", year: 2027, raw: "BHTPA AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BHTPA Special", section: "BHTPA AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "What is the **minimum number of 2-input NAND gates** needed to construct an **XOR gate**?",
    },
    options: [
      { key: "A", markdown: "3" },
      { key: "B", markdown: "4" },
      { key: "C", markdown: "5" },
      { key: "D", markdown: "6" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Minimum universal gates for 2-input **XOR**: **`4` NAND gates** (or `5` NOR gates).",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BHTPA", post: "Assistant Programmer", year: 2027, raw: "BHTPA AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BHTPA Special", section: "BHTPA AP Technical" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In **Git & CI/CD** workflows, how does **SAST** differ from **DAST**?",
    },
    options: [
      { key: "A", markdown: "SAST scans source/bytecode statically without running the app; DAST tests the running application externally (black-box)" },
      { key: "B", markdown: "DAST reads source code; SAST only monitors physical cables" },
      { key: "C", markdown: "Both are SQL database indexing engines" },
      { key: "D", markdown: "SAST replaces HTTPS certificates" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**SAST** (white-box) scans source code during build/CI; **DAST** (black-box) probes a live running staging/web app for runtime flaws.",
    },
    subjectSlug: "cyber-security",
    topicSlugs: ["cryptography-attacks"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BHTPA", post: "Assistant Programmer", year: 2027, raw: "BHTPA AP 2027" }],
    bookSource: { bookTitle: "", chapter: "BHTPA Special", section: "BHTPA AP Technical" },
  },
];
