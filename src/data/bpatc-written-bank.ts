export type BpatcWrittenCategory =
  | "SQL & DBMS"
  | "Coding & DSA"
  | "Networks, OS & Linux"
  | "Security, Cloud & SE"
  | "Research, Law & BPATC";

export interface BpatcWrittenQuestionItem {
  id: string;
  category: BpatcWrittenCategory;
  marksHint: string;
  question: string;
  guide?: string;
  modelAnswer: string;
}

export const BPATC_WRITTEN_CATEGORIES: ("All" | BpatcWrittenCategory)[] = [
  "All",
  "SQL & DBMS",
  "Coding & DSA",
  "Networks, OS & Linux",
  "Security, Cloud & SE",
  "Research, Law & BPATC",
];

/**
 * 6-Day Final Sprint Plan (Sat 02 Jan – Fri 08 Jan 2027) leading into Sat, 09 Jan 2027 Exam
 */
export const BPATC_SPRINT_PLAN = [
  {
    day: "Sat, 02 Jan (Tonight)",
    tech: "Color-print Admit Card; confirm venue (BPATC School & College, Savar) & exact slot",
    nontech: "Memorize BPATC profile: Rector Md. Ashraful Islam (31 Dec 2026), Act 64 of 2018, 6 MDS, FTC/ACAD(850)/SSC(750)/PPMC",
  },
  {
    day: "Sun, 03 Jan",
    tech: "DBMS & SQL: 1NF–BCNF, Keys, ACID, B+ vs Hash Index, Self-Join, LEFT JOIN NULL, HAVING, DENSE_RANK()",
    nontech: "2026 Cyber & Data Triad: CSA 2026 (Act 81), PDPA 2026 (Act 63), NDMA 2026 (Act 80 / NRDEX), BB CSF v1.0",
  },
  {
    day: "Mon, 04 Jan",
    tech: "Networks & Security: Equal Subnetting (/16→/19), VLSM (/22), Delay Math, RSA, XSS/CSP, MAC Flooding",
    nontech: "Research Methodology (Clause খ): Sampling, H₀/H₁, Type-I/II, Validity vs Reliability, Cronbach's α, d-Nothi proposal",
  },
  {
    day: "Tue, 05 Jan",
    tech: "DSA & Coding: BST Custom Traversals, Linear Probing, BFS/DFS, Sorting Table, C my_atoi & O(N) Series, OOP",
    nontech: "Bangla Grammar (উপসর্গ, অন্তঃস্থ বর্ণ, ণ-ত্ব/ষ-ত্ব, বাক্যশুদ্ধি) + Admin/ICT Bangla↔English Translation",
  },
  {
    day: "Wed, 06 Jan",
    tech: "OS, Linux & DevOps: Coffman Deadlock, Banker's, Paging, PermitRootLogin no, rsync Cron, Code Smells, Docker/K8s",
    nontech: "2026 Current Affairs: 9th Pay Scale (44k–105.9k, 1:7.8), UNGA 81, d-Nothi/e-GP (BPPA), Nobel 2026, Liberation War GK",
  },
  {
    day: "Thu–Fri, 07–08 Jan",
    tech: "DLD/Arch (2's Comp, EAT, SRAM/DRAM, Online UPS) + Full Timed Mock + Mistake Bank Audit",
    nontech: "2 Focus Essays (Cyber/Data Governance & AI in Civil Service) + 10-min Micro-Session Outline + Pack NID/Black Pens",
  },
];

/**
 * Benchmarks Across Comparable Bangladeshi Assistant Programmer Exams
 */
export const BPATC_BENCHMARK_MATRIX = [
  {
    exam: "BPATC Multi-Post (2019)",
    format: "80 MCQs",
    techShare: "13.75% (11 ICT)",
    nonTechShare: "GK 21 • Ban 16 • Eng 16 • Math 16",
    takeaway: "Heavy Liberation War GK & classic Bangla grammar (উপসর্গ, ধ্বনি, ণ-ত্ব/ষ-ত্ব).",
  },
  {
    exam: "BPSC Non-Cadre AP",
    format: "MCQ 100 + Written 200",
    techShare: "MCQ 30% • Written 40%",
    nonTechShare: "MCQ 70% • Written 60% (120/200)",
    takeaway: "Rewards strong Bangla/English Focus Writing, B↔E Translation & BD Affairs.",
  },
  {
    exam: "BCIC AP — BUET Pattern (Feb 2025)",
    format: "Combined 100 (1 hr)",
    techShare: "75% (75/100)",
    nonTechShare: "25% (25/100)",
    takeaway: "Applied CSE: subnetting, SQL, XSS/CSP, Linux, code smells, ML & custom BST.",
  },
  {
    exam: "Combined 6 Bank AP (2026)",
    format: "MCQ 100 + Written 200",
    techShare: "75% MCQ & Written",
    nonTechShare: "25% (Math, Eng, GK)",
    takeaway: "High-speed core CS, VLSM tables, hashing, probability & concise coding.",
  },
  {
    exam: "ICB AMC AP (DU FBS)",
    format: "Combined 100",
    techShare: "50% (50/100)",
    nonTechShare: "50% (50/100)",
    takeaway: "Conceptual math: propagation vs transmission delay, RSA trace, SDLC, binary search.",
  },
];

