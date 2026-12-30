import type { SeedQuestionInput } from "./seed-questions-it-book";

/**
 * Researched high-yield Computer Fundamentals, Architecture, and C/C++ OOP questions
 * supplementing the core chapter banks for BPSC Assistant Programmer, Bank IT,
 * Power Sector AE (ICT — BUET/MIST), Computer Operator, and Grade 9–11 General exams.
 */
export const SEED_QUESTIONS_IT_RESEARCHED: SeedQuestionInput[] = [
  // ======================== Computer Fundamentals & Architecture (7 Qs) ========================
  {
    language: "mixed",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "CPU-এর সরাসরি হস্তক্ষেপ ছাড়াই হাই-স্পিড I/O ডিভাইস এবং প্রধান মেমরি (RAM)-এর মধ্যে ডেটা ব্লক স্থানান্তরের কৌশলকে কী বলে?",
    },
    options: [
      { key: "A", markdown: "Programmed I/O (PIO)" },
      { key: "B", markdown: "Direct Memory Access (DMA)" },
      { key: "C", markdown: "Interrupt Polling" },
      { key: "D", markdown: "Virtual Paging" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**DMA (Direct Memory Access)** কন্ট্রোলার সিস্টেম বাস নিয়ন্ত্রণ করে সরাসরি I/O ডিভাইস ও RAM-এর মধ্যে বড় ডেটা ব্লক আদান-প্রদান করে; শুধু ট্রান্সফার শেষে CPU-কে একটি ইন্টারাপ্ট (Interrupt) পাঠায়।",
    },
    subjectSlug: "computer-fundamentals",
    topicSlugs: ["cpu-processors", "memory-storage"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "Assistant Programmer / BCS", raw: "BPSC / Bank High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Computer Fundamentals", section: "CPU & I/O Architecture" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Cache memory achieves high hit rates primarily by exploiting which principle of program execution?",
    },
    options: [
      { key: "A", markdown: "Locality of Reference (Temporal & Spatial Locality)" },
      { key: "B", markdown: "Mutual Exclusion" },
      { key: "C", markdown: "External Fragmentation" },
      { key: "D", markdown: "Round-Robin Scheduling" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "- **Temporal Locality:** Recently accessed data/instructions are likely to be accessed again soon (e.g., loops).\n- **Spatial Locality:** Memory addresses near a recently accessed address are likely to be accessed soon (e.g., array elements).\n- Speed hierarchy: `CPU Registers > L1 Cache > L2 Cache > L3 Cache > RAM > SSD > HDD`.",
    },
    subjectSlug: "computer-fundamentals",
    topicSlugs: ["memory-storage"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT)", raw: "BUET / Bank IT Classic" }],
    bookSource: { bookTitle: "", chapter: "Computer Fundamentals", section: "Memory Hierarchy" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Which architectural trait distinguishes **RISC** (e.g., ARM) from **CISC** (e.g., x86) processors?",
    },
    options: [
      { key: "A", markdown: "RISC uses variable-length complex instructions that operate directly on memory" },
      { key: "B", markdown: "RISC uses fixed-length simple instructions, a load/store memory model, and deep pipelining" },
      { key: "C", markdown: "CISC has more general-purpose CPU registers than RISC" },
      { key: "D", markdown: "RISC cannot execute single-cycle arithmetic instructions" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "| Feature | RISC (ARM, MIPS, RISC-V) | CISC (Intel x86) |\n| :--- | :--- | :--- |\n| **Instruction Length** | Fixed | Variable |\n| **Memory Access** | Load/Store only | Direct memory-to-memory allowed |\n| **Control Unit** | Hardwired (fast) | Microprogrammed |\n| **Pipelining** | Highly efficient | More complex |",
    },
    subjectSlug: "computer-fundamentals",
    topicSlugs: ["cpu-processors"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "Power AE (ICT)", raw: "BUET / BPSC Pattern" }],
    bookSource: { bookTitle: "", chapter: "Computer Fundamentals", section: "CPU Architecture" },
  },
  {
    language: "mixed",
    sourceCategory: "practice_mcq",
    examPattern: "computer_operator",
    stem: {
      markdown:
        "কম্পিউটার চালু (Cold Boot) করার সাথে সাথে BIOS/UEFI ফার্মওয়্যার যে হার্ডওয়্যার ডায়াগনস্টিক পরীক্ষা চালায়, তাকে কী বলে?",
    },
    options: [
      { key: "A", markdown: "BIOS Flash" },
      { key: "B", markdown: "POST (Power-On Self-Test)" },
      { key: "C", markdown: "MBR Formatting" },
      { key: "D", markdown: "CMOS Reset" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "কম্পিউটার পাওয়ার অন করলে মাদারবোর্ডের Flash ROM/EEPROM-এ থাকা BIOS/UEFI প্রথমে **POST (Power-On Self-Test)** চালিয়ে RAM, CPU, Keyboard ও Video Card ঠিক আছে কিনা যাচাই করে, এরপর OS Bootloader লোড করে।",
    },
    subjectSlug: "computer-fundamentals",
    topicSlugs: ["hardware-ports", "memory-storage"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "Computer Operator", post: "Gr-13 / BCS", raw: "CO / BCS High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Computer Fundamentals", section: "Booting & Firmware" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Why is an **NVMe M.2 SSD** significantly faster than a traditional **SATA III SSD**?",
    },
    options: [
      { key: "A", markdown: "NVMe uses magnetic platters spinning at 15,000 RPM" },
      { key: "B", markdown: "NVMe connects directly over high-bandwidth **PCIe lanes** instead of the 6 Gbps SATA bus" },
      { key: "C", markdown: "NVMe stores data in volatile SRAM" },
      { key: "D", markdown: "SATA III does not support NAND flash memory" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "SATA III caps throughput at ~600 MB/s (6 Gbps) using the older AHCI protocol designed for spinning disks. **NVMe (Non-Volatile Memory Express)** communicates directly over **PCIe lanes** with 64K parallel command queues, exceeding 3,500–7,000+ MB/s.",
    },
    subjectSlug: "computer-fundamentals",
    topicSlugs: ["memory-storage", "hardware-ports"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "Officer (IT) / CO", raw: "Modern Hardware High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Computer Fundamentals", section: "Storage Interfaces" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "The **'Von Neumann Bottleneck'** occurs in conventional computers because:",
    },
    options: [
      { key: "A", markdown: "Instructions and data share a **single memory and common bus**, preventing simultaneous fetch and data access" },
      { key: "B", markdown: "The CPU lacks an Arithmetic Logic Unit (ALU)" },
      { key: "C", markdown: "Separate buses are used for instructions and data" },
      { key: "D", markdown: "Secondary storage cannot connect to USB ports" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "- **Von Neumann Architecture:** Single shared memory & bus for both instructions and data → causes the **Von Neumann Bottleneck**.\n- **Harvard Architecture:** Physically separate instruction memory/bus and data memory/bus (widely used in microcontrollers & split L1 I-Cache/D-Cache).",
    },
    subjectSlug: "computer-fundamentals",
    topicSlugs: ["cpu-processors"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT)", raw: "BUET / BPSC Classic" }],
    bookSource: { bookTitle: "", chapter: "Computer Fundamentals", section: "Computer Organization" },
  },
  {
    language: "mixed",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "বাংলা অক্ষরসমূহ (যেমন `অ`, `আ`, `ক`) কম্পিউটারে আন্তর্জাতিক মান অনুযায়ী সংরক্ষণের জন্য কোন এনকোডিং স্ট্যান্ডার্ড ব্যবহৃত হয় এবং UTF-8 কত বাইট ব্যবহার করতে পারে?",
    },
    options: [
      { key: "A", markdown: "7-bit ASCII (fixed 1 byte)" },
      { key: "B", markdown: "Unicode — UTF-8 uses variable **1 to 4 bytes** per character (Bangla uses 3 bytes in UTF-8)" },
      { key: "C", markdown: "EBCDIC — fixed 2 bytes" },
      { key: "D", markdown: "BCD — 4 bits per character" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Unicode** পৃথিবীর প্রায় সকল ভাষাকে সমর্থন করে (বাংলা ব্লক `U+0980` থেকে `U+09FF`)। **UTF-8** হলো পরিবর্তনশীল দৈর্ঘ্যের (1–4 byte) এনকোডিং: ইংরেজি ASCII অক্ষর 1 বাইট এবং বাংলা অক্ষর **3 বাইট** নেয়।",
    },
    subjectSlug: "computer-fundamentals",
    topicSlugs: ["memory-storage"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "BCS / CO / AP", raw: "BCS / CO High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Computer Fundamentals", section: "Character Encoding" },
  },

  // ======================== C/C++ & OOP Researched High-Yield (8 Qs) ========================
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What is the primary difference between `malloc()` and `calloc()` for dynamic memory allocation in C?",
    },
    options: [
      { key: "A", markdown: "`malloc()` allocates on the Stack, while `calloc()` allocates on the Heap" },
      { key: "B", markdown: "`malloc()` leaves allocated memory uninitialized (garbage values), whereas `calloc()` initializes every allocated byte to **zero (`0`)**" },
      { key: "C", markdown: "`calloc()` automatically frees memory at function exit" },
      { key: "D", markdown: "`malloc()` takes two arguments while `calloc()` takes one" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "| Function | Prototype | Initial Value | Memory Area |\n| :--- | :--- | :--- | :--- |\n| **`malloc`** | `malloc(size_t bytes)` | Uninitialized (garbage) | Heap |\n| **`calloc`** | `calloc(size_t n, size_t size)` | **Zero-initialized (`0`)** | Heap |\n\nBoth return `void*` (or `NULL` on failure) and require `free()` to avoid memory leaks.",
    },
    subjectSlug: "programming-oop",
    topicSlugs: ["c-cpp-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "AP / Officer (IT)", raw: "Bank IT / BPSC Classic" }],
    bookSource: { bookTitle: "", chapter: "Computer Programming (C/C++ & OOP)", section: "Dynamic Memory" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "On a standard 64-bit system (`char` = 1 B, `int` = 4 B, `double` = 8 B), what does `sizeof(union Data)` return?",
      code: "union Data {\n    char c;\n    int i;\n    double d;\n};",
      codeLang: "c",
    },
    options: [
      { key: "A", markdown: "`13`" },
      { key: "B", markdown: "`16`" },
      { key: "C", markdown: "`8`" },
      { key: "D", markdown: "`4`" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "In a C **`union`**, all members share the **same memory address**, so its total size equals the size of its **largest member** (`sizeof(double) = 8` bytes). By contrast, a `struct` allocates separate space for every member (16 bytes here with alignment padding).",
    },
    subjectSlug: "programming-oop",
    topicSlugs: ["c-cpp-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT) / Bank AP", raw: "BUET / Bank C Trace" }],
    bookSource: { bookTitle: "", chapter: "Computer Programming (C/C++ & OOP)", section: "Structures & Unions" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "What is the exact output of the following C program using a `static` local variable?",
      code: "#include <stdio.h>\nvoid count() {\n    static int x = 1;\n    printf(\"%d \", x++);\n}\nint main() {\n    count();\n    count();\n    count();\n    return 0;\n}",
      codeLang: "c",
    },
    options: [
      { key: "A", markdown: "`1 1 1`" },
      { key: "B", markdown: "`1 2 3`" },
      { key: "C", markdown: "`2 3 4`" },
      { key: "D", markdown: "Compilation Error" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A **`static` local variable** is initialized **only once** and preserves its value across function calls (lifetime = entire program, scope = local function). Because `x++` is post-increment, the calls print **`1`**, **`2`**, **`3`**.",
    },
    subjectSlug: "programming-oop",
    topicSlugs: ["c-cpp-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "Officer (IT) / AP", raw: "Bank IT / BPSC C Trace" }],
    bookSource: { bookTitle: "", chapter: "Computer Programming (C/C++ & OOP)", section: "Storage Classes" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "A pointer that still holds the memory address of a heap block **after** `free()` has been called on that block is known as a:",
    },
    options: [
      { key: "A", markdown: "Null Pointer" },
      { key: "B", markdown: "Void Pointer" },
      { key: "C", markdown: "Dangling Pointer" },
      { key: "D", markdown: "Function Pointer" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "- **Dangling Pointer:** Points to freed/deallocated memory (fix by setting `ptr = NULL;` right after `free(ptr)`).\n- **Wild Pointer:** Uninitialized pointer containing a garbage address.\n- **Memory Leak:** Allocated heap memory that loses all pointer references without ever calling `free()`.",
    },
    subjectSlug: "programming-oop",
    topicSlugs: ["c-cpp-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "Assistant Programmer", raw: "BPSC / BUET Classic" }],
    bookSource: { bookTitle: "", chapter: "Computer Programming (C/C++ & OOP)", section: "Pointers" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown: "What will be printed by the following C pointer arithmetic snippet?",
      code: "#include <stdio.h>\nint main() {\n    int a[] = {5, 15, 25, 35, 45};\n    int *p = a + 1;\n    printf(\"%d\", *(p + 2));\n    return 0;\n}",
      codeLang: "c",
    },
    options: [
      { key: "A", markdown: "`15`" },
      { key: "B", markdown: "`25`" },
      { key: "C", markdown: "`35`" },
      { key: "D", markdown: "`45`" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "Pointer arithmetic scales automatically by `sizeof(int)`:\n- `a` points to `a[0]` (`5`).\n- `p = a + 1` points to `a[1]` (`15`).\n- `p + 2` points to `a[1 + 2] = a[3]` (`35`).\n- Dereferencing `*(p + 2)` yields **`35`**.",
    },
    subjectSlug: "programming-oop",
    topicSlugs: ["c-cpp-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT)", raw: "BUET / Bank C Trace" }],
    bookSource: { bookTitle: "", chapter: "Computer Programming (C/C++ & OOP)", section: "Pointers & Arrays" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In **C++**, how does declaring a base-class member function with `virtual void draw() = 0;` affect the class?",
    },
    options: [
      { key: "A", markdown: "It makes the function inline for faster compile-time binding" },
      { key: "B", markdown: "It declares a **pure virtual function**, making the class an **abstract class** that cannot be instantiated directly" },
      { key: "C", markdown: "It sets the return value of `draw()` to `0`" },
      { key: "D", markdown: "It prevents derived classes from overriding `draw()`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A `virtual` function enables **runtime polymorphism** via the **`vtable` / `vptr`** mechanism. Appending `= 0` makes it a **pure virtual function** — any class with at least one pure virtual function is **abstract** and must be overridden by concrete subclasses.",
    },
    subjectSlug: "programming-oop",
    topicSlugs: ["oop-concepts"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "Power AE (ICT)", raw: "BUET / BPSC OOP Classic" }],
    bookSource: { bookTitle: "", chapter: "Computer Programming (C/C++ & OOP)", section: "C++ OOP" },
  },
  {
    language: "mixed",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "OOP-তে **Compile-Time Polymorphism (Static Binding)** এবং **Run-Time Polymorphism (Dynamic Binding)**-এর সঠিক জোড়া কোনটি?",
    },
    options: [
      { key: "A", markdown: "Compile-Time: Function Overriding • Run-Time: Function Overloading" },
      { key: "B", markdown: "Compile-Time: Function / Operator Overloading • Run-Time: Method Overriding (`virtual`)" },
      { key: "C", markdown: "Compile-Time: Encapsulation • Run-Time: Abstraction" },
      { key: "D", markdown: "Compile-Time: Inheritance • Run-Time: Destructor" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **Compile-Time (Static) Polymorphism:** Function Overloading, Operator Overloading, Templates.\n- **Run-Time (Dynamic) Polymorphism:** Method Overriding through base-class pointer/reference (`virtual` in C++, dynamic dispatch in Java).",
    },
    subjectSlug: "programming-oop",
    topicSlugs: ["oop-concepts"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "Assistant Programmer", raw: "BPSC / Bank OOP Classic" }],
    bookSource: { bookTitle: "", chapter: "Computer Programming (C/C++ & OOP)", section: "OOP Concepts" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In **C++**, why should a polymorphic base class almost always declare a **`virtual` destructor**?",
    },
    options: [
      { key: "A", markdown: "To speed up stack variable deallocation" },
      { key: "B", markdown: "To ensure deleting a derived object through a **base-class pointer** invokes the derived destructor first and avoids resource leaks" },
      { key: "C", markdown: "Because C++ constructors must also be virtual" },
      { key: "D", markdown: "To allow multiple inheritance without ambiguity" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "If `Base *p = new Derived(); delete p;` executes with a **non-virtual** base destructor, C++ exhibits undefined behavior and skips `~Derived()`, leaking derived-class resources. Making `virtual ~Base()` ensures `~Derived()` runs first, followed by `~Base()`. (Note: constructors can NEVER be `virtual`.)",
    },
    subjectSlug: "programming-oop",
    topicSlugs: ["oop-concepts"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT)", raw: "BUET / Bank C++ High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Computer Programming (C/C++ & OOP)", section: "C++ OOP" },
  },
];
