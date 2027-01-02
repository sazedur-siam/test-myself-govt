import type mongoose from "mongoose";
import { hashSecret, normalizeBdMobile } from "@/lib/auth";
import { computeQuestionContentHash } from "@/lib/scoring";
import { ModelTest } from "@/models/ModelTest";
import { Question } from "@/models/Question";
import { StudyNote } from "@/models/StudyNote";
import { Subject } from "@/models/Subject";
import { User } from "@/models/User";
import { SEED_QUESTIONS_ACRONYMS_ALL } from "./seed-questions-acronyms-book";
import { SEED_QUESTIONS_AI_ALL } from "./seed-questions-ai-book-researched";
import { SEED_QUESTIONS_ARCH_ALL } from "./seed-questions-arch-book-researched";
import { SEED_QUESTIONS_BCS_PRELIM_2026 } from "./seed-questions-bcs-prelim-2026";
import { SEED_QUESTIONS_BHTPA_AP } from "./seed-questions-bhtpa-ap";
import { SEED_QUESTIONS_BPATC_AP } from "./seed-questions-bpatc-ap";
import { SEED_QUESTIONS_BP_BOOK } from "./seed-questions-bp-book";
import { SEED_QUESTIONS_BPSC_49TH_SPECIAL } from "./seed-questions-bpsc-49th-special";
import { SEED_QUESTIONS_BUET_PATTERN } from "./seed-questions-buet-pattern";
import { SEED_QUESTIONS_CSE } from "./seed-questions-cse";
import { SEED_QUESTIONS_DBMS_BOOK } from "./seed-questions-dbms-book";
import { SEED_QUESTIONS_DBMS_RESEARCHED } from "./seed-questions-dbms-researched";
import { SEED_QUESTIONS_DCN_BOOK } from "./seed-questions-dcn-book";
import { SEED_QUESTIONS_DCN_RESEARCHED } from "./seed-questions-dcn-researched";
import { SEED_QUESTIONS_DLD_BOOK } from "./seed-questions-dld-book";
import { SEED_QUESTIONS_DLD_RESEARCHED } from "./seed-questions-dld-researched";
import { SEED_QUESTIONS_DSA_BOOK } from "./seed-questions-dsa-book";
import { SEED_QUESTIONS_DSA_RESEARCHED } from "./seed-questions-dsa-researched";
import {
  SEED_QUESTIONS_DATACENTER_EMERGING_ALL,
  SEED_QUESTIONS_FINTECH_CBDC_ALL,
} from "./seed-questions-fintech-datacenter";
import { SEED_QUESTIONS_FRESH_NONDEPT } from "./seed-questions-fresh-nondept";
import { SEED_QUESTIONS_GENERAL } from "./seed-questions-general";
import { SEED_QUESTIONS_IT_BOOK, type SeedQuestionInput } from "./seed-questions-it-book";
import { SEED_QUESTIONS_IT_RESEARCHED } from "./seed-questions-it-researched";
import { SEED_QUESTIONS_JAVA_BOOK } from "./seed-questions-java-book";
import { SEED_QUESTIONS_JAVA_RESEARCHED } from "./seed-questions-java-researched";
import { SEED_QUESTIONS_MIST_NONTECH_ALL } from "./seed-questions-mist-nontech";
import { SEED_QUESTIONS_MIST_TECH_ALL } from "./seed-questions-mist-past-tech";
import { SEED_QUESTIONS_MODEL_TESTS } from "./seed-questions-model-tests";
import { SEED_QUESTIONS_NON_DEPT_2024 } from "./seed-questions-non-dept-2024";
import {
  SEED_TOP_50_BANGLA,
  SEED_TOP_50_BD_AFFAIRS,
  SEED_TOP_50_INTL_AFFAIRS,
} from "./seed-questions-nondept-top-part1";
import {
  SEED_TOP_50_ENGLISH,
  SEED_TOP_50_GK_BASIC_IT,
  SEED_TOP_50_MATH,
} from "./seed-questions-nondept-top-part2";
import {
  SEED_UNIQUE_50_BANGLA,
  SEED_UNIQUE_50_BD_AFFAIRS,
  SEED_UNIQUE_50_INTL_AFFAIRS,
} from "./seed-questions-nondept-unique-part1";
import {
  SEED_UNIQUE_50_ENGLISH,
  SEED_UNIQUE_50_GK_BASIC_IT,
  SEED_UNIQUE_50_MATH,
} from "./seed-questions-nondept-unique-part2";
import { SEED_QUESTIONS_OPS } from "./seed-questions-ops";
import { SEED_QUESTIONS_OS_LINUX_BOOK } from "./seed-questions-os-linux-book";
import { SEED_QUESTIONS_OS_LINUX_RESEARCHED } from "./seed-questions-os-linux-researched";
import { SEED_QUESTIONS_SE_ALL } from "./seed-questions-se-book-researched";
import { SEED_QUESTIONS_THEORY_ALL } from "./seed-questions-theory-book-researched";
import {
  SEED_QUESTIONS_SECURITY_ALL,
  SEED_QUESTIONS_WEB_ALL,
} from "./seed-questions-web-security";
import { SEED_SUBJECTS } from "./seed-subjects";

