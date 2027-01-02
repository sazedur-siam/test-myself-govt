export type WrittenCategory =
  | "SQL & DBMS"
  | "Coding & DSA"
  | "Networks & OS"
  | "Security & System Design"
  | "BHTPA & Non-Tech";

export interface WrittenQuestionItem {
  id: string;
  category: WrittenCategory;
  marksHint: string;
  question: string;
  guide?: string;
  modelAnswer: string;
}

export const WRITTEN_CATEGORIES: ("All" | WrittenCategory)[] = [
  "All",
  "SQL & DBMS",
  "Coding & DSA",
  "Networks & OS",
  "Security & System Design",
  "BHTPA & Non-Tech",
];

export const BHTPA_WRITTEN_TIME_PLAN = [
  { block: "00–25 min", task: "MCQ / Objective Pass", tip: "Lock sure marks first; skip tricky calculations for the end." },
  { block: "25–70 min", task: "Technical Written (SQL, Code, VLSM, Design)", tip: "Draw clean tables, Gantt charts, schemas & complexity bounds." },
  { block: "70–100 min", task: "Bangla / English / Math Written", tip: "Keep paragraphs crisp with headings; box final math answers." },
  { block: "100–115 min", task: "BHTPA & ICT Short Notes", tip: "Cite Act 8 of 2010, 2026 status, 148 OSS services & Tier-IV DC." },
  { block: "115–120 min", task: "Review & Edge Cases", tip: "Check units, SQL syntax, roll number & unanswered sub-parts." },
];