export const BPATC_WRITTEN_QUESTIONS: BpatcWrittenQuestionItem[] = [
  // ======================== 1. SQL & DBMS ========================
  {
    id: "bpatc-sql-selfjoin-nth-having",
    category: "SQL & DBMS",
    marksHint: "8–10 Marks (BUET / Bank AP Pattern)",
    question:
      "Given `employees(emp_id, full_name, region, manager_id, dept_id, salary)`: write SQL queries to (a) list employees working in the **same region as their manager**, (b) find the **second highest distinct salary**, and (c) list departments whose **average salary exceeds BDT 50,000**.",
    guide:
      "Use an `INNER JOIN` self-join on `e.manager_id = m.emp_id` for (a), show both portable subquery and `DENSE_RANK()` for (b), and contrast `HAVING` vs `WHERE` in (c).",
    modelAnswer: `\`\`\`sql
-- (a) Self-Join comparing employee and manager regions
SELECT e.full_name, e.region
FROM employees e
INNER JOIN employees m ON e.manager_id = m.emp_id
WHERE e.region = m.region;

-- (b) Second highest distinct salary (portable across PostgreSQL, MySQL, Oracle)
SELECT MAX(salary) AS second_highest_salary
FROM employees
WHERE salary < (SELECT MAX(salary) FROM employees);

-- Alternative general N-th highest handling ties cleanly:
SELECT DISTINCT salary
FROM (
  SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk
  FROM employees
) t
WHERE rnk = 2;

-- (c) Group-level filtering after aggregation
SELECT dept_id, ROUND(AVG(salary), 2) AS avg_salary
FROM employees
GROUP BY dept_id
HAVING AVG(salary) > 50000;
\`\`\`
- **Rule:** \`WHERE\` filters individual rows *before* \`GROUP BY\`; \`HAVING\` filters aggregated groups *after* \`GROUP BY\`.`,
  },
  {
    id: "bpatc-sql-null-left-join",
    category: "SQL & DBMS",
    marksHint: "6 Marks (02 Jan 2027 AP Recall)",
    question:
      "Given `Trainees(trainee_id, name, dept_id, marks)` and `Departments(dept_id, dept_name)` where some trainees have **`dept_id IS NULL`**, write an SQL query returning **every trainee** and their department (`'Unassigned'` when `NULL`), and explain why `INNER JOIN` fails here.",
    modelAnswer: `\`\`\`sql
SELECT t.trainee_id,
       t.name,
       COALESCE(d.dept_name, 'Unassigned') AS dept_name,
       t.marks
FROM Trainees t
LEFT JOIN Departments d
       ON t.dept_id = d.dept_id
ORDER BY t.trainee_id;
\`\`\`
- **Why \`INNER JOIN\` & \`= NULL\` Fail:** In SQL three-valued logic, \`NULL = NULL\` evaluates to \`UNKNOWN\` (not \`TRUE\`), silently dropping unassigned trainees. \`LEFT JOIN\` preserves all left-table rows and \`COALESCE\` formats \`NULL\` safely.`,
  },
  {
    id: "bpatc-normalization-acid-erp",
    category: "SQL & DBMS",
    marksHint: "8 Marks",
    question:
      "Differentiate **1NF, 2NF, 3NF, and BCNF**, and explain why **ACID** properties are indispensable in **BPATC's Online Payment System & ERP** databases.",
    modelAnswer: `### Normal Forms Progression
| Normal Form | Core Requirement | Anomaly Eliminated |
| :--- | :--- | :--- |
| **1NF** | Every attribute holds **atomic** (indivisible) values | Repeating groups / multi-valued cells |
| **2NF** | In 1NF + no non-prime attribute depends on a **proper subset** of a composite candidate key | **Partial** functional dependencies |
| **3NF** | In 2NF + for every non-trivial $X \\to Y$, either $X$ is a superkey or $Y$ is a prime attribute | **Transitive** dependencies (non-key $\\to$ non-key) |
| **BCNF** | For **every** non-trivial $X \\to Y$, **$X$ must be a superkey** | Remaining prime-attribute overlap anomalies |

### Why ACID Matters in BPATC Online Payment & ERP
- **Atomicity:** Course registration fee debit and receipt generation succeed together or roll back completely (*no orphan deductions*).
- **Consistency:** Honors foreign keys, unique roll constraints, and non-negative ledger balances.
- **Isolation:** Concurrent batch registrations cannot double-book seats or read dirty uncommitted balances.
- **Durability:** Write-Ahead Logging (WAL) guarantees confirmed receipts survive power or OS crashes.`,
  },

  // ======================== 2. Coding & DSA ========================
  {
    id: "bpatc-c-my-atoi-series",
    category: "Coding & DSA",
    marksHint: "8–10 Marks (BUET & BPSC Coding Classic)",
    question:
      "Write in **C**: (a) an overflow-safe **`my_atoi(const char *s)`** converting a string to a 32-bit signed integer without library conversion functions, and (b) an **$O(N)$** program computing $\\sum_{i=1}^{N} \\frac{i}{i!}$.",
    modelAnswer: `\`\`\`c
// (a) Overflow-safe custom atoi in C
#include <limits.h>

int my_atoi(const char *s) {
    int i = 0, sign = 1, res = 0;
    while (s[i] == ' ' || s[i] == '\\t' || s[i] == '\\n') i++;
    if (s[i] == '+' || s[i] == '-') {
        if (s[i] == '-') sign = -1;
        i++;
    }
    while (s[i] >= '0' && s[i] <= '9') {
        int digit = s[i] - '0';
        // Pre-multiply check prevents signed 32-bit UB on >10-digit inputs
        if (res > INT_MAX / 10 || (res == INT_MAX / 10 && digit > 7)) {
            return (sign == 1) ? INT_MAX : INT_MIN;
        }
        res = res * 10 + digit;
        i++;
    }
    return sign * res;
}

// (b) O(N) sum of 1/1! + 2/2! + ... + N/N! (converges to e ≈ 2.718282)
#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1 || n < 1) return 1;
    double fact = 1.0, sum = 0.0;
    for (int i = 1; i <= n; i++) {
        fact *= i;               // O(1) running factorial avoids O(N^2) nested loop
        sum += (double)i / fact;
    }
    printf("Sum = %.6f\\n", sum); // For n = 3 -> 1 + 1 + 0.5 = 2.500000
    return 0;
}
\`\`\``,
  },
  {
    id: "bpatc-bst-custom-traversal-sorting",
    category: "Coding & DSA",
    marksHint: "8 Marks (BUET Pattern)",
    question:
      "Insert **`8, 3, 10, 1, 6, 14, 4, 7, 13`** in order into an empty **Binary Search Tree (BST)**, output its custom **`(Right → Left → Root)`** traversal, and tabulate the complexities & stability of the 5 standard sorting algorithms.",
    modelAnswer: `### 1. BST Sketch & \`(Right → Left → Root)\` Traversal
\`\`\`text
          8
        /   \\
       3     10
      / \\      \\
     1   6      14
        / \\    /
       4   7  13
\`\`\`
- **Right of \`8\` (\`10 → 14 → 13\`):** \`13, 14, 10\`
- **Left of \`8\` (\`3\`):** Right of \`3\` (\`6[4,7]\` → \`7, 4, 6\`), Left of \`3\` (\`1\`), Root \`3\` → \`7, 4, 6, 1, 3\`
- **Root \`8\`:** Final output = **\`13, 14, 10, 7, 4, 6, 1, 3, 8\`**

### 2. Sorting Algorithms Comparison
| Algorithm | Best | Average | Worst | Extra Space | Stable? |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Quick Sort** | $O(n\\log n)$ | $O(n\\log n)$ | $O(n^2)$ | $O(\\log n)$ | No |
| **Merge Sort** | $O(n\\log n)$ | $O(n\\log n)$ | $O(n\\log n)$ | $O(n)$ | **Yes** |
| **Heap Sort** | $O(n\\log n)$ | $O(n\\log n)$ | $O(n\\log n)$ | $O(1)$ | No |
| **Insertion Sort** | $O(n)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | **Yes** |
| **Selection Sort** | $O(n^2)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | No |`,
  },
  {
    id: "bpatc-hashing-linear-probing",
    category: "Coding & DSA",
    marksHint: "5 Marks (Bank IT / AP Pattern)",
    question:
      "Insert keys **`10, 3, 6, 16, 17, 19`** sequentially into a hash table of size **$m = 13$** using $h(k) = k \\bmod 13$ with **linear probing** $(h(k) + i) \\bmod 13$. Show each collision step, final table, load factor $\\alpha$, and mitigation for primary clustering.",
    modelAnswer: `### Step-by-Step Insertion
1. \`10 mod 13 = 10\` → **Slot \`[10] = 10\`**
2. \`3 mod 13 = 3\` → **Slot \`[3] = 3\`**
3. \`6 mod 13 = 6\` → **Slot \`[6] = 6\`**
4. \`16 mod 13 = 3\` *(collides with 3)* → probe \`i=1\` → **Slot \`[4] = 16\`**
5. \`17 mod 13 = 4\` *(collides with 16)* → probe \`i=1\` → **Slot \`[5] = 17\`**
6. \`19 mod 13 = 6\` *(collides with 6)* → probe \`i=1\` → **Slot \`[7] = 19\`**

- **Final Occupied Indices:** \`[3]=3, [4]=16, [5]=17, [6]=6, [7]=19, [10]=10\` (all others empty).
- **Load Factor:** $\\alpha = 6 / 13 \\approx 0.46$.
- **Primary Clustering Note:** Contiguous block \`[3..7]\` increases probe length; **Quadratic Probing** or **Double Hashing** eliminates primary clustering.`,
  },
  {
    id: "bpatc-stack-vs-queue-recursion",
    category: "Coding & DSA",
    marksHint: "5 Marks",
    question:
      "Compare **Stack vs Queue** (LIFO/FIFO, complexities, Circular Queue fix) and trace the output of a recursive C function with `static int x = 0;` called for `n = 4`.",
    modelAnswer: `| Feature | Stack (LIFO) | Queue (FIFO) |
| :--- | :--- | :--- |
| **Core Ops** | \`push / pop / peek\` — **$O(1)$** | \`enqueue / dequeue\` — **$O(1)$** |
| **Array Pitfall** | Fixed overflow → dynamic resize | False overflow → **Circular Queue** \`(rear + 1) % N\` |
| **Applications** | Call stack, Undo, DFS, Postfix eval | CPU Ready Queue, Spooler, BFS shortest path |

### Static Recursion Trap (\`fun(4)\`)
If \`if (n > 0) { x++; return fun(n - 1) + x; }\` runs with \`static int x = 0;\`, \`x\` increments to \`4\` before unwinding, so all 4 stack frames add the final \`x = 4\` $\\implies 4 + 4 + 4 + 4 =$ **\`16\`** ($n^2$).`,
  },

  // ======================== 3. Networks, OS & Linux ========================
  {
    id: "bpatc-equal-subnetting-172-16",
    category: "Networks, OS & Linux",
    marksHint: "6–8 Marks (BUET Pattern)",
    question:
      "Divide **`172.16.0.0/16`** into **8 equal subnets**. Determine the new subnet mask, and find the **network address, first usable IP, last usable IP, broadcast address, and usable host count** for the **3rd subnet**.",
    modelAnswer: `1. **Borrowed Bits & Mask:** $\\log_2(8) = 3$ bits $\\implies$ prefix $= /16 + 3 =$ **\`/19\`** (\`255.255.224.0\`).
2. **Block Increment (3rd Octet):** $256 - 224 = 32$.
   - 1st Subnet: \`172.16.0.0/19\`
   - 2nd Subnet: \`172.16.32.0/19\`
   - **3rd Subnet:** **\`172.16.64.0/19\`**
3. **3rd Subnet Parameters:**
   - **Network Address:** \`172.16.64.0\`
   - **First Usable IP:** \`172.16.64.1\`
   - **Last Usable IP:** \`172.16.95.254\`
   - **Broadcast Address:** \`172.16.95.255\`
   - **Usable Hosts:** $2^{32 - 19} - 2 = 2^{13} - 2 = 8{,}192 - 2 =$ **\`8,190\` hosts**.`,
  },
  {
    id: "bpatc-vlsm-22-allocation",
    category: "Networks, OS & Linux",
    marksHint: "8 Marks (Bank AP Pattern)",
    question:
      "You are assigned **`192.168.0.0/22`** (`1,024` IPs: `192.168.0.0 – 192.168.3.255`). Allocate **VLSM subnets** for **Finance (250 hosts)**, **Loan (250 hosts)**, **Admin (125 hosts)**, **IT (120 hosts)**, and **HR (60 hosts)**.",
    modelAnswer: `Allocate **largest to smallest** to maintain CIDR boundary alignment:

| Dept | Hosts Needed | Block ($2^h$) | Prefix & Mask | Network ID | Usable Range | Broadcast |
| :--- | :---: | :---: | :--- | :--- | :--- | :--- |
| **Finance** | 250 | 256 ($h=8$) | \`/24\` (\`255.255.255.0\`) | \`192.168.0.0\` | \`.0.1 – .0.254\` | \`192.168.0.255\` |
| **Loan** | 250 | 256 ($h=8$) | \`/24\` (\`255.255.255.0\`) | \`192.168.1.0\` | \`.1.1 – .1.254\` | \`192.168.1.255\` |
| **Admin** | 125 | 128 ($h=7$) | \`/25\` (\`255.255.255.128\`) | \`192.168.2.0\` | \`.2.1 – .2.126\` | \`192.168.2.127\` |
| **IT** | 120 | 128 ($h=7$) | \`/25\` (\`255.255.255.128\`) | \`192.168.2.128\` | \`.2.129 – .2.254\` | \`192.168.2.255\` |
| **HR** | 60 | 64 ($h=6$) | \`/26\` (\`255.255.255.192\`) | \`192.168.3.0\` | \`.3.1 – .3.62\` | \`192.168.3.63\` |

- **Unallocated Reserve:** \`192.168.3.64 – 192.168.3.255\` (\`192\` IPs). Check: $256 + 256 + 128 + 128 + 64 + 192 = 1{,}024$.`,
  },
  {
    id: "bpatc-delay-calculation",
    category: "Networks, OS & Linux",
    marksHint: "5 Marks (DU FBS AP Pattern)",
    question:
      "Calculate **transmission delay ($t_{\\text{trans}}$)**, **propagation delay ($t_{\\text{prop}}$)**, and **Bandwidth-Delay Product (BDP)** for a **`2.5 KB`** ($1\\text{ KB} = 1024\\text{ B}$) message over a **`1 Gbps`** link of length **`12,000 km`** ($v = 2.4 \\times 10^8\\text{ m/s}$).",
    modelAnswer: `- **Message Bits ($L$):** $2.5 \\times 1024 \\times 8 = 20{,}480\\text{ bits}$
- **Transmission Time:** $$t_{\\text{trans}} = \\frac{L}{R} = \\frac{20{,}480}{10^9\\text{ bps}} = 20.48\\ \\mu\\text{s} = 0.02048\\text{ ms}$$
- **Propagation Time:** $$t_{\\text{prop}} = \\frac{d}{v} = \\frac{1.2 \\times 10^7\\text{ m}}{2.4 \\times 10^8\\text{ m/s}} = 0.05\\text{ s} = 50\\text{ ms}$$
- **Bandwidth-Delay Product (BDP):** $50\\text{ ms} \\times 10^9\\text{ bps} =$ **\`50 Mbits\`** *(propagation dominates transmission by $\\approx 2{,}441\\times$)*.`,
  },
  {
    id: "bpatc-deadlock-coffman-linux",
    category: "Networks, OS & Linux",
    marksHint: "6–8 Marks",
    question:
      "(a) State the **four Coffman conditions** for OS Deadlock with one concrete way to break each. (b) Explain why **`PermitRootLogin no`** is mandatory on Linux servers and write a `crontab` entry for a **3:00 PM daily `rsync` remote backup**.",
    modelAnswer: `### (a) Breaking Each of the 4 Coffman Deadlock Conditions
1. **Mutual Exclusion** → Use spooling or read-only lock-free data structures where shareable.
2. **Hold and Wait** → Require processes to request all required resources atomically upfront (or release held ones before requesting new ones).
3. **No Preemption** → Preempt held resources if a process's next allocation request cannot be satisfied immediately.
4. **Circular Wait** → Impose a strict **global numeric ordering** on all lock acquisitions ($R_1 < R_2 < \\dots < R_k$).

### (b) Linux SSH Hardening & 3:00 PM Daily Backup Cron
- Setting \`PermitRootLogin no\` in \`/etc/ssh/sshd_config\` eliminates brute-force attacks against the universally known \`root\` account and enforces individual accountability because named admins authenticate with SSH keys and elevate selectively via \`sudo\` (logged in \`/var/log/auth.log\`).
\`\`\`bash
# crontab -e (runs daily at 15:00 / 3:00 PM over SSH key auth)
0 15 * * * /usr/bin/rsync -az /var/www/html/ backupuser@10.0.1.50:/backups/web/ >> /var/log/web_backup.log 2>&1
\`\`\``,
  },

  // ======================== 4. Security, Cloud & SE ========================
  {
    id: "bpatc-rsa-walkthrough",
    category: "Security, Cloud & SE",
    marksHint: "6–8 Marks (DU FBS / BPSC AP Pattern)",
    question:
      "Demonstrate **RSA key generation, encryption, and decryption** step-by-step for primes **$p = 11$**, **$q = 13$**, public exponent **$e = 7$**, and plaintext **$M = 9$**.",
    modelAnswer: `1. **Modulus & Totient:**
   - $n = p \\times q = 11 \\times 13 = 143$
   - $\\phi(n) = (p - 1)(q - 1) = 10 \\times 12 = 120$
2. **Public & Private Keys:**
   - Verify $\\gcd(7, 120) = 1$ (valid).
   - Find $d$ such that $7d \\equiv 1 \\pmod{120}$: since $7 \\times 103 = 721 = 6(120) + 1$, **$d = 103$**.
   - **Public Key:** $(e, n) = (7, 143)$ • **Private Key:** $(d, n) = (103, 143)$.
3. **Encryption ($C = M^e \\bmod n$):**
   - $9^3 = 729 = 5(143) + 14 \\implies 9^3 \\equiv 14 \\pmod{143}$
   - $9^6 \\equiv 14^2 = 196 \\equiv 53 \\pmod{143}$
   - $C = 9^7 \\equiv 53 \\times 9 = 477 = 3(143) + 48 \\implies$ **$C = 48$**.
4. **Decryption ($M = C^d \\bmod n$ via CRT):**
   - Modulo $11$: $48 \\equiv 4$, Fermat $4^{10} \\equiv 1 \\implies 4^{103} = (4^{10})^{10} \\cdot 4^3 \\equiv 64 \\equiv 9 \\pmod{11}$.
   - Modulo $13$: $48 \\equiv 9$, Fermat $9^{12} \\equiv 1 \\implies 9^{103} = (9^{12})^8 \\cdot 9^7 \\equiv 9 \\pmod{13}$.
   - Since $M \\equiv 9$ mod both $11$ and $13$, **$M = 9$** is recovered!`,
  },
  {
    id: "bpatc-xss-codesmells-lms-arch",
    category: "Security, Cloud & SE",
    marksHint: "8 Marks (BUET Pattern)",
    question:
      "(a) How do you prevent **Stored XSS** in a government CMS/LMS that accepts formatted HTML announcements? (b) Define **four classic Code Smells**. (c) Outline a secure **5-layer architecture** for BPATC's ERP & LMS across Savar HQ and RPATCs.",
    modelAnswer: `### (a) Defense-in-Depth Against Stored XSS
1. **Allowlist HTML Sanitization** (e.g., \`DOMPurify\` stripping \`<script>\`, \`onerror\`, \`javascript:\` URIs — never rely on regex blocklists).
2. **Context-Aware Output Encoding** when rendering user text into HTML/attributes/JS contexts.
3. **Strict \`Content-Security-Policy (CSP)\`** disabling \`'unsafe-inline'\` via cryptographic nonces.
4. **\`HttpOnly; Secure; SameSite=Lax/Strict\`** cookies so injected scripts cannot steal session tokens via \`document.cookie\`.

### (b) Four Classic Code Smells
- **Feature Envy:** A method accesses another class's fields/methods far more than its own.
- **Shotgun Surgery:** A single logical change requires small edits across many different classes.
- **Duplicate Code:** Repeated logic across modules risking inconsistent bug fixes.
- **Dead Code:** Unreachable branches or unused functions/variables cluttering maintenance.

### (c) BPATC ERP & LMS 5-Layer Architecture
- **Edge:** TLS 1.3 + WAF + Reverse Proxy / L7 Load Balancer + IPsec VPN to 4 RPATCs.
- **Identity:** OIDC / SSO integrated with MoPA **GEMS / Doptor API** + strict RBAC (\`Rector, MDS/Faculty, Trainee, BJPA Reviewer\`).
- **App Services:** Stateless Docker/K8s services for LMS, Online Registration, BJPA Peer Review, and QR Digital Certificates.
- **Data:** PostgreSQL Primary + Replica (ACID), Redis cache, Object Storage outside webroot.
- **Compliance & DR:** Hosted at National Data Center compliant with **CSA 2026 & PDPA 2026**, immutable off-site backups (\`RPO ≤ 15m\`, \`RTO ≤ 1h\`).`,
  },

  // ======================== 5. Research, Law & BPATC (Clause খ Differentiators!) ========================
  {
    id: "bpatc-dnothi-research-proposal",
    category: "Research, Law & BPATC",
    marksHint: "10 Marks (Circular Clause খ — গবেষণা পদ্ধতি)",
    question:
      "*(Circular Clause খ)* Design an applied **research study** evaluating whether **BPATC's `d-Nothi` training reduces file-disposal time** for Grade 9–12 government officers. Specify research design, hypotheses, sampling, validity/reliability, statistical test, and **PDPA 2026** ethics.",
    guide:
      "Cover all 6 rubric pillars: Mixed-Methods Design → H₀/H₁ → Stratified Random Sampling → Instrument Validity & Cronbach's α → Paired t-test / Wilcoxon → PDPA 2026 true anonymization.",
    modelAnswer: `### Applied Research Proposal: Impact of BPATC \`d-Nothi\` Training on File-Disposal Efficiency
1. **Research Design:** **Explanatory Sequential Mixed-Methods** — collect quantitative pre/post \`d-Nothi\` timestamp logs + structured survey first, followed by semi-structured **Key Informant Interviews (KIIs)** to explain administrative bottlenecks.
2. **Hypotheses:**
   - **$H_0$ (Null):** Mean file-disposal turnaround time does **not** decrease significantly after BPATC \`d-Nothi\` training ($\\mu_{\\text{post}} - \\mu_{\\text{pre}} = 0$).
   - **$H_1$ (Alternative):** Mean file-disposal time **significantly decreases** post-training ($\\mu_{\\text{post}} < \\mu_{\\text{pre}}$, tested at $\\alpha = 0.05$).
3. **Sampling Strategy:** **Stratified Random Sampling** partitioned across **grade band** (Grades 9–10 vs Grades 11–12) and **office tier** (Secretariat/Ministry vs Field Administration across RPATC zones) so smaller strata remain proportionally represented.
4. **Measurement, Validity & Reliability:**
   - Combine **objective \`d-Nothi\` audit-log timestamps** (eliminating self-report bias) with a **5-point Likert questionnaire** (perceived usefulness & ease of use).
   - Establish **content validity** via BPATC \`R&C\` faculty expert review, **construct validity** via factor analysis, and **internal consistency reliability** via **Cronbach's Alpha ($\\alpha \\ge 0.70$)**.
5. **Statistical Analysis:** Run a **Paired $t$-test** (or non-parametric **Wilcoxon signed-rank test** if log-times are right-skewed) plus multiple regression controlling for internet uptime and prior ICT literacy (in **R / Python / SPSS**).
6. **Research Ethics & PDPA 2026 Compliance:** Obtain written informed consent, secure institutional clearance, and **truly anonymize** (not merely pseudonymize, honoring **Personal Data Protection Act, 2026 — Act No. 63**) officer IDs and file subjects.`,
  },
  {
    id: "bpatc-2026-cyber-data-triad-note",
    category: "Research, Law & BPATC",
    marksHint: "8 Marks (2026 Legal & e-Gov GK)",
    question:
      "Summarize Bangladesh's **2026 Cyber & Data-Governance Legal Triad** (`CSA 2026`, `PDPA 2026`, `NDMA 2026`) and how they guide an Assistant Programmer building public-sector software.",
    modelAnswer: `| Statute | Act No. & Authority | Key Mandate for Government IT Systems |
| :--- | :--- | :--- |
| **Cyber Security Act, 2026** | **Act No. 81 of 2026** • **NCSA** (ICT Division) | Repeals 2025 Ordinance / CSA 2023; mandates Critical Information Infrastructure (**CII**) annual security audits, quarterly risk monitoring & prompt incident reporting to **BGD e-GOV CIRT** (amended Jul 2026 via Act 99). |
| **Personal Data Protection Act, 2026** | **Act No. 63 of 2026** • Regulated by NDMA | First standalone privacy law (Article 43); data fiduciary/processor duties, explicit consent & withdrawal, breach notification, child-profiling ban, Chief Data Officer, and **data localisation** for restricted/CII records. |
| **National Data Management Act, 2026** | **Act No. 80 of 2026** • **National Data Management Authority** | Standardizes inter-agency data exchange over **NRDEX** secured APIs with formal **Data Resharing Agreements** (administrative fines up to **BDT 25 lakh**). |

- **Engineering Takeaway:** Implement encryption at rest/transit, role-based least privilege, audit logging, NRDEX-compliant API gateways, and data-minimization by design.`,
  },
  {
    id: "bpatc-focus-essays-cyber-and-ai",
    category: "Research, Law & BPATC",
    marksHint: "10–15 Marks (Focus Writing — English & বাংলা)",
    question:
      "Prepare two concise, exam-ready **Focus Writing outlines** (200 words + বাংলা সারসংক্ষেপ): **(1) Cybersecurity & Data Governance in Bangladesh's Public Sector (2026)** and **(2) Responsible AI in Civil Service Training at BPATC**.",
    modelAnswer: `### Outline 1: Cybersecurity & Data Governance in Bangladesh's Public Sector
- **Scale of Digital Public Infrastructure:** With **d-Nothi** operating across 19,000+ government offices, mandatory **e-GP** under **BPPA** (PPR 2026), and integrated payment rails, public administration depends on uninterrupted digital trust.
- **2026 Statutory Triad:** Enactment of the **Cyber Security Act 2026 (Act 81)**, **Personal Data Protection Act 2026 (Act 63)**, and **National Data Management Act 2026 (Act 80 / NRDEX)** modernized legal accountability.
- **Operational Threats & Remedies:** Laws alone cannot stop phishing, ransomware, or unpatched edge firewalls. Agencies must enforce **MFA, Zero-Trust APIs, automated patching, immutable 3-2-1 offline backups, annual penetration testing**, and **BPATC-led cyber hygiene training** for every civil servant.

### Outline 2: Artificial Intelligence in Civil Service Training & Governance
- **Institutional Anchor:** BPATC's **Senior Staff Course (SSC)** already features a dedicated module on **Artificial Intelligence and Cybersecurity**, reflecting AI's strategic importance.
- **High-Impact Use Cases & Guardrails:** AI accelerates policy summarization, citizen grievance triage, procurement anomaly detection, and adaptive LMS learning—yet carries risks of **hallucinations, algorithmic bias, deepfakes, and confidential data leakage** under **PDPA 2026**. The solution is **human-in-the-loop oversight, sovereign/anonymized datasets, and auditable governance**.

### বাংলা সারসংক্ষেপ (লিখিত পরীক্ষার জন্য)
সরকারি দপ্তরে **ডি-নথি, ই-জিপি (BPPA)** ও ডিজিটাল সেবার বিস্তারের ফলে **সাইবার নিরাপত্তা আইন ২০২৬, ব্যক্তিগত উপাত্ত সুরক্ষা আইন ২০২৬** এবং **জাতীয় উপাত্ত ব্যবস্থাপনা আইন ২০২৬ (NRDEX)**-এর কার্যকর বাস্তবায়ন অপরিহার্য। পাশাপাশি **বিপিএটিসি (BPATC)**-এর প্রশিক্ষণ ও নীতিনির্ধারণী গবেষণায় কৃত্রিম বুদ্ধিমত্তা (AI) যুক্ত করার ক্ষেত্রে মানবিক তদারকি (*Human-in-the-loop*), উপাত্তের গোপনীয়তা এবং সাইবার হাইজিন নিশ্চিত করাই আধুনিক জনবান্ধব প্রশাসনের মূল চাবিকাঠি।`,
  },
  {
    id: "bpatc-practical-micro-session-playbook",
    category: "Research, Law & BPATC",
    marksHint: "10 Marks (Practical Class/Session Stage + Viva)",
    question:
      "*(Circular Clause খ — ব্যবহারিক শ্রেণী/অধিবেশন ও উপস্থাপনা)* Outline a **10–12 minute micro-teaching session** (*'Cyber Hygiene & PDPA 2026 Basics for Government Officers'*) and a **90-second Viva pitch** linking your skills to BPATC.",
    modelAnswer: `### 1. 10–12 Minute Practical Class/Session Structure (6 Clean Slides)
1. **Minute 0–1 (Hook):** Show a realistic spoofed \`d-Nothi\` login email scenario; ask trainees *"Would you click this urgent memo?"*
2. **Minute 1–2 (Learning Outcomes):** State 2 measurable goals (*spot 3 phishing red flags; apply 3 PDPA 2026 desk rules*).
3. **Minute 2–7 (Visual Core & Live Demo):** Follow the **6×6 slide rule** (no text walls); demonstrate inspecting sender domain/headers + MFA + why pasting citizen NID tables into public chatbots violates **PDPA 2026 (Act 63)**.
4. **Minute 7–9 (Interactive Check):** Pose 1 diagnostic scenario to the assessment board (adult-learning facilitation / andragogy).
5. **Minute 9–11 (3-Point Desk Checklist):** *(1) Enable MFA, (2) Verify \`.gov.bd\` headers, (3) Report incidents immediately to **BGD e-GOV CIRT / NCSA**.* Finish 30 seconds early!

### 2. 90-Second BPATC Viva-Voce Pitch
- **Institutional Fit:** Cite Rector **Md. Ashraful Islam**, the 4 flagship courses (**FTC, ACAD, SSC, PPMC**), 4 **RPATCs** (+ 4 expanding), and how an Assistant Programmer strengthens **BPATC ERP, Online Registration, E-Library, d-Nothi, GPMS**, and **SSC/FTC AI & Cybersecurity labs**.
- **Research Edge (Clause খ):** Summarize your academic paper/thesis in 4 bullets (*Problem → Dataset/Sampling → Method/Model → Policy Impact*) or pitch an internal study evaluating **blended LMS adoption across Savar HQ and the 4 RPATCs**.`,
  },
  {
    id: "bpatc-admin-ict-translations-math",
    category: "Research, Law & BPATC",
    marksHint: "6–8 Marks (Translation & 9th Pay Scale / Bayes Math)",
    question:
      "Practice **2 high-yield Public-Admin/ICT Translations (B↔E)** and **2 quick Quantitative Math models** (9th Pay Scale 2027 phased basic & Work/Pipes):",
    modelAnswer: `### 1. Model Translations (BPSC / BPATC Grade-9 Standard)
- **Bangla → English:** *“সরকারি দপ্তরসমূহে স্বচ্ছতা ও জবাবদিহিতা নিশ্চিত করতে ডি-নথি এবং ই-জিপি বাধ্যতামূলক করা এখন সময়ের দাবি, তবে এর পাশাপাশি সাইবার নিরাপত্তা ও ব্যক্তিগত উপাত্তের সুরক্ষাও সমানভাবে নিশ্চিত করতে হবে।”*
  → **“Making d-Nothi and e-GP mandatory across government offices to ensure transparency and accountability is now a demand of the time; however, cybersecurity and personal data protection must be ensured with equal rigor.”**
- **English → Bangla:** *“Effective public administration requires not only modern software systems, but also trained civil servants capable of interpreting data ethically.”*
  → **“কার্যকর জনপ্রশাসনের জন্য কেবল আধুনিক সফটওয়্যার ব্যবস্থাই যথেষ্ট নয়; নৈতিকভাবে উপাত্ত বিশ্লেষণে সক্ষম প্রশিক্ষিত সরকারি কর্মকর্তাও অপরিহার্য।”**

### 2. Worked Quantitative Math Models
- **9th Pay Scale Phased Basic (Jan–Jun 2027):** Grade-9 Step-1 rose from \`BDT 22,000\` (2015) to \`BDT 44,000\` (2026) $\\implies$ total increase $= 22{,}000$. At the **70% Jan–Jun 2027 phase**, phased increase $= 0.70 \\times 22{,}000 = 15{,}400 \\implies$ payable basic $= 22{,}000 + 15{,}400 =$ **\`BDT 37,400\`**.
- **Pipes & Cisterns:** Pipe A fills a tank in \`4 hr\`, Pipe B in \`6 hr\`. Combined rate $= \\frac{1}{4} + \\frac{1}{6} = \\frac{5}{12}\\text{ tank/hr} \\implies$ fill time $= \\frac{12}{5} = 2.4\\text{ hr} =$ **\`2 hours 24 minutes\`**.`,
  },
];
