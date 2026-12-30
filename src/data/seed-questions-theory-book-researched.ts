import type { SeedQuestionInput } from "./seed-questions-it-book";

/**
 * Verified Discrete Math, Compiler Design, Automata Theory, Graph Theory,
 * Numerical Analysis, VLSI & Basic Electronics MCQ set
 * (22 extracted & verified + 16 researched high-yield Bangladesh Govt IT exam questions)
 * covering Relations/Posets, Graph Theory, Chomsky Hierarchy, NFA/DFA/PDA/TM,
 * Decidability, Compiler Phases, LL/LR Parsing, Code Optimization, Numerical Methods,
 * VLSI Sequential Depth, and Basic Electrical/Electronics Circuits.
 */
export const SEED_QUESTIONS_THEORY_ALL: SeedQuestionInput[] = [
  // ======================== Extracted & Verified Discrete Math & Graph Theory (6 Qs) ========================
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "If set $A$ has $m$ elements and set $B$ has $n$ elements, what is the total number of **relations** from $A$ to $B$ (and total **binary relations** on a set of $n$ elements)?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$m \\times n$ and $n^2$" },
      { key: "B", markdown: "$2^{mn}$ relations from $A$ to $B$, and $2^{n^2}$ binary relations on a set of $n$ elements" },
      { key: "C", markdown: "$n^m$ and $2^n$" },
      { key: "D", markdown: "$(m+n)!$ and $n!$" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A relation $R$ from $A$ to $B$ is any subset of the Cartesian product $A \\times B$ ($R \\subseteq A \\times B$). Since $|A \\times B| = mn$, the power set has **$2^{mn}$** subsets. When $A = B$ ($|A| = n$), there are **$2^{n^2}$** binary relations (and $2^{n^2 - n}$ reflexive relations).",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["theory-core"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Discrete Mathematics", section: "Relations" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "A binary relation $R$ on a set $A$ is called an **Equivalence Relation** if and only if it is:",
    },
    options: [
      { key: "A", markdown: "Reflexive, Antisymmetric, and Transitive" },
      { key: "B", markdown: "**Reflexive, Symmetric, and Transitive**" },
      { key: "C", markdown: "Irreflexive, Symmetric, and Transitive" },
      { key: "D", markdown: "Symmetric and Antisymmetric only" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "An **Equivalence Relation** (e.g., congruence modulo $k$, equality `=`) satisfies **Reflexive** ($aRa$), **Symmetric** ($aRb \\Rightarrow bRa$), and **Transitive** ($aRb \\land bRc \\Rightarrow aRc$) and partitions $A$ into disjoint equivalence classes. *(Reflexive + Antisymmetric + Transitive defines a Partial Order / Poset.)*",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["theory-core"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Discrete Mathematics", section: "Relations" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "By the **Handshaking Lemma** in an undirected graph $G = (V, E)$, what does the sum of degrees of all vertices $\\sum_{v \\in V} \\deg(v)$ equal, and how many edges does a complete simple graph $K_n$ have?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$|E|$ and $n^2$" },
      { key: "B", markdown: "$2|E|$ (always even; hence the number of odd-degree vertices is always even), and $K_n$ has $\\frac{n(n-1)}{2}$ edges" },
      { key: "C", markdown: "$2|V|$ and $n(n-1)$" },
      { key: "D", markdown: "$|V| - 1$ and $2^n$" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Each undirected edge contributes `1` to the degree of each of its two endpoints, so $\\sum \\deg(v) = 2|E|$. In $K_n$, every vertex has degree $n - 1$, giving $|E| = \\frac{n(n-1)}{2}$.",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["theory-core"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Discrete Mathematics", section: "Graph Theory" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In Graph Theory, what is an **Articulation Point (Cut-Vertex)** vs a **Bridge (Cut-Edge)** in a connected undirected graph?",
    },
    options: [
      { key: "A", markdown: "A vertex of degree 1 vs an edge on a cycle" },
      { key: "B", markdown: "A **Cut-Vertex** is a vertex whose removal increases connected components; a **Bridge** is an edge whose removal disconnects the graph — and **a bridge can NEVER lie on any cycle**" },
      { key: "C", markdown: "Both always lie on the longest cycle" },
      { key: "D", markdown: "Only directed acyclic graphs have bridges" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "If an edge $e = (u, v)$ lies on a cycle, removing $e$ still leaves an alternate path between $u$ and $v$ along the rest of the cycle. Therefore, an edge is a **Bridge** if and only if it belongs to **no cycle**. A maximal connected subgraph without any cut-vertex is called a **Block** (biconnected component).",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["theory-core"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Graph Theory", section: "Connectivity" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "How many edges does the **complement graph $\\overline{K_n}$** of a complete simple graph $K_n$ have?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$n$" },
      { key: "B", markdown: "$n - 1$" },
      { key: "C", markdown: "**$0$** (the null / empty graph with $n$ isolated vertices)" },
      { key: "D", markdown: "$\\frac{n(n-1)}{2}$" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "In a simple graph, $G$ and its complement $\\overline{G}$ satisfy $|E(G)| + |E(\\overline{G})| = \\frac{n(n-1)}{2}$. Since $K_n$ already contains every possible edge, $\\overline{K_n}$ has **$0$ edges**.",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["theory-core"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Graph Theory", section: "Graph Complement" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In a **single-pass assembler**, what is the primary problem caused by **forward references** (using a label before it is defined), and how is it resolved?",
    },
    options: [
      { key: "A", markdown: "Syntax errors; resolved by deleting all labels" },
      { key: "B", markdown: "The target memory address of the label is unknown when first encountered; resolved via **backpatching** (maintaining a forward-reference linked list in the symbol table until the label is defined)" },
      { key: "C", markdown: "CPU cache overflow; resolved by disabling interrupts" },
      { key: "D", markdown: "Single-pass assemblers cannot support labels at all" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A **two-pass assembler** builds the full Symbol Table in Pass 1 and generates machine code in Pass 2. A **single-pass assembler** leaves placeholder slots and fills them in (**backpatching**) once the symbol's definition is reached.",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["theory-core"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Compiler Design", section: "Assemblers" },
  },

  // ======================== Extracted & Verified Compiler Design (6 Qs) ========================
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which compiler phase converts a raw stream of source characters into meaningful **tokens** using **Regular Expressions / Finite Automata**, and which phase verifies grammatical structure using a **Context-Free Grammar (CFG)**?",
    },
    options: [
      { key: "A", markdown: "Code Generator (tokens) and Linker (CFG)" },
      { key: "B", markdown: "**Lexical Analyzer (Scanner)** generates tokens (via DFA/Regex); **Syntax Analyzer (Parser)** builds the Parse Tree / AST (via CFG / PDA)" },
      { key: "C", markdown: "Semantic Analyzer (tokens) and Loader (CFG)" },
      { key: "D", markdown: "Optimizer (tokens) and Assembler (CFG)" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **Lexical Analysis (Scanner):** Removes whitespace/comments and outputs tokens using **Regular Grammar / Finite Automata** (`Lex`/`Flex`).\n- **Syntax Analysis (Parser):** Checks token syntax and constructs a Parse Tree using **Context-Free Grammar** (`Yacc`/`Bison`).",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["theory-core"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Compiler Design", section: "Front-End Phases" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which core data structure in a compiler stores identifier names, data types, scopes, and memory offsets, and is accessed by **all phases** of compilation?",
    },
    options: [
      { key: "A", markdown: "Parse Tree" },
      { key: "B", markdown: "**Symbol Table**" },
      { key: "C", markdown: "Interrupt Vector Table" },
      { key: "D", markdown: "Page Table" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "The **Symbol Table** (commonly implemented as a **Hash Table** for $O(1)$ average lookup) is populated during Lexical/Syntax analysis and consulted/updated across Semantic Analysis, Intermediate Code Generation, Optimization, and Target Code Generation.",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["theory-core"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Compiler Design", section: "Symbol Table" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In compiler architecture, which of the following belongs to the **Back-End (Synthesis / Machine-Dependent)** rather than the **Front-End (Analysis / Source-Language-Dependent)**?",
    },
    options: [
      { key: "A", markdown: "Lexical Analysis" },
      { key: "B", markdown: "Syntax Analysis" },
      { key: "C", markdown: "Semantic Analysis" },
      { key: "D", markdown: "**Target Code Generation & Machine-Dependent Code Optimization** (including Register Allocation)" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "- **Front-End (Analysis):** Lexical → Syntax → Semantic → Intermediate Code Generation (depends on source language).\n- **Back-End (Synthesis):** Code Optimization → Target Code Generation & Register Allocation (depends on target CPU ISA).",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["theory-core"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Compiler Design", section: "Front-End vs Back-End" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In compiler **Code Optimization**, what is a **DAG (Directed Acyclic Graph)** of a basic block primarily used to detect and eliminate?",
    },
    options: [
      { key: "A", markdown: "Syntax errors in comments" },
      { key: "B", markdown: "**Local Common Subexpressions** (recomputing identical expressions like `b + c` inside the same basic block) and dead code" },
      { key: "C", markdown: "Network packet collisions" },
      { key: "D", markdown: "Disk fragmentation" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A **Basic Block DAG** shares a single interior node for identical subexpressions whose operands have not been redefined, making **Local Common Subexpression Elimination (CSE)** and algebraic simplification straightforward.",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["theory-core"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Compiler Design", section: "Code Optimization" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What is **Peephole Optimization** in a compiler?",
    },
    options: [
      { key: "A", markdown: "Rewriting the entire source program in a different language" },
      { key: "B", markdown: "A local, machine-dependent optimization that inspects a **small sliding window of adjacent target instructions** to eliminate redundant loads/stores, unreachable code, or strength-reduce instructions (e.g., `x * 2` → left shift)" },
      { key: "C", markdown: "Lexical tokenization of string literals" },
      { key: "D", markdown: "Allocating heap memory dynamically at runtime" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Peephole Optimization** scans a short sequence (peephole) of generated assembly/machine instructions and replaces wasteful patterns (e.g., `MOV R0, a` immediately followed by `MOV a, R0`, or `MUL R0, 2` → `SHL R0, 1`).",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["theory-core"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Compiler Design", section: "Peephole Optimization" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In compiler loop and expression optimizations, what is the difference between **Constant Folding** and **Loop Jamming (Loop Fusion)**?",
    },
    options: [
      { key: "A", markdown: "Both delete loops completely" },
      { key: "B", markdown: "**Constant Folding** evaluates constant expressions at compile time (e.g., `2 * 3.14` → `6.28`); **Loop Jamming (Fusion)** combines two adjacent loops with the same iteration range into a single loop to cut loop-control overhead" },
      { key: "C", markdown: "Loop Jamming splits one loop into two threads" },
      { key: "D", markdown: "Constant Folding runs only at execution time" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **Constant Folding:** Compile-time evaluation of constant operands (`sec = 60 * 60` → `3600`).\n- **Loop Jamming / Fusion:** Merging two identical-bound loops into one to reduce branch/counter overhead and improve cache locality.\n- **Loop Invariant Code Motion:** Hoisting unchanged computations outside the loop.",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["theory-core"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Compiler Design", section: "Loop Optimization" },
  },

  // ======================== Extracted & Verified Automata Theory (5 Qs) ========================
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "When converting an **NFA** with $k$ states into an equivalent **DFA** via **Subset Construction**, what is the maximum possible number of states in the resulting DFA, and which algorithm converts a **Regular Expression** into an $\\varepsilon$-NFA?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$k^2$ states; Dijkstra's algorithm" },
      { key: "B", markdown: "**$2^k$ states** (power set of NFA states); **Thompson's Construction** converts a Regular Expression to an $\\varepsilon$-NFA" },
      { key: "C", markdown: "$2k$ states; Prim's algorithm" },
      { key: "D", markdown: "$k!$ states; CYK algorithm" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Every DFA state corresponds to a subset of the NFA's $k$ states, giving at most **$2^k$** states (worst case). NFA and DFA have **identical expressive power** (both recognize Regular Languages). **Thompson's Construction** builds an $\\varepsilon$-NFA from any regex.",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["theory-core"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Automata Theory", section: "Finite Automata" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which automaton adds an unbounded **LIFO stack** to a finite-state control and exactly recognizes **Context-Free Languages (CFLs)**?",
    },
    options: [
      { key: "A", markdown: "Deterministic Finite Automaton (DFA)" },
      { key: "B", markdown: "**Pushdown Automaton (PDA)** (specifically Non-Deterministic PDA)" },
      { key: "C", markdown: "Mealy Machine" },
      { key: "D", markdown: "Combinational Decoder" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A **Non-Deterministic Pushdown Automaton (NPDA)** recognizes the exact class of **Context-Free Languages** (e.g., balanced parentheses and $a^n b^n$). Unlike NFA=DFA, **DPDA is strictly weaker than NPDA** (e.g., palindromes $ww^R$ require NPDA).",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["theory-core"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Automata Theory", section: "Pushdown Automata" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Which of the following formal languages is **NOT Regular** (cannot be accepted by any Finite Automaton or expressed by a Regular Expression)?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$L = \\{a^n b^m \\mid n, m \\ge 0\\}$" },
      { key: "B", markdown: "$L = \\{w \\in \\{0,1\\}^* \\mid w \\text{ ends with } 01\\}$" },
      { key: "C", markdown: "**$L = \\{a^n b^n \\mid n \\ge 0\\}$** (equal number of `a`'s followed by `b`'s)" },
      { key: "D", markdown: "$L = \\{w \\in \\{a,b\\}^* \\mid |w| \\text{ is even}\\}$" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "Finite Automata have only **finite memory** (fixed number of states) and cannot count an unbounded $n$ to match exact equal numbers of `a`'s and `b`'s. Thus $a^n b^n$ is **Context-Free** (needs a PDA stack), NOT Regular (provable via the **Pumping Lemma**).",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["theory-core"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Automata Theory", section: "Regular vs CFL" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "A language accepted by a **Turing Machine** (which halts and accepts every string in $L$, but may either reject or loop forever on strings outside $L$) is called:",
    },
    options: [
      { key: "A", markdown: "Regular Language" },
      { key: "B", markdown: "**Recursively Enumerable (RE / Turing-Recognizable) Language**" },
      { key: "C", markdown: "Context-Free Language" },
      { key: "D", markdown: "Finite Language" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **Recursive (Decidable):** A Turing Machine halts on **every** input (accept or reject).\n- **Recursively Enumerable (Type-0 / Turing-Recognizable):** A Turing Machine halts & accepts for $w \\in L$, but may loop forever for $w \\notin L$.",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["theory-core"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Automata Theory", section: "Turing Machines" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Which of the following decision problems are proven **Undecidable** (no algorithm / halting Turing Machine can solve them for all inputs)?",
    },
    options: [
      { key: "A", markdown: "Membership test of a string in a DFA ($w \\in L(M)$)" },
      { key: "B", markdown: "Emptiness test of a Context-Free Grammar ($L(G) = \\emptyset$)" },
      { key: "C", markdown: "**The Halting Problem** of a Turing Machine, **Ambiguity of a CFG**, and **Equivalence / Regularity of two CFGs**" },
      { key: "D", markdown: "Equivalence of two DFAs ($L(M_1) = L(M_2)$)" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "All standard DFA problems (membership, emptiness, finiteness, equivalence) are **Decidable**. For **CFGs**, membership ($O(n^3)$ CYK), emptiness, and finiteness are **Decidable**, whereas **ambiguity, equivalence, universality, and regularity** are **Undecidable** — just like the **Halting Problem** (Alan Turing, 1936).",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["theory-core"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "hard",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Automata Theory", section: "Decidability" },
  },

  // ======================== Extracted & Verified Numerical Analysis, VLSI & Circuits (5 Qs) ========================
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In **Numerical Analysis**, match the classic methods with their primary problem domain: **Newton-Raphson**, **Gauss-Seidel**, **Simpson's 1/3 Rule**, and **Runge-Kutta (RK4)**.",
    },
    options: [
      { key: "A", markdown: "All four solve ordinary differential equations only" },
      { key: "B", markdown: "**Newton-Raphson**: Root finding ($x_{n+1} = x_n - f(x_n)/f'(x_n)$); **Gauss-Seidel**: Iterative linear systems; **Simpson's 1/3**: Numerical integration; **Runge-Kutta**: Solving ODEs" },
      { key: "C", markdown: "Newton-Raphson: Integration; Simpson's 1/3: Sorting" },
      { key: "D", markdown: "Gauss-Seidel: Root finding; Runge-Kutta: Interpolation" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "| Domain | Classic Numerical Methods |\n| :--- | :--- |\n| **Root Finding ($f(x)=0$)** | Bisection, False Position, **Newton-Raphson** (quadratic convergence), Secant |\n| **Linear Systems ($Ax=b$)** | Direct: Gaussian Elimination, **Gauss-Jordan** (RREF/Identity); Iterative: Jacobi, **Gauss-Seidel** |\n| **Interpolation** | Newton's Forward/Backward, **Lagrange** |\n| **Integration** | Trapezoidal Rule, **Simpson's 1/3** (parabolic, requires even $n$) |\n| **ODEs** | Euler's Method, **Runge-Kutta (RK4)** |",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["theory-core"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Numerical Analysis", section: "Core Methods" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In **VLSI Digital Circuit Design**, what does the **Sequential Depth** of a synchronous digital circuit measure?",
    },
    options: [
      { key: "A", markdown: "Total copper thickness of the PCB" },
      { key: "B", markdown: "The **maximum number of Flip-Flops (storage stages)** along any directed path between a primary input and a primary output" },
      { key: "C", markdown: "The number of external power supply pins" },
      { key: "D", markdown: "The clock frequency in GHz" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Sequential Depth** counts the maximum flip-flop stages from primary inputs to primary outputs — directly impacting testability (ATPG complexity) and pipeline latency in VLSI design.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "VLSI Design", section: "Sequential Circuits" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Three resistors each of **$6\\,\\Omega$** are connected first in **series** and then in **parallel**. What are the equivalent resistances in series and parallel respectively?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$18\\,\\Omega$ in series and $6\\,\\Omega$ in parallel" },
      { key: "B", markdown: "**$18\\,\\Omega$ in series** and **$2\\,\\Omega$ in parallel**" },
      { key: "C", markdown: "$2\\,\\Omega$ in series and $18\\,\\Omega$ in parallel" },
      { key: "D", markdown: "$12\\,\\Omega$ in series and $3\\,\\Omega$ in parallel" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **Series:** $R_s = 6 + 6 + 6 = \\mathbf{18\\,\\Omega}$.\n- **Parallel:** $\\frac{1}{R_p} = \\frac{1}{6} + \\frac{1}{6} + \\frac{1}{6} = \\frac{3}{6} = \\frac{1}{2} \\Rightarrow R_p = \\mathbf{2\\,\\Omega}$ (shortcut for $n$ identical resistors: $R/n = 6/3 = 2\\,\\Omega$).",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Electrical Circuits", section: "Series & Parallel" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In **Electrical Circuit Analysis**, **Nodal Analysis** is based on which Kirchhoff's Law, and **Mesh Analysis** is based on which Kirchhoff's Law?",
    },
    options: [
      { key: "A", markdown: "Nodal uses KVL; Mesh uses KCL" },
      { key: "B", markdown: "**Nodal Analysis uses KCL** (Kirchhoff's Current Law: $\\sum I = 0$ at a node); **Mesh Analysis uses KVL** (Kirchhoff's Voltage Law: $\\sum V = 0$ around a closed loop)" },
      { key: "C", markdown: "Both use Faraday's Law only" },
      { key: "D", markdown: "Nodal uses Ohm's Law without Kirchhoff's Laws" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **KCL (Conservation of Charge):** Sum of currents entering a node = sum leaving → foundation of **Nodal Analysis**.\n- **KVL (Conservation of Energy):** Algebraic sum of voltages around any closed loop = 0 → foundation of **Mesh Analysis**.\n- Electrical Power: $P = VI = I^2R = V^2/R$.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Electrical Circuits", section: "Kirchhoff Laws" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which electronic circuit converts **AC (Alternating Current) to DC (Direct Current)**, and what are the **majority charge carriers** in **N-type** vs **P-type** Silicon semiconductors?",
    },
    options: [
      { key: "A", markdown: "Inverter converts AC to DC; N-type has holes, P-type has electrons" },
      { key: "B", markdown: "**Rectifier** (using diodes + filter capacitor to smooth ripple) converts AC to DC; **N-type** majority carriers are **free electrons** (pentavalent donor doping), **P-type** majority carriers are **holes** (trivalent acceptor doping)" },
      { key: "C", markdown: "Oscillator converts AC to DC; both have only protons" },
      { key: "D", markdown: "Transformer converts AC to DC directly" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **Rectifier:** AC → pulsating DC (a **filter capacitor** smooths ripple; a **Zener diode** regulates voltage); **Inverter:** DC → AC.\n- **N-type** (doped with P/As/Sb): **Electrons** are majority carriers.\n- **P-type** (doped with B/Al/Ga): **Holes** are majority carriers.\n- **BJT Common-Emitter (CE)** configuration provides high voltage/current gain with a **180° phase shift**.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Basic Electronics", section: "Semiconductors & Rectifiers" },
  },

  // ======================== Researched High-Yield BD Govt IT Exam Theory Questions (16 Qs) ========================
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "According to the **Chomsky Hierarchy** of formal grammars, which mapping of Grammar Type → Language Class → Recognizing Automaton is **100% accurate**?",
    },
    options: [
      { key: "A", markdown: "Type-3 = Context-Free (PDA); Type-2 = Regular (DFA)" },
      { key: "B", markdown: "**Type-3: Regular (FA)** $\\subset$ **Type-2: Context-Free (PDA)** $\\subset$ **Type-1: Context-Sensitive (Linear Bounded Automaton)** $\\subset$ **Type-0: Recursively Enumerable (Turing Machine)**" },
      { key: "C", markdown: "Type-0 = Regular (DFA); Type-3 = Turing Machine" },
      { key: "D", markdown: "Type-1 = Finite Automaton; Type-2 = Turing Machine" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "| Type | Grammar / Language | Automaton | Example |\n| :---: | :--- | :--- | :--- |\n| **Type-3** | Regular | Finite Automaton (DFA/NFA) | $a^*b^*$ |\n| **Type-2** | Context-Free (CFL) | Pushdown Automaton (PDA) | $a^n b^n$ |\n| **Type-1** | Context-Sensitive (CSL) | Linear Bounded Automaton (LBA) | $a^n b^n c^n$ |\n| **Type-0** | Recursively Enumerable | Turing Machine (TM) | Halting language |",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["theory-core"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Automata Theory", section: "Chomsky Hierarchy" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Which closure property is **TRUE** for **Regular Languages** but **FALSE** for **Context-Free Languages (CFLs)**?",
    },
    options: [
      { key: "A", markdown: "Closure under Union" },
      { key: "B", markdown: "Closure under Concatenation and Kleene Star" },
      { key: "C", markdown: "**Closure under Intersection and Complementation** (Regular languages are closed under both; CFLs are NOT closed under intersection or complement)" },
      { key: "D", markdown: "Closure under Reversal" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**Classic BUET/BPSC trap:** CFLs are closed under **Union, Concatenation, Kleene Star, and Intersection with a Regular Language**, but **NOT** under general **Intersection** (e.g., $\\{a^n b^n c^m\\} \\cap \\{a^m b^n c^n\\} = \\{a^n b^n c^n\\}$, which is not CF) and **NOT** under **Complementation**.",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["theory-core"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "hard",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Automata Theory", section: "Closure Properties" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "What is the exact sequence of the **6 phases of a standard Compiler** from source code to target machine code?",
    },
    options: [
      { key: "A", markdown: "Syntax → Lexical → Code Gen → Semantic → Optimization → Intermediate Code" },
      { key: "B", markdown: "**Lexical Analysis → Syntax Analysis → Semantic Analysis → Intermediate Code Generation → Code Optimization → Target Code Generation**" },
      { key: "C", markdown: "Lexical → Intermediate Code → Syntax → Semantic → Optimization → Linking" },
      { key: "D", markdown: "Semantic → Lexical → Syntax → Target Code → Optimization → Linking" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Remember the classic order: **L → Sy → Se → ICG → Opt → CG**, with **Symbol Table Manager** and **Error Handler** interacting with all 6 phases.",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["theory-core"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Compiler Design", section: "Compiler Phases" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In **Syntax Analysis (Parsing)**, which derivation do **Top-Down (`LL`) parsers** trace vs **Bottom-Up (`LR` / Shift-Reduce) parsers**, and what is the power hierarchy of `LR` parsers?",
    },
    options: [
      { key: "A", markdown: "LL traces rightmost; LR traces leftmost" },
      { key: "B", markdown: "**LL** traces **Leftmost Derivation**; **LR** traces **Rightmost Derivation in reverse**; power hierarchy: **`LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ CLR(1)/LR(1)`**" },
      { key: "C", markdown: "LL(1) is strictly more powerful than LR(1)" },
      { key: "D", markdown: "SLR(1) is more powerful than CLR(1)" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **`LL(k)`** = Left-to-right scan, **Leftmost** derivation, `k` lookahead tokens (requires eliminating left recursion & left factoring).\n- **`LR(k)`** = Left-to-right scan, **Rightmost** derivation in reverse (handles left recursion natively; **`Yacc`/`Bison`** generate **`LALR(1)`** parsers).",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["theory-core"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "hard",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Compiler Design", section: "Parsing" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Why must **Left Recursion** (e.g., $A \\to A\\alpha \\mid \\beta$) be eliminated before using a **Top-Down Recursive Descent / `LL(1)` parser**, and what is its equivalent right-recursive form?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "It causes a syntax error only in C++; replaced by $A \\to \\alpha A$" },
      { key: "B", markdown: "Left recursion puts a Top-Down parser into an **infinite loop**; eliminated as **$A \\to \\beta A'$** and **$A' \\to \\alpha A' \\mid \\varepsilon$**" },
      { key: "C", markdown: "It makes the symbol table overflow; eliminated by removing $\\beta$" },
      { key: "D", markdown: "Top-Down parsers prefer left recursion over right recursion" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "In top-down parsing, expanding $A \\to A\\alpha$ repeatedly expands $A$ without ever consuming an input token (infinite recursion). Rewriting to $A \\to \\beta A',\\; A' \\to \\alpha A' \\mid \\varepsilon$ preserves the exact language $\\beta\\alpha^*$ while making it top-down parseable.",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["theory-core"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Compiler Design", section: "Left Recursion" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What is **Three-Address Code (TAC)** in Intermediate Code Generation, and when is a Context-Free Grammar called **Ambiguous**?",
    },
    options: [
      { key: "A", markdown: "TAC uses 3 CPUs; Ambiguous means 0 parse trees exist" },
      { key: "B", markdown: "**TAC** represents instructions with **at most 3 addresses** (e.g., `t1 = b * c`, at most one operator on RHS); a grammar is **Ambiguous** if **some string has 2 or more distinct Parse Trees** (or 2+ leftmost derivations)" },
      { key: "C", markdown: "TAC is always binary machine code; Ambiguous means infinite strings" },
      { key: "D", markdown: "Ambiguous grammars are always accepted by LL(1) parsers" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **TAC** (implemented as Quadruples, Triples, or Indirect Triples) simplifies optimization and target code generation.\n- **Ambiguous Grammar** (e.g., $E \\to E + E \\mid E * E \\mid \\text{id}$ without precedence rules, or the dangling-`else` grammar) can **never** be `LL(k)` or `LR(k)` without disambiguation.",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["theory-core"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Compiler Design", section: "TAC & Ambiguity" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In Graph Theory, what is the necessary and sufficient condition for a connected undirected graph to have an **Eulerian Circuit** (traversing every **edge** exactly once and returning to the start), and how does it differ from a **Hamiltonian Cycle**?",
    },
    options: [
      { key: "A", markdown: "All vertices must have odd degree; Hamiltonian visits every edge once" },
      { key: "B", markdown: "**Eulerian Circuit:** every vertex has **even degree** (Eulerian Path: 0 or 2 odd-degree vertices — $O(V+E)$ check); **Hamiltonian Cycle** visits every **vertex** exactly once (deciding its existence is **NP-Complete**)" },
      { key: "C", markdown: "Both require all vertices to have degree 2" },
      { key: "D", markdown: "Eulerian Circuit is NP-Complete while Hamiltonian Cycle is linear-time" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Remember the classic contrast:\n- **Eulerian** = every **Edge** once (easy polynomial condition: all degrees even for circuit).\n- **Hamiltonian** = every **Vertex** once (**NP-Complete** decision problem).",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["theory-core"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Graph Theory", section: "Euler & Hamilton" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "For any connected **Planar Graph** with $V$ vertices, $E$ edges, and $F$ faces (regions), what is **Euler's Formula**, and which two graphs are the smallest **non-planar** graphs (Kuratowski's Theorem)?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$V + E + F = 2$; $K_3$ and $K_{2,2}$" },
      { key: "B", markdown: "**$V - E + F = 2$**; **$K_5$** (complete graph on 5 vertices) and **$K_{3,3}$** (complete bipartite utility graph)" },
      { key: "C", markdown: "$V - E - F = 0$; $K_4$ and $K_{2,3}$" },
      { key: "D", markdown: "$V + E - F = 1$; Trees and Cycles" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **Euler's Formula:** $V - E + F = 2$ (and for simple planar graphs with $V \\ge 3$, $E \\le 3V - 6$).\n- **Kuratowski's Theorem:** A graph is planar iff it contains no subdivision of **$K_5$** or **$K_{3,3}$**.\n- **Four-Color Theorem:** Every planar graph is **4-colorable** (chromatic number $\\chi(G) \\le 4$).",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["theory-core"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Graph Theory", section: "Planar Graphs" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "By the **Generalized Pigeonhole Principle**, if $25$ people are in a room, what is the minimum number of people guaranteed to share the **same birth month** (out of 12 months)?",
    },
    options: [
      { key: "A", markdown: "2" },
      { key: "B", markdown: "**3** ($\\lceil 25 / 12 \\rceil = 3$)" },
      { key: "C", markdown: "4" },
      { key: "D", markdown: "12" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "If $N$ pigeons are placed into $k$ pigeonholes, at least one hole contains at least $\\lceil N / k \\rceil$ pigeons. Here $\\lceil 25 / 12 \\rceil = \\lceil 2.083 \\rceil = \\mathbf{3}$.",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["theory-core"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Discrete Mathematics", section: "Combinatorics" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "A relation $R$ on set $S$ is a **Partial Order (Poset)** if it is:",
    },
    options: [
      { key: "A", markdown: "Reflexive, Symmetric, and Transitive" },
      { key: "B", markdown: "**Reflexive, Antisymmetric, and Transitive** (visualized graphically by a **Hasse Diagram**)" },
      { key: "C", markdown: "Irreflexive and Symmetric only" },
      { key: "D", markdown: "Symmetric and Antisymmetric only" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Examples of **Posets** include $(\\mathbb{Z}^+, \\mid)$ (divisibility) and $(\\mathcal{P}(A), \\subseteq)$ (subset). A **Hasse Diagram** draws a finite poset omitting self-loops (reflexivity) and transitive edges.",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["theory-core"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Discrete Mathematics", section: "Posets & Lattices" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "In **Propositional Logic**, the conditional statement $p \\to q$ is logically **equivalent** to which of the following?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "Converse: $q \\to p$" },
      { key: "B", markdown: "Inverse: $\\neg p \\to \\neg q$" },
      { key: "C", markdown: "**Contrapositive: $\\neg q \\to \\neg p$** (and also equivalent to $\\neg p \\lor q$)" },
      { key: "D", markdown: "Conjunction: $p \\land q$" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "- $p \\to q \\equiv \\neg p \\lor q \\equiv \\neg q \\to \\neg p$ (**Contrapositive**).\n- The Converse ($q \\to p$) and Inverse ($\\neg p \\to \\neg q$) are equivalent to each other, NOT to $p \\to q$.\n- **Modus Ponens:** $((p \\to q) \\land p) \\to q$ is a **Tautology** (always true).",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["theory-core"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Discrete Mathematics", section: "Propositional Logic" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "What is the exact difference between a **Moore Machine** and a **Mealy Machine** in Finite State Transducers?",
    },
    options: [
      { key: "A", markdown: "Moore has an infinite tape; Mealy does not" },
      { key: "B", markdown: "In a **Moore Machine**, output depends **only on the current state** (for input length $n$, output length is $n + 1$); in a **Mealy Machine**, output depends on **both current state AND current input** (output length is $n$, often fewer states)" },
      { key: "C", markdown: "Mealy Machine output depends only on the initial state" },
      { key: "D", markdown: "Moore Machines can recognize Context-Free Languages" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Both Moore and Mealy machines are finite-state transducers with equivalent computational power (regular transductions). **Mealy** reacts immediately on transitions (fewer states), while **Moore** outputs are synchronous with states ($n+1$ outputs for $n$ inputs).",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["theory-core"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Automata Theory", section: "Moore & Mealy" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "By the **Myhill-Nerode Theorem**, the **minimal DFA** for any Regular Language $L$ is:",
    },
    options: [
      { key: "A", markdown: "Non-unique and always has $2^n$ states" },
      { key: "B", markdown: "**Unique (up to state isomorphism)**, and its number of states equals the number of **equivalence classes** of the indistinguishability relation $R_L$" },
      { key: "C", markdown: "Impossible to compute algorithmically" },
      { key: "D", markdown: "Always identical to the minimal NFA" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Every Regular Language has a **unique minimal DFA** (computable via Hopcroft's $O(n \\log n)$ or table-filling state minimization algorithm). By contrast, a minimal **NFA** is NOT necessarily unique.",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["theory-core"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "hard",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Automata Theory", section: "DFA Minimization" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "What is the **minimum number of states** required in a DFA over $\\Sigma = \\{0, 1\\}$ that accepts all binary strings **divisible by $5$** (or whose count of `1`s is divisible by $5$)?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "2 states" },
      { key: "B", markdown: "**5 states** (one for each possible remainder $0, 1, 2, 3, 4 \\pmod 5$, with state $0$ accepting)" },
      { key: "C", markdown: "6 states" },
      { key: "D", markdown: "10 states" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "In general, recognizing binary numbers divisible by $k$ requires **$k$ states** representing remainders $0, 1, \\dots, k-1$, with transitions $\\delta(r, b) = (2r + b) \\bmod k$ and accepting state $r = 0$.",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["theory-core"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Automata Theory", section: "DFA Construction" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "What does the **Pumping Lemma** for Regular Languages actually prove when applied correctly?",
    },
    options: [
      { key: "A", markdown: "It proves that a given language IS Regular" },
      { key: "B", markdown: "It is a **necessary condition** for regularity, used by contradiction exclusively to **prove a language is NOT Regular** (e.g., $\\{0^n 1^n\\}$ or $\\{a^p \\mid p \\text{ is prime}\\}$)" },
      { key: "C", markdown: "It minimizes the number of states in an NFA" },
      { key: "D", markdown: "It converts a CFG into Chomsky Normal Form" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Exam Trap:** Satisfying the Pumping Lemma does **NOT** guarantee a language is Regular (it is necessary, not sufficient). It can **only** be used to prove **non-regularity** via contradiction.",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["theory-core"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Automata Theory", section: "Pumping Lemma" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In **Chomsky Normal Form (CNF)** for a Context-Free Grammar, every production rule (except possibly $S \\to \\varepsilon$) must have the form:",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$A \\to a\\alpha$ (one terminal followed by any non-terminals — Greibach Normal Form)" },
      { key: "B", markdown: "**$A \\to BC$** (exactly two non-terminals) or **$A \\to a$** (a single terminal) — enabling the **$O(n^3)$ CYK parsing algorithm**" },
      { key: "C", markdown: "$A \\to A + B$" },
      { key: "D", markdown: "$AB \\to CD$" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **CNF:** $A \\to BC$ or $A \\to a$. Every parse tree of a string of length $n$ in CNF is a binary tree taking exactly **$2n - 1$ derivation steps**, used by the DP-based **CYK (Cocke-Younger-Kasami)** parser ($O(n^3)$).\n- **GNF (Greibach Normal Form):** $A \\to a\\alpha$ (starts with a terminal).",
    },
    subjectSlug: "discrete-automata-compiler",
    topicSlugs: ["theory-core"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "hard",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Automata Theory", section: "Normal Forms" },
  },
];
