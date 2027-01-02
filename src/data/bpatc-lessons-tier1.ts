export type BpatcLessonTier = "tier-1" | "tier-2" | "tier-3";

export interface BpatcStudyLesson {
  slug: string;
  tier: BpatcLessonTier;
  shortTitle: string;
  title: string;
  subtitle: string;
  summary: string;
  readMinutes: number;
  practiceLinks: { label: string; href: string }[];
  keyTakeaways: string[];
  markdown: string;
}

export const BPATC_LESSONS_TIER_1: BpatcStudyLesson[] = [
  {
    slug: "dbms-sql-mastery",
    tier: "tier-1",
    shortTitle: "DBMS & SQL",
    title: "DBMS & SQL Mastery — Keys, Normalization, Indexing & Query Traps",
    subtitle: "Complete revision sheet for self-joins, NULL traps, 1NF–BCNF, ACID & B+ Trees",
    summary:
      "1NF–BCNF, Super/Candidate/FK keys, ACID, B+ vs Hash index, Self-Join, LEFT JOIN NULL, HAVING, DENSE_RANK()",
    readMinutes: 10,
    practiceLinks: [
      { label: "DBMS & SQL Topic Room", href: "/topics/dbms-sql" },
      { label: "SQL Search in Q-Bank", href: "/questions?q=LEFT+JOIN" },
    ],
    keyTakeaways: [
      "SQL Logical Execution Order: FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT.",
      "Never use = NULL in SQL (returns UNKNOWN); always use IS NULL / IS NOT NULL and LEFT JOIN + COALESCE to preserve unmatched rows.",
      "3NF allows a prime attribute on the right side (X → Y where Y is prime); BCNF strictly requires X to be a superkey.",
      "B+ Tree supports both O(log n) point lookups and fast sequential range scans (BETWEEN, <, >); Hash index only supports equality (=).",
    ],
    markdown: `## 1. Relational Database Keys at a Glance

| Key Type | Exact Definition | Exam Trap / Rule |
| :--- | :--- | :--- |
| **Super Key** | Any attribute set that uniquely identifies a row | May contain extra/redundant columns (e.g., \`{EmpID, Email}\`). |
| **Candidate Key** | **Minimal** Super Key (no redundant attribute) | A table can have **multiple** candidate keys (e.g., \`EmpID\`, \`NID\`). |
| **Primary Key (PK)** | The single Candidate Key chosen by the DBA | Must be **UNIQUE + NOT NULL** (only 1 per table). |
| **Alternate Key** | Candidate keys *not* chosen as Primary Key | Enforced via \`UNIQUE\` constraints. |
| **Foreign Key (FK)** | Column(s) referencing PK/UNIQUE in another (or same) table | Can contain \`NULL\` and duplicates; preserves **Referential Integrity**. |
| **Composite Key** | A key composed of 2 or more attributes | Partial dependency checks apply *only* when a key is composite. |

---

## 2. Normalization: 1NF → 2NF → 3NF → BCNF

Normalization removes **Insertion**, **Update**, and **Deletion** anomalies by decomposing redundant tables cleanly.

| Normal Form | Formal Rule | What It Eliminates |
| :--- | :--- | :--- |
| **1NF** | All cells contain **atomic** (indivisible) values | Repeating groups / comma-separated lists |
| **2NF** | In 1NF + no non-prime attribute depends on a **proper subset** of any composite candidate key | **Partial** functional dependencies |
| **3NF** | In 2NF + for every non-trivial FD $X \\to Y$, **either** $X$ is a superkey **or** $Y$ is a prime attribute | **Transitive** dependencies (non-key → non-key) |
| **BCNF** | For every non-trivial FD $X \\to Y$, **$X$ must be a superkey** | Stricter than 3NF; removes overlap anomalies |

> **Memory Hook:** *"The value depends on **the key** (1NF), **the whole key** (2NF), and **nothing but the key** (3NF)."*

### Concrete Decomposition Example
\`EmpProj(EmpID, ProjID, EmpName, ProjName, Hours)\` — Candidate Key: \`(EmpID, ProjID)\`
- \`EmpID → EmpName\` is a **partial dependency** (violates 2NF!).
- Decompose into **3NF/BCNF**:
  - \`Employees(EmpID PK, EmpName)\`
  - \`Projects(ProjID PK, ProjName)\`
  - \`Assignments(EmpID FK, ProjID FK, Hours, PK(EmpID, ProjID))\`

---

## 3. ACID Properties & Transactions

| Letter | Property | Meaning | Primary DB Mechanism |
| :---: | :--- | :--- | :--- |
| **A** | **Atomicity** | *All-or-nothing* execution | Undo Log / Rollback |
| **C** | **Consistency** | Preserves all constraints & business invariants | Constraints, Triggers, FKs |
| **I** | **Isolation** | Concurrent transactions don't corrupt each other | Locks (**Strict 2PL**) / MVCC |
| **D** | **Durability** | Committed writes survive crashes/blackouts | **Write-Ahead Logging (WAL)** / Redo Log |

**Strict 2PL (Two-Phase Locking):** Holds all **exclusive (write) locks** until \`COMMIT\` or \`ABORT\`. Guarantees **strict serializability** and prevents **cascading aborts**.

---

## 4. B+ Tree vs. Hash Indexing

| Feature | B+ Tree Index | Hash Index |
| :--- | :--- | :--- |
| **Equality (\`=\`)** | $O(\\log n)$ | **$O(1)$ average** |
| **Range (\`BETWEEN\`, \`<\`, \`>\`)** | **Fast** (sorted, linked leaf nodes) | **Not supported** (scatters keys) |
| **\`ORDER BY\` / Prefix \`LIKE 'abc%'\`** | **Fast** (uses leaf order) | Cannot accelerate |
| **Internal Nodes** | Store **routing keys only** (high fan-out, shallow tree) | Hash buckets only |

---

## 5. High-Yield SQL Clauses & Exam Patterns

### Logical Execution Order (Not Written Order!)
\`FROM / JOIN\` → \`WHERE\` → \`GROUP BY\` → \`HAVING\` → \`SELECT\` → \`DISTINCT\` → \`ORDER BY\` → \`LIMIT\`

- **\`WHERE\` vs \`HAVING\`:** \`WHERE\` filters **individual rows before grouping** (cannot contain \`AVG()\`, \`COUNT()\`). \`HAVING\` filters **aggregated groups after \`GROUP BY\`**.
- **\`DELETE\` vs \`TRUNCATE\` vs \`DROP\`:**
  - \`DELETE\` (DML): row-by-row, supports \`WHERE\`, rollback-safe, keeps schema.
  - \`TRUNCATE\` (DDL): fast reset of all rows, resets auto-increment, keeps schema.
  - \`DROP\` (DDL): removes both data **and** table definition.

### Pattern A: Handling \`NULL\` Foreign Keys (\`LEFT JOIN\` + \`COALESCE\`)
\`\`\`sql
SELECT t.name, COALESCE(d.dept_name, 'Unassigned') AS department
FROM Trainees t
LEFT JOIN Departments d ON t.dept_id = d.dept_id;
\`\`\`
*Why \`INNER JOIN\` fails:* \`NULL = NULL\` evaluates to \`UNKNOWN\` in SQL three-valued logic, silently dropping unassigned trainees.

### Pattern B: Self-Join (Employee vs Manager in Same Table)
\`\`\`sql
SELECT e.full_name, e.region
FROM employees e
INNER JOIN employees m ON e.manager_id = m.emp_id
WHERE e.region = m.region;
\`\`\`

### Pattern C: 2nd / N-th Highest Distinct Salary
\`\`\`sql
-- Portable 2nd highest
SELECT MAX(salary) FROM employees
WHERE salary < (SELECT MAX(salary) FROM employees);

-- General N-th highest with ties handled cleanly
SELECT DISTINCT salary
FROM (
  SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk
  FROM employees
) t
WHERE rnk = 2;
\`\`\`
- \`ROW_NUMBER()\`: \`1, 2, 3, 4\` (arbitrary tie order)
- \`RANK()\`: \`1, 1, 3, 4\` (**skips** rank 2 after a tie!)
- \`DENSE_RANK()\`: \`1, 1, 2, 3\` (**does not skip** rank 2 — use this in exams!)

### Pattern D: \`GROUP BY\` + \`HAVING\`
\`\`\`sql
SELECT dept_id, ROUND(AVG(salary), 2) AS avg_sal
FROM employees
GROUP BY dept_id
HAVING AVG(salary) > 50000;
\`\`\`
`,
  },
  {
    slug: "networks-security-mastery",
    tier: "tier-1",
    shortTitle: "Networks & Security",
    title: "Computer Networks & Security — Subnetting, Delays, RSA & XSS",
    subtitle: "Master OSI/TCP-IP, CIDR/VLSM math, delay formulas, cryptography & Layer-2/Web attacks",
    summary:
      "Equal Subnetting (/16→/19), VLSM (/22), Delay & BDP math, OSI/TCP-IP, RSA walkthrough, Stored XSS + CSP, MAC Flooding",
    readMinutes: 11,
    practiceLinks: [
      { label: "Networking Topic Room", href: "/topics/computer-networking" },
      { label: "Cyber Security Room", href: "/topics/cyber-security" },
    ],
    keyTakeaways: [
      "Usable hosts = 2^(32 − prefix) − 2. To split into 2^k equal subnets, add k to the CIDR prefix.",
      "Transmission delay = L / R (bits ÷ bps); Propagation delay = d / v (meters ÷ m/s); BDP = t_prop × R.",
      "HTTP 401 = Unauthenticated (AuthN); HTTP 403 = Forbidden (AuthZ); HTTP 500 = Internal Server Error.",
      "RSA: n = p·q, φ(n) = (p−1)(q−1), e·d ≡ 1 (mod φ(n)), C = M^e mod n, M = C^d mod n.",
    ],
    markdown: `## 1. OSI 7-Layer Model, PDUs, Devices & Standard Ports

| Layer | Name | PDU | Key Devices | Key Protocols / Ports |
| :---: | :--- | :--- | :--- | :--- |
| **7** | Application | Data | Proxy, WAF, L7 LB | HTTP \`80\`, HTTPS \`443\`, DNS \`53\`, SSH \`22\`, SMTP \`25/587\`, POP3 \`110\`, IMAP \`143\`, DHCP \`67/68\`, FTP \`20/21\` |
| **6** | Presentation | Data | — | TLS/SSL, JPEG, ASCII, Compression |
| **5** | Session | Data | — | NetBIOS, RPC, Session tokens |
| **4** | Transport | **Segment** (TCP) / Datagram (UDP) | L4 Firewall/LB | TCP (reliable, ordered), UDP (fast, QUIC/HTTP/3) |
| **3** | Network | **Packet** | **Router, L3 Switch** | IPv4/IPv6, ICMP, OSPF, BGP, **IPsec (ESP)** |
| **2** | Data Link | **Frame** | **Switch, Bridge** | Ethernet/MAC, ARP, **IEEE 802.1Q VLAN**, STP \`802.1D\` |
| **1** | Physical | **Bits** | **Hub, Repeater** | Fiber, UTP Cat6, RJ45, Wi-Fi radio |

---

## 2. IPv4 Subnetting Cheat Table & Rules

| Prefix | Subnet Mask | Total IPs ($2^h$) | Usable Hosts ($2^h - 2$) | Block Size |
| :---: | :--- | :---: | :---: | :---: |
| \`/24\` | \`255.255.255.0\` | 256 | 254 | 256 |
| \`/25\` | \`255.255.255.128\` | 128 | 126 | 128 |
| \`/26\` | \`255.255.255.192\` | 64 | **62** | 64 |
| \`/27\` | \`255.255.255.224\` | 32 | **30** | 32 |
| \`/28\` | \`255.255.255.240\` | 16 | **14** | 16 |
| \`/30\` | \`255.255.255.252\` | 4 | **2** (P2P link) | 4 |

### Worked Equal Subnetting (\`172.16.0.0/16\` → 8 Equal Subnets)
1. Borrow $\\log_2(8) = 3$ bits $\\implies$ new prefix $= /16 + 3 =$ **\`/19\`** (\`255.255.224.0\`).
2. Increment in 3rd octet $= 256 - 224 =$ **\`32\`** (\`0, 32, 64, 96, ...\`).
3. **3rd Subnet:** Network **\`172.16.64.0\`** • First **\`.64.1\`** • Last **\`.95.254\`** • Broadcast **\`.95.255\`**.
4. Usable hosts per subnet $= 2^{32-19} - 2 = 2^{13} - 2 =$ **\`8,190\`**.

### VLSM Golden Rule
Always allocate **largest department first** to preserve CIDR power-of-two boundary alignment.
- Example (\`192.168.0.0/22\` = 1,024 IPs): Finance 250 → \`/24\` (\`.0.0\`), Loan 250 → \`/24\` (\`.1.0\`), Admin 125 → \`/25\` (\`.2.0\`), IT 120 → \`/25\` (\`.2.128\`), HR 60 → \`/26\` (\`.3.0\`), Reserve \`192\` IPs (\`.3.64–.3.255\`).

### IPv4 vs IPv6
| Feature | IPv4 | IPv6 |
| :--- | :--- | :--- |
| **Address Length** | **32 bits** (4.3B) | **128 bits** ($3.4 \\times 10^{38}$) |
| **Notation** | Dotted decimal (\`192.168.1.1\`) | Hexadecimal colon-separated |
| **Header Size** | 20–60 bytes (variable) | **40 bytes fixed** |
| **Security & NAT** | Optional IPsec; relies on NAT | Built-in IPsec support; removes NAT need |

---

## 3. Transmission Delay vs. Propagation Delay & BDP

$$t_{\\text{trans}} = \\frac{L\\text{ (bits)}}{R\\text{ (bps)}}, \\qquad t_{\\text{prop}} = \\frac{d\\text{ (m)}}{v\\text{ (m/s)}}, \\qquad \\text{BDP} = R \\times t_{\\text{prop}}$$

**Example:** \`2.5 KB\` ($1\\text{ KB} = 1024\\text{ B}$) over \`1 Gbps\` ($10^9$ bps), distance \`12,000 km\`, $v = 2.4 \\times 10^8$ m/s:
- $L = 2.5 \\times 1024 \\times 8 = 20{,}480$ bits
- $t_{\\text{trans}} = 20{,}480 / 10^9 = 20.48\\ \\mu\\text{s}$
- $t_{\\text{prop}} = (1.2 \\times 10^7) / (2.4 \\times 10^8) = 0.05\\text{ s} = 50\\text{ ms}$
- $\\text{BDP} = 50\\text{ ms} \\times 10^9 = 50\\text{ Mbits}$ (bits "in flight" on the wire)

---

## 4. RSA Cryptography Step-by-Step

1. Choose primes $p, q$. Compute $n = p \\cdot q$ and $\\phi(n) = (p-1)(q-1)$.
2. Pick public exponent $e$ with $\\gcd(e, \\phi(n)) = 1$.
3. Solve private exponent $d$: $e \\cdot d \\equiv 1 \\pmod{\\phi(n)}$.
4. **Encrypt:** $C = M^e \\bmod n$ • **Decrypt:** $M = C^d \\bmod n$.

**Worked Mini-Example ($p=11, q=13, e=7, M=9$):**
- $n = 143$, $\\phi(n) = 120$. Since $7 \\times 103 = 721 = 6(120)+1$, **$d = 103$**.
- $9^3 = 729 \\equiv 14$, $9^6 \\equiv 196 \\equiv 53$, $C = 9^7 \\equiv 53 \\times 9 = 477 \\equiv$ **\`48\`** $\\pmod{143}$.
- **Digital Signature Rule:** Sign hash with **Sender's Private Key**; verify with **Sender's Public Key** (provides Authentication, Integrity & Non-repudiation).

---

## 5. High-Yield Web & LAN Attacks + Defenses

| Attack | How It Works | Primary Defense |
| :--- | :--- | :--- |
| **SQL Injection** | Untrusted input alters SQL structure | **Parameterized Queries / Prepared Statements** |
| **Stored XSS** | Malicious JS runs inside victim's browser | **Allowlist sanitizer (DOMPurify)** + Output encoding + strict **\`CSP\`** + **\`HttpOnly\`** cookies |
| **CSRF** | Forged state-changing request reuses cookies | **Anti-CSRF token** + **\`SameSite=Strict/Lax\`** |
| **SSRF** | Server tricked into calling internal/metadata URLs | Allowlist domains + block \`169.254.169.254\` / RFC 1918 |
| **MAC Flooding** | Overflows switch **CAM table** → broadcasts like a hub | **Switch Port Security** (max learned MACs per port) |
| **MITM** | Intercepts/alters unencrypted traffic | **TLS 1.3 (HTTPS)**, HSTS, Certificate pinning / IPsec |

- **Essential HTTP Security Headers:** \`Content-Security-Policy\` (XSS), \`Strict-Transport-Security\` (forces HTTPS), \`X-Frame-Options: DENY\` (Clickjacking), \`X-Content-Type-Options: nosniff\` (MIME sniffing).
- **RPATC WAN Connectivity:** **Site-to-Site IPsec VPN (ESP Tunnel Mode)** encrypts full IP packets at Layer 3.
`,
  },
  {
    slug: "dsa-mastery",
    tier: "tier-1",
    shortTitle: "DSA & Algorithms",
    title: "Data Structures & Algorithms — Trees, Graphs, Hashing & Sorting",
    subtitle: "Stack vs Queue, Linear Probing, BST custom traversals, Dijkstra/Bellman-Ford & complexities",
    summary:
      "Custom BST traversals (R→L→Root), Linear Probing (mod 13), BFS/DFS, Queue via 2 Stacks, Sorting table, Bellman-Ford",
    readMinutes: 10,
    practiceLinks: [
      { label: "DSA Topic Room", href: "/topics/dsa" },
    ],
    keyTakeaways: [
      "Binary Search requires sorted input and runs in O(log n) time, O(1) iterative space — compute mid = low + (high − low) / 2.",
      "In-order traversal (Left → Root → Right) of ANY Binary Search Tree always prints keys in ascending sorted order.",
      "BFS uses a Queue (FIFO) and guarantees shortest unweighted path; DFS uses a Stack (LIFO / recursion).",
      "Bellman-Ford handles negative edge weights and detects negative cycles; Dijkstra fails on negative edges.",
    ],
    markdown: `## 1. Arrays vs Linked Lists & Stack vs Queue

| Feature | Array | Singly Linked List |
| :--- | :--- | :--- |
| **Random Access** | **$O(1)$** | $O(n)$ |
| **Insert at Front** | $O(n)$ (shifting) | **$O(1)$** |
| **Memory Layout** | Contiguous (cache-friendly) | Scattered nodes + pointer overhead |

| Feature | Stack (**LIFO**) | Queue (**FIFO**) |
| :--- | :--- | :--- |
| **Core Ops** | \`push / pop / peek\` — **$O(1)$** | \`enqueue / dequeue\` — **$O(1)$** |
| **Array Fix** | Dynamic resizing | **Circular Queue**: \`rear = (rear + 1) % N\` |
| **Classic Uses** | Function call stack, Undo, Postfix eval, **DFS** | CPU ready queue, Print spooler, **BFS** |

### Queue Using Two Stacks (\`S_in\` & \`S_out\`) — Amortized $O(1)$
- **\`enqueue(x)\`:** push \`x\` onto \`S_in\`.
- **\`dequeue()\`:** if \`S_out\` is empty, pop all elements from \`S_in\` and push into \`S_out\` (reversing order once), then pop \`S_out\`.
- Every element moves at most once between stacks $\\implies$ **$O(1)$ amortized**!

---

## 2. Hashing & Collision Resolution (Linear Probing)

Linear probing formula: $h_i(k) = (h(k) + i) \\bmod m$ for $i = 0, 1, 2, \\dots$

**Worked Example:** Insert \`10, 3, 6, 16, 17, 19\` with $m = 13$, $h(k) = k \\bmod 13$:
1. \`10 → [10]\`, \`3 → [3]\`, \`6 → [6]\`
2. \`16 mod 13 = 3\` (collision!) → next free slot **\`[4] = 16\`**
3. \`17 mod 13 = 4\` (collision!) → next free slot **\`[5] = 17\`**
4. \`19 mod 13 = 6\` (collision!) → next free slot **\`[7] = 19\`**
- **Load Factor:** $\\alpha = n / m = 6 / 13 \\approx 0.46$.
- **Trap:** Linear probing causes **Primary Clustering** (contiguous filled runs like \`[3..7]\`). **Quadratic Probing** removes primary clustering; **Double Hashing** removes both primary & secondary clustering.

---

## 3. Binary Search Tree (BST) & Custom Traversals

Inserting \`8, 3, 10, 1, 6, 14, 4, 7, 13\` sequentially produces:
\`\`\`text
          8
        /   \\
       3     10
      / \\      \\
     1   6      14
        / \\    /
       4   7  13
\`\`\`
- **Pre-order (\`Root → L → R\`):** \`8, 3, 1, 6, 4, 7, 10, 14, 13\`
- **In-order (\`L → Root → R\`):** \`1, 3, 4, 6, 7, 8, 10, 13, 14\` *(sorted ascending!)*
- **Post-order (\`L → R → Root\`):** \`1, 4, 7, 6, 3, 13, 14, 10, 8\`
- **Custom \`(Right → Left → Root)\`:** \`13, 14, 10, 7, 4, 6, 1, 3, 8\` *(right subtree first, then left, then root)*
- **Search Complexity:** Balanced BST (AVL / Red-Black) = **$O(\\log n)$**; skewed (sorted insert) = **$O(n)$**.
- **Priority Queue Best DS:** **Binary Heap** (\`insert/extract-min\` $O(\\log n)$, \`peek\` $O(1)$).

---

## 4. Graph Traversal & Shortest Path Algorithms

| Algorithm | Data Structure / Paradigm | Time Complexity | Negative Weights? |
| :--- | :--- | :--- | :---: |
| **BFS** | FIFO Queue | $O(V + E)$ | Unweighted shortest path |
| **DFS** | LIFO Stack / Recursion | $O(V + E)$ | Cycle detection / Topo sort |
| **Dijkstra** | Greedy + Min-Heap | $O((V + E)\\log V)$ | **NO (fails!)** |
| **Bellman-Ford** | DP ($V-1$ relaxations) | $O(V \\cdot E)$ | **YES + detects negative cycles** |
| **Kruskal / Prim** | Greedy MST | $O(E\\log E)$ / $O(E\\log V)$ | Supports MST on undirected graphs |

> **Dijkstra Failure Counterexample:** \`S→A = 4\`, \`S→B = 5\`, \`B→A = -3\`. Dijkstra locks \`A = 4\` early and misses \`S → B → A = 2\`.

---

## 5. Sorting Algorithms Master Table

| Algorithm | Best | Average | Worst | Extra Space | Stable? |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Quick Sort** | $O(n\\log n)$ | $O(n\\log n)$ | **$O(n^2)$** | $O(\\log n)$ | No |
| **Merge Sort** | $O(n\\log n)$ | $O(n\\log n)$ | **$O(n\\log n)$** | $O(n)$ | **Yes** |
| **Heap Sort** | $O(n\\log n)$ | $O(n\\log n)$ | $O(n\\log n)$ | **$O(1)$** | No |
| **Insertion Sort** | **$O(n)$** | $O(n^2)$ | $O(n^2)$ | $O(1)$ | **Yes** |
| **Selection Sort** | $O(n^2)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | No |

### Divide & Conquer vs Dynamic Programming vs Complexity Classes
- **Divide & Conquer** (Merge/Quick Sort): splits into **independent** subproblems.
- **Dynamic Programming** (Knapsack, LCS, Bellman-Ford): solves **overlapping** subproblems + optimal substructure via memoization/tabulation.
- **NP-Complete:** In **NP** (polynomial-time verifiable) AND every problem in NP reduces to it in polynomial time (e.g., SAT, TSP decision, 0/1 Knapsack decision).
`,
  },
  {
    slug: "programming-oop-mastery",
    tier: "tier-1",
    shortTitle: "Programming & OOP",
    title: "Programming (C/C++/Java/Python) & OOP — Pointers, Code & Traps",
    subtitle: "Output tracing, overflow-safe my_atoi, static recursion, OOP pillars & Java contracts",
    summary:
      "C pointers, overflow-safe my_atoi, O(N) i/i! series, static recursion, OOP pillars, friend fn, Java equals/hashCode, Python",
    readMinutes: 9,
    practiceLinks: [
      { label: "C/C++ & OOP Topic Room", href: "/topics/programming-oop" },
      { label: "Java Topic Room", href: "/topics/programming-java" },
    ],
    keyTakeaways: [
      "Unary * beats binary +: *(p + 2) fetches a[2], whereas *p + 2 adds 2 to a[0].",
      "A static local variable inside a recursive function persists as ONE shared variable across every stack frame.",
      "Compile-time polymorphism = Overloading; Run-time polymorphism = Overriding (virtual dispatch).",
      "In Java, String == compares references while .equals() compares characters; equal objects MUST share identical hashCode().",
    ],
    markdown: `## 1. C Pointers, Precedence & \`static\` Recursion Traps

### Pointer Arithmetic vs Value Addition
\`\`\`c
int a[] = {10, 20, 30, 40, 50};
int *p = a;
printf("%d %d", *(p + 2), *p + 2); // Output: 30 12
\`\`\`
- \`*(p + 2)\` = \`a[2]\` = **\`30\`**.
- \`*p + 2\` = \`(*p) + 2\` = \`10 + 2\` = **\`12\`**.

### \`static\` Variable Inside Recursion
\`\`\`c
int fun(int n) {
    static int x = 0;
    if (n > 0) { x++; return fun(n - 1) + x; }
    return 0;
}
// fun(4): x increments to 4 BEFORE unwinding -> returns 4+4+4+4 = 16 (n^2!)
\`\`\`

### Overflow-Safe \`my_atoi\` Pattern (Classic Written Question)
- Skip whitespace → read optional \`+\`/\`-\` sign → loop while \`'0' <= s[i] <= '9'\`.
- **Critical guard before multiplying by 10:**
\`\`\`c
if (res > INT_MAX / 10 || (res == INT_MAX / 10 && digit > 7)) {
    return (sign == 1) ? INT_MAX : INT_MIN;
}
res = res * 10 + digit;
\`\`\`

### $O(N)$ Series Sum: $\\sum_{i=1}^{N} \\frac{i}{i!}$
Maintain a running \`fact *= i;\` inside **one single loop** instead of calling a factorial helper (which would be $O(N^2)$). As $N \\to \\infty$, the series converges to Euler's number **$e \\approx 2.718282$**.

---

## 2. Compiler vs. Interpreter

| Feature | Compiler (C, C++, Go, Rust) | Interpreter (Python, JS/Node) |
| :--- | :--- | :--- |
| **Translation** | Translates **entire** source ahead-of-time | Translates/executes **line/statement-by-statement** |
| **Output Artifact** | Standalone machine binary / object file | No standalone binary (needs runtime) |
| **Execution Speed** | Faster runtime | Slower raw loop speed |
| **Error Reporting** | Lists compile-time errors before running | Stops at first runtime error |

---

## 3. Four Pillars of OOP & C++ Specifics

1. **Encapsulation:** Bundle data + methods and restrict direct access via \`private\` / getters / setters.
2. **Abstraction:** Hide complex internals, expose only clean essential interfaces (\`abstract class\`, \`interface\`).
3. **Inheritance:** Subclass reuses/extends base class (\`IS-A\` relationship).
4. **Polymorphism:**
   - **Compile-Time (Static):** Function / Operator **Overloading** (same name, different parameter signature).
   - **Run-Time (Dynamic):** Method **Overriding** (virtual function / \`vtable\` dynamic dispatch).

- **C++ \`friend\` Function:** A *non-member* function declared with \`friend\` inside a class that can access its \`private\` and \`protected\` members. Friendship is **NOT inherited** and **NOT transitive**.
- **Constructor / Destructor Order:** Constructors run **Base → Derived** (\`A → B → C\`); Destructors run **Derived → Base** (\`C → B → A\`).

---

## 4. Java & Python Quick Exam Facts

### Java Core Contracts
- **\`==\` vs \`.equals()\`:** \`==\` compares **memory references** (heap vs String Pool); \`.equals()\` compares **content**.
- **\`equals()\` & \`hashCode()\` Contract:** If \`a.equals(b) == true\`, then \`a.hashCode() == b.hashCode()\` **MUST** hold — otherwise \`HashMap\` / \`HashSet\` lookups fail.
- **\`throw\` vs \`throws\`:** \`throw\` raises *one* exception instance inside a method body; \`throws\` declares potential exceptions in the method signature.

### Python List Comprehension & Negative Indexing
\`\`\`python
nums = [1, 2, 3, 4, 5]
res = [x * x for x in nums if x % 2 == 1]  # [1, 9, 25]
print(res[-1], sum(res))                   # 25 35
\`\`\`
- \`res[-1]\` accesses the **last** element; slicing \`s[::-1]\` reverses a string cleanly.
`,
  },
  {
    slug: "os-linux-mastery",
    tier: "tier-1",
    shortTitle: "OS & Linux",
    title: "Operating Systems & Linux Hardening — Deadlocks, Paging & Cron",
    subtitle: "Coffman conditions, Banker's algorithm, scheduling math, Belady's anomaly & server security",
    summary:
      "4 Coffman Deadlock conditions, Banker's safe state, Belady's Anomaly, PermitRootLogin no, sudo audit & rsync crontab",
    readMinutes: 9,
    practiceLinks: [
      { label: "OS & Linux Topic Room", href: "/topics/operating-system" },
    ],
    keyTakeaways: [
      "Deadlock needs ALL 4 Coffman conditions: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait.",
      "FIFO page replacement suffers from Belady's Anomaly (more frames → more faults); LRU and Optimal never do.",
      "Calling fork() n consecutive times yields 2^n total processes (2^n − 1 new child processes).",
      "Always disable direct root SSH login (PermitRootLogin no) and use 24-hour cron: minute hour dom mon dow.",
    ],
    markdown: `## 1. Process vs. Thread & \`fork()\` Formula

| Feature | Process | Thread |
| :--- | :--- | :--- |
| **Address Space** | Isolated (own code/data/heap) | **Shared** code/data/heap (own stack & registers) |
| **Context Switch** | Heavy (flushes TLB/page table) | Lightweight |
| **Crash Impact** | Contained to one process | Can crash sibling threads in same process |

- **\`fork()\` Trap:** Calling \`fork()\` $n$ times sequentially yields **$2^n$ total processes** and **$2^n - 1$ child processes** (e.g., 3 \`fork()\` calls → \`8\` total).

---

## 2. CPU Scheduling Quick Formulas

- **Turnaround Time (TAT)** $= \\text{Completion Time} - \\text{Arrival Time}$
- **Waiting Time (WT)** $= \\text{TAT} - \\text{Burst Time}$
- **SJF (Shortest Job First):** Provably minimizes average waiting time (risks starvation).
- **Round Robin (RR):** Fair time-sliced scheduling using quantum $q$; large $q$ degenerates to FCFS, tiny $q$ adds context-switch overhead.

---

## 3. Deadlock: 4 Coffman Conditions & Handling

All **four** must hold simultaneously for a deadlock to occur:

| Condition | Meaning | Prevention Technique (Break It!) |
| :--- | :--- | :--- |
| **1. Mutual Exclusion** | Non-shareable resource | Spooling / read-only shareable access |
| **2. Hold & Wait** | Holds ≥1 resource while waiting for more | Request all resources atomically upfront |
| **3. No Preemption** | Cannot forcibly revoke held resource | Roll back / release held locks if blocked |
| **4. Circular Wait** | Closed wait-for cycle | Enforce **strict global lock ordering** ($R_1 < R_2 < \\dots$) |

- **Avoidance:** **Banker's Algorithm** checks whether granting a request preserves a **safe execution sequence** (\`Need = Max − Allocation\`, compare \`Need ≤ Available\`).

---

## 4. Virtual Memory, Paging & Belady's Anomaly

- **Page Fault:** Accessing a virtual page not currently loaded in physical RAM.
- **Belady's Anomaly:** Under **FIFO** page replacement, adding **more** physical frames can unexpectedly **increase** page faults.
  - Stack algorithms (**LRU** and **Optimal**) NEVER suffer from Belady's Anomaly.
- **Thrashing:** System spends more time swapping pages to disk than executing instructions (working set > available RAM).
- **Low CPU + Low RAM + High Latency?** Suspect an **I/O bottleneck** (slow disk, DB row/table lock waits, or upstream network timeout).

---

## 5. Essential Linux Administration & Hardening

### Numeric Permissions & \`umask\`
- Bits: \`r = 4\`, \`w = 2\`, \`x = 1\` (\`755 = rwxr-xr-x\`, \`644 = rw-r--r--\`, \`600 = rw-------\`).
- Default base: Files **\`666\`**, Directories **\`777\`**.
- With **\`umask 022\`**: Files → **\`644\`**, Directories → **\`755\`**.
- \`kill -15\` (\`SIGTERM\`, graceful shutdown) vs \`kill -9\` (\`SIGKILL\`, forced immediate kill).

### SSH Hardening (\`/etc/ssh/sshd_config\`)
\`\`\`text
PermitRootLogin no
PasswordAuthentication no
\`\`\`
- **Why disable root SSH?** Stops brute-force bots hammering the predictable \`root\` username and forces named admins to elevate via **\`sudo\`** (producing auditable logs in \`/var/log/auth.log\`).

### 5-Field \`crontab\` Syntax
\`minute  hour(0-23)  day-of-month  month  day-of-week(0-7)\`
\`\`\`bash
# Daily 3:00 PM (15:00) remote web backup via SSH key auth
0 15 * * * /usr/bin/rsync -az /var/www/html/ backupuser@10.0.1.50:/backups/web/ >> /var/log/web_backup.log 2>&1

# Nightly 02:30 AM PostgreSQL dump
30 2 * * * /usr/bin/pg_dump -U tms_backup bpatc_tms | gzip > /var/backups/tms.sql.gz
\`\`\`

### RAID Levels Summary
| RAID | Technique | Min Disks | Fault Tolerance |
| :--- | :--- | :---: | :--- |
| **RAID 0** | Striping | 2 | **0 disks** (fastest, risky) |
| **RAID 1** | Mirroring | 2 | 1 disk (50% usable space) |
| **RAID 5** | Striping + Distributed Parity | 3 | 1 disk |
| **RAID 10** | Mirror + Stripe | 4 | High speed + safety |
`,
  },
];