export async function runSeed() {
  // 1. Seed default Admin account (if not present)
  const adminMobileRaw = process.env.SEED_ADMIN_MOBILE || "01700000000";
  const adminPassword = process.env.SEED_ADMIN_PASSWORD || "ChangeMe123!";
  const adminName = process.env.SEED_ADMIN_NAME || "Sazedur Rahman";
  const adminPin = process.env.SEED_ADMIN_RECOVERY_PIN || "123456";

  const norm = normalizeBdMobile(adminMobileRaw);
  let adminUserId: mongoose.Types.ObjectId | null = null;

  if (norm) {
    let admin = await User.findOne({ mobileLocal: norm.mobileLocal });
    if (!admin) {
      admin = await User.create({
        name: adminName,
        mobile: norm.mobile,
        mobileLocal: norm.mobileLocal,
        passwordHash: await hashSecret(adminPassword, 10),
        recoveryPinHash: await hashSecret(adminPin, 10),
        role: "super_admin",
        isActive: true,
        targetTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
      });
    } else if (admin.role !== "super_admin") {
      admin.role = "super_admin";
      admin.isActive = true;
      await admin.save();
    }
    adminUserId = admin._id;
  }

  // 2. Upsert Subjects
  for (const s of SEED_SUBJECTS) {
    await Subject.findOneAndUpdate(
      { slug: s.slug },
      { $set: s },
      { upsert: true, new: true }
    );
  }

  // 2.5 Scrub any legacy third-party book brand references from existing DB records
  await Question.updateMany(
    { "bookSource.bookTitle": /compact/i },
    { $set: { "bookSource.bookTitle": "" } }
  );
  await Question.deleteMany({ "stem.code": /new String\("Compact"\)/ });
  await ModelTest.deleteMany({ slug: /^compact-it-/ });
  await StudyNote.updateMany(
    { "bookSource.bookTitle": /compact/i },
    { $set: { "bookSource.bookTitle": "Core IT Study Notes" } }
  );
  // Remove redundant plain-text duplicate of the LaTeX x + 1/x = 4 math question
  await Question.deleteMany({
    subjectSlug: "general-math",
    "stem.markdown": "If $x + 1/x = 4$, what is the value of $x^2 + 1/x^2$?",
  });

  // 3. Upsert Questions idempotently via contentHash
  const allQuestions: SeedQuestionInput[] = [
    ...SEED_QUESTIONS_IT_BOOK,
    ...SEED_QUESTIONS_IT_RESEARCHED,
    ...SEED_QUESTIONS_BP_BOOK,
    ...SEED_QUESTIONS_JAVA_BOOK,
    ...SEED_QUESTIONS_JAVA_RESEARCHED,
    ...SEED_QUESTIONS_DSA_BOOK,
    ...SEED_QUESTIONS_DSA_RESEARCHED,
    ...SEED_QUESTIONS_DBMS_BOOK,
    ...SEED_QUESTIONS_DBMS_RESEARCHED,
    ...SEED_QUESTIONS_OS_LINUX_BOOK,
    ...SEED_QUESTIONS_OS_LINUX_RESEARCHED,
    ...SEED_QUESTIONS_DLD_BOOK,
    ...SEED_QUESTIONS_DLD_RESEARCHED,
    ...SEED_QUESTIONS_DCN_BOOK,
    ...SEED_QUESTIONS_DCN_RESEARCHED,
    ...SEED_QUESTIONS_SE_ALL,
    ...SEED_QUESTIONS_ARCH_ALL,
    ...SEED_QUESTIONS_AI_ALL,
    ...SEED_QUESTIONS_THEORY_ALL,
    ...SEED_QUESTIONS_ACRONYMS_ALL,
    ...SEED_QUESTIONS_WEB_ALL,
    ...SEED_QUESTIONS_SECURITY_ALL,
    ...SEED_QUESTIONS_FINTECH_CBDC_ALL,
    ...SEED_QUESTIONS_DATACENTER_EMERGING_ALL,
    ...SEED_QUESTIONS_MIST_TECH_ALL,
    ...SEED_QUESTIONS_MIST_NONTECH_ALL,
    ...SEED_QUESTIONS_BPSC_49TH_SPECIAL,
    ...SEED_QUESTIONS_BCS_PRELIM_2026,
    ...SEED_QUESTIONS_BUET_PATTERN,
    ...SEED_QUESTIONS_MODEL_TESTS,
    ...SEED_QUESTIONS_NON_DEPT_2024,
    ...SEED_TOP_50_BANGLA,
    ...SEED_TOP_50_BD_AFFAIRS,
    ...SEED_TOP_50_INTL_AFFAIRS,
    ...SEED_TOP_50_MATH,
    ...SEED_TOP_50_ENGLISH,
    ...SEED_TOP_50_GK_BASIC_IT,
    ...SEED_UNIQUE_50_BANGLA,
    ...SEED_UNIQUE_50_BD_AFFAIRS,
    ...SEED_UNIQUE_50_INTL_AFFAIRS,
    ...SEED_UNIQUE_50_MATH,
    ...SEED_UNIQUE_50_ENGLISH,
    ...SEED_UNIQUE_50_GK_BASIC_IT,
    ...SEED_QUESTIONS_FRESH_NONDEPT,
    ...SEED_QUESTIONS_BHTPA_AP,
    ...SEED_QUESTIONS_BPATC_AP,
    ...SEED_QUESTIONS_CSE,
    ...SEED_QUESTIONS_OPS,
    ...SEED_QUESTIONS_GENERAL,
  ];

  let questionsInserted = 0;
  let questionsUpdated = 0;

  for (const q of allQuestions) {
    const contentHash = computeQuestionContentHash(q.stem.markdown, q.options);
    const exists = await Question.findOne({ contentHash }).select("_id").lean();
    if (!exists) {
      await Question.create({
        questionType: q.questionType ?? "mcq",
        language: q.language,
        sourceCategory: q.sourceCategory,
        examPattern: q.examPattern ?? null,
        stem: {
          markdown: q.stem.markdown,
          code: q.stem.code ?? null,
          codeLang: q.stem.codeLang ?? null,
          imageUrl: null,
          hasMath: Boolean(q.stem.hasMath),
        },
        options: q.options.map((o) => ({
          key: o.key,
          markdown: o.markdown,
          imageUrl: null,
        })),
        correctKey: q.correctKey,
        explanation: {
          markdown: q.explanation.markdown,
          imageUrl: null,
        },
        subjectSlug: q.subjectSlug,
        topicSlugs: q.topicSlugs,
        applicableTracks: q.applicableTracks,
        difficulty: q.difficulty,
        examTags: q.examTags,
        bookSource: q.bookSource ?? {},
        contentHash,
        reviewStatus: "verified",
        status: "published",
        createdBy: adminUserId,
      });
      questionsInserted += 1;
    } else {
      questionsUpdated += 1;
    }
  }

  // 4. Seed Quick Study Notes
  const notes = [
    {
      slug: "typing-speed-benchmarks-bd-govt",
      subjectSlug: "ms-office-ict",
      title: "Bangladesh Govt Typing & Standard Aptitude Speed Rules (2019–2026)",
      markdown:
        "| Post | Grade | English WPM | Bangla WPM | Shorthand |\n| :--- | :--- | :--- | :--- | :--- |\n| **Computer Operator** | Gr-13 | 30 WPM | 25 WPM | Standard Aptitude Test |\n| **Stenographer cum CO** | Gr-13 | 30 WPM | 25 WPM | EN 80 / BN 50 |\n| **Steno-Typist cum CO** | Gr-14 | 30 WPM | 25 WPM | EN 70 / BN 45 |\n| **Office Assistant cum Typist** | Gr-16 | 20 WPM | 20 WPM | None |",
      bookSource: { bookTitle: "2019 Computer Personnel Rules & Circulars", page: 1 },
    },
    {
      slug: "osi-layers-devices-cheat-sheet",
      subjectSlug: "computer-networking",
      title: "OSI 7 Layers, PDUs & Network Devices Cheat Sheet",
      markdown:
        "| Layer | Name | PDU | Key Protocols / Devices |\n| :--- | :--- | :--- | :--- |\n| **7** | Application | Data | HTTP/HTTPS, DNS, SMTP, FTP |\n| **4** | Transport | Segment | TCP (reliable), UDP (fast) |\n| **3** | Network | Packet | IP, ICMP, **Router** |\n| **2** | Data Link | Frame | Ethernet/MAC, **Switch**, Bridge |\n| **1** | Physical | Bits | Cables, **Hub**, Repeater |",
      bookSource: { bookTitle: "Core IT Study Notes", page: 42 },
    },
    {
      slug: "c-increment-and-getch-comparison",
      subjectSlug: "programming-oop",
      title: "C Quick Reference: ++a vs a++ and getch() vs getche()",
      markdown:
        "### `++a` (Pre-increment) vs `a++` (Post-increment)\n| Feature | `++a` | `a++` |\n| :--- | :--- | :--- |\n| **Operation** | Increment first | Use value first, then increment |\n| **Value Assigned** | After increment | Before increment |\n\n### `getch()` vs `getche()` (`conio.h`)\n| বিষয় | `getch()` | `getche()` |\n| :--- | :--- | :--- |\n| **Output display** | না (hidden / no echo) | হ্যাঁ (visible / echo present) |\n| **Use case** | Password input | Normal char input |",
      bookSource: { bookTitle: "Core IT Study Notes", page: 89 },
    },
    {
      slug: "java-exceptions-and-threads-cheat-sheet",
      subjectSlug: "programming-java",
      title: "Java Core Cheat Sheet: String Pool, Exceptions & Threads",
      markdown:
        "| Concept | Exam Rule to Remember |\n| :--- | :--- |\n| **String Pool** | Literals share one pooled object (`==` is `true`); `new String(...)` always creates a new Heap object |\n| **`throw` vs `throws`** | `throw` triggers one exception inside body; `throws` declares exceptions in method signature |\n| **Exception Hierarchy** | `Object → Throwable → Error / Exception` (all in `java.lang`) |\n| **Multiple `catch`** | Subclass exception MUST appear before Superclass exception |\n| **Threads** | Extend `Thread` or implement `Runnable`; override `run()`, invoke `start()`, lock with `synchronized` |",
      bookSource: { bookTitle: "Core IT Study Notes", page: 151 },
    },
    {
      slug: "dsa-sorting-graphs-cheat-sheet",
      subjectSlug: "dsa",
      title: "DSA Quick Reference: Sorting, Searching & Graph Complexities",
      markdown:
        "| Algorithm | Best | Average | Worst | Space | Stable |\n| :--- | :--- | :--- | :--- | :--- | :--- |\n| **Binary Search** | $O(1)$ | $O(\\log n)$ | $O(\\log n)$ | $O(1)$ | N/A |\n| **Bubble Sort (opt)** | $O(n)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | Yes |\n| **Insertion Sort** | $O(n)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | Yes |\n| **Selection Sort** | $O(n^2)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | No |\n| **Merge Sort** | $O(n\\log n)$ | $O(n\\log n)$ | $O(n\\log n)$ | $O(n)$ | Yes |\n| **Quick Sort** | $O(n\\log n)$ | $O(n\\log n)$ | $O(n^2)$ | $O(\\log n)$ | No |\n| **Heap Sort** | $O(n\\log n)$ | $O(n\\log n)$ | $O(n\\log n)$ | $O(1)$ | No |",
      bookSource: { bookTitle: "Core IT Study Notes", page: 169 },
    },
    {
      slug: "dbms-normalization-isolation-sql-cheat-sheet",
      subjectSlug: "dbms-sql",
      title: "DBMS & SQL Cheat Sheet: Normal Forms, Isolation Levels & Execution Order",
      markdown:
        "### Normal Forms\n| NF | Eliminates | Rule |\n| :--- | :--- | :--- |\n| **1NF** | Repeating groups | Atomic attribute values |\n| **2NF** | Partial dependency | Full FD on whole candidate key |\n| **3NF** | Transitive dependency | Non-key → non-key removed |\n| **BCNF** | Determinant anomalies | Every determinant is a superkey |\n| **4NF / 5NF** | MVD / Join dependency | Independent multivalued facts split |\n\n### SQL Logical Execution Order\n`FROM / JOIN` → `WHERE` → `GROUP BY` → `HAVING` → `SELECT / DISTINCT` → `ORDER BY` → `LIMIT`",
      bookSource: { bookTitle: "Core IT Study Notes", page: 201 },
    },
    {
      slug: "os-scheduling-raid-linux-cheat-sheet",
      subjectSlug: "operating-system",
      title: "OS & Basic Linux Cheat Sheet: RAID, Deadlocks & Permissions",
      markdown:
        "### RAID Summary\n| RAID | Method | Min Disks | Tolerance |\n| :--- | :--- | :---: | :--- |\n| **RAID 0** | Striping | 2 | None (fastest) |\n| **RAID 1** | Mirroring | 2 | 1 disk |\n| **RAID 5** | Striping + Parity | 3 | 1 disk |\n| **RAID 10** | Mirror + Stripe | 4 | High speed + safety |\n\n### Essential Linux Rules\n- `chmod`: `r=4, w=2, x=1` (`755` = `rwxr-xr-x`, `644` = `rw-r--r--`)\n- `umask 022` → files `644`, directories `755`\n- `fork()` × $n$ times → **$2^n$** total processes (**$2^n - 1$** new children)\n- `kill -15` (`SIGTERM`, graceful) vs `kill -9` (`SIGKILL`, forced)",
      bookSource: { bookTitle: "Core IT Study Notes", page: 375 },
    },
    {
      slug: "dld-gates-flipflops-cheat-sheet",
      subjectSlug: "digital-logic",
      title: "Digital Logic Cheat Sheet: Universal Gates, Flip-Flops & IEEE-754",
      markdown:
        "### Minimum Universal Gates\n| Target Gate | Min NAND | Min NOR |\n| :--- | :---: | :---: |\n| **NOT** | 1 | 1 |\n| **AND** | 2 | 3 |\n| **OR** | 3 | 2 |\n| **XOR** | **4** | **5** |\n\n### Flip-Flops & Floating Point\n- **SR (`1,1`)**: Invalid • **JK (`1,1`)**: Toggle (Master-Slave fixes Race-Around) • **D**: Registers • **T (`1`)**: Toggle\n- **IEEE-754 32-bit**: `1` Sign + `8` Exponent (bias `127`) + `23` Mantissa",
      bookSource: { bookTitle: "Core IT Study Notes", page: 349 },
    },
    {
      slug: "networking-subnetting-protocols-cheat-sheet",
      subjectSlug: "computer-networking",
      title: "Networking Quick Sheet: CIDR Subnetting, RFC 1918 & Routing Protocols",
      markdown:
        "### Common CIDR Masks\n| Prefix | Mask | Total IPs | Usable Hosts |\n| :--- | :--- | :---: | :---: |\n| `/24` | `255.255.255.0` | 256 | 254 |\n| `/25` | `255.255.255.128` | 128 | 126 |\n| `/26` | `255.255.255.192` | 64 | **62** |\n| `/27` | `255.255.255.224` | 32 | 30 |\n| `/28` | `255.255.255.240` | 16 | **14** |\n| `/30` | `255.255.255.252` | 4 | 2 (Point-to-Point) |\n\n### Routing Administrative Distance\n`Connected (0) < Static (1) < eBGP (20) < EIGRP (90) < OSPF (110) < RIP (120)`",
      bookSource: { bookTitle: "Core IT Study Notes", page: 295 },
    },
    {
      slug: "se-sdlc-cohesion-testing-cheat-sheet",
      subjectSlug: "software-engineering",
      title: "Software Engineering Quick Sheet: Cohesion, Coupling, Testing & SOLID",
      markdown:
        "### Good Design Rule: **High Cohesion, Low Coupling**\n- **Cohesion (Best → Worst):** Functional > Sequential > Communicational > Procedural > Temporal > Logical > Coincidental\n- **Coupling (Best → Worst):** Data < Stamp < Control < External < Common < Content\n\n### Testing & Maintenance Matrix\n| Concept | Key Rule |\n| :--- | :--- |\n| **Verification vs Validation** | Building the product right (Specs) vs Building the right product (User needs) |\n| **Black-Box vs White-Box** | Boundary Value / Equivalence Partitioning vs Cyclomatic Complexity $V(G)=E-N+2$ |\n| **Alpha vs Beta** | Developer site (internal) vs Customer site (real users) |\n| **4 Maintenance Types** | Corrective (bugs), Adaptive (env), **Perfective (most costly, new features)**, Preventive |",
      bookSource: { bookTitle: "Core IT Study Notes", page: 410 },
    },
    {
      slug: "arch-8086-pipeline-cache-cheat-sheet",
      subjectSlug: "computer-architecture",
      title: "Computer Architecture & 8086 Quick Sheet: Pipelines, Cache & Memory",
      markdown:
        "### 8086 Microprocessor Essentials\n- **16-bit CPU** with **20-bit Address Bus** (1 MB RAM) and **6-byte Instruction Queue** (BIU + EU)\n- **Physical Address:** $\\text{Segment} \\times 16 + \\text{Offset}$ (e.g., `2000h:0500h` → `20500h`)\n- **Flags (9 active):** 6 Status (`CF, PF, AF, ZF, SF, OF`) + 3 Control (`TF, IF, DF`)\n\n### Pipelining, Cache & Performance\n- **$k$-stage Pipeline:** $n$ instructions take **$k + n - 1$** cycles (ideal speedup $\\to k$)\n- **Amdahl's Law:** $S = \\frac{1}{(1-p) + p/s}$\n- **3 C's of Cache Misses:** Compulsory (cold), Capacity (size), Conflict (mapping)\n- **Flynn's Taxonomy:** SISD, SIMD (GPUs/vector), MISD (rare), MIMD (multicore)",
      bookSource: { bookTitle: "Core IT Study Notes", page: 445 },
    },
    {
      slug: "theory-chomsky-compiler-cheat-sheet",
      subjectSlug: "discrete-automata-compiler",
      title: "Theory of Computation & Compiler Cheat Sheet: Chomsky, Phases & Graphs",
      markdown:
        "### Chomsky Hierarchy\n| Type | Language | Automaton | Closure Trap |\n| :---: | :--- | :--- | :--- |\n| **3** | Regular | DFA / NFA | Closed under ALL (Union, Intersect, Comp) |\n| **2** | Context-Free | Pushdown (PDA) | **NOT** closed under Intersect or Complement |\n| **1** | Context-Sensitive | Linear Bounded (LBA) | $a^n b^n c^n$ |\n| **0** | Recursively Enumerable | Turing Machine | Halting Problem is **Undecidable** |\n\n### 6 Compiler Phases & Graph Formulas\n- **Order:** Lexical (FA) → Syntax (CFG) → Semantic → Intermediate Code (TAC) → Optimization → Code Gen\n- **Graphs:** $\\sum \\deg(v)=2|E|$ • Planar: $V - E + F = 2$ ($K_5, K_{3,3}$ non-planar) • Eulerian Circuit = all even degrees",
      bookSource: { bookTitle: "Core IT Study Notes", page: 512 },
    },
    {
      slug: "web-http-ports-status-cheat-sheet",
      subjectSlug: "web-technology",
      title: "Web Technology Quick Sheet: HTTP Status Codes, Methods, Ports & DNS",
      markdown:
        "### Must-Know HTTP Status Codes\n| Code | Meaning | Exam Trap |\n| :---: | :--- | :--- |\n| **200 / 201 / 204** | OK / Created / No Content | `201` on `POST` create |\n| **301 / 302 / 304** | Perm Redirect / Temp / Not Modified | `304` = cache hit |\n| **401 vs 403** | Unauthenticated vs Forbidden (No Permission) | **401 = AuthN, 403 = AuthZ** |\n| **429** | Too Many Requests | API Rate Limiting |\n| **502 / 503 / 504** | Bad Gateway / Unavailable / Gateway Timeout | Upstream proxy failures |\n\n### Standard Ports & DNS Records\n- **Ports:** `HTTP 80`, `HTTPS 443`, `SSH 22`, `Telnet 23`, `SMTP 25/587`, `DNS 53`, `DHCP 67/68`, `POP3 110`, `IMAP 143`, `SNMP 161`, `LDAP 389`, `SMB 445`, `RDP 3389`\n- **HTTP/3:** **QUIC over UDP** • **Cookies:** `HttpOnly` (blocks XSS), `Secure` (HTTPS), `SameSite` (CSRF)\n- **DNS:** `A` (IPv4), `AAAA` (IPv6), `CNAME` (Alias), `MX` (Mail), `PTR` (Reverse IP→Domain), `TXT` (SPF/DKIM/DMARC)",
      bookSource: { bookTitle: "Core IT Study Notes", page: 460 },
    },
    {
      slug: "cyber-owasp-2025-headers-cheat-sheet",
      subjectSlug: "cyber-security",
      title: "Cyber Security Quick Sheet: OWASP Top 10:2025, Security Headers & Crypto",
      markdown:
        "### OWASP Top 10:2025 Highlights\n| Rank | Category |\n| :---: | :--- |\n| **A01** | Broken Access Control (#1) |\n| **A02** | Security Misconfiguration |\n| **A03** | **Software Supply Chain Failures** |\n| **A04** | Cryptographic Failures |\n| **A05** | Injection (SQLi, Command, LDAP) |\n| **A06–A09** | Insecure Design, Auth Failures, Integrity Failures, Logging Failures |\n| **A10** | **Mishandling of Exceptional Conditions** |\n\n### Security Headers & AppSec Rules\n- **CSP** → Mitigates XSS • **HSTS** → Forces HTTPS • **X-Frame-Options** → Stops Clickjacking • **X-Content-Type-Options: nosniff** → Stops MIME sniffing\n- **SAST** (static source) vs **DAST** (running black-box) vs **SCA** (third-party deps)\n- **Digital Signature:** Sign with **Sender's Private Key**, Verify with **Sender's Public Key**",
      bookSource: { bookTitle: "Core IT Study Notes", page: 486 },
    },
    {
      slug: "fintech-bd-payments-cbdc-cheat-sheet",
      subjectSlug: "banking-finance",
      title: "FinTech, Bangladesh Payment Systems & CBDC Quick Sheet",
      markdown:
        "### Bangladesh National Payment Rails\n| System | Mode | Core Role |\n| :--- | :--- | :--- |\n| **BD-RTGS** | Real-time Gross | Individual high-value interbank settlement |\n| **BEFTN** | Batch | Bulk electronic credit/debit (salaries, dividends) |\n| **NPSB** | Real-time Switch | Interbank ATM, POS & IBFT interoperability |\n| **BACPS / BACH** | Clearing House | Electronic cheque-image clearing |\n| **Bangla QR** | EMVCo QR | Launched `6 Jan 2021` ('One Country, One QR') |\n| **IIPS** | Next-Gen Instant | Instant Interoperable Payment System (target June 2027) |\n\n### International & CBDC Rules\n- **SWIFT** transmits messages (**ISO 20022** XML/JSON); it does **NOT** transfer funds itself\n- **CBDC:** Direct **Central Bank Liability** (Retail = public, Wholesale = banks; blockchain NOT strictly mandatory)\n- **Global CBDCs:** `Sand Dollar` (Bahamas), `e-CNY` (China), `e₹` (India), `eNaira` (Nigeria), `JAM-DEX` (Jamaica), `e-Krona` (Sweden); Bangladesh Bank is researching (not yet launched)",
      bookSource: { bookTitle: "Core IT Study Notes", page: 540 },
    },
    {
      slug: "datacenter-tiers-pue-rto-cheat-sheet",
      subjectSlug: "ai-cloud-iot",
      title: "Data Center Tiers, PUE, RTO/RPO, Virtualization & Big Data Quick Sheet",
      markdown:
        "### Uptime Institute Data Center Tiers\n| Tier | Redundancy Level | Availability |\n| :---: | :--- | :---: |\n| **Tier I** | Basic Site Infrastructure | ~99.671% |\n| **Tier II** | Redundant Capacity Components | ~99.741% |\n| **Tier III** | Concurrently Maintainable | ~99.982% |\n| **Tier IV** | **Fault Tolerant** (BD National DC, 2019) | **~99.995%** |\n\n### Key Metrics & Stack\n- **PUE** = $\\text{Total Facility Energy} / \\text{IT Equipment Energy}$ (ideal $\\to 1.0$)\n- **RTO** = Max tolerable **downtime** • **RPO** = Max tolerable **data-loss age**\n- **Type 1 Hypervisor** (Bare-metal: ESXi, Hyper-V, KVM) vs **Type 2** (Hosted: VirtualBox)\n- **SAN** (Block-level FC/iSCSI) vs **NAS** (File-level NFS/SMB) vs **DAS**\n- **Big Data 5 Vs:** Volume, Velocity, Variety, Veracity, Value • **Spark** (in-memory) • **Kafka** (event streaming)",
      bookSource: { bookTitle: "Core IT Study Notes", page: 500 },
    },
    {
      slug: "bpsc-bcs-latest-trends-cheat-sheet",
      subjectSlug: "computer-fundamentals",
      title: "BPSC & BCS Latest Exam Pattern Cheat Sheet (49th Special & 50th Prelim)",
      markdown:
        "### Must-Remember BPSC Formulas & Traps\n| Concept | Rule / Formula |\n| :--- | :--- |\n| **Queuing Delay ($k$-th packet)** | $(k - 1) \\times \\frac{\\text{Packet Size (bits)}}{\\text{Bandwidth (bps)}}$ |\n| **EAT (Cache + Memory)** | $h \\cdot t_c + (1 - h)(t_c + t_m)$ (non-simultaneous) |\n| **Shannon Capacity** | $C = B \\log_2(1 + \\text{SNR})$ |\n| **0-Based Heap / Tree** | Left $= 2i + 1$, Right $= 2i + 2$, Parent $= \\lfloor (i-1)/2 \\rfloor$ |\n| **Planar Graph / Tree** | Simple planar ($V\\ge 3$): $E \\le 3V - 6$ • Tree: $v = e + 1$ |\n| **8085 vs 8086** | 8085: 8-bit CPU, 16-bit addr (64 KB) • 8086: 16-bit CPU, 20-bit addr (1 MB) |\n| **IEEE Standards** | Ethernet `802.3` • Wi-Fi `802.11` • Bluetooth `802.15` • WiMAX `802.16` |",
      bookSource: { bookTitle: "Core IT Study Notes", page: 831 },
    },
    {
      slug: "buet-pattern-power-sector-traps-cheat-sheet",
      subjectSlug: "digital-logic",
      title: "BUET Pattern Power Sector CSE & Digital Logic Traps Cheat Sheet",
      markdown:
        "### Frequent BUET Code & Hardware Traps\n| Topic | Quick Exam Rule |\n| :--- | :--- |\n| **C Remainder `%`** | In C99+, `5 % -2 = +1` (takes sign of dividend); `n % 1` is always `0` |\n| **Multiple Storage Classes** | `register static int i;` → **Compile-time error** |\n| **Constructor Order** | `A → B → C` (base first); Destructors run reverse `C → B → A` |\n| **IPv4 Header Max Size** | **60 bytes** (20B mandatory + 40B options) |\n| **Johnson Counter (`n` FF)** | Inverted feedback $\\overline{Q} \\to D$, exactly **$2n$ states** |\n| **MUX Expansion** | `16×1` using `4×1` MUXes = $4 + 1 =$ **`5`** |\n| **Balanced Y → Δ** | $R_\\Delta = 3 R_Y$ • **Max Power Transfer:** $R_L = R_{th}$ |",
      bookSource: { bookTitle: "Core IT Study Notes", page: 937 },
    },
    {
      slug: "bhtpa-assistant-programmer-guide",
      subjectSlug: "bangladesh-affairs",
      title: "BHTPA Assistant Programmer (02 Jan 2027) — Agency, Circular & Prep Guide",
      markdown:
        "### Key Facts to Memorize\n| Item | Official Detail |\n| :--- | :--- |\n| **Act & Ministry** | BHTPA Act, 2010 (Act No. 8) • ICT Division, MoPTIT |\n| **2026 Status** | **Independent** — NOT merged into Invest Bangladesh Authority |\n| **MD & HQ** | **Md. Masud Alam** (joined 07 Dec 2026) • ICT Tower, Agargaon, Dhaka-1207 |\n| **Flagship Parks** | Kaliakoir (355 acres), Sylhet (171.07 acres), Rajshahi • STPs: Janata Tower, Jashore (12.13 acres), Chattogram (89,000 sq ft) |\n| **OSS & Incentives** | `ossbhtpa.gov.bd` (**148 services**), 10–12 yr tax exemption, duty-free equipment, 50% ERQ, 1-yr free startup floor |\n| **Projects & Awards** | `DEIEDP` (PRIDE Comp. 4), `BDSET`, `BIFT` • Digital BD Award (2018), WITSA (2019), ISO 9001:2015 |\n| **Aug 2026 Circular** | Memo `26-150` • **Assistant Programmer (Gr-9, 8 posts)** • Scale `22,000–53,060/-` • **2019 Rules** • Exam: **02 Jan 2027** |",
      bookSource: { bookTitle: "BHTPA Circular & Public Briefing", page: 1 },
    },
    {
      slug: "bpatc-assistant-programmer-guide",
      subjectSlug: "bangladesh-affairs",
      title: "BPATC Assistant Programmer (09 Jan 2027) — Agency, 2026 Cyber Laws & Clause (খ) Guide",
      markdown:
        "### BPATC & 2026 Legal Quick Sheet\n| Item | Verified Detail (as of Jan 2027) |\n| :--- | :--- |\n| **Establishment & Law** | **28 April 1984** (merged BASC, NIPA, COTA, STI) • **BPATC Act, 2018 (Act No. 64)** • Under **MoPA** |\n| **Rector & Governance** | **Md. Ashraful Islam** (joined **31 Dec 2026**, BCS Admin 15th) • Board Chair: Govt-nominated Minister • **6 MDS Divisions** (`P&S, R&C, M&PA, D&E, M&D, P&D`) |\n| **Core Courses (2026–27)** | **FTC** (23 modules), **ACAD** (60d+10d overseas, **850 marks**), **SSC** (**750 marks**, final module: **AI & Cybersecurity**), **PPMC** |\n| **RPATCs & Journals** | Existing 4: **Dhaka, Chattogram, Rajshahi, Khulna** (Planned 4: Barishal, Sylhet, Rangpur, Mymensingh) • ***BJPA*** & ***লোকপ্রশাসন সাময়িকী*** |\n| **Oct 2026 Circular** | Memo `05.01.2672...1286` (15 Oct 2026) • **Sl. 2 Assistant Programmer (Gr-9, 2 posts)** • Scale **`44,000–105,900/-`** (9th Pay Scale `1:7.8`) • **Exam: Sat, 09 Jan 2027** at **BPATC School & College, Savar** |\n| **Clause (খ) Edge** | Tests **Bangla, English, IT, Research Methodology, Presentation & Communication** across Written, Viva & **Practical (Class/Session)** |\n| **2026 Cyber/Data Triad** | **CSA 2026 (Act 81, NCSA)** • **PDPA 2026 (Act 63)** • **NDMA 2026 (Act 80, NRDEX APIs, max fine 25 lakh)** |",
      bookSource: { bookTitle: "BPATC Circular & 2027 Prep Briefing", page: 1 },
    },
  ];
  for (const n of notes) {
    await StudyNote.findOneAndUpdate({ slug: n.slug }, { $set: n }, { upsert: true });
  }

  // 5. Build Preset Model Tests referencing seeded Question IDs
  // Use a disjoint allocator for combined/full mock exams so Bangla, English,
  // Math, GK, Science, Mental Ability, and Core CSE questions don't repeat across exams.
  const allDocs = await Question.find({ status: "published" })
    .select("_id subjectSlug sourceCategory applicableTracks examPattern bookSource")
    .lean();

  const pickBy = (fn: (q: (typeof allDocs)[number]) => boolean, max = 30) =>
    allDocs.filter(fn).slice(0, max).map((q) => q._id);

  // Deterministic spread helper so disjoint picks also sample across diverse sources/sections
  const usedInCombined = new Set<string>();
  const spreadOrder = <T extends { _id: { toString(): string }; bookSource?: { section?: string } }>(
    list: T[]
  ): T[] => {
    const bySection = new Map<string, T[]>();
    for (const item of list) {
      const sec = item.bookSource?.section || "_default";
      if (!bySection.has(sec)) bySection.set(sec, []);
      bySection.get(sec)!.push(item);
    }
    const buckets = Array.from(bySection.values());
    const out: T[] = [];
    let i = 0;
    while (true) {
      let added = false;
      for (const b of buckets) {
        if (i < b.length) {
          out.push(b[i]);
          added = true;
        }
      }
      if (!added) break;
      i++;
    }
    return out;
  };

  const pickUnique = (fn: (q: (typeof allDocs)[number]) => boolean, max = 30) => {
    const matching = spreadOrder(allDocs.filter(fn));
    const fresh = matching.filter((q) => !usedInCombined.has(q._id.toString()));
    const picked = fresh.slice(0, max);
    // Only fall back to already-used items if the entire subject pool is exhausted
    if (picked.length < max) {
      const pickedSet = new Set(picked.map((p) => p._id.toString()));
      for (const q of matching) {
        if (picked.length >= max) break;
        const idStr = q._id.toString();
        if (!pickedSet.has(idStr)) {
          picked.push(q);
          pickedSet.add(idStr);
        }
      }
    }
    for (const p of picked) usedInCombined.add(p._id.toString());
    return picked.map((q) => q._id);
  };

  const presetTests = [
    {
      slug: "computer-fundamentals-chapter-test",
      title: "Computer Fundamentals & Hardware — Chapter Model Test",
      titleBn: "কম্পিউটার ফান্ডামেন্টালস ও হার্ডওয়্যার — অধ্যায়ভিত্তিক মডেল টেস্ট",
      description:
        "Previous Year, Hardware Architecture (DMA, Cache, RISC/CISC, NVMe, BIOS/POST), and Chapter Practice MCQs for IT & Computer Operator exams.",
      trackSlug: "technical-ict-8-10" as const,
      examPattern: "bank" as const,
      examType: "chapter_model_test" as const,
      durationMinutes: 25,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [
        {
          title: "Computer Fundamentals & Hardware",
          subjectSlug: "computer-fundamentals",
          questionIds: pickBy(
            (q) =>
              q.subjectSlug === "computer-fundamentals" &&
              q.sourceCategory !== "custom",
            32
          ),
        },
      ],
    },
    {
      slug: "programming-cpp-oop-chapter-test",
      title: "Computer Programming (C/C++ & OOP) — Chapter Model Test",
      titleBn: "কম্পিউটার প্রোগ্রামিং (সি/সি++ ও ওওপি) — অধ্যায়ভিত্তিক মডেল টেস্ট",
      description:
        "40 Bank, BPSC & BUET output-tracing C/C++ programs covering pointers, malloc/calloc, unions, static storage, macros, virtual destructors & OOP.",
      trackSlug: "technical-ict-8-10" as const,
      examPattern: "buet" as const,
      examType: "chapter_model_test" as const,
      durationMinutes: 35,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [
        {
          title: "C/C++ Structured & OOP Programming",
          subjectSlug: "programming-oop",
          questionIds: pickBy(
            (q) => q.subjectSlug === "programming-oop",
            45
          ),
        },
      ],
    },
    {
      slug: "programming-java-chapter-test",
      title: "Programming in Java — Chapter Model Test",
      titleBn: "জাভা প্রোগ্রামিং — অধ্যায়ভিত্তিক মডেল টেস্ট",
      description:
        "55+ Java code-tracing & conceptual MCQs covering JVM/Metaspace, String Pool, Collections (HashMap/TreeMap/Fail-Fast), Exceptions, Multithreading & Java 8 Streams.",
      trackSlug: "technical-ict-8-10" as const,
      examPattern: "bank" as const,
      examType: "chapter_model_test" as const,
      durationMinutes: 45,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [
        {
          title: "Programming in Java (Core, Collections, JVM & Concurrency)",
          subjectSlug: "programming-java",
          questionIds: pickBy(
            (q) => q.subjectSlug === "programming-java",
            60
          ),
        },
      ],
    },
    {
      slug: "dsa-algorithms-chapter-test",
      title: "Data Structures & Algorithms — Chapter Model Test",
      titleBn: "ডেটা স্ট্রাকচার ও অ্যালগরিদম — অধ্যায়ভিত্তিক মডেল টেস্ট",
      description:
        "60+ Bank, BPSC & BUET MCQs covering Asymptotic & Master Theorem analysis, Linked Lists, Stack/Queue, AVL/BST/Heap, Graphs (Dijkstra/Bellman-Ford/MST/Topo), Sorting, Expression Parsing, DP & KMP.",
      trackSlug: "technical-ict-8-10" as const,
      examPattern: "buet" as const,
      examType: "chapter_model_test" as const,
      durationMinutes: 45,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [
        {
          title: "Data Structures & Algorithms (Complexity, Trees, Graphs, Sorting & DP)",
          subjectSlug: "dsa",
          questionIds: pickBy(
            (q) => q.subjectSlug === "dsa",
            65
          ),
        },
      ],
    },
    {
      slug: "dbms-sql-chapter-test",
      title: "Database Management System & SQL — Chapter Model Test",
      titleBn: "ডাটাবেস ম্যানেজমেন্ট ও এসকিউএল — অধ্যায়ভিত্তিক মডেল টেস্ট",
      description:
        "70 Bank, BPSC & BUET MCQs covering ER Mapping, Keys, 1NF–5NF/BCNF, Relational Algebra, ACID & Isolation Levels, Strict 2PL, WAL, B+ Tree Indexing, Window Functions, NULL Traps & SQL Tracing.",
      trackSlug: "technical-ict-8-10" as const,
      examPattern: "bank" as const,
      examType: "chapter_model_test" as const,
      durationMinutes: 50,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [
        {
          title: "DBMS Theory, Normalization, Transactions & SQL Queries",
          subjectSlug: "dbms-sql",
          questionIds: pickBy(
            (q) => q.subjectSlug === "dbms-sql",
            75
          ),
        },
      ],
    },
    {
      slug: "operating-system-linux-chapter-test",
      title: "Operating System & Basic Linux — Chapter Model Test",
      titleBn: "অপারেটিং সিস্টেম ও বেসিক লিনাক্স — অধ্যায়ভিত্তিক মডেল টেস্ট",
      description:
        "60+ Bank, BPSC & BUET MCQs covering Kernels, Scheduling, Banker's Deadlock, Virtual Memory/TLB/LRU, RAID, fork(), Inodes, umask, Permissions, cron, vi & Linux Administration.",
      trackSlug: "technical-ict-8-10" as const,
      examPattern: "buet" as const,
      examType: "chapter_model_test" as const,
      durationMinutes: 45,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [
        {
          title: "Operating System Core & Basic Linux CLI",
          subjectSlug: "operating-system",
          questionIds: pickBy(
            (q) => q.subjectSlug === "operating-system",
            65
          ),
        },
      ],
    },
    {
      slug: "digital-logic-chapter-test",
      title: "Digital Logic Design & Number Systems — Chapter Model Test",
      titleBn: "ডিজিটাল লজিক ও সংখ্যা পদ্ধতি — অধ্যায়ভিত্তিক মডেল টেস্ট",
      description:
        "45+ Bank, BPSC & BUET MCQs covering Base Conversions, 2's Complement, Gray/BCD, IEEE-754, Universal Gates, K-Maps, Adders, MUX/Decoders, SR/JK/D/T Flip-Flops, Counters & FSMs.",
      trackSlug: "technical-ict-8-10" as const,
      examPattern: "buet" as const,
      examType: "chapter_model_test" as const,
      durationMinutes: 35,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [
        {
          title: "Number Systems, Boolean Logic, Flip-Flops & Counters",
          subjectSlug: "digital-logic",
          questionIds: pickBy(
            (q) => q.subjectSlug === "digital-logic",
            50
          ),
        },
      ],
    },
    {
      slug: "data-communication-chapter-test",
      title: "Data Communication — Chapter Model Test",
      titleBn: "ডেটা কমিউনিকেশন — অধ্যায়ভিত্তিক মডেল টেস্ট",
      description:
        "23 verified MCQs covering Transmission Modes, Guided/Wireless Media, Optical Fiber, Nyquist/Shannon Capacity, Manchester Encoding, Multiplexing (WDM/TDM/FDM), CRC, HDLC & ARQ.",
      trackSlug: "technical-ict-8-10" as const,
      examPattern: "bank" as const,
      examType: "chapter_model_test" as const,
      durationMinutes: 20,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [
        {
          title: "Data Communication, Media, Modulation & Error Control",
          subjectSlug: "data-communication",
          questionIds: pickBy(
            (q) => q.subjectSlug === "data-communication",
            30
          ),
        },
      ],
    },
    {
      slug: "computer-networking-chapter-test",
      title: "Computer Networking & IP Subnetting — Chapter Model Test",
      titleBn: "কম্পিউটার নেটওয়ার্কিং ও আইপি সাবনেটিং — অধ্যায়ভিত্তিক মডেল টেস্ট",
      description:
        "48+ BUET, BPSC & Bank IT MCQs covering OSI/TCP-IP, CIDR/VLSM Subnetting, Route Summarization, TCP Handshake & Congestion Control, OSPF/RIP/BGP, NAT/PAT, ACLs, DNS, HTTP/3 & VLAN/STP.",
      trackSlug: "technical-ict-8-10" as const,
      examPattern: "buet" as const,
      examType: "chapter_model_test" as const,
      durationMinutes: 40,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [
        {
          title: "OSI/TCP-IP, Subnetting, Routing & Network Protocols",
          subjectSlug: "computer-networking",
          questionIds: pickBy(
            (q) => q.subjectSlug === "computer-networking",
            55
          ),
        },
      ],
    },
    {
      slug: "software-engineering-chapter-test",
      title: "Software Engineering & Architecture — Chapter Model Test",
      titleBn: "সফটওয়্যার ইঞ্জিনিয়ারিং ও আর্কিটেকচার — অধ্যায়ভিত্তিক মডেল টেস্ট",
      description:
        "35+ Bank, BPSC & BUET MCQs covering SDLC (Waterfall, Spiral, Agile/Scrum), Cohesion & Coupling, SRS, Testing (Black/White-box, Cyclomatic Complexity), Maintenance, SOLID, Design Patterns & Microservices.",
      trackSlug: "technical-ict-8-10" as const,
      examPattern: "bank" as const,
      examType: "chapter_model_test" as const,
      durationMinutes: 30,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [
        {
          title: "Software Engineering, Architecture, Testing & Design Patterns",
          subjectSlug: "software-engineering",
          questionIds: pickBy(
            (q) => q.subjectSlug === "software-engineering",
            40
          ),
        },
      ],
    },
    {
      slug: "computer-architecture-chapter-test",
      title: "Computer Architecture & 8086 Microprocessor — Chapter Model Test",
      titleBn: "কম্পিউটার আর্কিটেকচার ও ৮০৮৬ মাইক্রোপ্রসেসর — অধ্যায়ভিত্তিক মডেল টেস্ট",
      description:
        "34+ BUET, BPSC & Bank IT MCQs covering Instruction Cycles, Addressing Modes, RISC/CISC, Pipelining & Hazards, Cache Mapping/Write Policies, Amdahl's Law, Flynn's Taxonomy, 8086 Segmentation/Flags & 8237 DMA.",
      trackSlug: "technical-ict-8-10" as const,
      examPattern: "buet" as const,
      examType: "chapter_model_test" as const,
      durationMinutes: 30,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [
        {
          title: "Computer Architecture, Pipelining, Cache & 8086 Microprocessor",
          subjectSlug: "computer-architecture",
          questionIds: pickBy(
            (q) => q.subjectSlug === "computer-architecture",
            40
          ),
        },
      ],
    },
    {
      slug: "ai-cloud-iot-chapter-test",
      title: "Artificial Intelligence, Cloud & IoT — Chapter Model Test",
      titleBn: "কৃত্রিম বুদ্ধিমত্তা, ক্লাউড ও আইওটি — অধ্যায়ভিত্তিক মডেল টেস্ট",
      description:
        "28+ Bank, BPSC & BUET MCQs covering AI Search (Minimax, Alpha-Beta, A*), Expert Systems, CNNs, ML Metrics & Overfitting, Transformers/RAG, IaaS/PaaS/SaaS, Docker/Kubernetes & MQTT/Edge IoT.",
      trackSlug: "technical-ict-8-10" as const,
      examPattern: "bank" as const,
      examType: "chapter_model_test" as const,
      durationMinutes: 25,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [
        {
          title: "AI, Machine Learning, Cloud Computing & IoT",
          subjectSlug: "ai-cloud-iot",
          questionIds: pickBy(
            (q) => q.subjectSlug === "ai-cloud-iot",
            35
          ),
        },
      ],
    },
    {
      slug: "discrete-automata-compiler-chapter-test",
      title: "Discrete Math, Automata & Compiler Design — Chapter Model Test",
      titleBn: "ডিসক্রিট ম্যাথ, অটোমাটা ও কম্পাইলার ডিজাইন — অধ্যায়ভিত্তিক মডেল টেস্ট",
      description:
        "34+ BUET & BPSC IT MCQs covering Relations/Posets, Graph Theory (Euler/Planar/Bridges), Chomsky Hierarchy, NFA/DFA/PDA/TM, Decidability, 6 Compiler Phases, LL/LR Parsing, Optimization & Numerical Methods.",
      trackSlug: "technical-ict-8-10" as const,
      examPattern: "buet" as const,
      examType: "chapter_model_test" as const,
      durationMinutes: 35,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [
        {
          title: "Discrete Math, Automata Theory, Compiler Design & Numerical Analysis",
          subjectSlug: "discrete-automata-compiler",
          questionIds: pickBy(
            (q) => q.subjectSlug === "discrete-automata-compiler",
            45
          ),
        },
      ],
    },
    {
      slug: "web-technology-chapter-test",
      title: "Web Technology, HTTP/3, REST & Auth — Chapter Model Test",
      titleBn: "ওয়েব টেকনোলজি, HTTP/3, REST ও অথেনটিকেশন — অধ্যায়ভিত্তিক মডেল টেস্ট",
      description:
        "28 high-yield MCQs covering Client-Server, Reverse Proxy, L4/L7 Load Balancers, HTTP/2 & HTTP/3 (QUIC), Status Codes, Standard Ports, DNS, HTML5/CSS3/JS/PHP, WebSockets, CORS, OAuth 2.0/OIDC & JWT.",
      trackSlug: "technical-ict-8-10" as const,
      examPattern: "bank" as const,
      examType: "chapter_model_test" as const,
      durationMinutes: 25,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [
        {
          title: "Web Technology, Protocols, Frontend/Backend & Identity",
          subjectSlug: "web-technology",
          questionIds: pickBy((q) => q.subjectSlug === "web-technology", 35),
        },
      ],
    },
    {
      slug: "cyber-security-owasp-chapter-test",
      title: "Cyber Security & OWASP Top 10:2025 — Chapter Model Test",
      titleBn: "সাইবার সিকিউরিটি ও OWASP Top 10:2025 — অধ্যায়ভিত্তিক মডেল টেস্ট",
      description:
        "29 Bank & BUET/MIST MCQs covering OWASP Top 10:2025, HTTP Security Headers (CSP/HSTS), SAST/DAST/SCA, SQLi/XSS/CSRF/SSRF, Hashing vs Encryption, Digital Signatures, Zero-Day, VPN, WAF, IDS/IPS & Zero Trust.",
      trackSlug: "technical-ict-8-10" as const,
      examPattern: "bank" as const,
      examType: "chapter_model_test" as const,
      durationMinutes: 25,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [
        {
          title: "Cyber Security, OWASP Top 10:2025 & Network Defense",
          subjectSlug: "cyber-security",
          questionIds: pickBy((q) => q.subjectSlug === "cyber-security", 35),
        },
      ],
    },
    {
      slug: "fintech-payment-systems-cbdc-test",
      title: "FinTech, Bangladesh Payment Systems & CBDC — Chapter Model Test",
      titleBn: "ফিনটেক, বাংলাদেশ পেমেন্ট সিস্টেম ও CBDC — অধ্যায়ভিত্তিক মডেল টেস্ট",
      description:
        "25+ targeted MCQs covering BD-RTGS, BEFTN, NPSB, BACPS/BACH, Bangla QR, IDTP, IIPS, SWIFT/ISO 20022, UPI/PIX, Retail vs Wholesale CBDC, AML/CFT (STR/CTR), Open Banking, RegTech/SupTech & PSP/PSO.",
      trackSlug: "general-9-11" as const,
      examPattern: "bank" as const,
      examType: "chapter_model_test" as const,
      durationMinutes: 20,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [
        {
          title: "FinTech, Payment Infrastructure, Banking & CBDC",
          subjectSlug: "banking-finance",
          questionIds: pickBy((q) => q.subjectSlug === "banking-finance", 30),
        },
      ],
    },
    {
      slug: "bangladesh-bank-ad-ict-prelim-01",
      title: "Bangladesh Bank AD (ICT) — Full Preliminary Simulation #01",
      titleBn: "বাংলাদেশ ব্যাংক সহকারী পরিচালক (আইসিটি) — পূর্ণাঙ্গ প্রিলিমিনারি মডেল টেস্ট ০১",
      description:
        "Modeled on Bangladesh Bank AD (ICT) Preliminary split: Core ICT (Web, OWASP 2025, Data Center/Cloud, DBMS, Networks, OS) + FinTech/BD Payments/CBDC + General Knowledge & Math/IQ.",
      trackSlug: "technical-ict-8-10" as const,
      examPattern: "bank" as const,
      examType: "preset_model_test" as const,
      durationMinutes: 45,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [
        {
          title: "ICT Core: Web, OWASP 2025, Data Center, Networks & DBMS",
          subjectSlug: "web-technology",
          questionIds: [
            ...pickUnique((q) => q.subjectSlug === "web-technology", 8),
            ...pickUnique((q) => q.subjectSlug === "cyber-security", 8),
            ...pickUnique((q) => q.subjectSlug === "ai-cloud-iot", 8),
            ...pickUnique((q) => q.subjectSlug === "computer-networking", 6),
            ...pickUnique((q) => q.subjectSlug === "dbms-sql", 5),
          ],
        },
        {
          title: "FinTech, BD Payment Systems, CBDC & Banking GK",
          subjectSlug: "banking-finance",
          questionIds: [
            ...pickUnique((q) => q.subjectSlug === "banking-finance", 7),
            ...pickUnique((q) => q.subjectSlug === "bangladesh-affairs", 3),
          ],
        },
        {
          title: "Quantitative Math & Analytical IQ",
          subjectSlug: "general-math",
          questionIds: [
            ...pickUnique((q) => q.subjectSlug === "general-math", 3),
            ...pickUnique((q) => q.subjectSlug === "mental-ability", 2),
          ],
        },
      ],
    },
    {
      slug: "mist-bhtpa-power-sector-ict-01",
      title: "MIST / BHTPA & Power Sector ICT — Combined Pattern Test #01",
      titleBn: "MIST / BHTPA ও পাওয়ার সেক্টর (আইসিটি) — সমন্বিত মডেল টেস্ট ০১",
      description:
        "Balanced MIST/BUET Recruitment Simulation: Technical CSE (Subnetting, Data Comm, OOP, DLD, DSA, Cyber Security) + Non-Tech (Bangla, English, Math, Mental Ability, Bangladesh/ICT GK & Science).",
      trackSlug: "technical-ict-8-10" as const,
      examPattern: "buet" as const,
      examType: "preset_model_test" as const,
      durationMinutes: 45,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [
        {
          title: "Technical CSE (Subnetting, Data Comm, DLD, DSA, Web & Security)",
          subjectSlug: "computer-networking",
          questionIds: [
            ...pickUnique(
              (q) => q.subjectSlug === "computer-networking" && q.sourceCategory === "previous_year",
              6
            ),
            ...pickUnique(
              (q) => q.subjectSlug === "data-communication" && q.sourceCategory === "previous_year",
              4
            ),
            ...pickUnique(
              (q) => q.subjectSlug === "cyber-security" && q.sourceCategory === "previous_year",
              4
            ),
            ...pickUnique(
              (q) => q.subjectSlug === "digital-logic" && q.sourceCategory === "previous_year",
              4
            ),
            ...pickUnique(
              (q) => q.subjectSlug === "dsa" && q.sourceCategory === "previous_year",
              4
            ),
            ...pickUnique(
              (q) => q.subjectSlug === "programming-oop" && q.sourceCategory === "previous_year",
              3
            ),
          ],
        },
        {
          title: "Non-Tech: Bangla, English, Math, Analytical, ICT GK & Science",
          subjectSlug: "bangla",
          questionIds: [
            ...pickUnique((q) => q.subjectSlug === "bangla", 6),
            ...pickUnique((q) => q.subjectSlug === "english", 6),
            ...pickUnique((q) => q.subjectSlug === "general-math", 5),
            ...pickUnique((q) => q.subjectSlug === "mental-ability", 3),
            ...pickUnique((q) => q.subjectSlug === "bangladesh-affairs", 3),
            ...pickUnique((q) => q.subjectSlug === "general-science", 2),
          ],
        },
      ],
    },
    {
      slug: "49th-bcs-special-cse-971",
      title: "49th BCS (Special) CSE-971 — Past Exam Simulation (-0.50 Neg)",
      titleBn: "৪৯তম বিসিএস (বিশেষ) CSE-971 — পূর্ণাঙ্গ প্যাটার্ন টেস্ট (-০.৫০ নেগেটিভ)",
      description:
        "Authentic BPSC CSE-971 & ICT-281 simulation (Exam: 10 Oct 2025) with strict -0.50 negative marking across Networking, DLD, Architecture, DSA, Numerical Analysis, Compiler, OS, DBMS & AI/ML.",
      trackSlug: "technical-ict-8-10" as const,
      examPattern: "bcs_bpsc" as const,
      examType: "preset_model_test" as const,
      durationMinutes: 40,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.5,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [
        {
          title: "49th BCS (Special) CSE-971 & BPSC Pattern MCQs",
          subjectSlug: "dsa",
          questionIds: pickBy(
            (q) =>
              q.examPattern === "bcs_bpsc" &&
              [
                "computer-networking",
                "data-communication",
                "web-technology",
                "computer-architecture",
                "digital-logic",
                "dsa",
                "discrete-automata-compiler",
                "programming-oop",
                "operating-system",
                "dbms-sql",
                "ai-cloud-iot",
                "software-engineering",
              ].includes(q.subjectSlug),
            45
          ),
        },
      ],
    },
    {
      slug: "bcs-prelim-ict-50th-to-40th",
      title: "BCS Preliminary ICT (50th–40th BCS) — Past Paper Drill (-0.50 Neg)",
      titleBn: "বিসিএস প্রিলিমিনারি আইসিটি (৫০তম–৪০তম বিসিএস) — বিগত প্রশ্ন ড্রিল",
      description:
        "Verified BCS Preliminary Computer & ICT MCQs from 50th BCS (2026), 47th (2025), 45th, 44th, 43rd, 41st & 40th BCS with strict -0.50 BPSC negative marking.",
      trackSlug: "general-9-11" as const,
      examPattern: "bcs_bpsc" as const,
      examType: "preset_model_test" as const,
      durationMinutes: 25,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.5,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [
        {
          title: "50th–40th BCS Preliminary ICT & Computer",
          subjectSlug: "computer-fundamentals",
          questionIds: pickBy(
            (q) =>
              q.examPattern === "bcs_bpsc" &&
              q.sourceCategory === "previous_year" &&
              q.applicableTracks.includes("general-9-11"),
            30
          ),
        },
      ],
    },
    {
      slug: "buet-power-sector-ap-ae-02",
      title: "BUET Pattern (BCIC AP, BPDB, PGCB, DESCO) — Technical Drill #02",
      titleBn: "বুয়েট প্যাটার্ন (BCIC AP, BPDB, PGCB, DESCO) — টেকনিক্যাল ড্রিল ০২",
      description:
        "Focused BUET-conducted Power Sector & Autonomous ICT exam simulation featuring C/C++ traps, CIDR/Supernetting, Flip-Flops, Counters, Circuits, DSA & Non-Tech highlights.",
      trackSlug: "technical-ict-8-10" as const,
      examPattern: "buet" as const,
      examType: "preset_model_test" as const,
      durationMinutes: 35,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [
        {
          title: "BUET Technical CSE (C/C++, Networking, DLD, Arch & DSA)",
          subjectSlug: "programming-oop",
          questionIds: pickUnique(
            (q) =>
              q.examPattern === "buet" &&
              [
                "programming-oop",
                "computer-networking",
                "digital-logic",
                "computer-architecture",
                "dsa",
              ].includes(q.subjectSlug),
            28
          ),
        },
        {
          title: "BUET Non-Tech Highlights (English, Math & BD Affairs)",
          subjectSlug: "english",
          questionIds: pickUnique(
            (q) =>
              q.examPattern === "buet" &&
              ["english", "general-math", "bangladesh-affairs"].includes(q.subjectSlug),
            8
          ),
        },
      ],
    },
    {
      slug: "national-it-mock-marathon-01",
      title: "Full Technical IT & CSE Mock Marathon #01 (Sets 01–10)",
      titleBn: "পূর্ণাঙ্গ টেকনিক্যাল আইটি ও সিএসই মডেল টেস্ট ম্যারাথন ০১",
      description:
        "40 solved & verified high-difficulty mock questions across Digital Logic, 8085/8086, DSA, C/Java/Python traps, Automata, Compiler, OS, Networking, DBMS, SE, Security & AI.",
      trackSlug: "technical-ict-8-10" as const,
      examPattern: "buet" as const,
      examType: "preset_model_test" as const,
      durationMinutes: 40,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [
        {
          title: "Core CSE & IT Full Mock Marathon (40 Verified MCQs)",
          subjectSlug: "dsa",
          questionIds: pickBy((q) => q.sourceCategory === "chapter_model_test", 40),
        },
      ],
    },
    {
      slug: "bank-non-dept-general-02",
      title: "Bank & Grade 9–11 Non-Departmental — Full Drill #02 (2024–2025)",
      titleBn: "ব্যাংক ও ৯ম–১১তম গ্রেড নন-ডিপার্টমেন্টাল (বাংলা, ইংরেজি, গণিত, জিকে) — ড্রিল ০২",
      description:
        "50 verified 2024–2025 Combined Bank SO, Janata Bank PLC, IBB PLC & DBBL PLC Non-Departmental MCQs across Bangla, English, General Knowledge, Science & Math.",
      trackSlug: "general-9-11" as const,
      examPattern: "bank" as const,
      examType: "preset_model_test" as const,
      durationMinutes: 40,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [
        {
          title: "Bangla & English (26 MCQs)",
          subjectSlug: "bangla",
          questionIds: [
            ...pickUnique(
              (q) => q.examPattern === "bank" && q.subjectSlug === "bangla",
              14
            ),
            ...pickUnique(
              (q) => q.examPattern === "bank" && q.subjectSlug === "english",
              12
            ),
          ],
        },
        {
          title: "GK, International, Science & Mathematics (24 MCQs)",
          subjectSlug: "general-math",
          questionIds: [
            ...pickUnique(
              (q) =>
                q.examPattern === "bank" &&
                ["bangladesh-affairs", "international-affairs", "general-science"].includes(
                  q.subjectSlug
                ),
              14
            ),
            ...pickUnique(
              (q) => q.examPattern === "bank" && q.subjectSlug === "general-math",
              10
            ),
          ],
        },
      ],
    },
    {
      slug: "top-50-bangla-model-test",
      title: "Top 50 Bangla (Grammar & Literature) — Chapter Model Test",
      titleBn: "শীর্ষ ৫০ বাংলা (ব্যাকরণ ও সাহিত্য) — অধ্যায়ভিত্তিক মডেল টেস্ট",
      description: "High-yield Bangla grammar, spelling, sandhi, samas, karok, idioms, and classic literature MCQs.",
      trackSlug: "general-9-11" as const,
      examPattern: "general_9_11" as const,
      examType: "chapter_model_test" as const,
      durationMinutes: 35,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [{ title: "Bangla Grammar & Literature", subjectSlug: "bangla", questionIds: pickBy((q) => q.bookSource?.section === "Top 50 Bangla", 50) }],
    },
    {
      slug: "top-50-bangladesh-affairs-test",
      title: "Top 50 Bangladesh Affairs (2025–2026 & Core) — Chapter Model Test",
      titleBn: "শীর্ষ ৫০ বাংলাদেশ বিষয়াবলি (সাম্প্রতিক ও মৌলিক) — মডেল টেস্ট",
      description: "Latest 2025–2026 Bangladesh affairs, Constitution, Liberation War, Mega Projects, Geography & Heritage.",
      trackSlug: "general-9-11" as const,
      examPattern: "general_9_11" as const,
      examType: "chapter_model_test" as const,
      durationMinutes: 35,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [{ title: "Bangladesh Affairs", subjectSlug: "bangladesh-affairs", questionIds: pickBy((q) => q.bookSource?.section === "Top 50 Bangladesh Affairs", 50) }],
    },
    {
      slug: "top-50-international-affairs-test",
      title: "Top 50 International Affairs (2025–2026 & Core) — Chapter Model Test",
      titleBn: "শীর্ষ ৫০ আন্তর্জাতিক বিষয়াবলি (সাম্প্রতিক ও মৌলিক) — মডেল টেস্ট",
      description: "Nobel prizes, global summits (COP30/31, BRICS, G20), ASEAN/UN, straits, capitals, currencies & boundary lines.",
      trackSlug: "general-9-11" as const,
      examPattern: "general_9_11" as const,
      examType: "chapter_model_test" as const,
      durationMinutes: 35,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [{ title: "International Affairs", subjectSlug: "international-affairs", questionIds: pickBy((q) => q.bookSource?.section === "Top 50 International Affairs", 50) }],
    },
    {
      slug: "top-50-general-math-test",
      title: "Top 50 General Mathematics — Chapter Model Test",
      titleBn: "শীর্ষ ৫০ সাধারণ গণিত — অধ্যায়ভিত্তিক মডেল টেস্ট",
      description: "Percentage, profit-loss, interest, ratio, averages, work/pipes, trains, algebra, logs, sets, probability & geometry.",
      trackSlug: "general-9-11" as const,
      examPattern: "general_9_11" as const,
      examType: "chapter_model_test" as const,
      durationMinutes: 45,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [{ title: "General Mathematics", subjectSlug: "general-math", questionIds: pickBy((q) => q.bookSource?.section === "Top 50 Mathematics", 50) }],
    },
    {
      slug: "top-50-english-test",
      title: "Top 50 English (Grammar, Vocab, Idioms & Voice) — Chapter Model Test",
      titleBn: "শীর্ষ ৫০ ইংরেজি (ব্যাকরণ, ভোকাবুলারি ও ইডিয়মস) — মডেল টেস্ট",
      description: "Prepositions, subject-verb agreement, conditionals, spelling, synonyms/antonyms, idioms, voice, narration & one-word substitution.",
      trackSlug: "general-9-11" as const,
      examPattern: "general_9_11" as const,
      examType: "chapter_model_test" as const,
      durationMinutes: 35,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [{ title: "English Language & Grammar", subjectSlug: "english", questionIds: pickBy((q) => q.bookSource?.section === "Top 50 English", 50) }],
    },
    {
      slug: "top-50-gk-basic-it-science-test",
      title: "Top 50 Everyday Science & Basic IT — Chapter Model Test",
      titleBn: "শীর্ষ ৫০ দৈনন্দিন বিজ্ঞান ও বেসিক আইটি — মডেল টেস্ট",
      description: "SI units, instruments, chemistry, biology, astronomy, and essential Basic IT concepts shared across all govt job tracks.",
      trackSlug: "general-9-11" as const,
      examPattern: "general_9_11" as const,
      examType: "chapter_model_test" as const,
      durationMinutes: 30,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [
        {
          title: "Everyday Science & Basic IT",
          subjectSlug: "general-science",
          questionIds: pickBy((q) => q.bookSource?.section === "Top 50 GK & Basic IT", 50),
        },
      ],
    },
    {
      slug: "unique-50-bangla-set2",
      title: "Top 50 Unique Bangla — Practice Set #02",
      titleBn: "শীর্ষ ৫০ বাংলা (সেট ০২) — ব্যাকরণ ও সাহিত্য",
      description: "50 unique Bangla grammar, spelling, sandhi, samas, karok, idioms, and classic literature MCQs.",
      trackSlug: "general-9-11" as const,
      examPattern: "general_9_11" as const,
      examType: "chapter_model_test" as const,
      durationMinutes: 35,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [{ title: "Bangla Grammar & Literature (Set 2)", subjectSlug: "bangla", questionIds: pickBy((q) => q.bookSource?.section === "Unique 50 Bangla", 50) }],
    },
    {
      slug: "unique-50-bd-affairs-set2",
      title: "Top 50 Unique Bangladesh Affairs (FY 2026–27 & Core) — Set #02",
      titleBn: "শীর্ষ ৫০ বাংলাদেশ বিষয়াবলি (বাজেট ২০২৬–২৭ ও মৌলিক) — সেট ০২",
      description: "FY 2026–27 budget, 13th Parliament, Rooppur grid sync, Jamuna Railway Bridge, Constitution, Liberation War & Geography.",
      trackSlug: "general-9-11" as const,
      examPattern: "general_9_11" as const,
      examType: "chapter_model_test" as const,
      durationMinutes: 35,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [{ title: "Bangladesh Affairs (Set 2)", subjectSlug: "bangladesh-affairs", questionIds: pickBy((q) => q.bookSource?.section === "Unique 50 Bangladesh Affairs", 50) }],
    },
    {
      slug: "unique-50-intl-affairs-set2",
      title: "Top 50 Unique International Affairs (2026 & Core) — Set #02",
      titleBn: "শীর্ষ ৫০ আন্তর্জাতিক বিষয়াবলি (২০২৬ ও মৌলিক) — সেট ০২",
      description: "2026 Nobel/Ballon d'Or/Winter Olympics/World Cup, COP31/32, BRICS 2027, UN HQ, straits, capitals & treaties.",
      trackSlug: "general-9-11" as const,
      examPattern: "general_9_11" as const,
      examType: "chapter_model_test" as const,
      durationMinutes: 35,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [{ title: "International Affairs (Set 2)", subjectSlug: "international-affairs", questionIds: pickBy((q) => q.bookSource?.section === "Unique 50 International Affairs", 50) }],
    },
    {
      slug: "unique-50-math-set2",
      title: "Top 50 Unique Mathematics — Practice Set #02",
      titleBn: "শীর্ষ ৫০ সাধারণ গণিত — সেট ০২",
      description: "50 unique math MCQs covering percentages, interest, ratios, trains, work, algebra, logs, combinatorics, probability & geometry.",
      trackSlug: "general-9-11" as const,
      examPattern: "general_9_11" as const,
      examType: "chapter_model_test" as const,
      durationMinutes: 45,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [{ title: "General Mathematics (Set 2)", subjectSlug: "general-math", questionIds: pickBy((q) => q.bookSource?.section === "Unique 50 Mathematics", 50) }],
    },
    {
      slug: "unique-50-english-set2",
      title: "Top 50 Unique English — Practice Set #02",
      titleBn: "শীর্ষ ৫০ ইংরেজি — সেট ০২",
      description: "50 unique English MCQs on prepositions, SVA, tenses, spelling, synonyms/antonyms, idioms, voice, narration & analogies.",
      trackSlug: "general-9-11" as const,
      examPattern: "general_9_11" as const,
      examType: "chapter_model_test" as const,
      durationMinutes: 35,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [{ title: "English Language & Grammar (Set 2)", subjectSlug: "english", questionIds: pickBy((q) => q.bookSource?.section === "Unique 50 English", 50) }],
    },
    {
      slug: "unique-50-gk-basic-it-set2",
      title: "Top 50 Unique GK, Science & Basic IT — Set #02",
      titleBn: "শীর্ষ ৫০ জিকে, বিজ্ঞান ও বেসিক আইটি — সেট ০২",
      description: "50 unique MCQs spanning HTTP/HTTPS/SMTP/DHCP/IPv4/IPv6, MS Office, ASCII, logic gates, SI units, chemistry, biology & astronomy.",
      trackSlug: "general-9-11" as const,
      examPattern: "general_9_11" as const,
      examType: "chapter_model_test" as const,
      durationMinutes: 30,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [{ title: "GK, Everyday Science & Basic IT (Set 2)", subjectSlug: "general-science", questionIds: pickBy((q) => q.bookSource?.section === "Unique 50 GK & Basic IT", 50) }],
    },
    {
      slug: "bhtpa-agency-facts-drill",
      title: "BHTPA Special — Act, Parks, OSS & 2026 Circular Drill",
      titleBn: "BHTPA স্পেশাল — আইন, পার্ক, OSS ও ২০২৬ সার্কুলার ড্রিল",
      description:
        "12 essential MCQs covering BHTPA Act 2010, 2026 independent status, MD Md. Masud Alam, Kaliakoir/Sylhet/Jashore/Chattogram parks, DEIEDP, 148 OSS services, fiscal incentives & August 2026 circular.",
      trackSlug: "technical-ict-8-10" as const,
      examPattern: "others" as const,
      examType: "chapter_model_test" as const,
      durationMinutes: 10,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [
        {
          title: "BHTPA Institutional, Legal & Circular Knowledge",
          subjectSlug: "bangladesh-affairs",
          questionIds: pickBy((q) => q.bookSource?.section === "BHTPA Agency & OSS", 15),
        },
      ],
    },
    {
      slug: "bhtpa-ap-full-mock-2027",
      title: "BHTPA Assistant Programmer (Gr-9) — Full Mock (02 Jan 2027 Target)",
      titleBn: "BHTPA সহকারী প্রোগ্রামার (গ্রেড-৯) — পূর্ণাঙ্গ মডেল টেস্ট (০২ জানুয়ারি ২০২৭)",
      description:
        "Dedicated 50-MCQ simulation for BHTPA Assistant Programmer (8 posts, 2019 Computer Personnel Rules): 12 BHTPA Agency/OSS + 16 BHTPA AP Technical + 10 Core CSE + 12 Bangla/English/Math.",
      trackSlug: "technical-ict-8-10" as const,
      examPattern: "others" as const,
      examType: "preset_model_test" as const,
      durationMinutes: 45,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [
        {
          title: "BHTPA Agency, Act, Parks, OSS & 2026 Circular (12 MCQs)",
          subjectSlug: "bangladesh-affairs",
          questionIds: pickUnique((q) => q.bookSource?.section === "BHTPA Agency & OSS", 12),
        },
        {
          title: "Assistant Programmer Technical CSE (26 MCQs)",
          subjectSlug: "dbms-sql",
          questionIds: [
            ...pickUnique((q) => q.bookSource?.section === "BHTPA AP Technical", 16),
            ...pickUnique(
              (q) =>
                q.examPattern === "buet" &&
                ["computer-networking", "programming-oop", "dbms-sql", "dsa", "operating-system"].includes(
                  q.subjectSlug
                ),
              10
            ),
          ],
        },
        {
          title: "Non-Tech Rapid Check: Bangla, English & Math (12 MCQs)",
          subjectSlug: "bangla",
          questionIds: [
            ...pickUnique((q) => q.subjectSlug === "bangla", 4),
            ...pickUnique((q) => q.subjectSlug === "english", 4),
            ...pickUnique((q) => q.subjectSlug === "general-math", 4),
          ],
        },
      ],
    },
    {
      slug: "assistant-programmer-prelim-01",
      title: "Assistant Programmer & Bank IT — Model Test #01",
      titleBn: "সহকারী প্রোগ্রামার ও ব্যাংক আইটি — মডেল টেস্ট ০১",
      description:
        "BPSC Non-Cadre (Grade 9) & Combined Bank IT style prelim: Core CSE (DBMS, DSA, OS, Networks, OOP, Digital Logic) + Fundamentals.",
      trackSlug: "technical-ict-8-10" as const,
      examPattern: "bcs_bpsc" as const,
      examType: "preset_model_test" as const,
      durationMinutes: 30,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [
        {
          title: "Core CSE (DBMS, DSA, OS, Networks, OOP)",
          subjectSlug: "dbms-sql",
          questionIds: pickUnique(
            (q) =>
              [
                "dbms-sql",
                "dsa",
                "operating-system",
                "computer-networking",
                "programming-oop",
                "digital-logic",
                "software-engineering",
                "cyber-security",
                "ai-cloud-iot",
              ].includes(q.subjectSlug),
            22
          ),
        },
        {
          title: "Computer Fundamentals & General/Math",
          subjectSlug: "computer-fundamentals",
          questionIds: [
            ...pickUnique((q) => q.subjectSlug === "computer-fundamentals", 4),
            ...pickUnique((q) => q.subjectSlug === "general-math", 2),
            ...pickUnique((q) => q.subjectSlug === "english", 2),
            ...pickUnique((q) => q.subjectSlug === "bangladesh-affairs", 2),
          ],
        },
      ],
    },
    {
      slug: "power-sector-buet-ict-01",
      title: "Power Sector AE (ICT) — BUET/MIST Pattern Drill #01",
      titleBn: "পাওয়ার সেক্টর অ্যাসিস্ট্যান্ট ইঞ্জিনিয়ার (আইসিটি) — বুয়েট প্যাটার্ন",
      description:
        "Targeted analytical CSE drill for RNPL, BPDB, PGCB, DESCO & EGCB Assistant Engineer (ICT/CSE) exams.",
      trackSlug: "technical-ict-8-10" as const,
      examPattern: "buet" as const,
      examType: "preset_model_test" as const,
      durationMinutes: 20,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [
        {
          title: "BUET/MIST Core Engineering MCQs",
          subjectSlug: "dsa",
          questionIds: pickUnique(
            (q) =>
              q.applicableTracks.includes("technical-ict-8-10") &&
              [
                "dbms-sql",
                "dsa",
                "operating-system",
                "computer-networking",
                "programming-oop",
                "cyber-security",
                "digital-logic",
              ].includes(q.subjectSlug),
            18
          ),
        },
      ],
    },
    {
      slug: "computer-operator-gr13-01",
      title: "Computer Operator & Typist (Gr 11–16) — Model Test #01",
      titleBn: "কম্পিউটার অপারেটর ও অফিস সহকারী কাম মুদ্রাক্ষরিক — মডেল টেস্ট ০১",
      description:
        "Aligned with CIID, Forest Dept, DSCC & 2019 Recruitment Rules: MS Office, Hardware, Bangla, English, Math & GK.",
      trackSlug: "computer-ops-11-16" as const,
      examPattern: "computer_operator" as const,
      examType: "preset_model_test" as const,
      durationMinutes: 30,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [
        {
          title: "MS Office, Typing Rules & Computer Basics",
          subjectSlug: "ms-office-ict",
          questionIds: pickUnique(
            (q) =>
              ["ms-office-ict", "acronyms-it", "computer-fundamentals"].includes(
                q.subjectSlug
              ) && q.applicableTracks.includes("computer-ops-11-16"),
            18
          ),
        },
        {
          title: "Bangla, English, Math & GK",
          subjectSlug: "bangla",
          questionIds: [
            ...pickUnique((q) => q.subjectSlug === "bangla" && q.applicableTracks.includes("computer-ops-11-16"), 3),
            ...pickUnique((q) => q.subjectSlug === "english" && q.applicableTracks.includes("computer-ops-11-16"), 3),
            ...pickUnique((q) => q.subjectSlug === "general-math" && q.applicableTracks.includes("computer-ops-11-16"), 3),
            ...pickUnique((q) => q.subjectSlug === "bangladesh-affairs" && q.applicableTracks.includes("computer-ops-11-16"), 3),
          ],
        },
      ],
    },
    {
      slug: "general-grade-9-11-01",
      title: "General-Line Officer (Strict Gr 9–11) — Model Test #01",
      titleBn: "সাধারণ লাইন (৯ম–১১তম গ্রেড নন-ক্যাডার, উপকর, অডিটর ও ব্যাংক) — মডেল টেস্ট ০১",
      description:
        "Strict Grade 9–11 general exam simulation (-0.50 BPSC negative marking): Bangla, English, Math, Mental Ability, Constitution/GK, Banking & ICT.",
      trackSlug: "general-9-11" as const,
      examPattern: "general_9_11" as const,
      examType: "preset_model_test" as const,
      durationMinutes: 30,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.5,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [
        {
          title: "Bangla & English",
          subjectSlug: "bangla",
          questionIds: [
            ...pickUnique((q) => q.subjectSlug === "bangla" && q.applicableTracks.includes("general-9-11"), 5),
            ...pickUnique((q) => q.subjectSlug === "english" && q.applicableTracks.includes("general-9-11"), 5),
          ],
        },
        {
          title: "Math, Mental Ability, GK, Banking & ICT",
          subjectSlug: "general-math",
          questionIds: [
            ...pickUnique((q) => q.subjectSlug === "general-math" && q.applicableTracks.includes("general-9-11"), 4),
            ...pickUnique((q) => q.subjectSlug === "mental-ability" && q.applicableTracks.includes("general-9-11"), 3),
            ...pickUnique((q) => q.subjectSlug === "bangladesh-affairs" && q.applicableTracks.includes("general-9-11"), 3),
            ...pickUnique((q) => q.subjectSlug === "international-affairs" && q.applicableTracks.includes("general-9-11"), 2),
            ...pickUnique((q) => q.subjectSlug === "general-science" && q.applicableTracks.includes("general-9-11"), 2),
            ...pickUnique((q) => q.subjectSlug === "banking-finance" && q.applicableTracks.includes("general-9-11"), 2),
          ],
        },
      ],
    },
    {
      slug: "fresh-rotation-general-9-11-02",
      title: "Fresh Bangla, English, Math, GK & IQ — Model Test #02 (Zero-Repeat)",
      titleBn: "নতুন বাংলা, ইংরেজি, গণিত, জিকে ও মানসিক দক্ষতা — মডেল টেস্ট ০২",
      description:
        "100 brand-new, non-repeating Grade 9–11 & Non-Tech IT questions covering Bangla, English, General Math, BD/Intl GK, Everyday Science & Analytical IQ.",
      trackSlug: "general-9-11" as const,
      examPattern: "general_9_11" as const,
      examType: "preset_model_test" as const,
      durationMinutes: 45,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [
        {
          title: "Bangla & English (20 MCQs)",
          subjectSlug: "bangla",
          questionIds: [
            ...pickUnique((q) => q.bookSource?.section === "Fresh Pack Bangla", 10),
            ...pickUnique((q) => q.bookSource?.section === "Fresh Pack English", 10),
          ],
        },
        {
          title: "General Math & Analytical IQ (20 MCQs)",
          subjectSlug: "general-math",
          questionIds: [
            ...pickUnique((q) => q.bookSource?.section === "Fresh Pack Math", 10),
            ...pickUnique((q) => q.bookSource?.section === "Fresh Pack IQ", 10),
          ],
        },
        {
          title: "Bangladesh Affairs, Intl GK & Science (10 MCQs)",
          subjectSlug: "bangladesh-affairs",
          questionIds: [
            ...pickUnique((q) => q.bookSource?.section === "Fresh Pack GK", 6),
            ...pickUnique((q) => q.bookSource?.section === "Fresh Pack Science", 4),
          ],
        },
      ],
    },
    {
      slug: "mental-ability-iq-chapter-test",
      title: "Mental Ability & Analytical IQ — Chapter Model Test",
      titleBn: "মানসিক দক্ষতা ও বিশ্লেষণমূলক যুক্তি — অধ্যায়ভিত্তিক মডেল টেস্ট",
      description:
        "20 verified IQ & analytical reasoning questions covering number series, letter coding, clock angles, directions, calendars, blood relations, ranking & syllogisms.",
      trackSlug: "general-9-11" as const,
      examPattern: "general_9_11" as const,
      examType: "chapter_model_test" as const,
      durationMinutes: 20,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [
        {
          title: "Mental Ability & Analytical Reasoning",
          subjectSlug: "mental-ability",
          questionIds: pickBy((q) => q.subjectSlug === "mental-ability", 25),
        },
      ],
    },
    {
      slug: "bpatc-agency-research-laws-drill",
      title: "BPATC Special — Profile, 2026 Cyber Laws & Research Methodology Drill",
      titleBn: "BPATC স্পেশাল — প্রতিষ্ঠান পরিচিতি, ২০২৬ সাইবার/উপাত্ত আইন ও গবেষণা পদ্ধতি ড্রিল",
      description:
        "18 targeted MCQs on BPATC Act 2018, Rector Md. Ashraful Islam, 6 MDS divisions, FTC/ACAD(850)/SSC(750)/PPMC, RPATCs, Circular Clause (খ) Research Methodology, CSA/PDPA/NDMA 2026, 9th Pay Scale & BPATC past Bangla/GK.",
      trackSlug: "technical-ict-8-10" as const,
      examPattern: "bcs_bpsc" as const,
      examType: "chapter_model_test" as const,
      durationMinutes: 15,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [
        {
          title: "BPATC Profile, 2026 Cyber/Data Triad & Research Methodology (Clause খ)",
          subjectSlug: "bangladesh-affairs",
          questionIds: pickBy((q) => q.bookSource?.section === "BPATC Agency & Research", 20),
        },
      ],
    },
    {
      slug: "bpatc-ap-technical-50-mock-2027",
      title: "BPATC Assistant Programmer (Gr-9) — High-Yield 50-MCQ Technical + Clause (খ) Mock",
      titleBn: "BPATC সহকারী প্রোগ্রামার (গ্রেড-৯) — ৫০ প্রশ্নের স্পেশাল মডেল টেস্ট (০৯ জানুয়ারি ২০২৭)",
      description:
        "50 newly researched BPATC Assistant Programmer MCQs: 32 Technical CSE (SQL Self-Join/NULL, Subnetting, Delay Math, Linear Probing, BST, C/Python/Java, RSA, Code Smells, MAC Flooding, Linux) + 18 BPATC, 2026 Laws & Research Methodology.",
      trackSlug: "technical-ict-8-10" as const,
      examPattern: "bcs_bpsc" as const,
      examType: "preset_model_test" as const,
      durationMinutes: 35,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [
        {
          title: "Core CSE & Applied Engineering (32 MCQs)",
          subjectSlug: "dbms-sql",
          questionIds: pickBy((q) => q.bookSource?.section === "BPATC AP Technical", 32),
        },
        {
          title: "BPATC Profile, Research Methodology, 2026 Laws & Past Pattern (18 MCQs)",
          subjectSlug: "bangladesh-affairs",
          questionIds: pickBy((q) => q.bookSource?.section === "BPATC Agency & Research", 18),
        },
      ],
    },
    {
      slug: "bpatc-ap-prelim-100-simulation-2027",
      title: "BPATC Assistant Programmer — Full 100-Mark Preliminary Simulation (60 Min • -0.50 Neg)",
      titleBn: "BPATC সহকারী প্রোগ্রামার — পূর্ণাঙ্গ ১০০ নম্বরের প্রিলিমিনারি সিমুলেশন (৬০ মিনিট)",
      description:
        "Full 1-hour (100-MCQ) exam-hall simulation hedging both BUET/Bank Technical & BPSC Non-Cadre patterns with strict -0.50 negative marking: 45 Core CSE/IT + 15 BPATC/2026 Laws/Research + 14 Bangla + 14 English + 12 Math/GK.",
      trackSlug: "technical-ict-8-10" as const,
      examPattern: "bcs_bpsc" as const,
      examType: "preset_model_test" as const,
      durationMinutes: 60,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.5,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [
        {
          title: "Part A: Core CSE & Applied ICT (45 MCQs)",
          subjectSlug: "dbms-sql",
          questionIds: [
            ...pickBy((q) => q.bookSource?.section === "BPATC AP Technical", 32),
            ...pickUnique(
              (q) =>
                ["dbms-sql", "computer-networking", "dsa", "operating-system", "programming-oop", "cyber-security"].includes(
                  q.subjectSlug
                ),
              13
            ),
          ],
        },
        {
          title: "Part B: BPATC Profile, Research Methodology (Clause খ) & 2026 Cyber Laws (15 MCQs)",
          subjectSlug: "bangladesh-affairs",
          questionIds: pickBy((q) => q.bookSource?.section === "BPATC Agency & Research", 15),
        },
        {
          title: "Part C: Bangla, English, Quantitative Math & Liberation War GK (40 MCQs)",
          subjectSlug: "bangla",
          questionIds: [
            ...pickUnique((q) => q.subjectSlug === "bangla", 14),
            ...pickUnique((q) => q.subjectSlug === "english", 14),
            ...pickUnique((q) => q.subjectSlug === "general-math", 8),
            ...pickUnique(
              (q) => ["bangladesh-affairs", "international-affairs"].includes(q.subjectSlug),
              4
            ),
          ],
        },
      ],
    },
    {
      slug: "bpatc-buet-style-75-cs-mock-2027",
      title: "BPATC AP — BUET/Bank 75% Technical CSE Mock (60 Qs)",
      titleBn: "BPATC সহকারী প্রোগ্রামার — বুয়েট/ব্যাংক প্যাটার্ন ৭৫% সিএসই মডেল টেস্ট (৬০টি প্রশ্ন)",
      description:
        "Hedges a technical exam board: 45 Core CSE (DBMS, Networking, DSA, C/Java/OOP, OS, Cyber Security, Arch, DLD, SE) + 15 Non-Tech (Bangla, English, Math, GK).",
      trackSlug: "technical-ict-8-10" as const,
      examPattern: "buet" as const,
      examType: "preset_model_test" as const,
      durationMinutes: 45,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [
        {
          title: "Technical CSE Core (45 MCQs • 75%)",
          subjectSlug: "dbms-sql",
          questionIds: [
            ...pickUnique((q) => q.subjectSlug === "dbms-sql", 7),
            ...pickUnique((q) => q.subjectSlug === "computer-networking", 7),
            ...pickUnique((q) => q.subjectSlug === "dsa", 7),
            ...pickUnique((q) => q.subjectSlug === "programming-oop", 6),
            ...pickUnique((q) => q.subjectSlug === "operating-system", 6),
            ...pickUnique((q) => q.subjectSlug === "cyber-security", 4),
            ...pickUnique((q) => q.subjectSlug === "computer-architecture", 4),
            ...pickUnique((q) => q.subjectSlug === "digital-logic", 4),
          ],
        },
        {
          title: "Non-Technical Balance (15 MCQs • 25%)",
          subjectSlug: "bangla",
          questionIds: [
            ...pickUnique((q) => q.subjectSlug === "bangla", 4),
            ...pickUnique((q) => q.subjectSlug === "english", 4),
            ...pickUnique((q) => q.subjectSlug === "general-math", 4),
            ...pickUnique((q) => q.subjectSlug === "bangladesh-affairs", 3),
          ],
        },
      ],
    },
    {
      slug: "bpatc-dbms-sql-deep-drill",
      title: "BPATC Drill — DBMS, Normalization, ACID & SQL Mastery (40 Qs)",
      titleBn: "BPATC ড্রিল — ডিবিএমএস, নরমালাইজেশন, এসিড ও এসকিউএল মাস্টারি (৪০টি প্রশ্ন)",
      description:
        "Guided drill paired with Lesson 1 (DBMS & SQL): keys, 1NF–BCNF, transactions/2PL, B+ Tree indexing, JOINs, NULL traps, HAVING & window functions.",
      trackSlug: "technical-ict-8-10" as const,
      examPattern: "bcs_bpsc" as const,
      examType: "chapter_model_test" as const,
      durationMinutes: 30,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [
        {
          title: "DBMS & SQL Deep Practice",
          subjectSlug: "dbms-sql",
          questionIds: pickUnique((q) => q.subjectSlug === "dbms-sql", 40),
        },
      ],
    },
    {
      slug: "bpatc-networks-security-drill",
      title: "BPATC Drill — Networks, Subnetting, Data Comm & Security (40 Qs)",
      titleBn: "BPATC ড্রিল — নেটওয়ার্কিং, সাবনেটিং, ডেটা কমিউনিকেশন ও সাইবার নিরাপত্তা (৪০টি প্রশ্ন)",
      description:
        "Guided drill paired with Lesson 2 (Networks & Security): OSI/TCP-IP, CIDR/VLSM, delay math, routing, TLS/RSA, OWASP/XSS & 2026 cyber controls.",
      trackSlug: "technical-ict-8-10" as const,
      examPattern: "bcs_bpsc" as const,
      examType: "chapter_model_test" as const,
      durationMinutes: 30,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [
        {
          title: "Computer Networking, Data Comm & Cyber Security",
          subjectSlug: "computer-networking",
          questionIds: [
            ...pickUnique((q) => q.subjectSlug === "computer-networking", 18),
            ...pickUnique((q) => q.subjectSlug === "data-communication", 8),
            ...pickUnique((q) => q.subjectSlug === "cyber-security", 14),
          ],
        },
      ],
    },
    {
      slug: "bpatc-dsa-programming-os-drill",
      title: "BPATC Drill — DSA, C/Java Programming & OS/Linux (45 Qs)",
      titleBn: "BPATC ড্রিল — ডিএসএ, সি/জাভা প্রোগ্রামিং ও অপারেটিং সিস্টেম/লিনাক্স (৪৫টি প্রশ্ন)",
      description:
        "Guided drill paired with Lessons 3, 4 & 5: trees/graphs/hashing, sorting, C pointers & OOP, Java collections, deadlock, paging & Linux CLI.",
      trackSlug: "technical-ict-8-10" as const,
      examPattern: "buet" as const,
      examType: "chapter_model_test" as const,
      durationMinutes: 35,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [
        {
          title: "DSA, Programming & OS/Linux Core",
          subjectSlug: "dsa",
          questionIds: [
            ...pickUnique((q) => q.subjectSlug === "dsa", 16),
            ...pickUnique((q) => q.subjectSlug === "programming-oop", 10),
            ...pickUnique((q) => q.subjectSlug === "programming-java", 6),
            ...pickUnique((q) => q.subjectSlug === "operating-system", 13),
          ],
        },
      ],
    },
    {
      slug: "bpatc-se-arch-dld-ai-drill",
      title: "BPATC Drill — SE, Architecture, DLD, Cloud/AI & Web (40 Qs)",
      titleBn: "BPATC ড্রিল — সফটওয়্যার ইঞ্জিনিয়ারিং, আর্কিটেকচার, ডিজিটাল লজিক, এআই ও ওয়েব (৪০টি প্রশ্ন)",
      description:
        "Guided drill paired with Lesson 12 (SE, Cloud & Arch): SDLC/testing/code smells, 8086/cache/EAT, universal gates/2's comp, AI/Cloud & HTTP/REST.",
      trackSlug: "technical-ict-8-10" as const,
      examPattern: "buet" as const,
      examType: "chapter_model_test" as const,
      durationMinutes: 30,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.25,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [
        {
          title: "SE, Architecture, DLD, AI/Cloud & Web",
          subjectSlug: "software-engineering",
          questionIds: [
            ...pickUnique((q) => q.subjectSlug === "software-engineering", 9),
            ...pickUnique((q) => q.subjectSlug === "computer-architecture", 9),
            ...pickUnique((q) => q.subjectSlug === "digital-logic", 8),
            ...pickUnique((q) => q.subjectSlug === "ai-cloud-iot", 7),
            ...pickUnique((q) => q.subjectSlug === "web-technology", 7),
          ],
        },
      ],
    },
    {
      slug: "bpatc-nontech-language-math-gk-01",
      title: "BPATC Non-Tech Set #01 — Bangla, English, Math, IQ & GK (50 Qs • -0.50)",
      titleBn: "BPATC নন-টেক সেট ০১ — বাংলা, ইংরেজি, গণিত, মানসিক দক্ষতা ও সাধারণ জ্ঞান (৫০টি প্রশ্ন)",
      description:
        "Guided drill paired with Lessons 10, 11 & 13: BPATC-style Bangla grammar, English, quantitative math, analytical IQ & BD/International GK.",
      trackSlug: "general-9-11" as const,
      examPattern: "bcs_bpsc" as const,
      examType: "preset_model_test" as const,
      durationMinutes: 35,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.5,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [
        {
          title: "Non-Technical Full Practice (Set 01)",
          subjectSlug: "bangla",
          questionIds: [
            ...pickUnique((q) => q.subjectSlug === "bangla", 12),
            ...pickUnique((q) => q.subjectSlug === "english", 12),
            ...pickUnique((q) => q.subjectSlug === "general-math", 10),
            ...pickUnique((q) => q.subjectSlug === "mental-ability", 6),
            ...pickUnique((q) => q.subjectSlug === "bangladesh-affairs", 6),
            ...pickUnique((q) => q.subjectSlug === "international-affairs", 4),
          ],
        },
      ],
    },
    {
      slug: "bpatc-nontech-language-math-gk-02",
      title: "BPATC Non-Tech Set #02 — Fresh Bangla, English, Math & GK (50 Qs • -0.50)",
      titleBn: "BPATC নন-টেক সেট ০২ — নতুন বাংলা, ইংরেজি, গণিত ও সাধারণ জ্ঞান (৫০টি প্রশ্ন)",
      description:
        "Second zero-repeat Non-Technical practice set covering Bangla, English, quantitative math, IQ & Bangladesh/International Affairs.",
      trackSlug: "general-9-11" as const,
      examPattern: "bcs_bpsc" as const,
      examType: "preset_model_test" as const,
      durationMinutes: 35,
      markPerQuestion: 1,
      negativeMarkPerWrong: 0.5,
      passPercentage: 50,
      shuffleQuestions: true,
      sections: [
        {
          title: "Non-Technical Full Practice (Set 02)",
          subjectSlug: "bangla",
          questionIds: [
            ...pickUnique((q) => q.subjectSlug === "bangla", 12),
            ...pickUnique((q) => q.subjectSlug === "english", 12),
            ...pickUnique((q) => q.subjectSlug === "general-math", 10),
            ...pickUnique((q) => q.subjectSlug === "mental-ability", 6),
            ...pickUnique((q) => q.subjectSlug === "bangladesh-affairs", 6),
            ...pickUnique((q) => q.subjectSlug === "international-affairs", 4),
          ],
        },
      ],
    },
  ];

  for (const t of presetTests) {
    // Deduplicate question IDs across sections within a test
    const seen = new Set<string>();
    const cleanSections = t.sections
      .map((sec) => ({
        ...sec,
        questionIds: sec.questionIds.filter((id) => {
          const s = id.toString();
          if (seen.has(s)) return false;
          seen.add(s);
          return true;
        }),
      }))
      .filter((sec) => sec.questionIds.length > 0);

    const totalMarks = cleanSections.reduce(
      (sum, s) => sum + s.questionIds.length * t.markPerQuestion,
      0
    );

    if (totalMarks === 0) continue;

    await ModelTest.findOneAndUpdate(
      { slug: t.slug },
      {
        $set: {
          ...t,
          sections: cleanSections,
          totalMarks,
          isPublished: true,
        },
      },
      { upsert: true, new: true }
    );
  }

  return {
    subjects: SEED_SUBJECTS.length,
    questionsInserted,
    questionsExisting: questionsUpdated,
    modelTests: presetTests.length,
    adminMobileLocal: norm?.mobileLocal ?? null,
  };
}
