import type { SeedQuestionInput } from "./seed-questions-it-book";

/**
 * High-Yield Technical IT & CSE Practice Model Tests Pack (40 solved & verified MCQs)
 * Drawn from full-length GATE/BUET/BPSC/Bank IT style Model Tests (Sets 01–10).
 * Every calculation, circuit rule, and C/Java/Python output is independently verified.
 * Zero third-party book or coaching branding.
 */
export const SEED_QUESTIONS_MODEL_TESTS: SeedQuestionInput[] = [
  // ======================== Digital Logic, Architecture & Microprocessor (8 Qs) ========================
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "buet",
    stem: {
      markdown:
        "How many **`3-to-8` line decoders** with an enable input are needed to construct a **`6-to-64` line decoder** without using any other logic gates?",
    },
    options: [
      { key: "A", markdown: "7" },
      { key: "B", markdown: "8" },
      { key: "C", markdown: "9" },
      { key: "D", markdown: "10" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "Output stage needs $64 / 8 = 8$ decoders. To select which of those 8 decoders is enabled using the top 3 address bits, add **$1$** more `3-to-8` decoder. Total $= 8 + 1 =$ **`9` decoders**.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "Mock Test", post: "CSE / IT Officer", year: 2026, raw: "Full Mock Test 01" }],
    bookSource: { bookTitle: "", chapter: "Model Tests", section: "Mock Set 01" },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "buet",
    stem: {
      markdown:
        "What is the **minimum number of 2-input NOR gates** required to implement the Boolean function **$F = (A + B) \\cdot C$**? *(Hint: simplify via De Morgan's Law!)*",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "2" },
      { key: "B", markdown: "3" },
      { key: "C", markdown: "4" },
      { key: "D", markdown: "5" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Rewrite using only NOR: $(A+B)C = \\overline{\\overline{A+B} + \\overline{C}}$:\n1. Gate 1: $\\overline{A+B}$ (NOR of `A, B`)\n2. Gate 2: $\\overline{C}$ (NOR of `C, C`)\n3. Gate 3: NOR of Gate 1 & Gate 2 → **`3` NOR gates**.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "Mock Test", post: "CSE / IT Officer", year: 2026, raw: "Full Mock Test 01" }],
    bookSource: { bookTitle: "", chapter: "Model Tests", section: "Mock Set 01" },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "buet",
    stem: {
      markdown:
        "What is the minimum number of **JK Flip-Flops** required to construct a **synchronous counter** with the repeating count sequence **`(0, 0, 1, 1, 2, 2, 3, 3, 0, 0, ...)`**?",
    },
    options: [
      { key: "A", markdown: "2" },
      { key: "B", markdown: "3" },
      { key: "C", markdown: "4" },
      { key: "D", markdown: "5" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "The sequence repeats every **`8` states** (each of `0, 1, 2, 3` appears **twice** with distinct next transitions). Since $2^3 = 8$, the minimum number of flip-flops is **`3`**.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "hard",
    examTags: [{ org: "Mock Test", post: "CSE / IT Officer", year: 2026, raw: "Full Mock Test 03" }],
    bookSource: { bookTitle: "", chapter: "Model Tests", section: "Mock Set 03" },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "buet",
    stem: {
      markdown:
        "What is the minimum number of **Full-Adders** and **Half-Adders** required to add two **16-bit binary numbers** (with no input carry)?",
    },
    options: [
      { key: "A", markdown: "8 Full-Adders, 8 Half-Adders" },
      { key: "B", markdown: "1 Half-Adder, 15 Full-Adders" },
      { key: "C", markdown: "16 Half-Adders, 0 Full-Adders" },
      { key: "D", markdown: "4 Half-Adders, 12 Full-Adders" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Bit 0 (LSB) has no carry-in, so **1 Half-Adder** suffices. The remaining 15 bits require carry-in from the previous stage → **`15` Full-Adders**.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Mock Test", post: "CSE / IT Officer", year: 2026, raw: "Full Mock Test 03" }],
    bookSource: { bookTitle: "", chapter: "Model Tests", section: "Mock Set 03" },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "bank",
    stem: {
      markdown:
        "What is the **smallest signed integer** that can be represented by an **8-bit number in 2's complement form**?",
    },
    options: [
      { key: "A", markdown: "-256" },
      { key: "B", markdown: "-128" },
      { key: "C", markdown: "-127" },
      { key: "D", markdown: "0" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "An $n$-bit signed 2's complement range is $[-2^{n-1},\\, 2^{n-1} - 1]$. For $n = 8$: $[-128,\\, +127]$ → smallest is **`-128`** (`10000000`).",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["number-systems"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [{ org: "Mock Test", post: "CSE / IT Officer", year: 2026, raw: "Full Mock Test 10" }],
    bookSource: { bookTitle: "", chapter: "Model Tests", section: "Mock Set 10" },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "buet",
    stem: {
      markdown:
        "The **Intel 8085** microprocessor has how many **hardware interrupt pins**, and what is the **addressable memory space** of the **Intel 8086**?",
    },
    options: [
      { key: "A", markdown: "3 interrupts; 64 KB" },
      { key: "B", markdown: "4 interrupts; 512 KB" },
      { key: "C", markdown: "5 hardware interrupts (TRAP, RST 7.5, RST 6.5, RST 5.5, INTR); 1 MB" },
      { key: "D", markdown: "8 interrupts; 4 GB" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**8085** has **`5` hardware interrupts**: `TRAP` (non-maskable, highest), `RST 7.5`, `RST 6.5`, `RST 5.5`, and `INTR`. **8086** has a 20-bit address bus → $2^{20} =$ **`1 MB`**.",
    },
    subjectSlug: "computer-architecture",
    topicSlugs: ["cpu-cache-pipeline"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Mock Test", post: "CSE / IT Officer", year: 2026, raw: "Full Mock Test 10" }],
    bookSource: { bookTitle: "", chapter: "Model Tests", section: "Mock Set 10" },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "buet",
    stem: {
      markdown: "A **slow memory device** can be interfaced cleanly to the **8085 microprocessor** by asserting which control pin to insert wait states?",
    },
    options: [
      { key: "A", markdown: "`INTR`" },
      { key: "B", markdown: "`RESET IN`" },
      { key: "C", markdown: "`HOLD`" },
      { key: "D", markdown: "`READY`" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "Pulling the **`READY`** pin LOW inserts wait states so the 8085 pauses until slow memory or I/O devices are ready to complete a read/write cycle.",
    },
    subjectSlug: "computer-architecture",
    topicSlugs: ["cpu-cache-pipeline"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "Mock Test", post: "CSE / IT Officer", year: 2026, raw: "Full Mock Test 10" }],
    bookSource: { bookTitle: "", chapter: "Model Tests", section: "Mock Set 10" },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "buet",
    stem: {
      markdown: "Which Boolean expression does **NOT** represent **Exclusive-NOR (XNOR)** of $x$ and $y$?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$xy + \\overline{x}\\,\\overline{y}$" },
      { key: "B", markdown: "$x \\oplus \\overline{y}$" },
      { key: "C", markdown: "$\\overline{x} \\oplus y$" },
      { key: "D", markdown: "$\\overline{x} \\oplus \\overline{y}$" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "$x \\odot y = xy + \\overline{x}\\,\\overline{y} = x \\oplus \\overline{y} = \\overline{x} \\oplus y$. However, $\\overline{x} \\oplus \\overline{y} = \\overline{x}y + x\\overline{y} =$ **`x ⊕ y` (XOR)** — NOT XNOR!",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "Mock Test", post: "CSE / IT Officer", year: 2026, raw: "Full Mock Test 01" }],
    bookSource: { bookTitle: "", chapter: "Model Tests", section: "Mock Set 01" },
  },

  // ======================== Data Structures & Algorithms (10 Qs) ========================
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "buet",
    stem: {
      markdown:
        "Evaluate the following **postfix expression**: **`10  5  +  60  6  /  *  8  -`**",
    },
    options: [
      { key: "A", markdown: "284" },
      { key: "B", markdown: "213" },
      { key: "C", markdown: "142" },
      { key: "D", markdown: "71" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "Step-by-step stack evaluation:\n- `10 5 +` → `15`\n- `60 6 /` → `10`\n- `15 10 *` → `150`\n- `150 8 -` → **`142`**",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Mock Test", post: "CSE / IT Officer", year: 2026, raw: "Full Mock Test 01" }],
    bookSource: { bookTitle: "", chapter: "Model Tests", section: "Mock Set 01" },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "buet",
    stem: {
      markdown:
        "What is the **minimum number of stacks** required to implement a **FIFO Queue**, and what is the **minimum number of queues** required to implement a **LIFO Stack**?",
    },
    options: [
      { key: "A", markdown: "2 stacks; 2 queues" },
      { key: "B", markdown: "3 stacks; 2 queues" },
      { key: "C", markdown: "2 stacks; 3 queues" },
      { key: "D", markdown: "1 stack; 2 queues" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "You need a minimum of **`2` stacks** to simulate a Queue (input + output reversal stack) and **`2` queues** to simulate a Stack (standard textbook result).",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Mock Test", post: "CSE / IT Officer", year: 2026, raw: "Full Mock Test 01" }],
    bookSource: { bookTitle: "", chapter: "Model Tests", section: "Mock Set 01" },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "buet",
    stem: {
      markdown:
        "A 3-dimensional array is declared as **`A(1:8, -5:5, -10:5)`**. How many total elements are contained in array `A`?",
    },
    options: [
      { key: "A", markdown: "1200" },
      { key: "B", markdown: "1408" },
      { key: "C", markdown: "1050" },
      { key: "D", markdown: "880" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Length of each dimension = `upper - lower + 1`:\n- Dim 1: $8 - 1 + 1 = 8$\n- Dim 2: $5 - (-5) + 1 = 11$\n- Dim 3: $5 - (-10) + 1 = 16$\nTotal $= 8 \\times 11 \\times 16 =$ **`1408`**.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["complexity-sorting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Mock Test", post: "CSE / IT Officer", year: 2026, raw: "Full Mock Test 06" }],
    bookSource: { bookTitle: "", chapter: "Model Tests", section: "Mock Set 06" },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "buet",
    stem: {
      markdown:
        "In an **unordered list of $n$ distinct elements** ($n \\ge 3$), what is the time complexity of finding **any one element that is neither the maximum nor the minimum**?",
    },
    options: [
      { key: "A", markdown: "$O(n \\log n)$" },
      { key: "B", markdown: "$O(n)$" },
      { key: "C", markdown: "$O(\\log n)$" },
      { key: "D", markdown: "$O(1)$" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "Simply pick the **first 3 elements** and return their median (at most 3 comparisons) — strictly **`O(1)`** independent of $n$!",
    },
    subjectSlug: "dsa",
    topicSlugs: ["complexity-sorting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "Mock Test", post: "CSE / IT Officer", year: 2026, raw: "Full Mock Test 06" }],
    bookSource: { bookTitle: "", chapter: "Model Tests", section: "Mock Set 06" },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "buet",
    stem: {
      markdown:
        "Using the **Optimal Merge Pattern (Greedy)**, what is the **minimum total number of record movements** required to merge five sorted files of sizes **`A(20), B(10), C(15), D(5), E(25)`**?",
    },
    options: [
      { key: "A", markdown: "165" },
      { key: "B", markdown: "190" },
      { key: "C", markdown: "175" },
      { key: "D", markdown: "145" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Always merge the two smallest:\n1. `5 + 10 = 15` (remaining: `15, 15, 20, 25`)\n2. `15 + 15 = 30` (remaining: `20, 25, 30`)\n3. `20 + 25 = 45` (remaining: `30, 45`)\n4. `30 + 45 = 75`\nTotal $= 15 + 30 + 45 + 75 =$ **`165`**.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "Mock Test", post: "CSE / IT Officer", year: 2026, raw: "Full Mock Test 06" }],
    bookSource: { bookTitle: "", chapter: "Model Tests", section: "Mock Set 06" },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "buet",
    stem: {
      markdown: "What is the optimal time complexity of performing **Jump Search** on a sorted array of $n$ elements?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$O(\\log n)$" },
      { key: "B", markdown: "$O(\\sqrt{n})$" },
      { key: "C", markdown: "$O(n)$" },
      { key: "D", markdown: "$O(n \\log n)$" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "With optimal block step size $m = \\sqrt{n}$, Jump Search performs at most $\\sqrt{n}$ jumps plus $\\sqrt{n}$ linear comparisons → **`O(√n)`**.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["complexity-sorting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Mock Test", post: "CSE / IT Officer", year: 2026, raw: "Full Mock Test 07" }],
    bookSource: { bookTitle: "", chapter: "Model Tests", section: "Mock Set 07" },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "buet",
    stem: {
      markdown: "Which of the following graph algorithms is **NOT a greedy algorithm**?",
    },
    options: [
      { key: "A", markdown: "Dijkstra's shortest path algorithm" },
      { key: "B", markdown: "Prim's MST algorithm" },
      { key: "C", markdown: "Kruskal's MST algorithm" },
      { key: "D", markdown: "Bellman-Ford shortest path algorithm" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "**Bellman-Ford** uses **Dynamic Programming** (relaxing all edges $|V|-1$ times to handle negative edge weights). Dijkstra, Prim, and Kruskal are greedy algorithms.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Mock Test", post: "CSE / IT Officer", year: 2026, raw: "Full Mock Test 07" }],
    bookSource: { bookTitle: "", chapter: "Model Tests", section: "Mock Set 07" },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "buet",
    stem: {
      markdown:
        "Which of the following is **TRUE** about **Huffman Coding**?",
    },
    options: [
      { key: "A", markdown: "Huffman coding is lossy in some cases" },
      { key: "B", markdown: "No codeword is a prefix of any other codeword (prefix-free)" },
      { key: "C", markdown: "It always assigns equal-length bit codes to every symbol" },
      { key: "D", markdown: "It runs in $O(n^3)$ time" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Huffman Coding** produces an optimal **lossless prefix-free** variable-length code where no character's code is a prefix of another (stored as leaves of a binary tree).",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Mock Test", post: "CSE / IT Officer", year: 2026, raw: "Full Mock Test 07" }],
    bookSource: { bookTitle: "", chapter: "Model Tests", section: "Mock Set 07" },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "buet",
    stem: {
      markdown: "Which data structure is best suited to check whether an arithmetic expression has **balanced parentheses**?",
    },
    options: [
      { key: "A", markdown: "Queue" },
      { key: "B", markdown: "Stack" },
      { key: "C", markdown: "Tree" },
      { key: "D", markdown: "Linked List" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A **Stack (LIFO)** matches each closing bracket with the most recently opened unmatched bracket in $O(n)$ time.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Mock Test", post: "CSE / IT Officer", year: 2026, raw: "Full Mock Test 01" }],
    bookSource: { bookTitle: "", chapter: "Model Tests", section: "Mock Set 01" },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "buet",
    stem: {
      markdown:
        "A **Decision Tree** that correctly sorts $n$ distinct elements using pairwise comparisons must have height at least:",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$\\lceil \\log_2(n!) \\rceil = \\Omega(n \\log n)$" },
      { key: "B", markdown: "$O(n)$" },
      { key: "C", markdown: "$O(\\log n)$" },
      { key: "D", markdown: "$O(n^2)$" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "There are $n!$ possible permutations (leaves), and a binary decision tree of height $h$ has at most $2^h$ leaves. Thus $2^h \\ge n! \\Rightarrow h \\ge \\lceil \\log_2(n!) \\rceil = \\Omega(n \\log n)$.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["complexity-sorting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "Mock Test", post: "CSE / IT Officer", year: 2026, raw: "Full Mock Test 06" }],
    bookSource: { bookTitle: "", chapter: "Model Tests", section: "Mock Set 06" },
  },

  // ======================== Programming (C, Java, Python) & Compilers (8 Qs) ========================
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "bank",
    stem: {
      markdown: "What will be the output of the following **Python** statement?",
      code: `print(type(type(int)))`,
      codeLang: "python",
    },
    options: [
      { key: "A", markdown: "`<class 'int'>`" },
      { key: "B", markdown: "`<class 'type'>`" },
      { key: "C", markdown: "`Error`" },
      { key: "D", markdown: "`0`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "`type(int)` returns `<class 'type'>`, and `type(type)` is itself the metaclass **`<class 'type'>`**.",
    },
    subjectSlug: "programming-oop",
    topicSlugs: ["oop-concepts"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "Mock Test", post: "CSE / IT Officer", year: 2026, raw: "Full Mock Test 01" }],
    bookSource: { bookTitle: "", chapter: "Model Tests", section: "Mock Set 01" },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "buet",
    stem: {
      markdown: "What is the output of the following **C** snippet?",
      code: `#include <stdio.h>\nint main() {\n    int c = 5, no = 10;\n    do {\n        no /= c;\n    } while (c--);\n    printf("%d\\n", no);\n    return 0;\n}`,
      codeLang: "c",
    },
    options: [
      { key: "A", markdown: "`1`" },
      { key: "B", markdown: "Runtime Error (Division by zero)" },
      { key: "C", markdown: "`0`" },
      { key: "D", markdown: "Compiler Error" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Trace `c--`: when `c` becomes `1`, `while (1)` evaluates **true** and decrements `c` to **`0`**. On the next iteration, `no /= 0` triggers a **Runtime Error (Division by zero)**!",
    },
    subjectSlug: "programming-oop",
    topicSlugs: ["c-cpp-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "Mock Test", post: "CSE / IT Officer", year: 2026, raw: "Full Mock Test 03" }],
    bookSource: { bookTitle: "", chapter: "Model Tests", section: "Mock Set 03" },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "buet",
    stem: {
      markdown: "What happens when you compile the following **C** code?",
      code: `#include <stdio.h>\nstruct st {\n    int x;\n    static int y;\n};\nint main() {\n    printf("%d", sizeof(struct st));\n    return 0;\n}`,
      codeLang: "c",
    },
    options: [
      { key: "A", markdown: "`4`" },
      { key: "B", markdown: "`8`" },
      { key: "C", markdown: "Compiler Error" },
      { key: "D", markdown: "Runtime Error" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**C vs C++ Trap!** In **C**, `static` data members are **NOT permitted inside a `struct`** → **Compiler Error** (this is valid only in C++ where `sizeof` would be `4`).",
    },
    subjectSlug: "programming-oop",
    topicSlugs: ["c-cpp-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "Mock Test", post: "CSE / IT Officer", year: 2026, raw: "Full Mock Test 05" }],
    bookSource: { bookTitle: "", chapter: "Model Tests", section: "Mock Set 05" },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "buet",
    stem: {
      markdown: "What happens when you compile the following **Java** code?",
      code: `class Main {\n    public static void main(String[] args) {\n        System.out.println(fun());\n    }\n    static int fun(int x = 0) {\n        return x;\n    }\n}`,
      codeLang: "java",
    },
    options: [
      { key: "A", markdown: "`0`" },
      { key: "B", markdown: "Garbage Value" },
      { key: "C", markdown: "Compiler Error" },
      { key: "D", markdown: "Runtime Error" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "Unlike C++ and Python, **Java does NOT support default method parameter values** (`int x = 0`) → **Compiler Error**.",
    },
    subjectSlug: "programming-java",
    topicSlugs: ["java-core"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Mock Test", post: "CSE / IT Officer", year: 2026, raw: "Full Mock Test 06" }],
    bookSource: { bookTitle: "", chapter: "Model Tests", section: "Mock Set 06" },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "buet",
    stem: {
      markdown: "How many **lexical tokens** are contained in the following C statement?\n```c\nprintf(\"i = %d, &i = %x\", i, &i);\n```",
    },
    options: [
      { key: "A", markdown: "5" },
      { key: "B", markdown: "8" },
      { key: "C", markdown: "10" },
      { key: "D", markdown: "12" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "Counting each token: `printf` (1), `(` (2), `\"i = %d, &i = %x\"` (3), `,` (4), `i` (5), `,` (6), `&` (7), `i` (8), `)` (9), `;` (10) → **`10` tokens**.",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["compiler-design"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "Mock Test", post: "CSE / IT Officer", year: 2026, raw: "Full Mock Test 01" }],
    bookSource: { bookTitle: "", chapter: "Model Tests", section: "Mock Set 01" },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "buet",
    stem: {
      markdown:
        "In **Automata Theory**, what is the **minimum number of states** in a **DFA** that accepts all binary strings having an **odd number of `0`s** (with any number of `1`s)?",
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
        "Only **`2` states** are needed: `q0` (even `0`s, start state) and `q1` (odd `0`s, accepting state). Input `1` self-loops; input `0` toggles between `q0` and `q1`.",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["automata-theory"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Mock Test", post: "CSE / IT Officer", year: 2026, raw: "Full Mock Test 08" }],
    bookSource: { bookTitle: "", chapter: "Model Tests", section: "Mock Set 08" },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "buet",
    stem: {
      markdown:
        "The **Pumping Lemma for Regular Languages** is generally used for proving that:",
    },
    options: [
      { key: "A", markdown: "two regular expressions are equivalent" },
      { key: "B", markdown: "a grammar is unambiguous" },
      { key: "C", markdown: "a given language is regular" },
      { key: "D", markdown: "a given language is NOT regular" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "The **Pumping Lemma** (built on the **pigeonhole principle**) is a *necessary* condition—used strictly by contradiction to prove that a language is **NOT regular**.",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["automata-theory"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Mock Test", post: "CSE / IT Officer", year: 2026, raw: "Full Mock Test 10" }],
    bookSource: { bookTitle: "", chapter: "Model Tests", section: "Mock Set 10" },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "buet",
    stem: {
      markdown: "In **C++**, which operator **should be overloaded as a global (non-member / `friend`) function** rather than a member function?",
    },
    options: [
      { key: "A", markdown: "Postfix `++`" },
      { key: "B", markdown: "Subscript `[]`" },
      { key: "C", markdown: "Stream Insertion `<<`" },
      { key: "D", markdown: "Assignment `=`" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "For `cout << obj`, the left-hand operand is `std::ostream` (`cout`), not our user-defined class—so **`<<`** (and `>>`) must be overloaded as a **non-member (`friend`) global function**.",
    },
    subjectSlug: "programming-oop",
    topicSlugs: ["oop-concepts"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Mock Test", post: "CSE / IT Officer", year: 2026, raw: "Full Mock Test 07" }],
    bookSource: { bookTitle: "", chapter: "Model Tests", section: "Mock Set 07" },
  },

  // ======================== OS, Networking, DBMS, SE & Security (14 Qs) ========================
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "buet",
    stem: {
      markdown: "Which **page replacement algorithm** is famously known to suffer from **Belady's Anomaly** (more page frames causing *more* page faults)?",
    },
    options: [
      { key: "A", markdown: "FIFO" },
      { key: "B", markdown: "LRU" },
      { key: "C", markdown: "Optimal (Belady's Min)" },
      { key: "D", markdown: "Both LRU and FIFO" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**FIFO** is not a stack algorithm and suffers from **Belady's Anomaly**. Stack algorithms (**LRU** and **Optimal**) never exhibit Belady's Anomaly.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["os-memory-paging"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Mock Test", post: "CSE / IT Officer", year: 2026, raw: "Full Mock Test 01" }],
    bookSource: { bookTitle: "", chapter: "Model Tests", section: "Mock Set 01" },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "buet",
    stem: {
      markdown:
        "Which OS module actually **gives control of the CPU** to the process selected by the **short-term scheduler** (performing context switch & user-mode switch)?",
    },
    options: [
      { key: "A", markdown: "Dispatcher" },
      { key: "B", markdown: "Interrupt Handler" },
      { key: "C", markdown: "Long-term Scheduler" },
      { key: "D", markdown: "Linker" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "The **Dispatcher** handles the actual context switch, mode switch to user mode, and jump to the process's resume location after the short-term scheduler selects it.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["os-scheduling-deadlock"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Mock Test", post: "CSE / IT Officer", year: 2026, raw: "Full Mock Test 08" }],
    bookSource: { bookTitle: "", chapter: "Model Tests", section: "Mock Set 08" },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "buet",
    stem: {
      markdown: "In a computer system with **$n$ CPUs**, what is the **maximum number of processes** that can be in the **Ready state**?",
    },
    options: [
      { key: "A", markdown: "$n$" },
      { key: "B", markdown: "$2n$" },
      { key: "C", markdown: "Independent of $n$ (depends on memory/OS limits)" },
      { key: "D", markdown: "$n^2$" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "At most $n$ processes can be *Running* simultaneously on $n$ CPUs, but the number of processes waiting in the **Ready queue** is **independent of $n$**.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["os-scheduling-deadlock"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Mock Test", post: "CSE / IT Officer", year: 2026, raw: "Full Mock Test 08" }],
    bookSource: { bookTitle: "", chapter: "Model Tests", section: "Mock Set 08" },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "buet",
    stem: {
      markdown:
        "In the **slow-start phase** of the **TCP Congestion Control** algorithm, how does the congestion window (`cwnd`) grow per RTT?",
    },
    options: [
      { key: "A", markdown: "Does not increase" },
      { key: "B", markdown: "Increases linearly" },
      { key: "C", markdown: "Increases exponentially (doubles each RTT)" },
      { key: "D", markdown: "Increases quadratically" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "Despite its name, TCP **Slow Start** grows `cwnd` **exponentially** (doubles every RTT until `ssthresh`), after which Congestion Avoidance switches to **linear** growth (AIMD).",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["protocols-routing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Mock Test", post: "CSE / IT Officer", year: 2026, raw: "Full Mock Test 03" }],
    bookSource: { bookTitle: "", chapter: "Model Tests", section: "Mock Set 03" },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "buet",
    stem: {
      markdown:
        "Four channels are multiplexed using **TDM**. If each channel sends **`100 bytes/second`** and we multiplex **`1 byte per channel`**, what is the minimum **bit rate** for the shared link?",
    },
    options: [
      { key: "A", markdown: "400 bps" },
      { key: "B", markdown: "800 bps" },
      { key: "C", markdown: "1600 bps" },
      { key: "D", markdown: "3200 bps" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "Aggregate byte rate $= 4 \\times 100 = 400\\,\\text{bytes/s}$. Converting to bits/sec: $400 \\times 8 =$ **`3200 bps`**.",
    },
    subjectSlug: "data-communication",
    topicSlugs: ["transmission-media"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Mock Test", post: "CSE / IT Officer", year: 2026, raw: "Full Mock Test 05" }],
    bookSource: { bookTitle: "", chapter: "Model Tests", section: "Mock Set 05" },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "buet",
    stem: {
      markdown: "Which of the following is **NOT** a valid field in a standard **TCP header**?",
    },
    options: [
      { key: "A", markdown: "Sequence number" },
      { key: "B", markdown: "Fragment offset" },
      { key: "C", markdown: "Checksum" },
      { key: "D", markdown: "Window size" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Fragment offset** belongs to the **IPv4 header** (Network Layer), not the TCP header.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["osi-tcpip"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Mock Test", post: "CSE / IT Officer", year: 2026, raw: "Full Mock Test 05" }],
    bookSource: { bookTitle: "", chapter: "Model Tests", section: "Mock Set 05" },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "bank",
    stem: {
      markdown: "Which **email extension protocol** enables transfer of **multimedia attachments** (audio, images, video, non-ASCII text) over email?",
    },
    options: [
      { key: "A", markdown: "IMAP" },
      { key: "B", markdown: "SMTP" },
      { key: "C", markdown: "POP3" },
      { key: "D", markdown: "MIME" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "**MIME (Multipurpose Internet Mail Extensions)** encodes binary/multimedia attachments and non-ASCII text so SMTP can carry them.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["protocols-routing"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [{ org: "Mock Test", post: "CSE / IT Officer", year: 2026, raw: "Full Mock Test 03" }],
    bookSource: { bookTitle: "", chapter: "Model Tests", section: "Mock Set 03" },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "buet",
    stem: {
      markdown: "Which **normal form** is generally considered **adequate** for most practical relational database designs (removing partial & transitive dependencies)?",
    },
    options: [
      { key: "A", markdown: "2NF" },
      { key: "B", markdown: "5NF" },
      { key: "C", markdown: "4NF" },
      { key: "D", markdown: "3NF" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "**3NF (Third Normal Form)** balances redundancy elimination, dependency preservation, and lossless-join decomposition, making it the standard production target.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["normalization-keys"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Mock Test", post: "CSE / IT Officer", year: 2026, raw: "Full Mock Test 07" }],
    bookSource: { bookTitle: "", chapter: "Model Tests", section: "Mock Set 07" },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "buet",
    stem: {
      markdown: "In **bottom-up / top-down integration testing**, a **Stub** is defined as:",
    },
    options: [
      { key: "A", markdown: "a simple dummy/incomplete version of a called lower-level module used during top-down testing" },
      { key: "B", markdown: "a complete production database server" },
      { key: "C", markdown: "a hardware firewall" },
      { key: "D", markdown: "an automated deployment script" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "In **Top-Down** testing, missing lower-level called modules are replaced by **Stubs**. In **Bottom-Up** testing, missing higher-level calling modules are replaced by **Drivers**.",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-agile-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Mock Test", post: "CSE / IT Officer", year: 2026, raw: "Full Mock Test 07" }],
    bookSource: { bookTitle: "", chapter: "Model Tests", section: "Mock Set 07" },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "bank",
    stem: {
      markdown: "Which **GoF Structural Design Pattern** provides a surrogate or placeholder to **control/restrict access** to another object?",
    },
    options: [
      { key: "A", markdown: "Adapter" },
      { key: "B", markdown: "Decorator" },
      { key: "C", markdown: "Delegation" },
      { key: "D", markdown: "Proxy" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "The **Proxy Pattern** controls access (protection, lazy loading, caching, or remote forwarding) to an underlying object through an identical interface.",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["design-patterns-arch"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Mock Test", post: "CSE / IT Officer", year: 2026, raw: "Full Mock Test 08" }],
    bookSource: { bookTitle: "", chapter: "Model Tests", section: "Mock Set 08" },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "buet",
    stem: {
      markdown: "Which of the following is a **software reliability growth model** (rather than a lifecycle or cost model)?",
    },
    options: [
      { key: "A", markdown: "Waterfall model" },
      { key: "B", markdown: "Musa basic execution time model" },
      { key: "C", markdown: "COCOMO" },
      { key: "D", markdown: "Spiral model" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Musa's Basic Execution Time Model** is a classic **software reliability** model. (`COCOMO` is a cost estimation model; Waterfall/Spiral are SDLC models.)",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-agile-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "Mock Test", post: "CSE / IT Officer", year: 2026, raw: "Full Mock Test 10" }],
    bookSource: { bookTitle: "", chapter: "Model Tests", section: "Mock Set 10" },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "bank",
    stem: {
      markdown: "Which cryptographic algorithm below is **NOT asymmetric** (it is a symmetric block-cipher mode)?",
    },
    options: [
      { key: "A", markdown: "RSA Algorithm" },
      { key: "B", markdown: "Diffie-Hellman Algorithm" },
      { key: "C", markdown: "Electronic Code Book (ECB)" },
      { key: "D", markdown: "ECC" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**ECB (Electronic Code Book)** is a mode of operation for **symmetric block ciphers** (like AES/DES). RSA, Diffie-Hellman, and ECC are asymmetric public-key algorithms.",
    },
    subjectSlug: "cyber-security",
    topicSlugs: ["cryptography-attacks"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Mock Test", post: "CSE / IT Officer", year: 2026, raw: "Full Mock Test 10" }],
    bookSource: { bookTitle: "", chapter: "Model Tests", section: "Mock Set 10" },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "bank",
    stem: {
      markdown: "**Phishing** belongs primarily to which category of cyber attack?",
    },
    options: [
      { key: "A", markdown: "Physical attack" },
      { key: "B", markdown: "Social engineering" },
      { key: "C", markdown: "SQL Injection" },
      { key: "D", markdown: "Buffer overflow" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Phishing** manipulates human trust (via deceptive emails, SMS, or spoofed login pages) to steal credentials — a classic **Social Engineering** attack.",
    },
    subjectSlug: "cyber-security",
    topicSlugs: ["cryptography-attacks"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "Mock Test", post: "CSE / IT Officer", year: 2026, raw: "Full Mock Test 10" }],
    bookSource: { bookTitle: "", chapter: "Model Tests", section: "Mock Set 10" },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "buet",
    stem: {
      markdown: "In **Artificial Intelligence**, which agent architecture explicitly tracks **performance/happiness** via a numerical score comparing alternative states?",
    },
    options: [
      { key: "A", markdown: "Simple reflex agent" },
      { key: "B", markdown: "Model-based reflex agent" },
      { key: "C", markdown: "Goal-based agent" },
      { key: "D", markdown: "Utility-based agent" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "A **Utility-based agent** maps each state to a real-valued **utility** (measure of 'happiness'/desirability), allowing it to pick the best trade-off under conflicting goals or uncertainty.",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Mock Test", post: "CSE / IT Officer", year: 2026, raw: "Full Mock Test 01" }],
    bookSource: { bookTitle: "", chapter: "Model Tests", section: "Mock Set 01" },
  },
];
