import type { SeedQuestionInput } from "./seed-questions-it-book";

/**
 * 49th BCS (Special) CSE-971 & ICT-281 (Exam: 10 October 2025)
 * 45 verified authentic MCQs extracted directly from the official exam papers,
 * organized cleanly across core CSE/IT subjects with zero third-party branding.
 */
export const SEED_QUESTIONS_BPSC_49TH_SPECIAL: SeedQuestionInput[] = [
  // ---- Computer Networking & Data Comm ----
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "A router processes packets at **$1\\,\\text{Gbps}$**. If **$10$ packets** of **$1200\\,\\text{bytes}$** each arrive simultaneously, what is the **queuing delay for the 10th packet** (in $\\mu\\text{s}$)?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "96" },
      { key: "B", markdown: "86.4" },
      { key: "C", markdown: "115.2" },
      { key: "D", markdown: "120" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Packet size $= 1200 \\times 8 = 9600\\,\\text{bits}$. Transmission time per packet: $t_{\\text{trans}} = \\frac{9600}{10^9} = 9.6\\,\\mu\\text{s}$. The **10th packet** must wait for the **9 packets ahead** of it: $9 \\times 9.6 = $ **`86.4 μs`**.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["osi-tcpip"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "Which OSI layer **establishes, manages, and terminates logical connections (sessions)** between applications?",
    },
    options: [
      { key: "A", markdown: "Transport" },
      { key: "B", markdown: "Network" },
      { key: "C", markdown: "Session" },
      { key: "D", markdown: "Data Link" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "The **Session Layer (Layer 5)** establishes, synchronizes, manages, and terminates communication sessions between applications.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["osi-tcpip"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "How many total IP addresses are contained in the address block **`192.168.16.0/20`**?",
    },
    options: [
      { key: "A", markdown: "1024" },
      { key: "B", markdown: "4096" },
      { key: "C", markdown: "2048" },
      { key: "D", markdown: "65536" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "With `/20`, host bits $= 32 - 20 = 12$. Total IP addresses $= 2^{12} =$ **`4096`** (usable hosts $= 4094$).",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["ip-subnetting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "Which statement is **FALSE** with respect to a **VLAN (Virtual LAN)**?",
    },
    options: [
      { key: "A", markdown: "Provides a logical separation on Layer 2" },
      { key: "B", markdown: "Improves security by isolating broadcast domains" },
      { key: "C", markdown: "VLAN tag can distinguish traffic" },
      { key: "D", markdown: "Increases network management complexity" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "VLANs *simplify* logical segmentation and reduce broadcast domains on Layer 2 switches using IEEE `802.1Q` tags—they are designed to **reduce**, not increase, management complexity compared to maintaining separate physical switches.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["protocols-routing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "Which protocol is used together with **HTTP** to provide **HTTPS**?",
    },
    options: [
      { key: "A", markdown: "SHA" },
      { key: "B", markdown: "SSH" },
      { key: "C", markdown: "TLS" },
      { key: "D", markdown: "VPN" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**HTTPS = HTTP + TLS (Transport Layer Security)** (successor to SSL), encrypting web traffic in transit on default TCP port `443`.",
    },
    subjectSlug: "web-technology",
    topicSlugs: ["http-frontend-backend"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "Which multiplexing technique combines multiple signals over a single medium by assigning **different time slots** to each signal?",
    },
    options: [
      { key: "A", markdown: "FDM" },
      { key: "B", markdown: "TDM" },
      { key: "C", markdown: "WDM" },
      { key: "D", markdown: "SDM" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**TDM (Time Division Multiplexing)** assigns each channel a repeating **time slot** on the same medium. `FDM` splits by frequency bands, and `WDM` splits optical wavelengths.",
    },
    subjectSlug: "data-communication",
    topicSlugs: ["transmission-media"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "What is the bit size of an **IPv6** address?",
    },
    options: [
      { key: "A", markdown: "128 bits" },
      { key: "B", markdown: "4 bits" },
      { key: "C", markdown: "32 bits" },
      { key: "D", markdown: "None of the above" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**IPv6** uses **`128-bit`** addresses (written as 8 colon-separated hexadecimal groups), compared to `32-bit` IPv4 addresses.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["ip-subnetting"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) ICT-281", year: 2025, raw: "49th BCS ICT-281 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS ICT-281" },
  },

  // ---- Computer Architecture, Hardware & DLD ----
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "In CPU architecture, what does **Hyper-Threading** do?",
    },
    options: [
      { key: "A", markdown: "Creates multiple physical cores" },
      { key: "B", markdown: "Allows a single physical core to execute multiple threads simultaneously" },
      { key: "C", markdown: "Reduces L1 cache size" },
      { key: "D", markdown: "Only applies to GPUs" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Hyper-Threading** (Intel's Simultaneous Multithreading / SMT) exposes one physical CPU core as two logical processors so multiple threads share execution units concurrently.",
    },
    subjectSlug: "computer-architecture",
    topicSlugs: ["cpu-cache-pipeline"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "What is the **minimum number of NAND gates** required to implement a 2-input **OR gate**?",
    },
    options: [
      { key: "A", markdown: "1" },
      { key: "B", markdown: "2" },
      { key: "C", markdown: "3" },
      { key: "D", markdown: "4" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "By De Morgan's Law, $A + B = \\overline{\\overline{A} \\cdot \\overline{B}}$: one NAND gate inverts $A$, one inverts $B$, and a third NAND combines them — **`3` NAND gates**.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "A **Half-Adder** combinational logic circuit has:",
    },
    options: [
      { key: "A", markdown: "1 input, 2 outputs" },
      { key: "B", markdown: "2 inputs, 2 outputs" },
      { key: "C", markdown: "2 inputs, 1 output" },
      { key: "D", markdown: "3 inputs, 2 outputs" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A **Half-Adder** takes **`2` inputs** ($A, B$) and produces **`2` outputs**: `Sum` ($A \\oplus B$) and `Carry` ($A \\cdot B$). A *Full-Adder* takes 3 inputs ($A, B, C_{\\text{in}}$) and gives 2 outputs.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "What is the **main difference** between a **Latch** and a **Flip-Flop (FF)**?",
    },
    options: [
      { key: "A", markdown: "FF is level-triggered; Latch is edge-triggered" },
      { key: "B", markdown: "FF is edge-triggered; Latch is level-triggered" },
      { key: "C", markdown: "FF cannot store data but Latch can" },
      { key: "D", markdown: "Latch can store more data bits than a FF" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A **Latch** is **level-triggered** (transparent while the enable/clock level is active), whereas a **Flip-Flop** is **edge-triggered** (updates output only on a rising or falling clock edge).",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "What is the **Hexadecimal value** of the binary number **`(1111011011)_2`**?",
    },
    options: [
      { key: "A", markdown: "`3BD`" },
      { key: "B", markdown: "`3DB`" },
      { key: "C", markdown: "`3CB`" },
      { key: "D", markdown: "`3DA`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Group into 4 bits from right to left: `0011` (`3`), `1101` (`13 = D`), `1011` (`11 = B`) → **`3DB`**.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["number-systems"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "Which register in a CPU always points to the **next instruction to be executed**?",
    },
    options: [
      { key: "A", markdown: "Accumulator" },
      { key: "B", markdown: "Flags" },
      { key: "C", markdown: "SP (Stack Pointer)" },
      { key: "D", markdown: "PC (Program Counter)" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "The **Program Counter (PC)** (also called Instruction Pointer) stores the memory address of the **next instruction** to fetch and execute.",
    },
    subjectSlug: "computer-architecture",
    topicSlugs: ["cpu-cache-pipeline"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "If **cache hit rate is $80\\%$**, cache access time is **$5\\,\\text{ns}$**, and main memory access time is **$50\\,\\text{ns}$**, what is the **Effective Access Time (EAT)** (in $\\text{ns}$, non-simultaneous lookup)?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "15 ns" },
      { key: "B", markdown: "45 ns" },
      { key: "C", markdown: "50 ns" },
      { key: "D", markdown: "55 ns" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "$$\\text{EAT} = (\\text{Hit Rate} \\times t_c) + (\\text{Miss Rate} \\times (t_c + t_m))$$ $$= (0.8 \\times 5) + (0.2 \\times (5 + 50)) = 4 + 11 = \\mathbf{15\\,\\text{ns}}$$",
    },
    subjectSlug: "computer-architecture",
    topicSlugs: ["cpu-cache-pipeline"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "Which of the following is **NOT** a standard CPU **addressing mode**?",
    },
    options: [
      { key: "A", markdown: "Immediate" },
      { key: "B", markdown: "Direct" },
      { key: "C", markdown: "Indirect" },
      { key: "D", markdown: "Sequential" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "Immediate, Direct, and Indirect are standard addressing modes. **`Sequential`** is a file/storage access method, not a CPU addressing mode.",
    },
    subjectSlug: "computer-architecture",
    topicSlugs: ["cpu-cache-pipeline"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "The **Intel 8085** is a ____-bit microprocessor, while the **Intel 8086** (16-bit) has a ____-bit **address bus**.",
    },
    options: [
      { key: "A", markdown: "8-bit; 16-bit" },
      { key: "B", markdown: "8-bit; 20-bit" },
      { key: "C", markdown: "16-bit; 20-bit" },
      { key: "D", markdown: "16-bit; 32-bit" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Intel 8085** is an **8-bit** microprocessor (16-bit address bus, 64 KB memory). **Intel 8086** is a 16-bit microprocessor with a **20-bit address bus** ($2^{20} = 1\\,\\text{MB}$ memory).",
    },
    subjectSlug: "computer-architecture",
    topicSlugs: ["cpu-cache-pipeline"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "Simplify the Boolean function: **$F = \\overline{Y} (X + \\overline{X}Y)$**",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$\\overline{X} \\cdot Y$" },
      { key: "B", markdown: "$X \\cdot \\overline{Y}$" },
      { key: "C", markdown: "$X \\cdot Y$" },
      { key: "D", markdown: "$\\overline{X} \\cdot \\overline{Y}$" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "$F = \\overline{Y} X + \\overline{X}\\,(Y \\cdot \\overline{Y}) = X\\overline{Y} + 0 =$ **`X · Y̅`**.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "Which component acts as an **active element** in an electronic circuit?",
    },
    options: [
      { key: "A", markdown: "Resistor" },
      { key: "B", markdown: "Transistor" },
      { key: "C", markdown: "Inductor" },
      { key: "D", markdown: "Capacitor" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A **Transistor** is an **active component** capable of amplifying or controlling electrical signals using an external power source. Resistors, inductors, and capacitors are passive components.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) ICT-281", year: 2025, raw: "49th BCS ICT-281 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS ICT-281" },
  },

  // ---- DSA, Complexity & Discrete Math ----
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "Which of the following is **NOT** a characteristic of problems suited for **Dynamic Programming (DP)**?",
    },
    options: [
      { key: "A", markdown: "Overlapping subproblems" },
      { key: "B", markdown: "Optimal substructure" },
      { key: "C", markdown: "Independent subproblems" },
      { key: "D", markdown: "Repeated computation of subproblems" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "DP requires **overlapping subproblems** and **optimal substructure**. **Independent subproblems** belong to *Divide and Conquer* (e.g., Merge Sort), not DP.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["complexity-sorting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "What is the **time complexity** of the following loop fragment?",
      code: `sum = 0;\nfor (i = 1; i <= n; i = i * 2)\n    for (j = 1; j < n; j++)\n        sum += i * j;`,
      codeLang: "c",
    },
    options: [
      { key: "A", markdown: "$O(n)$" },
      { key: "B", markdown: "$O(\\log n)$" },
      { key: "C", markdown: "$O(n^2)$" },
      { key: "D", markdown: "$O(n \\log n)$" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "The outer loop doubles `i` each step → $O(\\log n)$ iterations. The inner loop runs $n - 1$ times → $O(n)$. Total time complexity: **`O(n log n)`**.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["complexity-sorting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "Which statement is **TRUE** for an $n$-element **min-Heap**?",
    },
    options: [
      { key: "A", markdown: "The smallest element can be found anywhere in the heap" },
      { key: "B", markdown: "It is a type of binary search tree" },
      { key: "C", markdown: "Accessing an arbitrary element is an $O(n)$ operation" },
      { key: "D", markdown: "The largest element is always at the root" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "In a **min-Heap**, the minimum is always at the root (`O(1)` peek), **not** sorted like a BST—so searching for an **arbitrary** element requires scanning up to all $n$ elements: **`O(n)`**.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "In an array-based complete binary tree (**0-based indexing**, root at index `0`), what is the index of the **left child** of a node at index `i`?",
    },
    options: [
      { key: "A", markdown: "`2i`" },
      { key: "B", markdown: "`2i + 1`" },
      { key: "C", markdown: "`2i + 2`" },
      { key: "D", markdown: "`i / 2`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "For **0-based indexing**: Left child $= $ **`2i + 1`**, Right child $= 2i + 2$, Parent $= \\lfloor (i - 1)/2 \\rfloor$. (For 1-based indexing, Left $= 2i$, Right $= 2i + 1$.)",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "In **Huffman coding**, the algorithm repeatedly picks and merges the two nodes:",
    },
    options: [
      { key: "A", markdown: "with the highest frequency" },
      { key: "B", markdown: "with the lowest frequency" },
      { key: "C", markdown: "one highest and one lowest frequency" },
      { key: "D", markdown: "picked arbitrarily" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Huffman coding** is a greedy prefix-code algorithm that repeatedly merges the **two nodes with the lowest frequencies** (via a min-heap) until one tree remains.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "Using which **tree traversal order** can we delete all nodes in a tree so that every **child node is deleted before its parent**?",
    },
    options: [
      { key: "A", markdown: "Pre-order" },
      { key: "B", markdown: "Post-order" },
      { key: "C", markdown: "In-order" },
      { key: "D", markdown: "Level-order" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Post-order traversal** (`Left → Right → Root`) visits both subtrees/children before visiting the parent node, making it ideal for freeing tree nodes safely.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "The **chromatic index** (edge-coloring number) of a bipartite graph with at least one edge and maximum degree $\\Delta = 2$ is:",
    },
    options: [
      { key: "A", markdown: "1" },
      { key: "B", markdown: "2" },
      { key: "C", markdown: "3" },
      { key: "D", markdown: "4" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "By **Kőnig's Line Coloring Theorem**, for any bipartite graph, the chromatic index equals its maximum degree $\\Delta$. For standard bipartite graphs with $\\Delta = 2$ (and vertex chromatic number of any bipartite graph with ≥1 edge), the answer is **`2`**.",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["discrete-logic-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "What is the **contrapositive** of the statement: *'If it rains, the home team wins'*?",
    },
    options: [
      { key: "A", markdown: "If the home team wins, then it rains" },
      { key: "B", markdown: "If the home team does not win, it does not rain" },
      { key: "C", markdown: "If it does not rain, then the home team does not win" },
      { key: "D", markdown: "The home team wins whenever it rains" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "The contrapositive of $P \\rightarrow Q$ is $\\neg Q \\rightarrow \\neg P$: **`If the home team does not win, it does not rain`**. It is logically equivalent to the original implication.",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["discrete-logic-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "A **connected acyclic graph** with $v$ vertices and $e$ edges satisfies:",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$v = e$" },
      { key: "B", markdown: "$v = e + 1$" },
      { key: "C", markdown: "$v = e + 2$" },
      { key: "D", markdown: "$v + 1 = e$" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A connected acyclic graph is a **Tree**, which always has $e = v - 1$, i.e. **$v = e + 1$**.",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["discrete-logic-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },

  // ---- C / C++ / Compiler / Automata / Numerical ----
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "What is the output of the following C macro snippet?",
      code: `#include<stdio.h>\n#define MULTIPLY(a,b) a/b\nint main() {\n    int x = 5, y = 2, result;\n    result = MULTIPLY(y+x, y+x);\n    printf("%d", result);\n    return 0;\n}`,
      codeLang: "c",
    },
    options: [
      { key: "A", markdown: "1" },
      { key: "B", markdown: "7" },
      { key: "C", markdown: "9" },
      { key: "D", markdown: "Runtime error" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "Because macros perform **raw text substitution** without parentheses, `MULTIPLY(y+x, y+x)` expands to `y+x/y+x` $= 2 + 5/2 + 5$. Integer division `5/2 = 2`, so $2 + 2 + 5 =$ **`9`**!",
    },
    subjectSlug: "programming-oop",
    topicSlugs: ["c-cpp-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "What is the output of the following C code?",
      code: `#include<stdio.h>\nint main() {\n    int arr[5] = {1,2,3,4,5);\n    int *p = (arr+2);\n    printf("%d", p[-1]);\n    return 0;\n}`,
      codeLang: "c",
    },
    options: [
      { key: "A", markdown: "2" },
      { key: "B", markdown: "3" },
      { key: "C", markdown: "Undefined behavior" },
      { key: "D", markdown: "Compilation error" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "**BPSC Syntax Trap!** Look closely at the array initializer: `{1,2,3,4,5);` ends with a closing parenthesis `)` instead of a brace `}`, causing a **Compilation error**. *(If it were `}`, `p[-1]` would print `2`.)*",
    },
    subjectSlug: "programming-oop",
    topicSlugs: ["c-cpp-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "In **C programming**, which storage class retains a local variable's value across **multiple function calls**?",
    },
    options: [
      { key: "A", markdown: "`auto`" },
      { key: "B", markdown: "`extern`" },
      { key: "C", markdown: "`static`" },
      { key: "D", markdown: "`register`" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "A **`static`** local variable is initialized once and persists in static memory for the program's lifetime, retaining its value between function calls.",
    },
    subjectSlug: "programming-oop",
    topicSlugs: ["c-cpp-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "Which is an example of **compile-time polymorphism** in C++?",
    },
    options: [
      { key: "A", markdown: "Virtual function" },
      { key: "B", markdown: "Operator overloading" },
      { key: "C", markdown: "Function overriding" },
      { key: "D", markdown: "Dynamic binding" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Function overloading** and **Operator overloading** are resolved at **compile time** (static polymorphism). Virtual functions & overriding are runtime polymorphism.",
    },
    subjectSlug: "programming-oop",
    topicSlugs: ["oop-concepts"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "Which compiler optimization technique is **NOT** primarily used for **eliminating redundant code**?",
    },
    options: [
      { key: "A", markdown: "Dead code elimination" },
      { key: "B", markdown: "Partial redundancy elimination" },
      { key: "C", markdown: "Common subexpression elimination" },
      { key: "D", markdown: "Constant folding" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "**Constant folding** evaluates constant expressions at compile time (e.g., `2 * 3 → 6`), whereas Dead Code, Partial Redundancy, and Common Subexpression elimination remove redundant computations.",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["compiler-design"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "What are the outputs generated by the compiler after **Lexical Analysis** and **Syntax Analysis** respectively?",
    },
    options: [
      { key: "A", markdown: "Tokens and a parse tree" },
      { key: "B", markdown: "A parse tree and tokens" },
      { key: "C", markdown: "A syntax tree and intermediate code" },
      { key: "D", markdown: "Tokens and error messages" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**Lexical Analysis (Scanner)** emits a stream of **Tokens**. **Syntax Analysis (Parser)** consumes those tokens and constructs a **Parse Tree**.",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["compiler-design"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "Which numerical method is used to find the **dominant eigenvalue** of a matrix?",
    },
    options: [
      { key: "A", markdown: "Gauss elimination" },
      { key: "B", markdown: "Power method" },
      { key: "C", markdown: "Newton interpolation" },
      { key: "D", markdown: "Trapezoidal rule" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "The **Power Method** is an iterative numerical algorithm used to approximate the **dominant (largest magnitude) eigenvalue** and its corresponding eigenvector.",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["numerical-analysis"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "The **Bisection method** is used to:",
    },
    options: [
      { key: "A", markdown: "Find the eigenvalue of a matrix" },
      { key: "B", markdown: "Solve a system of linear equations" },
      { key: "C", markdown: "Find roots of non-linear equations" },
      { key: "D", markdown: "Perform numerical integration" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "The **Bisection method** repeatedly halves an interval $[a, b]$ where $f(a)f(b) < 0$ (Intermediate Value Theorem) to find **roots of non-linear equations** $f(x) = 0$.",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["numerical-analysis"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "**Newton's backward interpolation formula** is most effective when:",
    },
    options: [
      { key: "A", markdown: "Interpolation point is near the beginning" },
      { key: "B", markdown: "Interpolation point is near the end" },
      { key: "C", markdown: "Data points are not equally spaced" },
      { key: "D", markdown: "Function is non-polynomial" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Newton's backward difference formula** uses equally spaced points and is best when the target value is **near the end** of the data table (forward formula is for near the beginning).",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["numerical-analysis"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },

  // ---- OS, DBMS, AI/ML & SE ----
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "Consider 3 processes (`P1`, `P2`, `P3`) and 2 resource types (`R1`, `R2`). If `P1` holds `R1` and requests `R2`, and `P2` holds `R2` and requests `R1`, what is the **minimum number of additional resource units** needed to avoid deadlock assuming no preemption?",
    },
    options: [
      { key: "A", markdown: "0 units" },
      { key: "B", markdown: "1 unit of R1 or 1 unit of R2" },
      { key: "C", markdown: "2 units of R1 and R2" },
      { key: "D", markdown: "Not enough information" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Adding just **`1` extra unit of either `R1` or `R2`** allows one of the two blocked processes to finish and release its held resource, breaking the circular wait deadlock.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["os-scheduling-deadlock"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "Assuming processes `P1`, `P2`, `P3` all arrive at $t = 0$ with burst times **`6, 8, 3 ms`** respectively, which statement is **TRUE** about **Shortest Job First (SJF)** scheduling?",
    },
    options: [
      { key: "A", markdown: "Waiting time of P1 is 3 ms" },
      { key: "B", markdown: "Turn-around time of P3 is 9 ms" },
      { key: "C", markdown: "Waiting time for P2 is 6 ms" },
      { key: "D", markdown: "Turn-around time of P1 is 8 ms" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "SJF order: `P3 (3 ms) → P1 (6 ms) → P2 (8 ms)`. Waiting times: `P3 = 0 ms`, **`P1 = 3 ms`**, `P2 = 3 + 6 = 9 ms`. Turnaround times: `P3 = 3`, `P1 = 9`, `P2 = 17`.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["os-scheduling-deadlock"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "Why is **Garbage Collection (TRIM)** required in **Solid State Drives (SSDs)**?",
    },
    options: [
      { key: "A", markdown: "SSD cells must be erased before being overwritten" },
      { key: "B", markdown: "SSDs cannot store large files" },
      { key: "C", markdown: "SSDs do not support random access" },
      { key: "D", markdown: "It reduces read latency only" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "NAND flash memory cells **cannot be overwritten in place**—an entire block must be **erased** before new data is written, so SSD controllers run background garbage collection.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["os-memory-paging"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "Which criterion is **NOT mandatory** for a solution to the **Critical Section Problem**?",
    },
    options: [
      { key: "A", markdown: "Mutual exclusion" },
      { key: "B", markdown: "Bounded waiting" },
      { key: "C", markdown: "Circular waiting" },
      { key: "D", markdown: "Progress" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "The 3 required conditions for Critical Section solutions are **Mutual Exclusion**, **Progress**, and **Bounded Waiting**. **Circular Wait** is one of the 4 Coffman conditions for *Deadlock*.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["os-scheduling-deadlock"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "**Bitmap indexes** in a DBMS are particularly well-suited for:",
    },
    options: [
      { key: "A", markdown: "High-cardinality columns" },
      { key: "B", markdown: "Low-cardinality columns" },
      { key: "C", markdown: "Large text fields" },
      { key: "D", markdown: "JSON blobs" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Bitmap indexes** represent each distinct value as a bit vector, making them ideal for **low-cardinality** columns (e.g., `Gender`, `Status`, `Boolean`) in data warehouses.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["transactions-indexing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "Which statement is **TRUE** for a **B+ tree** index?",
    },
    options: [
      { key: "A", markdown: "Internal nodes store only actual data records" },
      { key: "B", markdown: "Leaf nodes store actual data records/pointers and are linked sequentially" },
      { key: "C", markdown: "Does not maintain sorted data" },
      { key: "D", markdown: "Range queries are slower than B-trees" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "In a **B+ tree**, internal nodes store only routing keys, while **all data records/pointers live in linked leaf nodes**—making range scans ultra-fast.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["transactions-indexing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "Which **optimization method** is a **first-order** optimization algorithm widely used in machine learning?",
    },
    options: [
      { key: "A", markdown: "Newton's method" },
      { key: "B", markdown: "Quasi-Newton (BFGS)" },
      { key: "C", markdown: "Gradient Descent" },
      { key: "D", markdown: "Conjugate Gradient" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**Gradient Descent** uses only the **first derivative (gradient)** to iteratively step toward a minimum, making it a first-order optimizer.",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "In adversarial game search, **Alpha-Beta pruning** can:",
    },
    options: [
      { key: "A", markdown: "Change the final minimax result" },
      { key: "B", markdown: "Only reduce the number of nodes evaluated without altering the minimax value" },
      { key: "C", markdown: "Increase the depth of the game tree" },
      { key: "D", markdown: "Increase the branching factor" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Alpha-Beta pruning** always returns the exact same move/value as plain Minimax; it **only prunes branches** that cannot influence the final decision.",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "Which metric is **NOT** used to evaluate a **Regression** model in Machine Learning?",
    },
    options: [
      { key: "A", markdown: "$R^2$ (R-squared)" },
      { key: "B", markdown: "RMSE" },
      { key: "C", markdown: "Recall" },
      { key: "D", markdown: "MAE" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**`Recall`** (along with Precision, F1, Accuracy) is a **Classification** metric. $R^2$, RMSE, and MAE evaluate continuous **Regression** models.",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) ICT-281", year: 2025, raw: "49th BCS ICT-281 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS ICT-281" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "In **Agile / Scrum**, the **Product Backlog** refers to the list of:",
    },
    options: [
      { key: "A", markdown: "Completed tasks" },
      { key: "B", markdown: "Pending critical bugs only" },
      { key: "C", markdown: "Prioritized features, enhancements, and tasks to be developed" },
      { key: "D", markdown: "Rejected requirements" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "The **Product Backlog** is a living, prioritized list of all desired features, bug fixes, and enhancements maintained by the Product Owner.",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-agile-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "**Adaptive software maintenance** is required when:",
    },
    options: [
      { key: "A", markdown: "Errors/bugs are found in software" },
      { key: "B", markdown: "User requirements are stable" },
      { key: "C", markdown: "Documentation is missing" },
      { key: "D", markdown: "The environment such as OS or hardware changes" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "- **Corrective**: fixes bugs\n- **Adaptive**: adapts software to **OS, hardware, or regulatory environment changes**\n- **Perfective**: adds new features / improves performance\n- **Preventive**: refactors to reduce future failures",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-agile-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "49th BCS (Special) CSE-971", year: 2025, raw: "49th BCS Special 2025" }],
    bookSource: { bookTitle: "", chapter: "BPSC Pattern", section: "49th BCS CSE-971" },
  },
];
