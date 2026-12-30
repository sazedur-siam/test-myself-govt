import type mongoose from "mongoose";
import { hashSecret, normalizeBdMobile } from "@/lib/auth";
import { computeQuestionContentHash } from "@/lib/scoring";
import { ModelTest } from "@/models/ModelTest";
import { Question } from "@/models/Question";
import { StudyNote } from "@/models/StudyNote";
import { Subject } from "@/models/Subject";
import { User } from "@/models/User";
import { SEED_QUESTIONS_BP_BOOK } from "./seed-questions-bp-book";
import { SEED_QUESTIONS_CSE } from "./seed-questions-cse";
import { SEED_QUESTIONS_DBMS_BOOK } from "./seed-questions-dbms-book";
import { SEED_QUESTIONS_DBMS_RESEARCHED } from "./seed-questions-dbms-researched";
import { SEED_QUESTIONS_DCN_BOOK } from "./seed-questions-dcn-book";
import { SEED_QUESTIONS_DCN_RESEARCHED } from "./seed-questions-dcn-researched";
import { SEED_QUESTIONS_DLD_BOOK } from "./seed-questions-dld-book";
import { SEED_QUESTIONS_DLD_RESEARCHED } from "./seed-questions-dld-researched";
import { SEED_QUESTIONS_DSA_BOOK } from "./seed-questions-dsa-book";
import { SEED_QUESTIONS_DSA_RESEARCHED } from "./seed-questions-dsa-researched";
import { SEED_QUESTIONS_GENERAL } from "./seed-questions-general";
import { SEED_QUESTIONS_IT_BOOK, type SeedQuestionInput } from "./seed-questions-it-book";
import { SEED_QUESTIONS_IT_RESEARCHED } from "./seed-questions-it-researched";
import { SEED_QUESTIONS_JAVA_BOOK } from "./seed-questions-java-book";
import { SEED_QUESTIONS_JAVA_RESEARCHED } from "./seed-questions-java-researched";
import { SEED_QUESTIONS_OPS } from "./seed-questions-ops";
import { SEED_QUESTIONS_OS_LINUX_BOOK } from "./seed-questions-os-linux-book";
import { SEED_QUESTIONS_OS_LINUX_RESEARCHED } from "./seed-questions-os-linux-researched";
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
  ];
  for (const n of notes) {
    await StudyNote.findOneAndUpdate({ slug: n.slug }, { $set: n }, { upsert: true });
  }

  // 5. Build Preset Model Tests referencing seeded Question IDs
  const allDocs = await Question.find({ status: "published" })
    .select("_id subjectSlug sourceCategory applicableTracks examPattern")
    .lean();

  const pickBy = (fn: (q: (typeof allDocs)[number]) => boolean, max = 30) =>
    allDocs.filter(fn).slice(0, max).map((q) => q._id);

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
      shuffleQuestions: false,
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
      shuffleQuestions: false,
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
      shuffleQuestions: false,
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
      shuffleQuestions: false,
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
      shuffleQuestions: false,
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
      shuffleQuestions: false,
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
      shuffleQuestions: false,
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
      shuffleQuestions: false,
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
      shuffleQuestions: false,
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
      shuffleQuestions: false,
      sections: [
        {
          title: "Core CSE (DBMS, DSA, OS, Networks, OOP)",
          subjectSlug: "dbms-sql",
          questionIds: pickBy(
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
          questionIds: pickBy(
            (q) =>
              ["computer-fundamentals", "general-math", "english", "bangladesh-affairs"].includes(
                q.subjectSlug
              ) && q.applicableTracks.includes("technical-ict-8-10"),
            10
          ),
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
      shuffleQuestions: false,
      sections: [
        {
          title: "BUET/MIST Core Engineering MCQs",
          subjectSlug: "dsa",
          questionIds: pickBy(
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
      shuffleQuestions: false,
      sections: [
        {
          title: "MS Office, Typing Rules & Computer Basics",
          subjectSlug: "ms-office-ict",
          questionIds: pickBy(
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
          questionIds: pickBy(
            (q) =>
              ["bangla", "english", "general-math", "bangladesh-affairs"].includes(
                q.subjectSlug
              ) && q.applicableTracks.includes("computer-ops-11-16"),
            12
          ),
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
      shuffleQuestions: false,
      sections: [
        {
          title: "Bangla & English",
          subjectSlug: "bangla",
          questionIds: pickBy(
            (q) =>
              ["bangla", "english"].includes(q.subjectSlug) &&
              q.applicableTracks.includes("general-9-11"),
            10
          ),
        },
        {
          title: "Math, Mental Ability, GK, Banking & ICT",
          subjectSlug: "general-math",
          questionIds: pickBy(
            (q) =>
              [
                "general-math",
                "mental-ability",
                "bangladesh-affairs",
                "international-affairs",
                "general-science",
                "banking-finance",
                "computer-fundamentals",
              ].includes(q.subjectSlug) &&
              q.applicableTracks.includes("general-9-11"),
            16
          ),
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
