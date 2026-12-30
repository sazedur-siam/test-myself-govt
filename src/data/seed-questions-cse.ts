import type { SeedQuestionInput } from "./seed-questions-it-book";

/**
 * Researched high-yield Track A (Technical ICT / CSE Officer — Grades 8–10)
 * questions aligned with BPSC Assistant Programmer, Bank IT, and BUET/MIST Power Sector exams.
 */
export const SEED_QUESTIONS_CSE: SeedQuestionInput[] = [
  // --- DBMS & SQL ---
  {
    language: "en",
    sourceCategory: "custom",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "Which normal form eliminates **transitive functional dependencies** on non-prime attributes?",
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
        "| Normal Form | Key Anomaly Removed |\n| :--- | :--- |\n| **1NF** | Atomic values (no repeating groups) |\n| **2NF** | Partial dependency on composite primary key |\n| **3NF** | **Transitive dependency** (non-key → non-key) |\n| **BCNF** | Every determinant must be a candidate key |",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["normalization"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "Assistant Programmer", year: 2023, raw: "BPSC AP Pattern" }],
  },
  {
    language: "en",
    sourceCategory: "custom",
    examPattern: "buet",
    stem: {
      markdown: "What is the key difference between the `WHERE` and `HAVING` clauses in SQL?",
    },
    options: [
      { key: "A", markdown: "`WHERE` filters groups; `HAVING` filters individual rows" },
      { key: "B", markdown: "`WHERE` filters rows before grouping; `HAVING` filters aggregated groups after `GROUP BY`" },
      { key: "C", markdown: "`HAVING` cannot use aggregate functions like `COUNT()` or `SUM()`" },
      { key: "D", markdown: "`WHERE` can only be used with `UPDATE` statements" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "SQL evaluation order: `FROM` → **`WHERE`** (filters rows) → `GROUP BY` → **`HAVING`** (filters groups using aggregates like `HAVING COUNT(*) > 5`) → `SELECT` → `ORDER BY`.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT)", year: 2024, raw: "Power Sector BUET Pattern" }],
  },
  {
    language: "en",
    sourceCategory: "custom",
    examPattern: "bank",
    stem: {
      markdown: "Which SQL query reliably returns the **second highest distinct salary** from an `employees(id, salary)` table?",
      code: "-- Table: employees(id INT, salary INT)",
      codeLang: "sql",
    },
    options: [
      { key: "A", markdown: "`SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees);`" },
      { key: "B", markdown: "`SELECT salary FROM employees ORDER BY salary ASC LIMIT 2;`" },
      { key: "C", markdown: "`SELECT MIN(salary) FROM employees WHERE salary > 0;`" },
      { key: "D", markdown: "`SELECT TOP 2 salary FROM employees;`" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Option **A** finds the maximum salary strictly less than the overall maximum salary, which handles duplicate top salaries correctly across all standard SQL dialects (MySQL, PostgreSQL, Oracle, SQL Server).",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "Combined Bank", post: "AP / SO (IT)", year: 2024, raw: "Bank IT Pattern" }],
  },
  {
    language: "en",
    sourceCategory: "custom",
    examPattern: "bank",
    stem: {
      markdown: "In DBMS ACID properties, what does **Atomicity** guarantee?",
    },
    options: [
      { key: "A", markdown: "Concurrent transactions do not interfere with each other" },
      { key: "B", markdown: "Committed changes survive a system crash" },
      { key: "C", markdown: "Either all operations of a transaction succeed, or none are applied (all-or-nothing)" },
      { key: "D", markdown: "Every column stores only scalar values" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**ACID**: **A**tomicity (all-or-nothing), **C**onsistency (valid state to valid state), **I**solation (concurrent txns behave serially), **D**urability (committed data persists after crash).",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["transactions-acid"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bangladesh Bank", post: "AP", year: 2023, raw: "BB AP Pattern" }],
  },
  {
    language: "en",
    sourceCategory: "custom",
    examPattern: "buet",
    stem: {
      markdown: "Which data structure is most widely used by relational databases (MySQL InnoDB, PostgreSQL) to implement disk-based **database indexes**?",
    },
    options: [
      { key: "A", markdown: "Binary Search Tree" },
      { key: "B", markdown: "B+ Tree" },
      { key: "C", markdown: "Stack" },
      { key: "D", markdown: "Doubly Linked List" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**B+ Trees** keep high fan-out (minimal disk I/O height) and link all leaf nodes sequentially, making both point lookups and `BETWEEN` range scans extremely fast.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["transactions-acid"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "Assistant Programmer", year: 2024, raw: "BUET Pattern" }],
  },

  // --- Data Structures & Algorithms ---
  {
    language: "en",
    sourceCategory: "custom",
    examPattern: "buet",
    stem: {
      markdown: "What is the **worst-case** time complexity of **Quick Sort** (choosing the last element as pivot on an already sorted array) and **Merge Sort** respectively?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$O(n \\log n)$ and $O(n \\log n)$" },
      { key: "B", markdown: "$O(n^2)$ and $O(n \\log n)$" },
      { key: "C", markdown: "$O(n^2)$ and $O(n^2)$" },
      { key: "D", markdown: "$O(n \\log n)$ and $O(n^2)$" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Quick Sort degrades to $O(n^2)$ when partitions are maximally unbalanced (e.g., already sorted input with deterministic first/last pivot), whereas Merge Sort always splits evenly giving guaranteed $O(n \\log n)$ worst-case complexity.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["complexity-sorting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPDB", post: "AE (CSE)", year: 2023, raw: "BPDB AE (CSE) Pattern" }],
  },
  {
    language: "en",
    sourceCategory: "custom",
    examPattern: "bank",
    stem: {
      markdown: "Which traversal of a **Binary Search Tree (BST)** visits all nodes in **sorted ascending order**?",
    },
    options: [
      { key: "A", markdown: "Preorder (Root-Left-Right)" },
      { key: "B", markdown: "Inorder (Left-Root-Right)" },
      { key: "C", markdown: "Postorder (Left-Right-Root)" },
      { key: "D", markdown: "Level-order (BFS)" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "In a BST, all keys in the left subtree are smaller than the root and all keys in the right subtree are larger—so **Inorder (Left → Root → Right)** yields strictly ascending order.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Combined Bank", post: "Officer (IT)", year: 2024, raw: "Bank IT Pattern" }],
  },
  {
    language: "en",
    sourceCategory: "custom",
    examPattern: "buet",
    stem: {
      markdown: "Which data structure is used internally by **Breadth-First Search (BFS)** and **Depth-First Search (DFS)** respectively?",
    },
    options: [
      { key: "A", markdown: "Stack and Queue" },
      { key: "B", markdown: "Queue and Stack" },
      { key: "C", markdown: "Priority Queue and Heap" },
      { key: "D", markdown: "Hash Table and Queue" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**BFS** explores neighbors level-by-level using a FIFO **Queue** (also finds shortest path in unweighted graphs). **DFS** explores deep paths first using a LIFO **Stack** (or call stack via recursion).",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "PGCB", post: "AE (CSE)", year: 2024, raw: "PGCB AE Pattern" }],
  },

  // --- Operating Systems & Linux ---
  {
    language: "en",
    sourceCategory: "custom",
    examPattern: "buet",
    stem: {
      markdown: "Which page replacement algorithm suffers from **Belady's Anomaly** (increasing page frames can increase page faults)?",
    },
    options: [
      { key: "A", markdown: "LRU (Least Recently Used)" },
      { key: "B", markdown: "Optimal (OPT)" },
      { key: "C", markdown: "FIFO (First-In, First-Out)" },
      { key: "D", markdown: "LFU (Least Frequently Used)" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**FIFO** is not a stack algorithm and can experience **Belady's Anomaly**. Both **LRU** and **Optimal** satisfy the inclusion property and never suffer from Belady's Anomaly.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["virtual-memory"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT)", year: 2023, raw: "Power Sector BUET Pattern" }],
  },
  {
    language: "en",
    sourceCategory: "custom",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "Which of the following is **NOT** one of the four necessary Coffman conditions for a **Deadlock**?",
    },
    options: [
      { key: "A", markdown: "Mutual Exclusion" },
      { key: "B", markdown: "Hold and Wait" },
      { key: "C", markdown: "Preemption Allowed" },
      { key: "D", markdown: "Circular Wait" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "The 4 necessary conditions for Deadlock are: (1) Mutual Exclusion, (2) Hold and Wait, (3) **No Preemption**, and (4) Circular Wait. Allowing preemption actually *prevents* deadlock.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["scheduling-deadlock"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "Assistant Programmer", year: 2022, raw: "BPSC AP Pattern" }],
  },
  {
    language: "en",
    sourceCategory: "custom",
    examPattern: "buet",
    stem: {
      markdown: "In Linux, what permissions does the command `chmod 755 deploy.sh` assign?",
      code: "chmod 755 deploy.sh",
      codeLang: "bash",
    },
    options: [
      { key: "A", markdown: "Owner: `rwx`, Group: `r-x`, Others: `r-x`" },
      { key: "B", markdown: "Owner: `rwx`, Group: `rwx`, Others: `r-x`" },
      { key: "C", markdown: "Owner: `rw-`, Group: `r--`, Others: `r--`" },
      { key: "D", markdown: "Owner: `r-x`, Group: `rwx`, Others: `r-x`" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Linux octal bits: `r = 4`, `w = 2`, `x = 1`.\n- `7` = `4+2+1` = `rwx` (Owner)\n- `5` = `4+0+1` = `r-x` (Group)\n- `5` = `4+0+1` = `r-x` (Others)",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["linux-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "RNPL / BPDB", post: "AE (ICT)", year: 2024, raw: "Power Sector Pattern" }],
  },

  // --- Computer Networking & Cyber Security ---
  {
    language: "en",
    sourceCategory: "custom",
    examPattern: "buet",
    stem: {
      markdown: "How many **usable host IP addresses** are available in a single IPv4 `/26` subnet?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "64" },
      { key: "B", markdown: "62" },
      { key: "C", markdown: "30" },
      { key: "D", markdown: "126" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A `/26` mask leaves $32 - 26 = 6$ host bits.\n\nUsable hosts $= 2^6 - 2 = 64 - 2 = \\mathbf{62}$ (subtracting 1 network address and 1 broadcast address).",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["ip-subnetting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BPSC", post: "ANE / AP", year: 2023, raw: "BPSC ANE Pattern" }],
  },
  {
    language: "en",
    sourceCategory: "custom",
    examPattern: "bank",
    stem: {
      markdown: "At which OSI layers do a **Hub**, **Switch**, and **Router** primarily operate?",
    },
    options: [
      { key: "A", markdown: "Layer 1 (Physical), Layer 2 (Data Link), Layer 3 (Network)" },
      { key: "B", markdown: "Layer 2, Layer 3, Layer 4" },
      { key: "C", markdown: "Layer 1, Layer 3, Layer 4" },
      { key: "D", markdown: "Layer 3, Layer 2, Layer 1" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "- **Hub / Repeater:** Layer 1 (Physical — broadcasts bits)\n- **Switch / Bridge:** Layer 2 (Data Link — forwards by MAC address)\n- **Router:** Layer 3 (Network — routes packets by IP address)",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["osi-tcpip"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [{ org: "Combined Bank", post: "SO (IT)", year: 2024, raw: "Bank IT Pattern" }],
  },
  {
    language: "en",
    sourceCategory: "custom",
    examPattern: "bank",
    stem: {
      markdown: "Which standard TCP/UDP port numbers correspond to **DNS**, **HTTP**, and **HTTPS**?",
    },
    options: [
      { key: "A", markdown: "25, 80, 443" },
      { key: "B", markdown: "53, 80, 443" },
      { key: "C", markdown: "53, 8080, 22" },
      { key: "D", markdown: "21, 80, 110" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Key exam ports: **FTP (20/21)**, **SSH (22)**, **Telnet (23)**, **SMTP (25)**, **DNS (53)**, **HTTP (80)**, **POP3 (110)**, **HTTPS (443)**.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["protocols-routing"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [{ org: "Bangladesh Bank", post: "AD (ICT)", year: 2025, raw: "BB AD (ICT) Pattern" }],
  },
  {
    language: "en",
    sourceCategory: "custom",
    examPattern: "buet",
    stem: {
      markdown: "Which of the following is an **asymmetric (public-key)** cryptographic algorithm?",
    },
    options: [
      { key: "A", markdown: "AES-256" },
      { key: "B", markdown: "DES" },
      { key: "C", markdown: "RSA" },
      { key: "D", markdown: "SHA-256" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "- **Symmetric:** AES, DES, 3DES (same secret key)\n- **Asymmetric (Public-Key):** **RSA**, ECC, Diffie-Hellman (public/private key pair)\n- **Cryptographic Hash (one-way):** SHA-256, MD5",
    },
    subjectSlug: "cyber-security",
    topicSlugs: ["cryptography-attacks"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT)", year: 2024, raw: "BUET Pattern" }],
  },

  // --- Programming / OOP / Digital Logic / Software Eng ---
  {
    language: "en",
    sourceCategory: "custom",
    examPattern: "buet",
    stem: {
      markdown: "What is the output of the following C code snippet?",
      code: "#include <stdio.h>\nint main() {\n    int a = 5, b = 2;\n    printf(\"%d\", a++ + ++b);\n    return 0;\n}",
      codeLang: "c",
    },
    options: [
      { key: "A", markdown: "7" },
      { key: "B", markdown: "8" },
      { key: "C", markdown: "9" },
      { key: "D", markdown: "Compile Error" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "`a++` (post-increment) evaluates to `5` (then increments `a` to `6`), while `++b` (pre-increment) increments `b` to `3` first and evaluates to `3`. Therefore `5 + 3 = 8`.",
    },
    subjectSlug: "programming-oop",
    topicSlugs: ["c-cpp-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "Assistant Programmer", year: 2024, raw: "BUET Pattern" }],
  },
  {
    language: "en",
    sourceCategory: "custom",
    examPattern: "bank",
    stem: {
      markdown: "In Object-Oriented Programming (Java/C++), **Method Overriding** is an example of:",
    },
    options: [
      { key: "A", markdown: "Compile-time (static) polymorphism" },
      { key: "B", markdown: "Run-time (dynamic) polymorphism" },
      { key: "C", markdown: "Encapsulation only" },
      { key: "D", markdown: "Operator overloading" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **Method Overloading** → Compile-time (static) polymorphism.\n- **Method Overriding** (via inheritance / virtual dispatch) → **Run-time (dynamic) polymorphism**.",
    },
    subjectSlug: "programming-oop",
    topicSlugs: ["oop-concepts"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Combined Bank", post: "AP", year: 2024, raw: "Bank AP Pattern" }],
  },
  {
    language: "en",
    sourceCategory: "custom",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "What is the **2's complement** 8-bit binary representation of the decimal number **-18**?",
    },
    options: [
      { key: "A", markdown: "`11101110`" },
      { key: "B", markdown: "`11101101`" },
      { key: "C", markdown: "`10010010`" },
      { key: "D", markdown: "`00010010`" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "1. $+18$ in 8-bit binary = `00010010`\n2. 1's complement (flip bits) = `11101101`\n3. Add `1` → **2's complement = `11101110`**.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["number-systems"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BPSC", post: "Assistant Programmer", year: 2023, raw: "BPSC AP Pattern" }],
  },
  {
    language: "en",
    sourceCategory: "custom",
    examPattern: "bank",
    stem: {
      markdown: "Which two logic gates are called **Universal Gates** because any Boolean function can be built using only one of them?",
    },
    options: [
      { key: "A", markdown: "AND and OR" },
      { key: "B", markdown: "XOR and XNOR" },
      { key: "C", markdown: "NAND and NOR" },
      { key: "D", markdown: "NOT and AND" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**NAND** and **NOR** gates are functionally complete (Universal Gates): NOT, AND, and OR can all be constructed using exclusively NAND gates or exclusively NOR gates.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "43rd BCS / AP", year: 2021, raw: "BCS & BPSC Pattern" }],
  },
  {
    language: "en",
    sourceCategory: "custom",
    examPattern: "bank",
    stem: {
      markdown: "In Software Testing, testing a module **without knowing its internal code structure** (focusing solely on inputs and outputs) is called:",
    },
    options: [
      { key: "A", markdown: "White-box testing" },
      { key: "B", markdown: "Black-box testing" },
      { key: "C", markdown: "Mutation testing" },
      { key: "D", markdown: "Code coverage testing" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Black-box testing** (e.g., Equivalence Partitioning, Boundary Value Analysis) tests functional behavior from specifications without inspecting internal source code.",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Combined Bank", post: "SO (IT)", year: 2023, raw: "Bank IT Pattern" }],
  },
  {
    language: "en",
    sourceCategory: "custom",
    examPattern: "others",
    stem: {
      markdown: "In Cloud Computing, which service model provides virtualized servers, storage, and networking (like AWS EC2) while you manage the OS and applications?",
    },
    options: [
      { key: "A", markdown: "SaaS (Software as a Service)" },
      { key: "B", markdown: "PaaS (Platform as a Service)" },
      { key: "C", markdown: "IaaS (Infrastructure as a Service)" },
      { key: "D", markdown: "FaaS (Function as a Service)" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "- **IaaS** (AWS EC2, GCE): Virtual machines, storage, networking.\n- **PaaS** (Vercel, Render, Heroku): Managed runtime platform for deploying code.\n- **SaaS** (Gmail, Google Docs): Ready-to-use end-user applications.",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BDCCL", post: "AM (Cloud)", year: 2022, raw: "BDCCL Cloud Pattern" }],
  },
];
