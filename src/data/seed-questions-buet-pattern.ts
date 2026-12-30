import type { SeedQuestionInput } from "./seed-questions-it-book";

/**
 * BUET Pattern Past Exams & High-Yield Power Sector / Autonomous ICT Questions (36 MCQs)
 * Authentic exam sources: BCIC AP (2025), BPDB AE CSE (2023), NPCBL Software (2023),
 * BTCL JAM (2022), BDCCL AM (2022), EGCB SAE ICT (2022), PGCB SAE Computer (2021),
 * DESCO AE CSE (2016), plus originally researched BUET Power Sector CSE traps.
 * Zero third-party book or coaching branding.
 */
export const SEED_QUESTIONS_BUET_PATTERN: SeedQuestionInput[] = [
  // ======================== C / C++ / OOP Code-Tracing Traps (8 Qs) ========================
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown: "What will be the output of the following C program?",
      code: `#include <stdio.h>\nint main() {\n    register static int i = 10;\n    i = 11;\n    printf("%d\\n", i);\n    return 0;\n}`,
      codeLang: "c",
    },
    options: [
      { key: "A", markdown: "10" },
      { key: "B", markdown: "Compile-time error" },
      { key: "C", markdown: "Undefined behavior" },
      { key: "D", markdown: "11" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "In C, a variable declaration **cannot specify multiple storage-class specifiers** (`register` and `static` together). The compiler immediately rejects it with a **Compile-time error**.",
    },
    subjectSlug: "programming-oop",
    topicSlugs: ["c-cpp-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "Power Sector AE / AP", year: 2023, raw: "BUET Pattern CSE" }],
    bookSource: { bookTitle: "", chapter: "BUET Pattern", section: "C Storage Classes" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown: "What will be the output of the following C program?",
      code: `#include <stdio.h>\nint main() {\n    int x;\n    int i = 5;\n    int l = i / -2;\n    int k = i % -2;\n    printf("%d %d\\n", l, k);\n    x = 5 % 1;\n    printf("%d\\n", x);\n    return 0;\n}`,
      codeLang: "c",
    },
    options: [
      { key: "A", markdown: "`-2 1` and `0`" },
      { key: "B", markdown: "`-2 -1` and `1`" },
      { key: "C", markdown: "`-3 1` and `0`" },
      { key: "D", markdown: "`-2 0` and `5`" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "In C99/C11+, integer division **truncates toward zero**, so `5 / -2 = -2`. The remainder (`%`) always keeps the **sign of the dividend** (`5`), so `5 % -2 = +1`. Finally, `5 % 1 = 0`.",
    },
    subjectSlug: "programming-oop",
    topicSlugs: ["c-cpp-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "Power Sector AE / AP", year: 2023, raw: "BUET Pattern CSE" }],
    bookSource: { bookTitle: "", chapter: "BUET Pattern", section: "C Operators" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown: "What will be the output of the following C program?",
      code: `#include <stdio.h>\nvoid main() {\n    int k = 7;\n    int *p = &k;\n    int *m = &p;\n    printf("%d %d %d\\n", k, *p, *m);\n}`,
      codeLang: "c",
    },
    options: [
      { key: "A", markdown: "`7 7 7`" },
      { key: "B", markdown: "`7 7 <address>`" },
      { key: "C", markdown: "Type mismatch / Compile-time error (in strict C/C++)" },
      { key: "D", markdown: "Segmentation fault always" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "`&p` has type **`int **`** (pointer to pointer), which **cannot** be assigned to `int *m` without a double pointer (`int **m = &p;`) and printing `**m`.",
    },
    subjectSlug: "programming-oop",
    topicSlugs: ["c-cpp-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "Power Sector AE / AP", year: 2023, raw: "BUET Pattern CSE" }],
    bookSource: { bookTitle: "", chapter: "BUET Pattern", section: "C Pointers" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown:
        "Consider an array of `float` (`float a[10];`). Assuming `sizeof(float) = 4` bytes, what is the **byte difference** between the addresses of the **1st element** and the **4th element**?",
    },
    options: [
      { key: "A", markdown: "12" },
      { key: "B", markdown: "16" },
      { key: "C", markdown: "4" },
      { key: "D", markdown: "8" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "1st element is `a[0]` and 4th element is `a[3]`. Address difference $= (3 - 0) \\times 4 =$ **`12 bytes`**.",
    },
    subjectSlug: "programming-oop",
    topicSlugs: ["c-cpp-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "Power Sector AE / AP", year: 2023, raw: "BUET Pattern CSE" }],
    bookSource: { bookTitle: "", chapter: "BUET Pattern", section: "Arrays & Memory" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown:
        "If `class C` inherits from `class B`, and `class B` inherits from `class A`, what is the exact **order of constructor calls** when creating an object of `class C` in C++/Java?",
    },
    options: [
      { key: "A", markdown: "C, then B, then A" },
      { key: "B", markdown: "A, then C, then B" },
      { key: "C", markdown: "A, then B, then C" },
      { key: "D", markdown: "C, then A, then B" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**Constructors** always execute **base-to-derived** (**`A → B → C`**). (**Destructors** run in the exact reverse order: `C → B → A`.)",
    },
    subjectSlug: "programming-oop",
    topicSlugs: ["oop-concepts"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "Power Sector AE / AP", year: 2023, raw: "BUET Pattern CSE" }],
    bookSource: { bookTitle: "", chapter: "BUET Pattern", section: "OOP Constructors" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown: "What is the output of the following **C++** code snippet?",
      code: `string cars[4] = {"Volvo", "BMW", "Ford", "Mazda"};\ncout << cars[3];\ncout << cars[2];`,
      codeLang: "cpp",
    },
    options: [
      { key: "A", markdown: "`Mazda, Ford`" },
      { key: "B", markdown: "`Ford BMW`" },
      { key: "C", markdown: "`MazdaFord`" },
      { key: "D", markdown: "`Mazda Ford`" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "Zero-indexed: `cars[3]` is `\"Mazda\"` and `cars[2]` is `\"Ford\"`. Because there is no space or newline between the two `cout` calls, the exact output is **`MazdaFord`**.",
    },
    subjectSlug: "programming-oop",
    topicSlugs: ["c-cpp-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "Power Sector AE / AP", year: 2023, raw: "BUET Pattern CSE" }],
    bookSource: { bookTitle: "", chapter: "BUET Pattern", section: "C++ Basics" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown: "Which is the **correct C syntax** to pass a **function pointer** (taking `int, float` and returning `char`) as a function parameter?",
    },
    options: [
      { key: "A", markdown: "`void pass(int (*fptr)(int, float, char))`" },
      { key: "B", markdown: "`void pass(char (*fptr)(int, float))`" },
      { key: "C", markdown: "`void pass(int (*fptr)())`" },
      { key: "D", markdown: "`void pass(*fptr())`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "The general C function pointer parameter syntax is **`returnType (*name)(paramTypes)`** → `char (*fptr)(int, float)`.",
    },
    subjectSlug: "programming-oop",
    topicSlugs: ["c-cpp-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "Power Sector AE / AP", year: 2023, raw: "BUET Pattern CSE" }],
    bookSource: { bookTitle: "", chapter: "BUET Pattern", section: "Function Pointers" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown:
        "If an object is **passed by value** into a C++ function, which special member function is automatically invoked?",
    },
    options: [
      { key: "A", markdown: "Default constructor" },
      { key: "B", markdown: "Copy constructor" },
      { key: "C", markdown: "Move assignment operator" },
      { key: "D", markdown: "Virtual destructor only" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Passing an object **by value** initializes the function's local parameter copy using the **Copy Constructor** (passing by `const &` avoids this copy overhead).",
    },
    subjectSlug: "programming-oop",
    topicSlugs: ["oop-concepts"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "Power Sector AE / AP", year: 2023, raw: "BUET Pattern CSE" }],
    bookSource: { bookTitle: "", chapter: "BUET Pattern", section: "OOP Concepts" },
  },

  // ======================== Networking & Subnetting (7 Qs) ========================
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown:
        "An organization is granted the CIDR block **`130.34.12.64/26`**. How many **total IP addresses** are in this block?",
    },
    options: [
      { key: "A", markdown: "128" },
      { key: "B", markdown: "32" },
      { key: "C", markdown: "256" },
      { key: "D", markdown: "64" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "With `/26`, host bits $= 32 - 26 = 6$. Total addresses $= 2^6 =$ **`64`** (range `130.34.12.64`–`130.34.12.127`; usable hosts $= 62$).",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["ip-subnetting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "Power Sector AE / AP", year: 2023, raw: "BUET Pattern CSE" }],
    bookSource: { bookTitle: "", chapter: "BUET Pattern", section: "Subnetting" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown:
        "You have three Class C networks: **`192.168.5.0/24`**, **`192.168.6.0/24`**, and **`192.168.7.0/24`**. What **subnet mask** summarizes these into a single supernet block?",
    },
    options: [
      { key: "A", markdown: "`255.255.252.0` (`/22`)" },
      { key: "B", markdown: "`255.255.254.0` (`/23`)" },
      { key: "C", markdown: "`255.255.248.0` (`/21`)" },
      { key: "D", markdown: "`255.255.255.0` (`/24`)" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "In binary, 3rd octets are: `5 = 00000101`, `6 = 00000110`, `7 = 00000111`. The first **6 bits** match (`000001`), giving prefix $8 + 8 + 6 =$ **`/22`** → mask **`255.255.252.0`** (covers `.4.0`–`.7.255`).",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["ip-subnetting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "Power Sector AE / AP", year: 2023, raw: "BUET Pattern CSE" }],
    bookSource: { bookTitle: "", chapter: "BUET Pattern", section: "Route Summarization" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown:
        "What is the **network address** of a host with IP address **`172.192.20.10/20`**?",
    },
    options: [
      { key: "A", markdown: "`172.192.0.0`" },
      { key: "B", markdown: "`172.192.16.10`" },
      { key: "C", markdown: "`172.192.20.0`" },
      { key: "D", markdown: "`172.192.16.0`" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "`/20` leaves 4 bits in the 3rd octet (mask `255.255.240.0`, block size $16$). Since `20` falls inside `16..31`, the network address is **`172.192.16.0`** (broadcast `172.192.31.255`).",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["ip-subnetting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "Power Sector AE / AP", year: 2023, raw: "BUET Pattern CSE" }],
    bookSource: { bookTitle: "", chapter: "BUET Pattern", section: "Subnetting" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown:
        "What is the **maximum possible size** of an **IPv4 packet header** (including options)?",
    },
    options: [
      { key: "A", markdown: "20 bytes" },
      { key: "B", markdown: "40 bytes" },
      { key: "C", markdown: "14 bytes" },
      { key: "D", markdown: "60 bytes" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "The 4-bit **IHL (Internet Header Length)** field stores length in 32-bit (4-byte) words. Max value $= 15 \\times 4 =$ **`60 bytes`** (20 bytes mandatory + up to 40 bytes options).",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["osi-tcpip"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "Power Sector AE / AP", year: 2023, raw: "BUET Pattern CSE" }],
    bookSource: { bookTitle: "", chapter: "BUET Pattern", section: "IPv4 Header" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown:
        "Which routing method **consumes zero network bandwidth** for route advertisement updates?",
    },
    options: [
      { key: "A", markdown: "Default dynamic RIP" },
      { key: "B", markdown: "OSPF" },
      { key: "C", markdown: "Static routing" },
      { key: "D", markdown: "BGP" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**Static routing** is manually configured by administrators and sends **no periodic routing-table updates** across links—saving bandwidth and router CPU.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["protocols-routing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "Power Sector AE / AP", year: 2023, raw: "BUET Pattern CSE" }],
    bookSource: { bookTitle: "", chapter: "BUET Pattern", section: "Routing" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown: "What is **IGMP (Internet Group Management Protocol)** used for?",
    },
    options: [
      { key: "A", markdown: "Error reporting (ICMP)" },
      { key: "B", markdown: "IPv4 multicast group management" },
      { key: "C", markdown: "Email transmission" },
      { key: "D", markdown: "Dynamic IP lease assignment" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**IGMP** manages host memberships in **IPv4 multicast groups** between hosts and local multicast routers.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["protocols-routing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "Power Sector AE / AP", year: 2023, raw: "BUET Pattern CSE" }],
    bookSource: { bookTitle: "", chapter: "BUET Pattern", section: "Multicast & Protocols" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown: "In the **OSI model**, network **Bridges** operate at which layer?",
    },
    options: [
      { key: "A", markdown: "Physical Layer" },
      { key: "B", markdown: "Data Link (MAC) Layer" },
      { key: "C", markdown: "Network Layer" },
      { key: "D", markdown: "Transport Layer" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A **Bridge** (like a Layer-2 Switch) inspects **MAC addresses** to filter and forward frames at **OSI Layer 2 (Data Link Layer)**.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["osi-tcpip"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "Power Sector AE / AP", year: 2023, raw: "BUET Pattern CSE" }],
    bookSource: { bookTitle: "", chapter: "BUET Pattern", section: "Network Devices" },
  },

  // ======================== Digital Logic, Architecture & Circuits (9 Qs) ========================
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown:
        "Suppose you have many **`4×1` Multiplexers (MUX)**. How many `4×1` MUXes are required to build one **`16×1` MUX**?",
    },
    options: [
      { key: "A", markdown: "3" },
      { key: "B", markdown: "4" },
      { key: "C", markdown: "5" },
      { key: "D", markdown: "6" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "Stage 1: $16 / 4 = 4$ MUXes (handling 4 inputs each). Stage 2: $4 / 4 = 1$ final MUX combining the 4 outputs. Total $= 4 + 1 =$ **`5`**.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "Power Sector AE / AP", year: 2023, raw: "BUET Pattern CSE" }],
    bookSource: { bookTitle: "", chapter: "BUET Pattern", section: "Combinational Circuits" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown: "How is a **`n`-bit Johnson Counter** wired, and how many **unique states** does it cycle through?",
    },
    options: [
      { key: "A", markdown: "Output of last FF to first FF; $n$ states" },
      { key: "B", markdown: "Inverted output ($\\overline{Q}$) of the last FF fed back to input of the first FF; $2n$ states" },
      { key: "C", markdown: "XOR of all outputs; $2^n$ states" },
      { key: "D", markdown: "Parallel load only; $n - 1$ states" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A **Johnson (Twisted-Ring) Counter** connects the **inverted output ($\\overline{Q}$) of the last flip-flop back to the first flip-flop's input**, producing exactly **`2n` distinct states**.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "Power Sector AE / AP", year: 2023, raw: "BUET Pattern CSE" }],
    bookSource: { bookTitle: "", chapter: "BUET Pattern", section: "Counters" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown: "What is the key advantage of a **JK Flip-Flop** over an **SR Flip-Flop**?",
    },
    options: [
      { key: "A", markdown: "It uses fewer gates" },
      { key: "B", markdown: "It has no forbidden/invalid state (when `J=K=1`, it toggles)" },
      { key: "C", markdown: "It has no toggle state" },
      { key: "D", markdown: "It requires no clock signal" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "In an SR Flip-Flop, `S=R=1` is **forbidden/invalid**. In a **JK Flip-Flop**, `J=K=1` cleanly **toggles** the output (no invalid state).",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "Power Sector AE / AP", year: 2023, raw: "BUET Pattern CSE" }],
    bookSource: { bookTitle: "", chapter: "BUET Pattern", section: "Flip-Flops" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown:
        "To convert a **JK Flip-Flop** into a **T (Toggle) Flip-Flop**, how are the `J` and `K` inputs connected?",
    },
    options: [
      { key: "A", markdown: "Add an external NOT gate" },
      { key: "B", markdown: "Add an external AND gate" },
      { key: "C", markdown: "Tie `J` and `K` together to `T` (no extra gate required)" },
      { key: "D", markdown: "Add an external XOR gate" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "Directly connecting **`J = K = T`** converts a JK Flip-Flop into a T Flip-Flop (`T=0` holds state, `T=1` toggles) with **no extra logic gates**.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "Power Sector AE / AP", year: 2023, raw: "BUET Pattern CSE" }],
    bookSource: { bookTitle: "", chapter: "BUET Pattern", section: "Flip-Flops" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown: "If a 3-bit message is **`111`**, what is the **Even-Parity bit** to append?",
    },
    options: [
      { key: "A", markdown: "0" },
      { key: "B", markdown: "1" },
      { key: "C", markdown: "2" },
      { key: "D", markdown: "None" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "`111` contains three `1`s (odd count). To achieve **even parity** (even total `1`s = four), append parity bit **`1`**.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["number-systems"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "Power Sector AE / AP", year: 2023, raw: "BUET Pattern CSE" }],
    bookSource: { bookTitle: "", chapter: "BUET Pattern", section: "Error Detection" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown: "What is the **maximum addressing capacity** of a microprocessor with a **16-bit data bus** and a **32-bit address bus**?",
    },
    options: [
      { key: "A", markdown: "64 KB" },
      { key: "B", markdown: "4 GB" },
      { key: "C", markdown: "64 MB" },
      { key: "D", markdown: "1 MB" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Addressable memory depends strictly on the **address bus width**: $2^{32}\\,\\text{bytes} =$ **`4 GB`** (data bus width affects transfer width per cycle, not max address space).",
    },
    subjectSlug: "computer-architecture",
    topicSlugs: ["cpu-cache-pipeline"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "Power Sector AE / AP", year: 2023, raw: "BUET Pattern CSE" }],
    bookSource: { bookTitle: "", chapter: "BUET Pattern", section: "Microprocessor" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown: "Why does **DRAM (Dynamic RAM)** require periodic **refreshing circuitry**, unlike SRAM?",
    },
    options: [
      { key: "A", markdown: "DRAM uses magnetic tape" },
      { key: "B", markdown: "DRAM stores each bit as charge in a tiny capacitor that gradually leaks away" },
      { key: "C", markdown: "DRAM has lower cell density than SRAM" },
      { key: "D", markdown: "DRAM operates only at 100°C" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**DRAM** uses **1 transistor + 1 capacitor** per bit (high density, cheap). Because capacitors leak charge within milliseconds, DRAM must be **periodically refreshed**.",
    },
    subjectSlug: "computer-architecture",
    topicSlugs: ["cpu-cache-pipeline"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "Power Sector AE / AP", year: 2023, raw: "BUET Pattern CSE" }],
    bookSource: { bookTitle: "", chapter: "BUET Pattern", section: "Memory Hierarchy" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown: "An **instruction pipeline** between stages is typically implemented using which buffer structure?",
    },
    options: [
      { key: "A", markdown: "LIFO buffer" },
      { key: "B", markdown: "FIFO buffer / pipeline latch" },
      { key: "C", markdown: "Priority stack" },
      { key: "D", markdown: "Random hash map" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Pipeline instructions enter and leave in First-In, First-Out order using **FIFO buffers / inter-stage pipeline registers**.",
    },
    subjectSlug: "computer-architecture",
    topicSlugs: ["cpu-cache-pipeline"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "Power Sector AE / AP", year: 2023, raw: "BUET Pattern CSE" }],
    bookSource: { bookTitle: "", chapter: "BUET Pattern", section: "Pipelining" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown:
        "An electrical **Y (Star) network** has three identical resistors of **$1\\,\\Omega$** each. What is the resistance of each arm in the equivalent **$\\Delta$ (Delta) network**?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$1/3\\,\\Omega$" },
      { key: "B", markdown: "$1\\,\\Omega$" },
      { key: "C", markdown: "$3\\,\\Omega$" },
      { key: "D", markdown: "$6\\,\\Omega$" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "For balanced Star–Delta conversion: $R_\\Delta = 3 R_Y = 3 \\times 1\\,\\Omega =$ **`3 Ω`**.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "Power Sector AE / AP", year: 2023, raw: "BUET Pattern CSE" }],
    bookSource: { bookTitle: "", chapter: "BUET Pattern", section: "Electrical Circuits" },
  },

  // ======================== DESCO AE CSE 2016 + BCIC 2025 / BPDB 2023 / BTCL 2022 Highlights (8 Qs) ========================
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown: "What is the worst-case time complexity of **Binary Search** on a sorted array of $n$ elements?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$O(n)$" },
      { key: "B", markdown: "$O(\\log n)$" },
      { key: "C", markdown: "$O(1)$" },
      { key: "D", markdown: "$O(n^2)$" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Each comparison halves the remaining search interval: $n / 2^k = 1 \\Rightarrow k = \\log_2 n \\Rightarrow$ **`O(log n)`**.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["complexity-sorting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "DESCO", post: "Assistant Engineer (CSE)", year: 2016, raw: "DESCO AE CSE 2016" }],
    bookSource: { bookTitle: "", chapter: "BUET Pattern", section: "Searching" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown: "Which sorting algorithms use the **Divide and Conquer** paradigm?",
    },
    options: [
      { key: "A", markdown: "Merge Sort only" },
      { key: "B", markdown: "Bubble Sort only" },
      { key: "C", markdown: "Quick Sort only" },
      { key: "D", markdown: "Both Merge Sort and Quick Sort" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "Both **Merge Sort** and **Quick Sort** recursively divide the input array into subarrays, sort them, and combine results (**Divide and Conquer**).",
    },
    subjectSlug: "dsa",
    topicSlugs: ["complexity-sorting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "DESCO", post: "Assistant Engineer (CSE)", year: 2016, raw: "DESCO AE CSE 2016" }],
    bookSource: { bookTitle: "", chapter: "BUET Pattern", section: "Sorting" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown: "Where is Bangladesh's **largest Deep Sea Port** under construction?",
    },
    options: [
      { key: "A", markdown: "Mongla" },
      { key: "B", markdown: "Moheshkhali" },
      { key: "C", markdown: "Matarbari (Cox's Bazar)" },
      { key: "D", markdown: "Payra" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**Matarbari Deep Sea Port** (Moheshkhali, Cox's Bazar — JICA-assisted) is Bangladesh's deep-sea port project.",
    },
    subjectSlug: "bangladesh-affairs",
    topicSlugs: ["constitution-economy"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BCIC", post: "Assistant Programmer (BUET)", year: 2025, raw: "BCIC AP 2025 (BUET)" }],
    bookSource: { bookTitle: "", chapter: "BUET Pattern", section: "Bangladesh Affairs" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown:
        "A wholesaler gives **20 oranges** to a retailer at the MRP of **12 oranges**. If the retailer sells all oranges at MRP, what is the retailer's **profit percentage**?",
    },
    options: [
      { key: "A", markdown: "50%" },
      { key: "B", markdown: "33.33%" },
      { key: "C", markdown: "40%" },
      { key: "D", markdown: "66.67%" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "Cost Price $= 12$, Selling Price $= 20$, Profit $= 20 - 12 = 8$. Profit % $= \\frac{8}{12} \\times 100\\% =$ **`66.67%`**.",
    },
    subjectSlug: "general-math",
    topicSlugs: ["arithmetic"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BCIC", post: "Assistant Programmer (BUET)", year: 2025, raw: "BCIC AP 2025 (BUET)" }],
    bookSource: { bookTitle: "", chapter: "BUET Pattern", section: "Profit & Loss" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown: "Which are the **four pillars of 'Smart Bangladesh'** (Vision 2041)?",
    },
    options: [
      { key: "A", markdown: "Smart Citizens, Smart Government, Smart Economy, Smart Society" },
      { key: "B", markdown: "Smart Citizens, Smart Industry, Smart Defense, Smart Transport" },
      { key: "C", markdown: "Smart Village, Smart City, Smart Bank, Smart School" },
      { key: "D", markdown: "Smart AI, Smart IoT, Smart Cloud, Smart Grid" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "The 4 conceptual pillars are **Smart Citizens, Smart Government, Smart Economy, and Smart Society**.",
    },
    subjectSlug: "bangladesh-affairs",
    topicSlugs: ["constitution-economy"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BPDB", post: "Assistant Engineer CSE (BUET)", year: 2023, raw: "BPDB AE CSE 2023" }],
    bookSource: { bookTitle: "", chapter: "BUET Pattern", section: "Bangladesh Affairs" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown: "Choose the correct **ANTONYM** of **`EMBRACE`**:",
    },
    options: [
      { key: "A", markdown: "Disobey" },
      { key: "B", markdown: "Contradict" },
      { key: "C", markdown: "Reject" },
      { key: "D", markdown: "Obscure" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**Embrace** means to accept or hold warmly; its direct antonym is **`Reject`**.",
    },
    subjectSlug: "english",
    topicSlugs: ["english-vocab"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BTCL", post: "JAM (BUET)", year: 2022, raw: "BTCL JAM 2022" }],
    bookSource: { bookTitle: "", chapter: "BUET Pattern", section: "English Vocabulary" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown: "Complete the sentence: *I wish you ____ the problem.*",
    },
    options: [
      { key: "A", markdown: "can solve" },
      { key: "B", markdown: "could solve" },
      { key: "C", markdown: "will solve" },
      { key: "D", markdown: "solve" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Clauses following **`I wish`** expressing present/future hypothetical ability use the past subjunctive **`could + base verb`** → **`could solve`**.",
    },
    subjectSlug: "english",
    topicSlugs: ["english-grammar"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "PGCB", post: "SAE Computer (BUET)", year: 2021, raw: "PGCB SAE 2021" }],
    bookSource: { bookTitle: "", chapter: "BUET Pattern", section: "English Grammar" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown: "What is the **plural form** of the noun **`Index`** (in mathematical/scientific writing)?",
    },
    options: [
      { key: "A", markdown: "Indices" },
      { key: "B", markdown: "Indexs" },
      { key: "C", markdown: "Indexis" },
      { key: "D", markdown: "Indicess" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "The classical plural of **`index`** in technical/academic contexts is **`indices`** (book indexes also use *indexes*).",
    },
    subjectSlug: "english",
    topicSlugs: ["english-grammar"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "PGCB", post: "SAE Computer (BUET)", year: 2021, raw: "PGCB SAE 2021" }],
    bookSource: { bookTitle: "", chapter: "BUET Pattern", section: "English Number" },
  },

  // ======================== Researched BUET Power Sector CSE High-Yield (4 Qs) ========================
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In a **4-variable K-Map** (`AB` = rows, `CD` = columns), what minterm expression represents the cell at **Row 1, Column 3** (standard Gray-code order `00, 01, 11, 10`)?",
    },
    options: [
      { key: "A", markdown: "$\\overline{A}\\,\\overline{B}\\,C\\,\\overline{D}$" },
      { key: "B", markdown: "$\\overline{A}\\,\\overline{B}\\,C\\,D$" },
      { key: "C", markdown: "$A\\,B\\,C\\,D$" },
      { key: "D", markdown: "$\\overline{A}\\,B\\,C\\,D$" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "In Gray-code order (`00, 01, 11, 10`): **Row 1** is `AB = 00` ($\\overline{A}\\,\\overline{B}$), and **Column 3** is `CD = 11` ($C\\,D$). Combined: **`Ā B̄ C D`**.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "Power Sector AE / AP", year: 2025, raw: "BUET Pattern High-Yield" }],
    bookSource: { bookTitle: "", chapter: "BUET Pattern", section: "K-Map" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In **Thevenin's Theorem**, what is the load current $I_L$ flowing through an external load resistance $R_L$ connected across a Thevenin equivalent circuit ($V_{th}, R_{th}$)?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$V_{th} / R_L$" },
      { key: "B", markdown: "$V_{th} / (R_{th} + R_L)$" },
      { key: "C", markdown: "$V_{th} / (R_{th} - R_L)$" },
      { key: "D", markdown: "$V_{th} \\cdot R_{th} / R_L$" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "The Thevenin equivalent places $V_{th}$ in series with $R_{th}$ and $R_L$, so $I_L = \\frac{V_{th}}{R_{th} + R_L}$. Maximum power transfers when $R_L = R_{th}$.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "Power Sector AE / AP", year: 2025, raw: "BUET Pattern High-Yield" }],
    bookSource: { bookTitle: "", chapter: "BUET Pattern", section: "Circuit Theory" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In a **Priority Encoder**, if multiple input lines are active simultaneously, which inputs are treated as **don't-care (`X`)**?",
    },
    options: [
      { key: "A", markdown: "All higher-priority inputs" },
      { key: "B", markdown: "All lower-priority inputs below the highest active input" },
      { key: "C", markdown: "Only the MSB input" },
      { key: "D", markdown: "No inputs are ever don't-care" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A **Priority Encoder** outputs the binary index of the **highest-priority active input**, treating all **lower-priority inputs** as don't-care (`X`).",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["boolean-gates"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "Power Sector AE / AP", year: 2025, raw: "BUET Pattern High-Yield" }],
    bookSource: { bookTitle: "", chapter: "BUET Pattern", section: "Combinational Circuits" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In **C++ / Java**, if `int a = 15, b = 7;` and we run `a = a % (a - 3); b = b % (b - 3); a = a % 1; b = b % 1;`, what are the final values of `a` and `b`?",
    },
    options: [
      { key: "A", markdown: "`a = 3, b = 3`" },
      { key: "B", markdown: "`a = 0, b = 0`" },
      { key: "C", markdown: "`a = 1, b = 1`" },
      { key: "D", markdown: "`a = 3, b = 0`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Any integer modulo **`1`** (`n % 1`) is always **`0`**! Regardless of the intermediate steps (`a=3, b=3`), the final statements `a = a % 1` and `b = b % 1` set both to **`0`**.",
    },
    subjectSlug: "programming-oop",
    topicSlugs: ["c-cpp-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "Power Sector AE / AP", year: 2025, raw: "BUET Pattern High-Yield" }],
    bookSource: { bookTitle: "", chapter: "BUET Pattern", section: "Pseudocode Tracing" },
  },
];
