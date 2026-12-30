import type { SeedQuestionInput } from "./seed-questions-it-book";

/**
 * Verified Digital Electronics & Digital Logic Design (DLD) MCQ set covering
 * Number Systems & Conversions, Signed/BCD/ASCII Codes, Logic Gates,
 * Flip-Flops (SR/JK/D/T, Master-Slave), Counters, Multiplexers, and CMOS.
 */
export const SEED_QUESTIONS_DLD_BOOK: SeedQuestionInput[] = [
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown: "What is the base (radix) of the **Hexadecimal** number system, and what symbols does it use?",
    },
    options: [
      { key: "A", markdown: "Base 8 (0–7)" },
      { key: "B", markdown: "Base 10 (0–9)" },
      { key: "C", markdown: "Base 2 (0–1)" },
      { key: "D", markdown: "**Base 16** (`0–9` and `A–F`)" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "Hexadecimal is **base-16** using digits `0–9` and letters `A` (10) through `F` (15). Every 1 hex digit corresponds to exactly **4 binary bits** (1 nibble).",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["number-systems"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "PBL", post: "SO (IT)", year: 2016, raw: "PBL SO(IT) 2016" }],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown: "The binary number $(11100010)_2$ has a decimal equivalent of:",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "`252`" },
      { key: "B", markdown: "`225`" },
      { key: "C", markdown: "**`226`**" },
      { key: "D", markdown: "`220`" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "$$(11100010)_2 = 128 + 64 + 32 + 2 = \\mathbf{226}_{10}$$",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["number-systems"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [{ org: "Combined Bank", post: "SO (IT)", year: 2019, raw: "Combined Bank SO (IT) 2019" }],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown: "Convert the binary number $(1011010)_2$ into **Hexadecimal**:",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "`5B`" },
      { key: "B", markdown: "`5F`" },
      { key: "C", markdown: "**`5A`**" },
      { key: "D", markdown: "`5C`" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "Group 4 bits from the right (pad leading zero): `0101` (`5`) and `1010` (`10 = A`) $\\implies \\mathbf{(5A)_{16}}$.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["number-systems"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [{ org: "Combined Bank", post: "SO (IT)", year: 2020, raw: "Combined Bank SO (IT) 2020" }],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "Perform the Hexadecimal addition: $(B12)_{16} + (5CA)_{16} =\\; ?$",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "**$(10DC)_{16}$**" },
      { key: "B", markdown: "$(AFDC)_{16}$" },
      { key: "C", markdown: "$(1FDC)_{16}$" },
      { key: "D", markdown: "$(E1DC)_{16}$" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Add column-by-column in base 16:\n- Units: `2 + A (10) = 12 = C`\n- Sixteens: `1 + C (12) = 13 = D`\n- 256s: `B (11) + 5 = 16 = 10₁₆` (write `0`, carry `1`)\n\nResult = **$(10DC)_{16}$**.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["number-systems"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BPSC", post: "AME", year: 2019, raw: "BPSC AME 2019" }],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "What is the **largest unsigned decimal value** that can be represented using **12 binary bits**?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "`1024`" },
      { key: "B", markdown: "`2048`" },
      { key: "C", markdown: "`4096`" },
      { key: "D", markdown: "**`4095`**" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "With $n$ unsigned bits, values range from $0$ to $2^n - 1$. For $n = 12$: $2^{12} - 1 = 4096 - 1 = \\mathbf{4095}$.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["number-systems"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "AME", year: 2019, raw: "BPSC AME 2019" }],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown: "Among the following decimal numbers, which one is **NOT a divisor** of $(1001011011110000000)_2$?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$(2)_{10}$" },
      { key: "B", markdown: "$(64)_{10}$" },
      { key: "C", markdown: "$(128)_{10}$" },
      { key: "D", markdown: "**$(256)_{10}$**" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "A binary integer ending in $k$ trailing zeros is divisible by $2^1, 2^2, \\dots, 2^k$, and NOT by $2^{k+1}$. Here there are **7 trailing zeros**, so it is divisible by $2^7 = 128$ (and 64, 2) but **NOT** by $2^8 = \\mathbf{256}$.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["number-systems"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "SBL", post: "ADA", year: 2020, raw: "SBL ADA 2020" }],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Convert the octal number $(112)_8$ into **Hexadecimal**:",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "**$(4A)_{16}$**" },
      { key: "B", markdown: "$(5A)_{16}$" },
      { key: "C", markdown: "$(15)_{16}$" },
      { key: "D", markdown: "$(20)_{16}$" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "1. Octal to binary (3 bits/digit): $(112)_8 = 001\\;001\\;010_2 = 0100\\;1010_2$\n2. Group 4 bits from right: `0100` (`4`) and `1010` (`A`) $\\implies \\mathbf{(4A)_{16}}$.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["number-systems"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Number Systems" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Convert the octal number $(143)_8$ into **Decimal**:",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "`90`" },
      { key: "B", markdown: "`97`" },
      { key: "C", markdown: "**`99`**" },
      { key: "D", markdown: "`107`" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "$$(143)_8 = 1 \\times 8^2 + 4 \\times 8^1 + 3 \\times 8^0 = 64 + 32 + 3 = \\mathbf{99}_{10}$$",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["number-systems"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Number Systems" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "What is the binary equivalent of the decimal number **$(61)_{10}$**?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "`110011`" },
      { key: "B", markdown: "`11001110`" },
      { key: "C", markdown: "**`111101`**" },
      { key: "D", markdown: "`11111`" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "$61 = 32 + 16 + 8 + 4 + 0 + 1 = \\mathbf{(111101)_2}$ (shortcut: $63 = 111111_2$, subtract $2 = 10_2 \\implies 111101_2$).",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["number-systems"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Number Systems" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Memory address `200H` contains the hexadecimal byte **`3FH`**. What is its unsigned decimal value?",
    },
    options: [
      { key: "A", markdown: "**`63`**" },
      { key: "B", markdown: "`32`" },
      { key: "C", markdown: "`47`" },
      { key: "D", markdown: "`38`" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "$(3F)_{16} = 3 \\times 16^1 + 15 \\times 16^0 = 48 + 15 = \\mathbf{63}_{10}$.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["number-systems"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Number Systems" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Convert the fractional hexadecimal number $(1A5.2)_{16}$ into **Decimal**:",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "`421.25`" },
      { key: "B", markdown: "**`421.125`**" },
      { key: "C", markdown: "`405.125`" },
      { key: "D", markdown: "`421.5`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "$$(1A5.2)_{16} = 1(256) + 10(16) + 5(1) + 2(16^{-1}) = 256 + 160 + 5 + \\frac{2}{16} = \\mathbf{421.125}$$",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["number-systems"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Number Systems" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "In **8421 BCD** (Binary Coded Decimal), how is the decimal number **`9`** represented, and what is its **Excess-3** code?",
    },
    options: [
      { key: "A", markdown: "BCD: `1001` • Excess-3: **`1100`** (`9 + 3 = 12`)" },
      { key: "B", markdown: "BCD: `1111` • Excess-3: `1001`" },
      { key: "C", markdown: "BCD: `1010` • Excess-3: `1101`" },
      { key: "D", markdown: "BCD: `1000` • Excess-3: `1011`" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "- **8421 BCD** encodes each decimal digit `0–9` into 4 binary bits (`9 = 1001`; codes `1010`–`1111` are invalid in BCD).\n- **Excess-3** adds `3` to each digit (`9 + 3 = 12 = 1100`) and is a **self-complementing** unweighted code.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["number-systems"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Binary Codes" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Standard 7-bit **ASCII** defines how many characters in total (including non-printable control characters)?",
    },
    options: [
      { key: "A", markdown: "64 characters" },
      { key: "B", markdown: "**128 characters** (including 32 control characters `0–31` and `127`)" },
      { key: "C", markdown: "512 characters" },
      { key: "D", markdown: "65,536 characters" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "7-bit ASCII encodes $2^7 = \\mathbf{128}$ characters (`0–127`, where `'A' = 65`, `'a' = 97`, `'0' = 48`). Extended ASCII uses 8 bits ($256$), while **Unicode** supports all global scripts.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["number-systems"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Character Codes" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Which of the following number systems is **NOT a positional** number system?",
    },
    options: [
      { key: "A", markdown: "Binary" },
      { key: "B", markdown: "Octal" },
      { key: "C", markdown: "**Roman Numerals**" },
      { key: "D", markdown: "Hexadecimal" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**Roman Numerals** (`I, V, X, L, C, D, M`) are **non-positional** (symbols keep fixed base values regardless of column weights), unlike Binary, Octal, Decimal, and Hexadecimal.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["number-systems"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Number Systems" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown: "What logic function is produced by adding an **inverter (NOT gate)** to **every input AND to the output** of an **AND gate**?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "NAND" },
      { key: "B", markdown: "NOR" },
      { key: "C", markdown: "**OR**" },
      { key: "D", markdown: "XOR" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "By **De Morgan's Law**:\n$$\\overline{\\overline{A} \\cdot \\overline{B}} = \\overline{\\overline{A}} + \\overline{\\overline{B}} = \\mathbf{A + B \\text{ (OR gate)}}$$",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Logic Gates" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Which logic gate outputs `1` **only when its two inputs are different**, and is widely used for **parity generation/checking** and binary addition?",
    },
    options: [
      { key: "A", markdown: "AND" },
      { key: "B", markdown: "OR" },
      { key: "C", markdown: "**XOR (Exclusive-OR)**" },
      { key: "D", markdown: "NOR" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**XOR** ($A \\oplus B$) returns `1` iff an **odd** number of inputs are `1` (so `1 XOR 1 = 0`, `1 XOR 0 = 1`). Its complement **XNOR** returns `1` when inputs are equal (equality comparator).",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Logic Gates" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Electrically, an **AND gate** and an **OR gate** can be modeled respectively as switches connected in:",
    },
    options: [
      { key: "A", markdown: "Parallel and Series" },
      { key: "B", markdown: "**Series (AND)** and **Parallel (OR)**" },
      { key: "C", markdown: "Both in Series" },
      { key: "D", markdown: "Both in Parallel" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **AND gate (Series switches):** Current flows (output `1`) ONLY if **all** switches are closed (`1`).\n- **OR gate (Parallel switches):** Current flows if **at least one** switch is closed (`1`).",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Logic Gates" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "The output of a **NAND gate** is **LOW (`0`)** ONLY when:",
    },
    options: [
      { key: "A", markdown: "Any one input is LOW" },
      { key: "B", markdown: "All inputs are LOW" },
      { key: "C", markdown: "**All inputs are HIGH (`1`)**" },
      { key: "D", markdown: "Inputs are different" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "`NAND = NOT(AND)`. Since `AND` is `1` only when all inputs are `1`, **`NAND` is `0` ONLY when all inputs are `1`** (and `1` otherwise).",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Logic Gates" },
  },
  {
    language: "mixed",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "**SR Flip-Flop** এবং **JK Flip-Flop**-এর মধ্যে মূল কার্যকরী পার্থক্য কোনটি?",
    },
    options: [
      { key: "A", markdown: "JK Flip-Flop-এ কোনো clock লাগে না" },
      { key: "B", markdown: "SR-এ `S=1, R=1` হলো **Invalid/Forbidden state**, কিন্তু **JK Flip-Flop**-এ **`J=1, K=1` বৈধভাবে আউটপুট Toggle (`Q → Q'`) করে**" },
      { key: "C", markdown: "SR Flip-Flop-এর আউটপুট complementary নয়" },
      { key: "D", markdown: "JK Flip-Flop শুধুমাত্র 1টি ইনপুট নেয়" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "SR Flip-Flop-এ `S=1, R=1` একসাথে দিলে অসংজ্ঞায়িত (invalid) অবস্থা তৈরি হয়। **JK Flip-Flop** feedback ব্যবহার করে এই সমস্যা দূর করে এবং `J=1, K=1` ইনপুটে আউটপুট **Toggle** করে।",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Flip-Flops" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In a level-triggered **JK Flip-Flop** with `J = 1, K = 1`, continuous toggling during a long clock pulse is known as the **Race-Around Condition**. Which circuit eliminates it?",
    },
    options: [
      { key: "A", markdown: "SR Latch" },
      { key: "B", markdown: "**Master-Slave JK Flip-Flop** (or Edge-Triggered JK Flip-Flop)" },
      { key: "C", markdown: "Half Adder" },
      { key: "D", markdown: "2:1 Multiplexer" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "When clock pulse width $t_p > t_{\\text{pd}}$ (propagation delay) with `J=K=1`, output toggles uncontrollably (**Race-Around Condition**). A **Master-Slave** (or edge-triggered) JK flip-flop allows at most one toggle per clock cycle.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Flip-Flops" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What is the fundamental triggering difference between a **Latch** and a **Flip-Flop**?",
    },
    options: [
      { key: "A", markdown: "A Latch is edge-triggered; a Flip-Flop is level-sensitive" },
      { key: "B", markdown: "A **Latch is level-sensitive** (transparent while enable is active); a **Flip-Flop is edge-triggered** (changes state only on rising `0→1` or falling `1→0` clock transition)" },
      { key: "C", markdown: "A Latch cannot store 1 bit" },
      { key: "D", markdown: "Flip-Flops are combinational circuits" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Latches** respond continuously whenever the enable/clock level is high (level-sensitive), whereas **Flip-Flops** sample inputs strictly on a clock edge (`0→1` positive edge or `1→0` negative edge), improving synchronous timing stability.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Sequential Circuits" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which flip-flop is primarily used to build **Data Storage Registers** and **Shift Registers**, and which flip-flop toggles when its single input equals `1`?",
    },
    options: [
      { key: "A", markdown: "SR Flip-Flop and D Flip-Flop" },
      { key: "B", markdown: "**D (Data/Delay) Flip-Flop** for registers; **T (Toggle) Flip-Flop** for toggling (`T = 1`)" },
      { key: "C", markdown: "T Flip-Flop for registers; SR for toggling" },
      { key: "D", markdown: "AND gate and OR gate" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **D Flip-Flop** ($Q_{\\text{next}} = D$): ideal for CPU registers, buffers, and shift registers.\n- **T Flip-Flop** ($Q_{\\text{next}} = T \\oplus Q$): built by tying `J = K = T`, ideal for binary counters & frequency dividers.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Flip-Flops" },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "buet",
    stem: {
      markdown: "Among the major IC logic families (`DTL`, `TTL`, `ECL`, `CMOS`), which family dissipates the **minimum static power** (and which is the fastest)?",
    },
    options: [
      { key: "A", markdown: "ECL lowest power; CMOS fastest" },
      { key: "B", markdown: "**CMOS** dissipates minimum power (highest packing density); **ECL** is the fastest" },
      { key: "C", markdown: "TTL dissipates minimum power; DTL is fastest" },
      { key: "D", markdown: "DTL dissipates minimum power; TTL is fastest" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **CMOS** (*Complementary Metal-Oxide-Semiconductor*): ultra-low static power dissipation and high noise immunity (used in virtually all modern CPUs/RAM).\n- **ECL** (*Emitter-Coupled Logic*): highest speed (non-saturating transistors), highest power.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Chapter Model Test" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which of the following is a **Combinational Logic Circuit** (output depends strictly on present inputs, no memory), and what is the function of a **Multiplexer (MUX)**?",
    },
    options: [
      { key: "A", markdown: "Flip-Flop; stores 1 byte of data" },
      { key: "B", markdown: "**Multiplexer** (combinational); **selects one input line out of many** and routes it to a single output line" },
      { key: "C", markdown: "Ripple Counter; decodes binary to decimal" },
      { key: "D", markdown: "Shift Register; amplifies analog signals" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **Combinational (memoryless):** Adders, Subtractors, **Multiplexers (MUX)**, Demultiplexers (DEMUX), Encoders, Decoders.\n- **Sequential (has memory/feedback):** Latches, Flip-Flops, Counters, Registers.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Combinational Circuits" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "A **4-bit binary ripple counter** (MOD-16) has how many distinct count states, and what is the **maximum count value** it reaches before rolling back to `0`?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "8 states (0 to 7)" },
      { key: "B", markdown: "**16 states (`0` to `15`)**" },
      { key: "C", markdown: "32 states (0 to 31)" },
      { key: "D", markdown: "4 states (0 to 3)" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "An $n$-bit binary counter has **$2^n$ distinct states** counting from $0$ to $2^n - 1$. For $n = 4$: **$2^4 = 16$ states (`0000` = 0 through `1111` = 15)**.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Counters" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "How is **$-7$** represented in **16-bit Signed-Magnitude** binary format?",
    },
    options: [
      { key: "A", markdown: "`0000 0000 0000 0111`" },
      { key: "B", markdown: "**`1000 0000 0000 0111`**" },
      { key: "C", markdown: "`1111 1111 1111 1001`" },
      { key: "D", markdown: "`1111 1111 1111 1000`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **Signed-Magnitude:** MSB sign bit = `1` (negative) + magnitude `7` (`0111`) = **`1000 0000 0000 0111`**.\n- (Note: In **2's complement**, `-7` is `1111 1111 1111 1001`, which avoids having two zeros `+0` and `-0`.)",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["number-systems"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Digital Logic Design", section: "Signed Representation" },
  },
];
