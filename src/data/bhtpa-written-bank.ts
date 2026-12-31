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
];
