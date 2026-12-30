import type { SeedQuestionInput } from "./seed-questions-it-book";

/**
 * Researched high-yield Digital Logic Design & Number Systems questions aligned with
 * BPSC Assistant Programmer, Bank IT, and BUET/MIST Power Sector exams.
 * Covers Gray Code, De Morgan's Laws, K-Maps, Half/Full Adders, Carry-Lookahead,
 * MUX/Decoder/Encoder, IEEE-754, 2's Complement Range, Minimum NAND XOR,
 * Mealy vs Moore FSM, Setup/Hold Time, Counters, and Hamming Distance.
 */
export const SEED_QUESTIONS_DLD_RESEARCHED: SeedQuestionInput[] = [
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "What is the **Gray Code** equivalent of the 4-bit binary number **`1011₂`** (where consecutive codes differ by exactly 1 bit)?",
    },
    options: [
      { key: "A", markdown: "`1111`" },
      { key: "B", markdown: "`1001`" },
      { key: "C", markdown: "**`1110`**" },
      { key: "D", markdown: "`1101`" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "Binary-to-Gray rule: keep MSB ($G_3 = B_3$), then XOR adjacent bits ($G_i = B_{i+1} \\oplus B_i$):\n- $G_3 = 1$\n- $G_2 = 1 \\oplus 0 = 1$\n- $G_1 = 0 \\oplus 1 = 1$\n- $G_0 = 1 \\oplus 1 = 0$\n\nResult = **`1110`** (Gray code prevents multi-bit switching glitches in rotary encoders and K-Maps).",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["number-systems"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "Power AE (ICT)", raw: "BUET / Bank DLD Classic" }],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Binary Codes" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown: "What is the **minimum number of 2-input NAND gates** required to implement a 2-input **XOR** gate?",
    },
    options: [
      { key: "A", markdown: "`3`" },
      { key: "B", markdown: "**`4`**" },
      { key: "C", markdown: "`5`" },
      { key: "D", markdown: "`6`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "| Gate | Min 2-Input NAND Gates | Min 2-Input NOR Gates |\n| :--- | :---: | :---: |\n| **NOT** | 1 | 1 |\n| **AND** | 2 | 3 |\n| **OR** | 3 | 2 |\n| **XOR** | **4** | **5** |\n| **XNOR** | 5 | 4 |",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT)", raw: "BUET / GATE Classic" }],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Universal Gates" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "According to **De Morgan's Theorems**, what are $\\overline{A + B}$ and $\\overline{A \\cdot B}$ equivalent to?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$\\overline{A} + \\overline{B}$ and $\\overline{A} \\cdot \\overline{B}$" },
      { key: "B", markdown: "**$\\overline{A} \\cdot \\overline{B}$** and **$\\overline{A} + \\overline{B}$**" },
      { key: "C", markdown: "$A \\cdot B$ and $A + B$" },
      { key: "D", markdown: "$A \\oplus B$ and $A \\odot B$" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**De Morgan's Laws** ('break the line, change the sign'):\n1. $\\overline{A + B} = \\overline{A} \\cdot \\overline{B}$ (NOR = Bubbled-Input AND)\n2. $\\overline{A \\cdot B} = \\overline{A} + \\overline{B}$ (NAND = Bubbled-Input OR)",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "AE / AP", raw: "Boolean Algebra Classic" }],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Boolean Algebra" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What is the exact representable signed integer range of an **8-bit 2's Complement** binary number?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "`-127` to `+127`" },
      { key: "B", markdown: "**`-128` to `+127`**" },
      { key: "C", markdown: "`0` to `255`" },
      { key: "D", markdown: "`-256` to `+255`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "For $n$-bit **2's Complement**, the range is **$-2^{n-1}$ to $+(2^{n-1} - 1)$**.\nFor $n = 8$: $-128$ (`10000000`) to $+127$ (`01111111`), with only **one representation of zero** (`00000000`).",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["number-systems"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "AP / Officer (IT)", raw: "Bank IT / BPSC Classic" }],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Number Systems" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In the **IEEE-754 Single-Precision (32-bit)** floating-point standard, how are the 32 bits partitioned between **Sign**, **Exponent** (with bias `127`), and **Mantissa (Fraction)**?",
    },
    options: [
      { key: "A", markdown: "1 bit Sign, 11 bits Exponent, 20 bits Mantissa" },
      { key: "B", markdown: "**1 bit Sign, 8 bits Exponent (bias 127), 23 bits Mantissa**" },
      { key: "C", markdown: "2 bits Sign, 8 bits Exponent, 22 bits Mantissa" },
      { key: "D", markdown: "1 bit Sign, 7 bits Exponent, 24 bits Mantissa" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **IEEE-754 Single Precision (32-bit `float`):** `1` Sign + `8` Exponent (bias `127`) + `23` Mantissa.\n- **IEEE-754 Double Precision (64-bit `double`):** `1` Sign + `11` Exponent (bias `1023`) + `52` Mantissa.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["number-systems"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "Power AE (ICT)", raw: "BUET / GATE IEEE-754" }],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Floating Point" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "A **Full Adder** (adding `A`, `B`, and `Cin`) can be constructed using how many **Half Adders** and what additional logic gate?",
    },
    options: [
      { key: "A", markdown: "1 Half Adder + 1 AND gate" },
      { key: "B", markdown: "**2 Half Adders + 1 OR gate**" },
      { key: "C", markdown: "2 Half Adders + 1 XOR gate" },
      { key: "D", markdown: "3 Half Adders" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **Half Adder:** $\\text{Sum} = A \\oplus B$, $\\text{Carry} = A \\cdot B$.\n- **Full Adder:** **2 Half Adders + 1 OR gate** ($S = A \\oplus B \\oplus C_{\\text{in}}$, $C_{\\text{out}} = AB + C_{\\text{in}}(A \\oplus B)$). A **Carry-Lookahead Adder (CLA)** computes carries in parallel to eliminate ripple-carry delay.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "AP / BPSC", raw: "DLD Combinational Classic" }],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Arithmetic Circuits" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "How many **Select lines** are required for a **16-to-1 Multiplexer (`16:1 MUX`)**, and how many **`4:1 MUX`** blocks are needed to build a `16:1 MUX`?",
    },
    options: [
      { key: "A", markdown: "3 select lines; 4 blocks" },
      { key: "B", markdown: "**4 select lines** ($2^4 = 16$); **5 blocks** of `4:1 MUX`" },
      { key: "C", markdown: "8 select lines; 4 blocks" },
      { key: "D", markdown: "4 select lines; 4 blocks" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- A $2^n:1$ MUX needs **$n$ select lines** → `16:1` needs $\\log_2 16 = \\mathbf{4}$ select lines.\n- Tree of `4:1` MUXes: first stage needs $16/4 = 4$ MUXes, second stage needs $4/4 = 1$ MUX → **$4 + 1 = 5$ `4:1 MUX` blocks**!",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT)", raw: "BUET MUX Calculation" }],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Combinational Circuits" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "How many output lines does an **$n$-to-$2^n$ Binary Decoder** activate as HIGH at any single instant (when enabled), and what problem does a **Priority Encoder** solve?",
    },
    options: [
      { key: "A", markdown: "Activates all $2^n$ lines; Priority Encoder converts serial to parallel" },
      { key: "B", markdown: "Activates **exactly 1** unique output line matching the binary input; **Priority Encoder** resolves simultaneous active inputs by encoding the **highest-priority** active input" },
      { key: "C", markdown: "Activates $n$ lines; Priority Encoder stores state" },
      { key: "D", markdown: "Decoders and Encoders are sequential flip-flop circuits" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A $3:8$ Decoder activates exactly **one** of its 8 outputs corresponding to the 3-bit input (also used for memory address decoding). A **Priority Encoder** handles multiple simultaneous `1` inputs cleanly by outputting the code of the highest-priority line.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "Officer (IT)", raw: "DLD Decoders/Encoders" }],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Combinational Circuits" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In a **4-variable Karnaugh Map (K-Map)**, how many cells exist, and grouping **4 adjacent `1`s** eliminates how many variables from that product term?",
    },
    options: [
      { key: "A", markdown: "8 cells; eliminates 1 variable" },
      { key: "B", markdown: "**16 cells** ($2^4$); grouping $4 = 2^2$ adjacent `1`s eliminates **2 variables**" },
      { key: "C", markdown: "16 cells; eliminates 3 variables" },
      { key: "D", markdown: "32 cells; eliminates 4 variables" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "In an $n$-variable K-Map ($2^n$ cells arranged in **Gray code** order so adjacent cells differ by 1 bit), grouping $2^k$ adjacent cells eliminates **$k$ variables**: group of 2 eliminates 1 var, group of **4** eliminates **2 vars**, group of 8 eliminates 3 vars.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "Power AE (ICT)", raw: "BUET K-Map Classic" }],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "K-Map Minimization" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "What is the fundamental distinction between a **Moore Machine** and a **Mealy Machine** in sequential Finite State Machines (FSM)?",
    },
    options: [
      { key: "A", markdown: "Moore outputs depend on state + current input; Mealy depends on state only" },
      { key: "B", markdown: "**Moore** outputs depend **ONLY on the present state**; **Mealy** outputs depend on **BOTH the present state AND present input** (often needing fewer states)" },
      { key: "C", markdown: "Mealy machines have no clock" },
      { key: "D", markdown: "Moore machines cannot be implemented with flip-flops" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **Moore FSM:** Output $= f(\\text{Present State})$ — safer against input glitches, synchronized with clock.\n- **Mealy FSM:** Output $= f(\\text{Present State}, \\text{Present Input})$ — faster response and typically requires fewer states.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT)", raw: "BUET FSM Classic" }],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Sequential Circuits" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Why is a **Synchronous Counter** faster than an **Asynchronous (Ripple) Counter**?",
    },
    options: [
      { key: "A", markdown: "Asynchronous counters require no flip-flops" },
      { key: "B", markdown: "In a **Synchronous Counter**, **all flip-flops receive the common clock pulse simultaneously** (avoiding cumulative ripple propagation delay)" },
      { key: "C", markdown: "Synchronous counters use fewer logic gates" },
      { key: "D", markdown: "Ripple counters cannot count in binary" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "In a **Ripple (Asynchronous) Counter**, the output of one flip-flop clocks the next, accumulating $N \\times t_{\\text{pd}}$ delay. In a **Synchronous Counter**, every flip-flop switches simultaneously on the same master clock edge.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT)", raw: "BUET Counters High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Counters" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In clocked flip-flop timing specifications, what do **Setup Time ($t_s$)** and **Hold Time ($t_h$)** define?",
    },
    options: [
      { key: "A", markdown: "Power-on warmup and cooldown times" },
      { key: "B", markdown: "**Setup Time**: minimum time input data must remain stable **BEFORE** the active clock edge; **Hold Time**: minimum time data must remain stable **AFTER** the active clock edge" },
      { key: "C", markdown: "Time taken for output to change after reset" },
      { key: "D", markdown: "Clock period divided by 2" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Violating **Setup Time ($t_s$)** before the clock edge or **Hold Time ($t_h$)** after the clock edge can drive a flip-flop into **metastability** (unpredictable oscillation between `0` and `1`).",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT/EEE)", raw: "BUET Timing High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Flip-Flop Timing" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "To design a **MOD-10 (Decade / BCD) Counter** (counting `0` through `9`), what is the **minimum number of Flip-Flops** required?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "`3` flip-flops" },
      { key: "B", markdown: "**`4` flip-flops** (since $2^3 = 8 < 10 \\le 2^4 = 16$)" },
      { key: "C", markdown: "`5` flip-flops" },
      { key: "D", markdown: "`10` flip-flops" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A MOD-$N$ counter requires at least **$k = \\lceil \\log_2 N \\rceil$** flip-flops. For MOD-10: $\\lceil \\log_2 10 \\rceil = \\mathbf{4}$ flip-flops (with 6 unused states `1010`–`1111` reset via NAND feedback on `1010`).",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT)", raw: "BUET Counter Formula" }],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Counters" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "In **Programmable Logic Devices**, how do **PROM**, **PAL**, and **PLA** differ in programmability of their **AND** and **OR** arrays?",
    },
    options: [
      { key: "A", markdown: "PROM: Fixed AND, Programmable OR • PAL: Programmable AND, Fixed OR • PLA: **Both AND and OR programmable**" },
      { key: "B", markdown: "PAL: Fixed AND, Programmable OR • PROM: Both programmable" },
      { key: "C", markdown: "PLA has fixed AND and fixed OR arrays" },
      { key: "D", markdown: "All three have identical fixed OR arrays" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "| Device | AND Array | OR Array |\n| :--- | :---: | :---: |\n| **PROM** | Fixed (Decoder) | Programmable |\n| **PAL** | Programmable | Fixed |\n| **PLA** | **Programmable** | **Programmable** |",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "Bank IT", post: "AP / BUET", raw: "DLD PLD Classic" }],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Programmable Logic" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "What does the **Fan-Out** specification of a digital logic gate measure?",
    },
    options: [
      { key: "A", markdown: "Maximum number of input pins on that gate" },
      { key: "B", markdown: "**Maximum number of standard logic gate inputs that the output of one gate can reliably drive** without degrading voltage levels" },
      { key: "C", markdown: "Clock frequency in MHz" },
      { key: "D", markdown: "Cooling fan speed inside a server" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Fan-Out** = maximum number of downstream gate inputs driven by one gate's output; **Fan-In** = number of inputs a gate accepts.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT)", raw: "Digital Electronics Classic" }],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Logic Families" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In **Error-Correcting Codes**, what is the **minimum Hamming Distance ($d_{\\min}$)** required to **detect up to $k$ bit errors** and to **correct up to $t$ bit errors** respectively?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "Detect: $k$, Correct: $t + 1$" },
      { key: "B", markdown: "**Detect: $d_{\\min} \\ge k + 1$**, **Correct: $d_{\\min} \\ge 2t + 1$** (so 1-bit error correction needs $d_{\\min} = 3$)" },
      { key: "C", markdown: "Detect: $2k$, Correct: $t$" },
      { key: "D", markdown: "Detect: $2^k$, Correct: $2^t$" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- To **detect** $k$ errors: **$d_{\\min} \\ge k + 1$** (e.g., 1-bit parity gives $d_{\\min} = 2$).\n- To **correct** $t$ errors: **$d_{\\min} \\ge 2t + 1$** (e.g., **Hamming Code** uses $d_{\\min} = 3$ to correct any 1-bit error).",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["number-systems"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "hard",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT)", raw: "BUET Coding Theory" }],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Error Detection & Correction" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which type of **Shift Register** is used to convert **serial** incoming data bits (e.g., UART/network stream) into a **parallel** byte for the CPU bus?",
    },
    options: [
      { key: "A", markdown: "PISO (Parallel-In, Serial-Out)" },
      { key: "B", markdown: "**SIPO (Serial-In, Parallel-Out)**" },
      { key: "C", markdown: "PIPO (Parallel-In, Parallel-Out)" },
      { key: "D", markdown: "Ring Counter" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **SIPO** converts serial stream → parallel byte (receiver side).\n- **PISO** converts parallel byte → serial stream (transmitter side).\n- Shifting binary bits left by 1 multiplies by `2`; shifting right by 1 divides by `2`.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "AP / AE", raw: "DLD Shift Registers" }],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Registers" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown: "Simplify the Boolean expression $F = A + A \\cdot B$ using Boolean Algebra Absorption Law:",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$B$" },
      { key: "B", markdown: "**$A$**" },
      { key: "C", markdown: "$A \\cdot B$" },
      { key: "D", markdown: "$A + B$" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "By the **Absorption Law**: $A + A \\cdot B = A(1 + B) = A \\cdot 1 = \\mathbf{A}$. (Similarly, $A + \\overline{A}B = A + B$.)",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "AE / BPSC", raw: "Boolean Simplification" }],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Boolean Algebra" },
  },
];