export const BHTPA_WRITTEN_QUESTIONS: WrittenQuestionItem[] = [
  {
    id: "sql-2nd-highest",
    category: "SQL & DBMS",
    marksHint: "5 Marks",
    question:
      "Given `employees(id, name, dept_id, salary)`, write an SQL query to find the **2nd highest distinct salary in each department**. Also briefly state the difference between `WHERE` and `HAVING`.",
    modelAnswer: `\`\`\`sql
SELECT dept_id, name, salary
FROM (
  SELECT dept_id, name, salary,
         DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS rnk
  FROM employees
) t
WHERE rnk = 2;
\`\`\`
- **\`DENSE_RANK()\`** ensures ties do not skip rank \`2\` (unlike \`RANK()\`).
- **\`WHERE\` vs \`HAVING\`:** \`WHERE\` filters **individual rows before** \`GROUP BY\` (cannot use aggregates); \`HAVING\` filters **aggregated groups after** \`GROUP BY\`.`,
  },
  {
    id: "dbms-normalization",
    category: "SQL & DBMS",
    marksHint: "5–8 Marks",
    question:
      "Explain **1NF, 2NF, 3NF, and BCNF** with one concrete example of **decomposition** from an unnormalized employee-project table, and list the three anomalies normalization prevents.",
    modelAnswer: `### 3 Anomalies Prevented
1. **Insertion Anomaly** — cannot insert a new project without assigning an employee.
2. **Update Anomaly** — changing a project name requires updating multiple rows.
3. **Deletion Anomaly** — deleting the only employee removes the project record.

### Normal Forms Summary
| NF | Rule | Eliminates |
| :--- | :--- | :--- |
| **1NF** | Atomic (single) values per cell | Repeating groups / multi-valued attrs |
| **2NF** | In 1NF + no partial FD on composite key | Partial dependencies |
| **3NF** | In 2NF + no transitive FD (non-key → non-key) | Transitive dependencies |
| **BCNF** | Every determinant ($X \\to Y$) is a superkey | Remaining key-overlap anomalies |

### Decomposition Example
\`EmpProj(EmpID, ProjID, EmpName, ProjName, Hours)\` → Key: \`(EmpID, ProjID)\`
- \`Employees(EmpID PK, EmpName)\`
- \`Projects(ProjID PK, ProjName)\`
- \`Assignments(EmpID FK, ProjID FK, Hours, PK(EmpID, ProjID))\``,
  },
  {
    id: "dbms-acid-2pl",
    category: "SQL & DBMS",
    marksHint: "5 Marks",
    question:
      "Define the **ACID properties** of a database transaction and explain how **Strict Two-Phase Locking (Strict 2PL)** ensures serializability and prevents cascading aborts.",
    modelAnswer: `- **Atomicity:** All operations succeed together or none take effect (*all-or-nothing* via undo logs).
- **Consistency:** Database moves from one valid state to another preserving all constraints.
- **Isolation:** Concurrent transactions execute without interfering with each other's intermediate states.
- **Durability:** Committed changes survive crashes (via Write-Ahead Logging / WAL).

**Strict 2PL:** Transactions acquire locks in a **growing phase** and hold all **exclusive (write) locks until \`COMMIT\` or \`ABORT\`**. This prevents other transactions from reading dirty/uncommitted data—eliminating **cascading aborts** and guaranteeing **strict serializability**.`,
  },
  {
    id: "dsa-binary-search-code",
    category: "Coding & DSA",
    marksHint: "5 Marks",
    question:
      "Write an iterative **Binary Search** function in C (or pseudocode) for a sorted integer array, state its **time and space complexity**, and mention one classic integer-overflow bug to avoid.",
    modelAnswer: `\`\`\`c
int binarySearch(const int arr[], int n, int target) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2; // prevents (low + high) overflow
        if (arr[mid] == target) return mid;
        else if (arr[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1; // not found
}
\`\`\`
- **Time Complexity:** Best $O(1)$, Average/Worst **$O(\\log n)$**.
- **Space Complexity:** **$O(1)$** (iterative; recursive takes $O(\\log n)$ stack space).
- **Overflow Fix:** Always write \`low + (high - low) / 2\` instead of \`(low + high) / 2\`.`,
  },
  {
    id: "dsa-reverse-string-palindrome",
    category: "Coding & DSA",
    marksHint: "4–5 Marks",
    question:
      "Write a function in C/Python to check whether a given string is a **Palindrome** using the **two-pointer technique** (ignoring extra array allocation).",
    modelAnswer: `\`\`\`python
def is_palindrome(s: str) -> bool:
    left, right = 0, len(s) - 1
    while left < right:
        if s[left] != s[right]:
            return False
        left += 1
        right -= 1
    return True
\`\`\`
- **Time Complexity:** **$O(n)$** (single pass meeting in the middle).
- **Auxiliary Space:** **$O(1)$** (no reversed copy created).`,
  },
  {
    id: "dsa-dijkstra-bellman",
    category: "Coding & DSA",
    marksHint: "5 Marks",
    question:
      "Compare **Dijkstra's** and **Bellman-Ford** shortest-path algorithms (paradigm, time complexity, negative weights). Give a small 3-node counterexample where Dijkstra fails.",
    modelAnswer: `| Feature | Dijkstra | Bellman-Ford |
| :--- | :--- | :--- |
| **Paradigm** | Greedy (Min-Heap) | Dynamic Programming |
| **Time Complexity** | $O((V + E) \\log V)$ | $O(V \\cdot E)$ |
| **Negative Weights** | **Fails** | **Supported** |
| **Negative Cycle Detection** | No | **Yes** ($V$-th relaxation pass) |

**Counterexample:** Source \`S\`, nodes \`A, B\`: \`S→A = 4\`, \`S→B = 5\`, \`B→A = -3\`.
Dijkstra greedily settles \`A\` first at distance \`4\`. Later it settles \`B\` at \`5\`, missing the shorter path \`S → B → A = 5 + (-3) = 2\`.`,
  },
  {
    id: "net-vlsm-design",
    category: "Networks & OS",
    marksHint: "6–8 Marks",
    question:
      "Given the network block **`192.168.10.0/24`**, design a **VLSM subnetting plan** for 4 units: **Dev (60 hosts)**, **Admin (28 hosts)**, **Support (12 hosts)**, and **WAN Link (2 hosts)**. Show CIDR, Subnet Mask, Network, Usable Range, and Broadcast.",
    modelAnswer: `Allocate **largest requirement first**:

| Unit | Needs | CIDR | Mask | Network | Usable Range | Broadcast |
| :--- | :---: | :---: | :--- | :--- | :--- | :--- |
| **Dev** | 60 | \`/26\` | \`255.255.255.192\` | \`192.168.10.0\` | \`.1 – .62\` | \`.63\` |
| **Admin** | 28 | \`/27\` | \`255.255.255.224\` | \`192.168.10.64\` | \`.65 – .94\` | \`.95\` |
| **Support** | 12 | \`/28\` | \`255.255.255.240\` | \`192.168.10.96\` | \`.97 – .110\` | \`.111\` |
| **WAN Link** | 2 | \`/30\` | \`255.255.255.252\` | \`192.168.10.112\` | \`.113 – .114\` | \`.115\` |

*Formula:* Choose smallest $h$ where $2^h - 2 \\ge \\text{required hosts}$; prefix $= 32 - h$.`,
  },
  {
    id: "os-scheduling-gantt",
    category: "Networks & OS",
    marksHint: "5 Marks",
    question:
      "Processes \`P1(6 ms)\`, \`P2(8 ms)\`, \`P3(3 ms)\`, and \`P4(7 ms)\` arrive at $t = 0$. Draw the **SJF (Non-preemptive)** execution order and calculate the **Average Waiting Time** and **Average Turnaround Time**.",
    modelAnswer: `**SJF Execution Order (Gantt):** \`| P3 (0–3) | P1 (3–9) | P4 (9–16) | P2 (16–24) |\`

| Process | Burst | Waiting Time (WT) | Turnaround Time (TAT = WT + BT) |
| :---: | :---: | :---: | :---: |
| **P3** | 3 | 0 | 3 |
| **P1** | 6 | 3 | 9 |
| **P4** | 7 | 9 | 16 |
| **P2** | 8 | 16 | 24 |

- **Avg WT** $= (0 + 3 + 9 + 16) / 4 = 28 / 4 =$ **\`7.0 ms\`**
- **Avg TAT** $= (3 + 9 + 16 + 24) / 4 = 52 / 4 =$ **\`13.0 ms\`**`,
  },
  {
    id: "os-deadlock-coffman",
    category: "Networks & OS",
    marksHint: "4–5 Marks",
    question:
      "State the **four Coffman conditions** for Deadlock and briefly summarize **3 strategies** to handle deadlocks in an Operating System.",
    modelAnswer: `### 4 Necessary Conditions (ALL must hold simultaneously)
1. **Mutual Exclusion** — resource is non-shareable (one process at a time).
2. **Hold and Wait** — process holds ≥1 resource while waiting for another.
3. **No Preemption** — resources cannot be forcibly taken away.
4. **Circular Wait** — closed cycle of processes waiting on each other's resources.

### 3 Handling Strategies
- **Prevention:** Break at least one Coffman condition (e.g., impose global lock ordering to break Circular Wait).
- **Avoidance:** Check **safe state** before granting requests (**Banker's Algorithm**).
- **Detection & Recovery:** Detect cycles in Resource Allocation Graph (RAG), then terminate or preempt a victim process.`,
  },
  {
    id: "sec-owasp-defenses",
    category: "Security & System Design",
    marksHint: "6 Marks",
    question:
      "Briefly explain **SQL Injection**, **XSS**, **CSRF**, and **SSRF** in the context of a government web portal, and write **one primary defense** for each.",
    modelAnswer: `| Vulnerability | How It Works | Primary Engineering Defense |
| :--- | :--- | :--- |
| **SQL Injection (SQLi)** | Untrusted input alters SQL query structure | **Parameterized Queries / Prepared Statements** |
| **XSS (Cross-Site Scripting)** | Malicious JS runs in victim's browser | **Output encoding**, **\`CSP\` header**, **\`HttpOnly\`** cookies |
| **CSRF** | Forged state-changing request reuses victim's cookies | **Anti-CSRF token** + **\`SameSite=Strict/Lax\`** cookie |
| **SSRF** | Server tricked into calling internal/metadata URLs | Strict **domain/IP allowlist** + block private/\`169.254.169.254\` |

*Bonus header mention:* Always enable **\`Strict-Transport-Security (HSTS)\`**, **\`X-Frame-Options: DENY\`**, and **\`X-Content-Type-Options: nosniff\`**.`,
  },
  {
    id: "sys-design-oss-portal",
    category: "Security & System Design",
    marksHint: "8–10 Marks",
    question:
      "As an Assistant Programmer, sketch the **high-level architecture** of a secure, highly available e-service portal like **`ossbhtpa.gov.bd`** hosted at Bangladesh's **Tier-IV National Data Center**.",
    modelAnswer: `### Layered Architecture
1. **Edge / Security Layer:** DNS + CDN + **WAF** (L7 protection against SQLi/XSS/DDoS) + **Reverse Proxy / Load Balancer** (Nginx/HAProxy with TLS 1.3 termination).
2. **Application Tier (Stateless):** Horizontally scaled containerized API services (Docker/K8s) behind OAuth 2.0 / OIDC + RBAC, validated with Prepared Statements & Audit Logging (**SIEM**).
3. **Caching & Queue Tier:** **Redis** for session/reference caching; **Kafka/RabbitMQ** for async SMS/email notifications & PDF certificate generation.
4. **Data & Storage Tier:** Primary–Replica relational DB (PostgreSQL/Oracle) with automated WAL backups, **SAN** block storage, and encrypted document object storage.
5. **High Availability & DR:** **Tier-IV (99.995% uptime)** active-active power/cooling at Kaliakoir + geographically separate DR site defining strict **RTO** (downtime target) & **RPO** (data-loss target).`,
  },
  {
    id: "bhtpa-short-note",
    category: "BHTPA & Non-Tech",
    marksHint: "5 Marks",
    question:
      "Write a crisp **short note on Bangladesh Hi-Tech Park Authority (BHTPA)** covering its statute, **2026 regulatory status**, major parks, **OSS**, and investor incentives.",
    modelAnswer: `**Bangladesh Hi-Tech Park Authority (BHTPA)** is an autonomous statutory agency created under the **BHTPA Act, 2010 (Act No. 8 of 2010)** under the **ICT Division** (MoPTIT), headquartered at ICT Tower, Agargaon, Dhaka.

- **2026 Status:** Although the *Invest Bangladesh Act, 2026* merged BIDA, BEZA & PPP Authority, **BHTPA was NOT merged** and continues independently under its 2010 Act.
- **Leadership:** Board chaired by the Prime Minister; Executive Committee chaired by ICT Minister/State Minister; MD **Md. Masud Alam** (joined 07 Dec 2026).
- **Key Facilities:** Kaliakoir Hi-Tech City (355 acres), Sylhet (171.07 acres), Rajshahi, STPs at Janata Tower, Jashore (12.13 acres) & Chattogram (89,000 sq ft), plus 8+ incubation centers and 12-district IT Park projects.
- **OSS & Incentives:** \`ossbhtpa.gov.bd\` offers **148 services**, **10–12 yr tax & VAT exemptions**, duty-free capital equipment import, **50% ERQ retention**, and a **1-year free startup floor**.
- **Flagship Program & Awards:** \`DEIEDP\` (PRIDE Comp. 4), Digital BD Award (2018), WITSA (2019), ISO 9001:2015.`,
  },
  {
    id: "english-written-topics",
    category: "BHTPA & Non-Tech",
    marksHint: "10–15 Marks",
    question:
      "Write a descriptive essay on **'Role of Hi-Tech Parks & Cyber Security in Bangladesh's Digital Economy'** (with high-scoring **structure & outline guideline**).",
    modelAnswer: `### Guideline: 4-Part High-Scoring Essay Structure
1. **Introduction (3–4 lines):** Define the shift from labor-intensive exports to knowledge-based ICT/ITES growth; mention BHTPA (Act 2010) and Tier-IV National Data Center.
2. **Economic & Innovation Impact (5–6 lines):** Job creation, FDI attraction, 148-service OSS, Kaliakoir/Jashore/Chattogram parks, DEIEDP startup incubation, and university labs (CUET, KUET).
3. **Key Challenges & Cyber Security (5–6 lines):** Regional park occupancy gaps, skill mismatch, OWASP/ransomware threats to public portals, need for Zero Trust, ISO 27001, and regular SAST/DAST audits.
4. **Way Forward & Conclusion (3–4 lines):** Industry–academia alignment, streamlined national single-window OSS integration (Sec. 50), and resilient cloud-native e-governance.

---

### Model Answer: Role of Hi-Tech Parks & Cyber Security in Bangladesh's Digital Economy

Bangladesh is gradually transitioning from a labor-intensive, RMG-dependent economy toward a knowledge-based digital economy driven by ICT, software exports, and e-governance. At the center of this transformation stands the **Bangladesh Hi-Tech Park Authority (BHTPA)**, established under the **BHTPA Act, 2010 (Act No. 8 of 2010)**, alongside critical national infrastructure such as the **Tier-IV National Data Center** at Kaliakoir. Together, these initiatives provide the physical foundation for technology-led growth.

Hi-Tech Parks and Software Technology Parks (STPs) generate high-value employment, attract foreign direct investment (FDI), and foster domestic hardware and software innovation. Flagship hubs such as **Kaliakoir Hi-Tech City**, **Jashore STP**, **Chattogram STP**, and **Sylhet Hi-Tech Park** offer plug-and-play facilities, tax and VAT exemptions, duty-free capital equipment imports, and a **148-service One Stop Service (OSS)** portal (\`ossbhtpa.gov.bd\`). Through **DEIEDP** and university-based incubation centers (such as CUET and KUET), young entrepreneurs receive workspace, mentorship, and seed support to build globally competitive startups.

However, realizing this potential requires overcoming both structural and security challenges. Underutilization of several regional parks, skill mismatches between academic curricula and industry needs, and limited R&D investment slow down export growth. At the same time, rapid digitization exposes public portals, financial gateways, and citizen databases to **ransomware, phishing, API abuse, and OWASP Top 10 vulnerabilities**. Without strong cyber security, digital trust collapses. Adopting **Zero Trust architecture**, **ISO 27001** compliance, continuous **SAST/DAST** security testing, and 24/7 SOC monitoring is therefore essential.

Looking ahead, Bangladesh must align university training with emerging fields such as AI, cloud computing, and cybersecurity, improve occupancy in regional parks through targeted incentives, and integrate its OSS with the national single-window framework (Sec. 50 of the Invest Bangladesh Act, 2026). By pairing resilient Hi-Tech infrastructure with security-by-design e-governance, Bangladesh can build a sustainable, inclusive, and globally trusted digital economy.`,
  },
  {
    id: "bangla-written-checklist",
    category: "BHTPA & Non-Tech",
    marksHint: "10–15 Marks",
    question:
      "বিসিএস/সরকারি লিখিত পরীক্ষার জন্য **বাংলা অংশের** (প্রবন্ধ, দাপ্তরিক পত্র, ভাব-সম্প্রসারণ) **শেষ মুহূর্তের প্রস্তুতি চেকলিস্ট** এবং **নমুনা পূর্ণাঙ্গ উত্তর** (প্রবন্ধ ও দাপ্তরিক পত্র) লিখুন।",
    modelAnswer: `### গাইডলাইন: বাংলা লিখিত অংশের ৩টি মূল প্রস্তুতি পয়েন্ট
1. **সম্ভাব্য প্রবন্ধ / অনুচ্ছেদ:**
   - তথ্যপ্রযুক্তি ও হাই-টেক পার্ক: কর্মসংস্থান ও ডিজিটাল অর্থনীতি
   - সাইবার নিরাপত্তা ও সরকারি ই-সেবার সুরক্ষা
   - কৃত্রিম বুদ্ধিমত্তা (AI) ও দক্ষ মানবসম্পদ উন্নয়ন
2. **দাপ্তরিক পত্র (Official Letter) ফরম্যাট:** স্মারক নং, তারিখ, প্রাপক (পদবি ও ঠিকানা), **বিষয়**, সূত্র (প্রয়োজনে), মূল বক্তব্য (সংক্ষিপ্ত ও প্রাঞ্জল), বিনীত/আপনার বিশ্বস্ত, স্বাক্ষর ও অনুলিপি।
3. **ব্যাকরণ ও বানান সতর্কতা:** প্রমিত বাংলা বানান (*মুমূর্ষু, আকাঙ্ক্ষা, সমীচীন, সান্ত্বনা, মুহূর্ত, বিভীষিকা*), সাধু-চলিত মিশ্রণ পরিহার, এবং বাক্যে স্পষ্ট তথ্য/পরিসংখ্যান যুক্ত করা।

---

### নমুনা উত্তর ১ (প্রবন্ধ/অনুচ্ছেদ): তথ্যপ্রযুক্তি ও হাই-টেক পার্ক: কর্মসংস্থান ও ডিজিটাল অর্থনীতি

**ভূমিকা:** একবিংশ শতাব্দীর বিশ্ব অর্থনীতি ক্রমশ জ্ঞান ও প্রযুক্তিনির্ভর হয়ে উঠছে। শ্রমঘন শিল্পের পাশাপাশি তথ্যপ্রযুক্তি ও সফটওয়্যার খাতকে এগিয়ে নিতে বাংলাদেশ সরকার ২০১০ সালে **বাংলাদেশ হাই-টেক পার্ক কর্তৃপক্ষ আইন (২০১০ সালের ৮ নং আইন)** প্রণয়ন করে। এর মাধ্যমে দেশে প্রযুক্তিনির্ভর কর্মসংস্থান ও ডিজিটাল অর্থনীতির নতুন দিগন্ত উন্মোচিত হয়েছে।

**অর্থনৈতিক ও কর্মসংস্থান প্রভাব:** কালিয়াকৈর হাই-টেক সিটি, যশোর, চট্টগ্রাম ও জনতা টাওয়ার সফটওয়্যার টেকনোলজি পার্ক এবং বিভিন্ন বিশ্ববিদ্যালয়ের ইনকিউবেশন সেন্টার তরুণদের জন্য দক্ষ কর্মসংস্থান সৃষ্টি করছে। ওয়ান স্টপ সার্ভিস (OSS) পোর্টালের মাধ্যমে ১৪৮টি সেবা, কর ও ভ্যাট রেয়াত এবং মূলধনী যন্ত্রপাতি আমদানিতে শুল্কমুক্ত সুবিধা পাওয়ায় দেশি-বিদেশি বিনিয়োগকারীরা আকৃষ্ট হচ্ছেন। পাশাপাশি **DEIEDP** প্রকল্পের আওতায় স্টার্টআপ ও আইটি প্রশিক্ষণ নতুন উদ্যোক্তা তৈরিতে সহায়তা করছে।

**চ্যালেঞ্জ ও সাইবার নিরাপত্তা:** সম্ভাবনার পাশাপাশি কিছু বাস্তব চ্যালেঞ্জও রয়েছে। কয়েকটি আঞ্চলিক পার্কে প্রত্যাশিত বিনিয়োগের ঘাটতি, শিল্পখাতের চাহিদার সঙ্গে শিক্ষাব্যবস্থার অসামঞ্জস্য এবং দ্রুত ডিজিটালাইজেশনের ফলে সরকারি ই-সেবা ও আর্থিক ব্যবস্থায় **সাইবার আক্রমণ, ফিশিং ও র‍্যানসমওয়্যার** ঝুঁকি বৃদ্ধি পেয়েছে। এ ঝুঁকি মোকাবিলায় নিয়মিত সিকিউরিটি অডিট, জিরো ট্রাস্ট আর্কিটেকচার এবং দক্ষ সাইবার নিরাপত্তা জনবল গড়ে তোলা অপরিহার্য।

**করণীয় ও উপসংহার:** বিশ্ববিদ্যালয় ও শিল্পখাতের সমন্বয় জোরদার করা, আঞ্চলিক পার্কগুলোর অবকাঠামোগত ও ব্যবসায়িক সুবিধা বাড়ানো এবং প্রতিটি ডিজিটাল সেবায় নিরাপত্তা নিশ্চিত করা এখন সময়ের দাবি। পরিকল্পিত বাস্তবায়ন ও শক্তিশালী সাইবার নিরাপত্তার মাধ্যমেই হাই-টেক পার্কগুলো বাংলাদেশের টেকসই ডিজিটাল অর্থনীতির প্রধান চালিকাশক্তি হয়ে উঠতে পারে।

---

### নমুনা উত্তর ২ (দাপ্তরিক পত্রের ফরম্যাট)

> **স্মারক নং:** ৫৬.০২.০০০০.০০০.১১.০০১.২৬-১২৫  
> **তারিখ:** ৩১ ডিসেম্বর ২০২৬  
>  
> **বরাবর,**  
> পরিচালক (প্রশাসন)  
> বাংলাদেশ হাই-টেক পার্ক কর্তৃপক্ষ  
> আইসিটি টাওয়ার, আগারগাঁও, ঢাকা-১২০৭।  
>  
> **বিষয়:** দপ্তরের ওয়েব পোর্টালের নিয়মিত সাইবার নিরাপত্তা অডিট পরিচালনার অনুমোদন প্রসঙ্গে।  
> **সূত্র:** (প্রয়োজনে পূর্ববর্তী স্মারক নম্বর ও তারিখ উল্লেখ করুন।)  
>  
> **মহোদয়,**  
> বিনীত নিবেদন এই যে, অত্র দপ্তরের অধীন অনলাইন সেবাসমূহের নিরবচ্ছিন্ন ও নিরাপদ কার্যক্রম নিশ্চিত করতে নিয়মিত সাইবার নিরাপত্তা মূল্যায়ন (VAPT ও সিকিউরিটি অডিট) পরিচালনা করা অত্যন্ত জরুরি। সাম্প্রতিক সময়ে সরকারি ওয়েব পোর্টালসমূহে সাইবার ঝুঁকি বৃদ্ধি পাওয়ায় আগামী জানুয়ারির মধ্যে একটি অভ্যন্তরীণ অডিট সম্পন্ন করা প্রয়োজন বলে মনে করা হচ্ছে।  
>  
> অতএব, জনস্বার্থে ও দাপ্তরিক তথ্যের সুরক্ষায় উক্ত সাইবার নিরাপত্তা অডিট পরিচালনার প্রয়োজনীয় অনুমোদন প্রদানের জন্য বিনীত অনুরোধ জানাচ্ছি।  
>  
> **বিনীত,**  
> (স্বাক্ষর)  
> সহকারী প্রোগ্রামার  
> বাংলাদেশ হাই-টেক পার্ক কর্তৃপক্ষ  
>  
> **অনুলিপি (সদয় অবগতি ও প্রয়োজনীয় ব্যবস্থা গ্রহণের জন্য):**  
> ১. ব্যবস্থাপনা পরিচালক মহোদয়ের একান্ত সচিব, বাহাটেপাক।  
> ২. সংশ্লিষ্ট নথি।`,
  },

  // --- Researched BUET / MIST / BPSC Grade-9 AP Written Pattern Pack (W15–W30) ---

  {
    id: "sql-er-university",
    category: "SQL & DBMS",
    marksHint: "6–8 Marks",
    question:
      "Design a normalized **relational schema** (with DDL \`CREATE TABLE\` constraints: \`PK\`, \`FK\`, \`UNIQUE\`, \`CHECK\`) for a **Hi-Tech Park Tenant & Space Allocation System** covering parks, companies, and lease agreements.",
    modelAnswer: `### Entities & Relationships
- \`Park (1) ── (N) SpaceUnit\` (each park contains multiple office/floor units)
- \`Company (1) ── (N) Lease\` and \`SpaceUnit (1) ── (N) Lease\` (resolves M:N lease history)

\`\`\`sql
CREATE TABLE parks (
    park_id     INT PRIMARY KEY,
    park_name   VARCHAR(100) NOT NULL UNIQUE,
    location    VARCHAR(100) NOT NULL,
    area_acres  DECIMAL(8,2) CHECK (area_acres > 0)
);

CREATE TABLE companies (
    company_id   INT PRIMARY KEY,
    name         VARCHAR(150) NOT NULL UNIQUE,
    reg_no       VARCHAR(50)  NOT NULL UNIQUE,
    sector       VARCHAR(60)  NOT NULL
);

CREATE TABLE leases (
    lease_id     INT PRIMARY KEY,
    park_id      INT NOT NULL,
    company_id   INT NOT NULL,
    unit_code    VARCHAR(20) NOT NULL,
    start_date   DATE NOT NULL,
    end_date     DATE NOT NULL,
    monthly_rent DECIMAL(12,2) CHECK (monthly_rent >= 0),
    FOREIGN KEY (park_id) REFERENCES parks(park_id),
    FOREIGN KEY (company_id) REFERENCES companies(company_id),
    CHECK (end_date > start_date)
);
\`\`\`
*Exam tip:* Mentioning **\`CHECK\`**, **\`UNIQUE\`**, **\`NOT NULL\`**, and resolving M:N via a junction table (\`leases\`) secures full marks.`,
  },
  {
    id: "sql-join-subquery-dept-avg",
    category: "SQL & DBMS",
    marksHint: "6–8 Marks",
    question:
      "Given \`departments(dept_id, dept_name)\` and \`employees(emp_id, name, dept_id, salary)\`, write **3 SQL queries**: (a) employees earning **more than their department average**, (b) departments with **zero employees**, and (c) departments having **at least 3 employees** with average salary.",
    modelAnswer: `\`\`\`sql
-- (a) Employees earning more than their own department's average (correlated subquery)
SELECT e.emp_id, e.name, e.dept_id, e.salary
FROM employees e
WHERE e.salary > (
    SELECT AVG(e2.salary)
    FROM employees e2
    WHERE e2.dept_id = e.dept_id
);

-- (b) Departments with zero employees (LEFT JOIN anti-join)
SELECT d.dept_id, d.dept_name
FROM departments d
LEFT JOIN employees e ON d.dept_id = e.dept_id
WHERE e.emp_id IS NULL;

-- (c) Departments with >= 3 employees and their average salary
SELECT d.dept_name, COUNT(e.emp_id) AS emp_count, ROUND(AVG(e.salary), 2) AS avg_salary
FROM departments d
INNER JOIN employees e ON d.dept_id = e.dept_id
GROUP BY d.dept_id, d.dept_name
HAVING COUNT(e.emp_id) >= 3;
\`\`\``,
  },
  {
    id: "dbms-trigger-index",
    category: "SQL & DBMS",
    marksHint: "5 Marks",
    question:
      "Write a **SQL Trigger** to automatically log salary updates into \`salary_audit(emp_id, old_sal, new_sal, changed_at)\`. Also state **when an index improves vs hurts** database performance.",
    modelAnswer: `\`\`\`sql
CREATE TRIGGER trg_salary_audit
AFTER UPDATE OF salary ON employees
FOR EACH ROW
WHEN (OLD.salary <> NEW.salary)
BEGIN
    INSERT INTO salary_audit (emp_id, old_sal, new_sal, changed_at)
    VALUES (OLD.emp_id, OLD.salary, NEW.salary, CURRENT_TIMESTAMP);
END;
\`\`\`
*(Note: MySQL uses \`IF OLD.salary <> NEW.salary THEN ... END IF;\` inside \`BEGIN...END\`.)*

### Index Trade-offs (B+ Tree vs Hash)
- **Improves performance:** Read-heavy queries using \`WHERE\`, \`JOIN\`, \`ORDER BY\`, \`GROUP BY\`, and range scans (**B+ Tree** supports ranges; **Hash** supports equality \`=\` only).
- **Hurts performance:** Write-heavy tables (\`INSERT\`, \`UPDATE\`, \`DELETE\`) because **every index must be updated** on modification, plus extra disk/memory overhead. Avoid indexing tiny or low-cardinality columns (e.g., boolean flags).`,
  },
  {
    id: "oop-pillars-cpp",
    category: "Coding & DSA",
    marksHint: "6–8 Marks",
    question:
      "Write a short **C++ program** demonstrating **Encapsulation, Inheritance, Constructor/Destructor, and Runtime Polymorphism** using a \`virtual\` function.",
    modelAnswer: `\`\`\`cpp
#include <iostream>
using namespace std;

class Employee {
protected:
    string name; // Encapsulation via protected/private access
    double baseSalary;
public:
    Employee(string n, double s) : name(n), baseSalary(s) {}
    virtual double calculatePay() const { return baseSalary; } // virtual => runtime polymorphism
    virtual ~Employee() { /* clean up derived objects safely */ }
};

class AssistantProgrammer : public Employee { // Inheritance
    double techAllowance;
public:
    AssistantProgrammer(string n, double s, double a)
        : Employee(n, s), techAllowance(a) {}
    double calculatePay() const override { return baseSalary + techAllowance; }
};

int main() {
    Employee* ptr = new AssistantProgrammer("Siam", 22000, 5000);
    cout << ptr->calculatePay() << endl; // Outputs: 27000 (dynamic dispatch)
    delete ptr;
    return 0;
}
\`\`\`
- **Key exam point:** Making the base destructor \`virtual\` prevents **memory leaks** when deleting a derived object through a base pointer.`,
  },
  {
    id: "c-output-tracing",
    category: "Coding & DSA",
    marksHint: "5 Marks",
    question:
      "Trace the **exact output** of the following **C program** (classic BUET/MIST AP written question) and briefly justify each line.",
    modelAnswer: `\`\`\`c
#include <stdio.h>
int fun(int x) {
    static int c = 0; // retains value across calls
    c += x;
    return c;
}
int main() {
    int a = 5, *p = &a;
    *p = *p + 3;
    printf("%d %d\\n", a, fun(2));
    printf("%d %d\\n", fun(3), fun(1));
    return 0;
}
\`\`\`
### Dry-Run Step by Step
1. \`*p = *p + 3;\` modifies \`a\` directly via pointer → \`a = 8\`.
2. \`fun(2)\`: static \`c\` starts at \`0\` → \`c = 0 + 2 = 2\`, returns \`2\`.
3. \`printf("%d %d\\n", a, fun(2));\` prints **\`8 2\`**.
4. Next call \`fun(3)\`: \`c = 2 + 3 = 5\`; \`fun(1)\`: \`c = 5 + 1 = 6\`.
   - **Important C caveat:** Function argument evaluation order in \`printf\` is **unspecified** in C — right-to-left gives \`6 5\`, left-to-right gives \`5 6\`. Writing this caveat in the exam shows deep C mastery (standard left-to-right expectation: \`5 6\`).`,
  },
  {
    id: "c-prime-fibonacci-recursion",
    category: "Coding & DSA",
    marksHint: "5 Marks",
    question:
      "Write an efficient **C function to check if a number is Prime** ($O(\\sqrt{n})$) and compare **recursive vs iterative Fibonacci** in time and space complexity.",
    modelAnswer: `\`\`\`c
#include <stdbool.h>
bool isPrime(int n) {
    if (n <= 1) return false;
    if (n <= 3) return true;
    if (n % 2 == 0 || n % 3 == 0) return false;
    for (int i = 5; i * i <= n; i += 6) { // checks 6k ± 1
        if (n % i == 0 || n % (i + 2) == 0) return false;
    }
    return true;
}
\`\`\`
### Recursive vs Iterative Fibonacci
| Approach | Time Complexity | Space Complexity | Note |
| :--- | :---: | :---: | :--- |
| **Naive Recursion** | $O(2^n)$ | $O(n)$ (call stack) | Recomputes subproblems |
| **Memoization (Top-Down DP)** | $O(n)$ | $O(n)$ | Caches results |
| **Iterative (2 variables)** | **$O(n)$** | **$O(1)$** | Optimal for interviews/exams |`,
  },
  {
    id: "dsa-bst-traversals-stack-queue",
    category: "Coding & DSA",
    marksHint: "5–6 Marks",
    question:
      "Insert **`50, 30, 70, 20, 40, 60, 80`** into an initially empty **Binary Search Tree (BST)**. Write its **Inorder, Preorder, and Postorder** traversals, and briefly explain **BFS vs DFS**.",
    modelAnswer: `### Resulting Balanced BST
- Root: \`50\`
- Left subtree of \`50\`: \`30\` (left: \`20\`, right: \`40\`)
- Right subtree of \`50\`: \`70\` (left: \`60\`, right: \`80\`)

### Traversals
- **Inorder (L → Root → R) [Always Sorted!]:** \`20 30 40 50 60 70 80\`
- **Preorder (Root → L → R):** \`50 30 20 40 70 60 80\`
- **Postorder (L → R → Root):** \`20 40 30 60 80 70 50\`

### BFS vs DFS
| Feature | BFS | DFS |
| :--- | :--- | :--- |
| **Data Structure** | **Queue** (FIFO) | **Stack** / Recursion (LIFO) |
| **Shortest Path (unweighted)** | **Guaranteed** | Not guaranteed |
| **Time Complexity** | $O(V + E)$ | $O(V + E)$ |`,
  },
  {
    id: "net-tcp-vs-udp-handshake",
    category: "Networks & OS",
    marksHint: "5 Marks",
    question:
      "Compare **TCP and UDP** with real-world protocol examples, and draw the **TCP 3-Way Handshake** used to establish a connection.",
    modelAnswer: `| Feature | TCP | UDP |
| :--- | :--- | :--- |
| **Connection** | Connection-oriented | Connectionless |
| **Reliability** | Guaranteed (ACK, retransmission, ordering) | Best-effort (no ACK/ordering) |
| **Header Size** | 20–60 bytes | **8 bytes** |
| **Speed / Overhead** | Slower, higher overhead | **Faster, low latency** |
| **Examples** | HTTP/HTTPS, SSH, FTP, SMTP | DNS, DHCP, VoIP, Video Streaming |

### TCP 3-Way Handshake
\`\`\`text
Client                              Server
  | ---- SYN (seq = x) -------------> |
  | <--- SYN-ACK (seq = y, ack = x+1) |
  | ---- ACK (ack = y+1) -----------> |
  [ Connection ESTABLISHED ]
\`\`\`
*Note:* Closing a connection normally takes a **4-way handshake** (\`FIN → ACK → FIN → ACK\`).`,
  },
  {
    id: "net-osi-protocols-devices",
    category: "Networks & OS",
    marksHint: "6 Marks",
    question:
      "List the **7 layers of the OSI model** with their **PDU, network devices, and example protocols**. Also distinguish **Static vs Dynamic Routing**.",
    modelAnswer: `| # | Layer | PDU | Devices | Protocols |
| :-: | :--- | :--- | :--- | :--- |
| 7 | Application | Data | Gateway / Proxy | HTTP, DNS, DHCP, SMTP, SSH |
| 6 | Presentation | Data | — | TLS/SSL, JPEG, ASCII |
| 5 | Session | Data | — | NetBIOS, RPC, Sockets |
| 4 | Transport | **Segment** | Firewall (L4) | TCP, UDP |
| 3 | Network | **Packet** | **Router** | IPv4/IPv6, ICMP, OSPF, BGP |
| 2 | Data Link | **Frame** | **Switch, Bridge** | Ethernet, ARP, VLAN (802.1Q) |
| 1 | Physical | **Bit** | Hub, Repeater, Cable | Fiber, Twisted Pair, Wi-Fi PHY |

- **Static Routing:** Manually configured routes; zero bandwidth overhead & predictable, best for small stub networks, but **cannot adapt** to link failures.
- **Dynamic Routing:** Routers automatically exchange topology info via protocols (**OSPF, RIP, EIGRP, BGP**); adapts quickly to failures & scales to large networks.`,
  },
  {
    id: "os-paging-lru-faults",
    category: "Networks & OS",
    marksHint: "5–6 Marks",
    question:
      "Given the reference string **\`7, 0, 1, 2, 0, 3, 0, 4, 2, 3\`** and **3 page frames** (initially empty), calculate the number of **page faults** using **LRU (Least Recently Used)** and **FIFO**.",
    modelAnswer: `### LRU (Least Recently Used) — 3 Frames
| Ref | 7 | 0 | 1 | 2 | 0 | 3 | 0 | 4 | 2 | 3 |
| :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| F1 | 7 | 7 | 7 | 2 | 2 | 2 | 2 | 4 | 4 | 4 |
| F2 | | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3 |
| F3 | | | 1 | 1 | 1 | 3 | 3 | 3 | 2 | 2 |
| **F/H** | **F** | **F** | **F** | **F** | H | **F** | H | **F** | **F** | **F** |

- **LRU Page Faults = \`8\`** (Hits = \`2\`, Hit Ratio = \`20%\`).
  *(Eviction checks: \`2\` replaces \`7\`; \`3\` replaces \`1\`; \`4\` replaces \`2\`; \`2\` replaces \`3\`; \`3\` replaces \`0\`.)*

### FIFO (First-In, First-Out) — 3 Frames
- Sequence of faults: \`7(F), 0(F), 1(F), 2(F replaces 7), 0(H), 3(F replaces 0), 0(F replaces 1), 4(F replaces 2), 2(F replaces 3), 3(F replaces 0)\`.
- **FIFO Page Faults = \`9\`** (Hits = \`1\`, Hit Ratio = \`10%\`).
- *Bonus:* **FIFO** can suffer from **Belady's Anomaly** (more frames → more faults); **LRU** never does.`,
  },
  {
    id: "linux-cli-permissions",
    category: "Networks & OS",
    marksHint: "5 Marks",
    question:
      "Answer briefly for **Linux Server Administration**: (a) Meaning of **\`chmod 750 app.sh\`**, (b) Default file & directory permissions with **\`umask 022\`**, (c) **Hard link vs Soft (Symbolic) link**, and (d) A **cron** expression running daily at **02:30 AM**.",
    modelAnswer: `- **(a) \`chmod 750 app.sh\`:**
  - Owner (\`7\` = \`4+2+1\`): \`rwx\` (read, write, execute)
  - Group (\`5\` = \`4+0+1\`): \`r-x\` (read, execute)
  - Others (\`0\`): \`---\` (no access)
- **(b) \`umask 022\`:** Subtract from base permissions:
  - New **directory**: \`777 - 022 = 755\` (\`rwxr-xr-x\`)
  - New **file**: \`666 - 022 = 644\` (\`rw-r--r--\`, no execute bit by default)
- **(c) Hard vs Soft Link:**
  - **Hard link** shares the **same inode** & data blocks; survives if the original filename is deleted; cannot cross filesystems or link directories.
  - **Soft (symbolic) link** stores a **path pointer** with its own inode; becomes a **dangling/broken link** if the target is deleted; works across filesystems & directories.
- **(d) Cron (daily at 02:30 AM):** \`30 2 * * * /usr/local/bin/backup.sh\``,
  },
  {
    id: "sec-symmetric-asymmetric-tls",
    category: "Security & System Design",
    marksHint: "5–6 Marks",
    question:
      "Compare **Symmetric** and **Asymmetric** cryptography, define a **Digital Signature**, and explain how **HTTPS (TLS 1.3)** uses both together.",
    modelAnswer: `| Feature | Symmetric (AES, ChaCha20) | Asymmetric (RSA, ECC/ECDSA) |
| :--- | :--- | :--- |
| **Keys** | Single shared secret key | Key pair: **Public** + **Private** |
| **Speed** | **Very fast** (bulk data) | Much slower |
| **Key Exchange** | Hard (needs secure channel) | Easy (share public key) |
| **Use Case** | Encrypting traffic & disks | Key exchange & digital signatures |

- **Digital Signature:** Sender computes a cryptographic **hash** of the message and signs it with their **private key**. Receiver verifies with the sender's **public key** — ensuring **Authenticity, Integrity, and Non-repudiation**.
- **How HTTPS / TLS 1.3 Combines Both:**
  1. Server proves identity using an X.509 **certificate** (asymmetric signature verified via CA).
  2. Client & server derive a shared ephemeral session key via **ECDHE** (asymmetric key agreement with Forward Secrecy).
  3. All HTTP payload data is encrypted rapidly using **AES-GCM / ChaCha20-Poly1305** (symmetric).`,
  },
  {
    id: "se-sdlc-agile-testing",
    category: "Security & System Design",
    marksHint: "5 Marks",
    question:
      "Compare **Waterfall vs Agile (Scrum)**, **Black-box vs White-box Testing**, and explain **Idempotency** in REST APIs with HTTP method examples.",
    modelAnswer: `### Waterfall vs Agile
- **Waterfall:** Linear sequential phases (Req → Design → Code → Test → Deploy); rigid against requirement changes; delivery only at the end.
- **Agile (Scrum):** Iterative **1–4 week sprints** delivering working increments; welcomes changing requirements; daily standups, sprint reviews & continuous feedback.

### Black-box vs White-box Testing
- **Black-box:** Tests functional behavior against specs **without seeing internal code** (e.g., equivalence partitioning, boundary value analysis).
- **White-box:** Tests internal logic, branches & paths **with full code visibility** (e.g., statement/branch coverage, unit tests).

### REST API Idempotency
An operation is **idempotent** if calling it **once or multiple times produces the same server state**:
- **Idempotent:** \`GET\`, \`PUT\`, \`DELETE\`, \`HEAD\`, \`OPTIONS\`
- **NOT Idempotent:** \`POST\` (repeating \`POST /orders\` creates duplicate orders).`,
  },
  {
    id: "math-analytical-ap",
    category: "BHTPA & Non-Tech",
    marksHint: "6–9 Marks",
    question:
      "Solve 3 recurring **Grade-9 AP Written Math** problems: **(a)** If a salary rises by **20%** and later drops by **20%**, find the net % change. **(b)** **A** finishes a task in **12 days** and **B** in **18 days**; how long together? **(c)** Probability of getting **at least one Head** in **3 fair coin tosses**.",
    modelAnswer: `### (a) Successive Percentage Change
Let initial salary $= 100$.
- After $+20\\%$: $100 \\times 1.20 = 120$.
- After $-20\\%$: $120 \\times 0.80 = 96$.
- **Net change:** $96 - 100 =$ **\`4% decrease\`** *(Shortcut: $-x^2/100 = -400/100 = -4\\%$).*

### (b) Work & Time
- A's 1-day work $= \\frac{1}{12}$; B's 1-day work $= \\frac{1}{18}$.
- Combined 1-day work $= \\frac{1}{12} + \\frac{1}{18} = \\frac{3 + 2}{36} = \\frac{5}{36}$.
- Total time $= \\frac{36}{5} =$ **\`7.2 days\`** (or **7 days 4 hrs 48 min**).

### (c) Probability (Complement Rule)
- Total outcomes $= 2^3 = 8$.
- $P(\\text{no Head}) = P(TTT) = \\frac{1}{8}$.
- $P(\\text{at least one Head}) = 1 - \\frac{1}{8} =$ **\`7/8 (0.875)\`**.`,
  },
  {
    id: "en-bn-translation-formal",
    category: "BHTPA & Non-Tech",
    marksHint: "5–10 Marks",
    question:
      "Practice **Translation (English → Bangla & Bangla → English)** on an official ICT & e-governance passage (recurring BPSC/Grade-9 AP written format).",
    modelAnswer: `### 1. English → Bangla
**Passage:** *"Cyber security is no longer just a technical concern; it is a pillar of national sovereignty and citizen trust. Every government portal must adopt secure coding, strong authentication, and regular security audits to protect sensitive data."*

**Model Bangla Translation:**  
*সাইবার নিরাপত্তা এখন আর কেবল একটি কারিগরি বিষয় নয়; এটি জাতীয় সার্বভৌমত্ব ও নাগরিক আস্থার অন্যতম ভিত্তি। সংবেদনশীল তথ্য সুরক্ষায় প্রতিটি সরকারি পোর্টালে নিরাপদ কোডিং, শক্তিশালী অথেনটিকেশন এবং নিয়মিত নিরাপত্তা অডিট নিশ্চিত করা অপরিহার্য।*

### 2. Bangla → English
**অনুচ্ছেদ:** *"দক্ষ মানবসম্পদ ও আধুনিক তথ্যপ্রযুক্তি অবকাঠামোর সমন্বয়ে বাংলাদেশ একটি জ্ঞানভিত্তিক অর্থনীতির দিকে এগিয়ে যাচ্ছে। তরুণদের উদ্ভাবনী শক্তিকে কাজে লাগাতে স্টার্টআপ সহায়তা ও গবেষণা খাতে বিনিয়োগ বৃদ্ধি করা প্রয়োজন।"*

**Model English Translation:**  
*Through the combination of skilled human resources and modern ICT infrastructure, Bangladesh is moving toward a knowledge-based economy. To harness the innovative potential of youth, investment in startup support and research must be increased.*`,
  },
  {
    id: "ict-tier-iv-cloud-backup",
    category: "BHTPA & Non-Tech",
    marksHint: "5 Marks",
    question:
      "Write crisp short notes comparing: **(a) Data Center Tier-IV vs Tier-III**, **(b) IaaS vs PaaS vs SaaS**, **(c) SAN vs NAS vs DAS**, and **(d) the 3-2-1 Backup Rule**.",
    modelAnswer: `- **(a) Tier-III vs Tier-IV Data Center:**
  - **Tier-III (99.982% uptime, ~1.6 hr/yr downtime):** Concurrently maintainable ($N+1$ redundancy).
  - **Tier-IV (99.995% uptime, ~26 min/yr downtime):** **Fault-tolerant** ($2N$ / $2(N+1)$ completely independent power & cooling paths — e.g., Kaliakoir National Data Center).
- **(b) Cloud Service Models:**
  - **IaaS:** Rent VMs/storage/networks (AWS EC2, Azure VM) — you manage OS & apps.
  - **PaaS:** Rent runtime/platform (Heroku, App Engine) — you manage code & data only.
  - **SaaS:** Use finished software (Gmail, Microsoft 365) — vendor manages everything.
- **(c) Storage Architectures:**
  - **DAS:** Directly attached to a server (SATA/NVMe).
  - **NAS:** File-level access over LAN (NFS/SMB).
  - **SAN:** High-speed dedicated **block-level** network (Fibre Channel/iSCSI) for databases.
- **(d) 3-2-1 Backup Rule:** Keep **3** copies of data, on **2** different media types, with **1** copy stored **off-site/air-gapped** (protects against ransomware & disasters).`,
  },

  // --- BHTPA Assistant Programmer Written Deep-Prep Pack (W31–W42, with Writing Guides) ---

  {
    id: "sql-cte-window-dedupe",
    category: "SQL & DBMS",
    marksHint: "6–8 Marks",
    question:
      "Given `applicants(id, email, full_name, applied_at)`, write a SQL query using a **CTE + `ROW_NUMBER()`** to keep only the **latest submission per email** (removing duplicates). Also briefly contrast **`EXISTS` vs `IN`** (with the `NULL` trap) and **`UNION` vs `UNION ALL`**.",
    guide: `**Time:** 5–6 min | **Key Scoring Points:**
1. Partition by \`email\` and order by \`applied_at DESC, id DESC\` (tie-breaker matters!).
2. Keep \`rn = 1\` to select latest rows (or delete \`rn > 1\`).
3. Explicitly highlight why \`NOT IN\` breaks when a subquery returns any \`NULL\`.`,
    modelAnswer: `\`\`\`sql
-- Select latest application per email (tie-broken by highest id)
WITH ranked_apps AS (
    SELECT id, email, full_name, applied_at,
           ROW_NUMBER() OVER (
               PARTITION BY email
               ORDER BY applied_at DESC, id DESC
           ) AS rn
    FROM applicants
)
SELECT id, email, full_name, applied_at
FROM ranked_apps
WHERE rn = 1;
\`\`\`

*(To delete duplicate rows directly in PostgreSQL / SQL Server / MySQL 8+: \`DELETE FROM applicants WHERE id IN (SELECT id FROM ranked_apps WHERE rn > 1);\`)*

### \`EXISTS\` vs \`IN\` (and the \`NULL\` Trap)
- **\`EXISTS\`** checks row existence using a **correlated boolean test** and **stops at the first match** (safe with \`NULL\`s; often faster on huge subqueries with indexes).
- **\`NOT IN\` Trap:** If the subquery contains **even one \`NULL\`**, \`x NOT IN (1, 2, NULL)\` evaluates to **UNKNOWN** for every row and returns **0 rows**! Always prefer **\`NOT EXISTS\`**.

### \`UNION\` vs \`UNION ALL\`
- **\`UNION\`:** Removes duplicate rows (requires extra sorting/hashing → slower).
- **\`UNION ALL\`:** Keeps all rows including duplicates (**faster**; use when datasets are disjoint or duplicates are wanted).`,
  },
  {
    id: "dbms-isolation-mvcc",
    category: "SQL & DBMS",
    marksHint: "5–6 Marks",
    question:
      "List the **4 ANSI SQL Isolation Levels** in a comparison table showing which concurrency anomalies (**Dirty Read, Non-Repeatable Read, Phantom Read**) each prevents. Briefly explain how **MVCC** improves read concurrency.",
    guide: `**Time:** 4–5 min | **Key Scoring Points:**
1. Draw the clean 4×3 matrix (never mix up **Non-Repeatable Read** = updated row vs **Phantom Read** = newly inserted/deleted row).
2. Mention PostgreSQL/Oracle default (**Read Committed**) vs MySQL InnoDB default (**Repeatable Read**).
3. Define **MVCC** in 2 crisp lines: readers don't block writers, writers don't block readers.`,
    modelAnswer: `### ANSI SQL Isolation Levels Matrix
| Isolation Level | Dirty Read | Non-Repeatable Read | Phantom Read |
| :--- | :---: | :---: | :---: |
| **Read Uncommitted** | Allowed | Allowed | Allowed |
| **Read Committed** *(PG/Oracle default)* | **Prevented** | Allowed | Allowed |
| **Repeatable Read** *(MySQL InnoDB default)* | **Prevented** | **Prevented** | Allowed *(InnoDB prevents via gap locks)* |
| **Serializable** | **Prevented** | **Prevented** | **Prevented** |

### Anomaly Definitions (1-line each)
- **Dirty Read:** Reading **uncommitted** changes from another transaction that may later roll back.
- **Non-Repeatable Read:** Re-reading the **same row** yields different values because another transaction committed an \`UPDATE\`.
- **Phantom Read:** Re-running a **range query** returns new/missing rows due to a committed \`INSERT\`/\`DELETE\`.

### How MVCC (Multi-Version Concurrency Control) Helps
Instead of overwriting rows in place and blocking readers with locks, MVCC keeps **timestamped/versioned snapshots** of rows. Each transaction reads a consistent snapshot as of its start/statement time — so **readers never block writers, and writers never block readers**, dramatically boosting OLTP throughput.`,
  },
  {
    id: "dsa-linked-list-reverse",
    category: "Coding & DSA",
    marksHint: "6–8 Marks",
    question:
      "Write a C function to **(a) reverse a Singly Linked List iteratively** and **(b) detect a cycle** using **Floyd's Tortoise and Hare algorithm**. State time and space complexity for both.",
    guide: `**Time:** 6–7 min | **Key Scoring Points:**
1. Show the \`struct Node\` definition clearly.
2. Track 3 pointers (\`prev\`, \`curr\`, \`next\`) and save \`next = curr->next\` **before** reversing the pointer!
3. Check \`fast != NULL && fast->next != NULL\` to avoid null-dereference segfaults.`,
    modelAnswer: `\`\`\`c
#include <stdbool.h>
#include <stddef.h>

struct Node {
    int data;
    struct Node *next;
};

// (a) Iterative Reverse — Time: O(n), Space: O(1)
struct Node* reverseList(struct Node* head) {
    struct Node *prev = NULL, *curr = head, *next = NULL;
    while (curr != NULL) {
        next = curr->next;   // 1. save next node
        curr->next = prev;   // 2. reverse link
        prev = curr;         // 3. advance prev
        curr = next;         // 4. advance curr
    }
    return prev;             // new head
}

// (b) Cycle Detection (Floyd's Algorithm) — Time: O(n), Space: O(1)
bool hasCycle(struct Node* head) {
    struct Node *slow = head, *fast = head;
    while (fast != NULL && fast->next != NULL) {
        slow = slow->next;          // moves 1 step
        fast = fast->next->next;    // moves 2 steps
        if (slow == fast) return true;
    }
    return false;
}
\`\`\`
- **Why Floyd works:** If a cycle exists, \`fast\` closes the distance to \`slow\` by 1 node per iteration and is guaranteed to meet inside the loop.`,
  },
  {
    id: "dsa-quicksort-mergesort-trace",
    category: "Coding & DSA",
    marksHint: "6 Marks",
    question:
      "Compare **Merge Sort** and **Quick Sort** (complexity, stability, space, cache locality). Trace the **first Lomuto partition pass** of Quick Sort on **`[10, 7, 8, 9, 1, 5]`** with the last element (`5`) as pivot.",
    guide: `**Time:** 5–6 min | **Key Scoring Points:**
1. Highlight why Quick Sort beats Merge Sort in practice (in-place + cache locality) despite $O(n^2)$ worst case.
2. State **2 fixes** for Quick Sort worst case: randomized pivot & median-of-three.
3. Show \`i\`, \`j\`, and each swap cleanly during the Lomuto partition.`,
    modelAnswer: `### Comparison Table
| Feature | Merge Sort | Quick Sort |
| :--- | :---: | :---: |
| **Best / Avg Time** | $O(n \\log n)$ | $O(n \\log n)$ |
| **Worst Time** | **$O(n \\log n)$** | $O(n^2)$ *(sorted input, bad pivot)* |
| **Aux Space** | $O(n)$ | **$O(\\log n)$** *(call stack)* |
| **Stable?** | **Yes** | No |
| **Cache Locality / In-place** | No (needs temp arrays) | **Yes (very fast in practice)** |

*Worst-case fix for Quick Sort:* Use a **randomized pivot** or **median-of-three** (first, middle, last).

### First Lomuto Partition Trace: \`[10, 7, 8, 9, 1, 5]\`, \`pivot = 5\`
Initialize \`i = -1\`. Loop \`j = 0..4\`:
- \`j=0 (10)\`: \`10 > 5\` → skip.
- \`j=1 (7)\`: \`7 > 5\` → skip.
- \`j=2 (8)\`: \`8 > 5\` → skip.
- \`j=3 (9)\`: \`9 > 5\` → skip.
- \`j=4 (1)\`: \`1 <= 5\` → \`i = 0\`, swap \`arr[0]\` & \`arr[4]\` → **\`[1, 7, 8, 9, 10, 5]\`**.
- **Final pivot swap:** swap \`arr[i+1]\` (\`arr[1]=7\`) with \`pivot\` (\`arr[5]=5\`) → **\`[1, 5, 8, 9, 10, 7]\`**.
- Pivot **\`5\`** is now locked at its final sorted index **\`1\`**.`,
  },
  {
    id: "py-api-file-parsing",
    category: "Coding & DSA",
    marksHint: "6 Marks",
    question:
      "Write a clean **Python script** to parse web server log lines of the format **`<ip> <method> <path> <status>`** and print the **top 3 IPs generating HTTP 4xx/5xx errors** (descending by error count).",
    guide: `**Time:** 5 min | **Key Scoring Points:**
1. Validate malformed lines (\`len(parts) != 4\` / non-integer status) — shows production-grade thinking.
2. Filter specifically for \`status >= 400\` (both 4xx & 5xx errors).
3. Use \`collections.Counter.most_common(3)\` for clean $O(n + k \\log k)$ code.`,
    modelAnswer: `\`\`\`python
from collections import Counter

def top_error_ips(lines: list[str], top_n: int = 3) -> list[tuple[str, int]]:
    error_counts = Counter()
    for line in lines:
        parts = line.strip().split()
        if len(parts) != 4:
            continue  # skip malformed lines safely
        ip, _method, _path, status_str = parts
        try:
            status = int(status_str)
        except ValueError:
            continue
        if 400 <= status < 600:
            error_counts[ip] += 1
    return error_counts.most_common(top_n)

# Example usage
sample_logs = [
    "10.0.0.1 GET /login 200",
    "10.0.0.2 POST /api/pay 500",
    "10.0.0.2 GET /admin 403",
    "10.0.0.3 GET /missing 404",
    "10.0.0.2 POST /api/pay 502",
]
for ip, count in top_error_ips(sample_logs):
    print(f"{ip}: {count} errors")
\`\`\`
- **Expected Output:** \`10.0.0.2: 3 errors\`, \`10.0.0.3: 1 errors\`.
- **Complexity:** $O(n + u \\log \\text{top\\_n})$ where $n$ = log lines, $u$ = unique offending IPs.`,
  },
  {
    id: "os-round-robin-gantt",
    category: "Networks & OS",
    marksHint: "6–8 Marks",
    question:
      "Processes arrive as follows: **`P1(AT=0, BT=5)`**, **`P2(AT=1, BT=4)`**, **`P3(AT=2, BT=2)`**, **`P4(AT=4, BT=1)`**. Draw the **Round Robin (`quantum = 2 ms`)** Gantt chart and compute **Average Turnaround Time (TAT)** and **Average Waiting Time (WT)**.",
    guide: `**Time:** 6–7 min | **Exam Trap Alert!**
Always maintain the **Ready Queue carefully**: when a process finishes its quantum at time \`t\`, **enqueue newly arrived processes (AT ≤ t) FIRST**, and **then** re-enqueue the preempted process at the back!`,
    modelAnswer: `### Step-by-Step Ready Queue Trace (\`q = 2\`)
- \`t=0\`: Queue = \`[P1]\` → run **P1 (0–2)** (rem 3). Arrivals ≤2: \`P2(1), P3(2)\` → push \`P1\` → \`[P2, P3, P1]\`.
- \`t=2\`: Run **P2 (2–4)** (rem 2). Arrival ≤4: \`P4(4)\` → push \`P2\` → \`[P3, P1, P4, P2]\`.
- \`t=4\`: Run **P3 (4–6)** (**done!**). Queue = \`[P1, P4, P2]\`.
- \`t=6\`: Run **P1 (6–8)** (rem 1). Push \`P1\` → \`[P4, P2, P1]\`.
- \`t=8\`: Run **P4 (8–9)** (**done!**). Queue = \`[P2, P1]\`.
- \`t=9\`: Run **P2 (9–11)** (**done!**). Queue = \`[P1]\`.
- \`t=11\`: Run **P1 (11–12)** (**done!**).

**Gantt Chart:** \`| P1(0-2) | P2(2-4) | P3(4-6) | P1(6-8) | P4(8-9) | P2(9-11) | P1(11-12) |\`

| Process | AT | BT | CT | TAT = CT − AT | WT = TAT − BT |
| :---: | :-: | :-: | :-: | :-: | :-: |
| **P1** | 0 | 5 | 12 | 12 | 7 |
| **P2** | 1 | 4 | 11 | 10 | 6 |
| **P3** | 2 | 2 | 6 | 4 | 2 |
| **P4** | 4 | 1 | 9 | 5 | 4 |

- **Avg TAT** $= (12 + 10 + 4 + 5) / 4 = 31 / 4 =$ **\`7.75 ms\`**
- **Avg WT** $= (7 + 6 + 2 + 4) / 4 = 19 / 4 =$ **\`4.75 ms\`**

*Trade-off note:* Very small \`q\` increases **context-switch overhead**; very large \`q\` degrades Round Robin into **FCFS**.`,
  },
  {
    id: "net-dns-http-flow",
    category: "Networks & OS",
    marksHint: "6–8 Marks",
    question:
      "Explain step-by-step **what happens under the hood** when a citizen types **`https://ossbhtpa.gov.bd`** in a browser and hits Enter (from DNS to rendered page).",
    guide: `**Time:** 5–6 min | **Key Scoring Points:**
Number **7–8 logical stages** in exact chronological order: Browser/OS Cache → DNS Hierarchy (Root → TLD → Auth) → ARP → TCP 3-Way Handshake → TLS 1.3 Handshake → HTTP Request → Reverse Proxy/App/DB → Render.`,
    modelAnswer: `1. **URL Parse & Cache Check:** Browser parses scheme (\`https\`), host (\`ossbhtpa.gov.bd\`), port (\`443\`), and checks Browser / OS / Hosts / Router cache for the IP address.
2. **Recursive DNS Resolution (UDP/53 or DoH):** Resolver queries **Root (\`.\`) → TLD (\`.bd\`, \`.gov.bd\`) → Authoritative DNS** server to get the **\`A\` / \`AAAA\` record** (IPv4/IPv6).
3. **ARP & L2 Forwarding:** If the destination is outside the local subnet, host uses **ARP** to find the **default gateway's MAC address** and forwards packets via router hops.
4. **TCP 3-Way Handshake:** Client ↔ Server establish a reliable byte stream (\`SYN → SYN-ACK → ACK\`) on port **443**.
5. **TLS 1.3 Handshake:** Server sends its X.509 certificate (validated against CA trust store); both derive an encrypted symmetric session key via **ECDHE** (Forward Secrecy).
6. **HTTP/2 or HTTP/3 Request:** Browser sends encrypted \`GET / HTTP/2\` with headers, cookies (\`HttpOnly/Secure/SameSite\`), and \`Host\`.
7. **Backend Processing:** **WAF / Reverse Proxy (Nginx)** terminates TLS, routes to stateless app containers, hits **Redis cache / PostgreSQL**, and returns \`200 OK\` HTML/JSON.
8. **Browser Rendering:** Parses HTML → **DOM**, CSS → **CSSOM**, builds Render Tree, fetches JS/assets, and paints the page.`,
  },
  {
    id: "net-ipv4-vs-ipv6-nat",
    category: "Networks & OS",
    marksHint: "5 Marks",
    question:
      "Compare **IPv4 and IPv6** (address size, header, broadcast, security, config), explain **NAT/PAT**, and give **two reasons** why government portals should adopt **Dual-Stack IPv6**.",
    guide: `**Time:** 4–5 min | **Key Scoring Points:**
Use a clean comparison table (at least 5 rows). Mention **no broadcast in IPv6 (uses multicast)**, **fixed 40-byte header**, and **RFC 1918 private ranges** for NAT.`,
    modelAnswer: `| Feature | IPv4 | IPv6 |
| :--- | :--- | :--- |
| **Address Size** | **32-bit** (~4.3 billion IPs) | **128-bit** (~$3.4 \\times 10^{38}$ IPs) |
| **Notation** | Dotted decimal (\`192.168.1.1\`) | Colon hex (\`2001:db8::1\`) |
| **Header Size** | 20–60 bytes (variable) | **40 bytes (fixed)** — faster routing |
| **Broadcast** | Supported | **Removed** (uses **Multicast / Anycast**) |
| **Fragmentation** | Routers & sender | **Sender only** |
| **Auto-config** | DHCP | **SLAAC** (ICMPv6 NDP) + DHCPv6 |
| **IPsec** | Optional | Built-in architecture support |

- **NAT / PAT:** **NAT** translates private RFC 1918 IPs (\`10.0.0.0/8\`, \`172.16.0.0/12\`, \`192.168.0.0/16\`) to public IPs. **PAT (NAT Overload)** maps **many internal hosts to a single public IP** by tracking unique **TCP/UDP source ports**.
- **Why Dual-Stack IPv6 for Govt Portals:** (1) Eliminates IPv4 exhaustion & CGNAT bottlenecks for millions of mobile citizens; (2) Enables direct end-to-end connectivity, simpler QoS, and readiness for nationwide IoT/Smart City sensors.`,
  },
  {
    id: "sec-oauth2-jwt-rbac",
    category: "Security & System Design",
    marksHint: "6–8 Marks",
    question:
      "Explain **(a) JWT structure & 2 security pitfalls**, **(b) OAuth 2.0 Authorization Code + PKCE** flow, and **(c) RBAC vs ABAC** for a multi-agency portal.",
    guide: `**Time:** 5–6 min | **Key Scoring Points:**
1. Emphasize JWT payload is **Base64URL-encoded (NOT encrypted!)** — never put passwords/NIDs inside it.
2. Explain **why PKCE** matters (stops authorization-code interception on SPAs & mobile apps).
3. Contrast static roles (**RBAC**) vs context-aware policies (**ABAC**).`,
    modelAnswer: `### (a) JWT Structure: \`Header.Payload.Signature\`
- **Header:** Algorithm (\`RS256\` / \`HS256\`) & token type (\`JWT\`).
- **Payload (Claims):** \`sub\`, \`role\`, \`iat\`, \`exp\`, \`iss\` — **Base64URL-encoded, NOT encrypted!**
- **Signature:** Cryptographic signature proving tamper-evidence.
- **2 Common Pitfalls:**
  1. Storing JWTs in **\`localStorage\`** (vulnerable to XSS theft) → prefer **\`HttpOnly; Secure; SameSite=Lax\`** cookies.
  2. Accepting **\`alg: "none"\`**, weak HMAC secrets, or missing \`exp\` validation → enforce strict algorithm allowlist & short TTL + refresh-token rotation.

### (b) OAuth 2.0 Authorization Code + PKCE Flow
1. Client creates random \`code_verifier\` & hashes it into \`code_challenge\` (SHA-256).
2. Browser redirects user to Auth Server with \`code_challenge\`; user authenticates & consents.
3. Auth Server returns short-lived \`authorization_code\`.
4. Client exchanges \`code + code_verifier\` over backchannel for Access/ID tokens — preventing stolen-code replay.

### (c) RBAC vs ABAC
- **RBAC (Role-Based):** Permissions tied to roles (e.g., \`super_admin\`, \`officer\`, \`citizen\`). Simple to audit.
- **ABAC (Attribute-Based):** Evaluates dynamic attributes (*user department, time of day, IP range, resource owner*). Fine-grained for multi-ministry workflows.`,
  },
  {
    id: "sys-design-teletalk-portal",
    category: "Security & System Design",
    marksHint: "8–10 Marks",
    question:
      "Design a scalable **Online Govt Job Application & Admit Card Portal** (similar to \`bhtpa.teletalk.com.bd\`) capable of handling **100,000+ concurrent applicants** on deadline day without double-charging or crashing.",
    guide: `**Time:** 7–8 min | **Key Scoring Points:**
Organize into **5 clean blocks**: (1) Traffic/Photo Offload (CDN + Object Store), (2) Idempotent Payment Webhook (prevents double charge!), (3) Async Queue (SMS + PDF Admit Card), (4) DB Scaling (Indexes + Read Replicas + Unique constraint), (5) Rate Limiting & Monitoring.`,
    modelAnswer: `### 1. Edge & Static Asset Offload
- **CDN + Object Storage (S3/MinIO):** Serve applicant photos, signatures, circulars & static JS directly from CDN so app servers only process API JSON.
- **WAF + Rate Limiter (Redis):** Block bots/DDoS and throttle excessive retries per IP/user.

### 2. Stateless Application Tier
- Horizontally auto-scaled API servers behind **L7 Load Balancer** (Kubernetes/Docker).
- Use **Redis** for distributed sessions & hot read caches (exam schedules, district dropdowns).

### 3. Safe Payment & Anti-Double-Charge Design
- Add a **\`UNIQUE\` constraint** on \`(circular_id, nid_or_mobile)\` to block duplicate registrations.
- Require an **\`Idempotency-Key\`** on payment submission APIs.
- Handle gateway callbacks (**bKash/Teletalk/Nagad**) via **idempotent webhooks** updating \`payment_status\` inside a single ACID DB transaction.

### 4. Asynchronous Background Processing
- Push **SMS notifications** and **PDF Admit Card generation** to **Kafka / RabbitMQ** worker queues — keeping submit API latency under 200 ms even at deadline peaks.

### 5. Database & Reliability
- Primary relational DB (PostgreSQL/Oracle) with **read replicas** for admit-card downloads & status checks.
- Observability via **Prometheus/Grafana + centralized logs**, plus automated nightly off-site backups.`,
  },
  {
    id: "bhtpa-egov-memo-english",
    category: "BHTPA & Non-Tech",
    marksHint: "8–10 Marks",
    question:
      "Write a **formal English application / technical memo** (as an Assistant Programmer) to the **Managing Director, BHTPA**, proposing the adoption of **Automated CI/CD Security Scanning & Backup Drills** for park portals — plus a **Precis Writing guideline**.",
    guide: `**Time:** 7–8 min | **Format Checklist:**
1. Include **Date, To (designation + ICT Tower address), Subject (crisp 1 line), Salutation, 3 Short Paragraphs (Problem → Proposal → Request for Approval), Sign-off**.
2. Keep tone **objective, concise, and official** (avoid emotional or slang words).
3. For **Precis**: target **1/3 length**, third-person past/present tense, own words, add a short title.`,
    modelAnswer: `### Model Official Memo / Application

**Date:** 01 January 2027  

**To**  
The Managing Director  
Bangladesh Hi-Tech Park Authority (BHTPA)  
ICT Tower, Agargaon, Sher-e-Bangla Nagar, Dhaka-1207  

**Subject:** Proposal for implementing automated CI/CD security scanning and quarterly disaster-recovery backup drills for BHTPA web portals.

**Sir,**

With due respect, I would like to highlight that BHTPA's public-facing digital services — including the One Stop Service (OSS) portal serving 148 investor services and recruitment microsites — handle critical citizen and enterprise data around the clock. As deployment frequency increases, manual security checks and unverified backup schedules create avoidable risks of configuration drift, OWASP vulnerabilities, and prolonged downtime.

To strengthen operational resilience without interrupting ongoing service delivery, I propose introducing (1) automated **SAST/SCA dependency scanning** inside our CI/CD pipeline before every production release, (2) a **3-2-1 encrypted off-site backup policy** aligned with the Tier-IV National Data Center, and (3) **quarterly restore drills** validating measurable **RTO and RPO** targets.

I therefore kindly request your approval to initiate a pilot implementation on one non-critical portal this quarter and submit a readiness report for Authority-wide rollout.

**Sincerely,**  
*(Signature)*  
Assistant Programmer  
Bangladesh Hi-Tech Park Authority

---

### Quick Guideline: Precis Writing (সারাংশ / সারমর্ম)
- **Length:** Approximately **one-third** of the original passage.
- **Title:** Always write a concise, central-theme title (3–6 words).
- **Rules:** Write in your **own words**, omit examples/statistics/quotes, stay strictly in **third person**, and preserve the author's exact tone without adding personal opinion.`,
  },
  {
    id: "math-profit-boat-algebra-set2",
    category: "BHTPA & Non-Tech",
    marksHint: "9 Marks",
    question:
      "Solve 3 fresh **Grade-9 AP Written Math** problems: **(a)** The difference between **Compound Interest** and **Simple Interest** on a sum at **10% p.a.** for **2 years** is **Tk 250**; find the principal. **(b)** A boat goes **30 km downstream in 2 hours** and returns **30 km upstream in 3 hours**; find the speed of the boat in still water and the stream. **(c)** A **45 L** milk–water mixture is in the ratio **5 : 4**; how much water must be added to make it **5 : 6**?",
    guide: `**Time:** 7–8 min | **Presentation Rubric (Full Marks!):**
1. Define variables clearly (*Let $P$ be the principal...*).
2. Show the clean algebraic steps — never skip directly to shortcut numbers.
3. **Box or bold** the final answer with proper **units** (\`Tk\`, \`km/h\`, \`liters\`).`,
    modelAnswer: `### (a) Compound Interest vs Simple Interest (2 Years)
Let principal $= P$, rate $r = 10\\%$, time $n = 2$.
- $\\text{CI} - \\text{SI} = P\\left(\\frac{r}{100}\\right)^2$
- $250 = P\\left(\\frac{10}{100}\\right)^2 = P \\times \\frac{1}{100}$
- **$P =$ \`Tk 25,000\`**

*(Verification: SI $= 5,000$; CI $= 25000(1.1^2 - 1) = 5,250$; diff $= 250$.)*

### (b) Boat & Stream
- Downstream speed: $u + v = \\frac{30}{2} = 15\\text{ km/h}$
- Upstream speed: $u - v = \\frac{30}{3} = 10\\text{ km/h}$
- Adding both: $2u = 25 \\implies$ **Boat speed ($u$) = \`12.5 km/h\`**
- Subtracting: $2v = 5 \\implies$ **Stream speed ($v$) = \`2.5 km/h\`**

### (c) Mixture & Ratio
- Total parts $= 5 + 4 = 9$.
- Milk $= \\frac{5}{9} \\times 45 = 25\\text{ L}$; Water $= \\frac{4}{9} \\times 45 = 20\\text{ L}$.
- Let $w$ liters of water be added so that:
  $$\\frac{25}{20 + w} = \\frac{5}{6} \\implies 150 = 100 + 5w \\implies 5w = 50 \\implies w = 10$$
- **Water to add = \`10 liters\`** *(check: $25 : 30 = 5 : 6$)*.`,
  },
];
