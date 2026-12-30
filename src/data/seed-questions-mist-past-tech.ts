import type { SeedQuestionInput } from "./seed-questions-it-book";

/**
 * MIST / BUET Power Sector & Defense IT Past Exam Technical MCQs (12 verified questions)
 * Derived from BOF 2021, DMTCL AE (ICT) 2023, DESCO AE 2022, Bangladesh Army AP, and BTRC 2021 papers.
 */
export const SEED_QUESTIONS_MIST_TECH_ALL: SeedQuestionInput[] = [
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown:
        "For the CIDR network **`192.168.3.0/22`**, what are the **subnet mask** and the number of **usable host IP addresses**?",
    },
    options: [
      { key: "A", markdown: "`255.255.254.0` and `510` usable hosts" },
      { key: "B", markdown: "`255.255.252.0` and `1022` usable hosts" },
      { key: "C", markdown: "`255.255.248.0` and `2046` usable hosts" },
      { key: "D", markdown: "`255.255.255.0` and `254` usable hosts" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "`/22` uses $22$ network bits ($8 + 8 + 6$), so the third octet is `11111100` = `252` → mask **`255.255.252.0`**. Remaining host bits $= 32 - 22 = 10$, giving $2^{10} - 2 = 1024 - 2 =$ **`1022`** usable hosts.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["ip-subnetting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [
      { org: "BOF", post: "Assistant Programmer / IT", year: 2021, raw: "BOF 2021" },
    ],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "IPv4 Subnetting" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown:
        "Given the host address **`172.3.16.156/23`**, determine its **Network Address**, **Broadcast Address**, and **usable host count**.",
    },
    options: [
      { key: "A", markdown: "Network: `172.3.16.0`, Broadcast: `172.3.16.255`, Usable: `254`" },
      { key: "B", markdown: "Network: `172.3.16.0`, Broadcast: `172.3.17.255`, Usable: `510`" },
      { key: "C", markdown: "Network: `172.3.16.128`, Broadcast: `172.3.17.127`, Usable: `254`" },
      { key: "D", markdown: "Network: `172.3.0.0`, Broadcast: `172.3.31.255`, Usable: `8190`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "`/23` has subnet mask `255.255.254.0` (block size $2$ in the 3rd octet) and $32 - 23 = 9$ host bits → $2^9 - 2 =$ **`510`** usable hosts. Since $16$ is a multiple of $2$, the block spans **`172.3.16.0`** (Network) through **`172.3.17.255`** (Broadcast).",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["ip-subnetting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [
      { org: "DMTCL", post: "Assistant Engineer (ICT)", year: 2023, raw: "DMTCL AE ICT 2023" },
    ],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "IPv4 Subnetting" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown:
        "If `192.168.0.0` is subnetted using a **`/29`** prefix, what is the **usable host IP range of the 10th subnet** (counting the first subnet from `.0`)?",
    },
    options: [
      { key: "A", markdown: "`192.168.0.65` – `192.168.0.70`" },
      { key: "B", markdown: "`192.168.0.73` – `192.168.0.78`" },
      { key: "C", markdown: "`192.168.0.81` – `192.168.0.86`" },
      { key: "D", markdown: "`192.168.0.72` – `192.168.0.79`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A `/29` subnet has $2^{32-29} = 8$ addresses per block. The 10th subnet starts at $(10 - 1) \\times 8 = 72$ → Network `192.168.0.72`, Broadcast `192.168.0.79`, so the **usable range** is **`192.168.0.73` – `192.168.0.78`**.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["ip-subnetting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "hard",
    examTags: [
      { org: "DESCO", post: "Assistant Engineer (ICT)", year: 2022, raw: "DESCO AE 2022" },
    ],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "IPv4 Subnetting" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown:
        "Subnetting a Class C network **`192.168.10.0/24`** into **`/27`** subnets yields how many **subnets** and how many **usable hosts per subnet**?",
    },
    options: [
      { key: "A", markdown: "`4` subnets, `62` usable hosts/subnet" },
      { key: "B", markdown: "`8` subnets, `30` usable hosts/subnet" },
      { key: "C", markdown: "`16` subnets, `14` usable hosts/subnet" },
      { key: "D", markdown: "`32` subnets, `6` usable hosts/subnet" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Borrowing $27 - 24 = 3$ bits produces $2^3 =$ **`8` subnets**. Remaining $32 - 27 = 5$ host bits give $2^5 - 2 =$ **`30` usable hosts** per subnet (mask `255.255.255.224`).",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["ip-subnetting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [
      { org: "Bangladesh Army", post: "Assistant Programmer", year: 2022, raw: "Bangladesh Army AP" },
    ],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "IPv4 Subnetting" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown:
        "Why do IEEE 802.11 **Wireless LANs (Wi-Fi)** use **CSMA/CA** instead of wired Ethernet's **CSMA/CD**?",
    },
    options: [
      { key: "A", markdown: "Wireless radios cannot reliably detect collisions while transmitting (own transmit signal swamps the receiver) and suffer from the Hidden Node problem" },
      { key: "B", markdown: "CSMA/CA runs at 100 Gbps while CSMA/CD is limited to 10 Mbps" },
      { key: "C", markdown: "Wi-Fi does not use MAC addresses" },
      { key: "D", markdown: "Wireless channels never experience interference" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "In wireless half-duplex RF channels, a station's transmitted signal is millions of times stronger than any incoming collision signal, and **Hidden Terminals** may not hear each other—so Wi-Fi uses **CSMA/CA** (Collision Avoidance with ACKs and optional RTS/CTS).",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["protocols-routing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [
      { org: "BOF", post: "Assistant Programmer / IT", year: 2021, raw: "BOF 2021" },
    ],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "MAC Protocols" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown:
        "In **Data Link / Transport Layer** sliding-window protocols, what is **Piggybacking**?",
    },
    options: [
      { key: "A", markdown: "Attaching an acknowledgment (ACK) onto an outgoing data frame heading back to the sender to improve channel efficiency" },
      { key: "B", markdown: "Splitting an IPv6 packet into 64-byte Ethernet runts" },
      { key: "C", markdown: "Routing packets through two VPN tunnels simultaneously" },
      { key: "D", markdown: "Encrypting TCP headers with MD5" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**Piggybacking** delays a standalone ACK briefly so it can ride inside the header of the next outgoing reverse **data frame**, reducing control-frame overhead in full-duplex communication.",
    },
    subjectSlug: "data-communication",
    topicSlugs: ["transmission-media"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [
      { org: "BOF", post: "Assistant Programmer / IT", year: 2021, raw: "BOF 2021" },
    ],
    bookSource: { bookTitle: "", chapter: "Data Communication", section: "Flow & Error Control" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown:
        "An FM signal has modulating voltage $A_m = 5\\,\\text{V}$, modulating frequency $f_m = 2\\,\\text{kHz}$, and frequency sensitivity $k_f = 40\\,\\text{Hz/V}$. Using **Carson's Rule**, what are the **frequency deviation ($\\Delta f$)**, **modulation index ($\\beta$)**, and **bandwidth ($BW$)**?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$\\Delta f = 200\\,\\text{Hz}$, $\\beta = 0.1$, $BW = 4.4\\,\\text{kHz}$" },
      { key: "B", markdown: "$\\Delta f = 100\\,\\text{Hz}$, $\\beta = 0.05$, $BW = 2.2\\,\\text{kHz}$" },
      { key: "C", markdown: "$\\Delta f = 400\\,\\text{Hz}$, $\\beta = 0.2$, $BW = 8.8\\,\\text{kHz}$" },
      { key: "D", markdown: "$\\Delta f = 2000\\,\\text{Hz}$, $\\beta = 1.0$, $BW = 8.0\\,\\text{kHz}$" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "1. $\\Delta f = k_f \\cdot A_m = 40 \\times 5 = 200\\,\\text{Hz}$\n2. $\\beta = \\frac{\\Delta f}{f_m} = \\frac{200}{2000} = 0.1$\n3. By **Carson's Rule**, $BW = 2(\\Delta f + f_m) = 2(200 + 2000) = 4400\\,\\text{Hz} =$ **`4.4 kHz`**.",
    },
    subjectSlug: "data-communication",
    topicSlugs: ["transmission-media"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "hard",
    examTags: [
      { org: "DMTCL", post: "Assistant Engineer (ICT)", year: 2023, raw: "DMTCL AE ICT 2023" },
    ],
    bookSource: { bookTitle: "", chapter: "Data Communication", section: "Modulation" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown:
        "What is the **maximum standard segment length** for unshielded twisted-pair (Cat5e/Cat6) **Ethernet**, and what does Intel's **Hyper-Threading** technology enable?",
    },
    options: [
      { key: "A", markdown: "100 meters; Simultaneous Multithreading (SMT) allowing one physical CPU core to present two logical threads to the OS" },
      { key: "B", markdown: "500 meters; Overclocking RAM voltage automatically" },
      { key: "C", markdown: "50 meters; Running two GPUs over Wi-Fi" },
      { key: "D", markdown: "1000 meters; Converting serial cables into optical fiber" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Standard copper twisted-pair Ethernet (`100BASE-TX` / `1000BASE-T`) supports up to **`100 meters`** per segment. **Hyper-Threading** is Intel's implementation of **SMT**, exposing two logical processors per physical core to improve execution-unit utilization.",
    },
    subjectSlug: "data-communication",
    topicSlugs: ["transmission-media"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [
      { org: "DMTCL", post: "Assistant Engineer (ICT)", year: 2023, raw: "DMTCL AE ICT 2023" },
    ],
    bookSource: { bookTitle: "", chapter: "Data Communication", section: "Cabling & Hardware" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown:
        "In **C / C++**, what happens when a program executes an unsequenced expression such as `a = b++ + a++;` modifying `a` twice between sequence points?",
    },
    options: [
      { key: "A", markdown: "It is guaranteed to evaluate strictly left-to-right on every compiler" },
      { key: "B", markdown: "It invokes Undefined Behavior (UB) according to the C/C++ standard, so results vary unpredictably across compilers and optimization levels" },
      { key: "C", markdown: "It always evaluates to zero" },
      { key: "D", markdown: "It throws a Java NullPointerException" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Modifying a scalar variable (`a`) more than once without an intervening **sequence point** (unsequenced modification and assignment in `a = b++ + a++`) is **Undefined Behavior (UB)** in C and C++.",
    },
    subjectSlug: "programming-oop",
    topicSlugs: ["c-cpp-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [
      { org: "DESCO", post: "Assistant Engineer (ICT)", year: 2022, raw: "DESCO AE 2022" },
    ],
    bookSource: { bookTitle: "", chapter: "Programming & OOP", section: "C Language Traps" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown: "Convert the decimal integer **$(1741)_{10}$** into **Hexadecimal**.",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "`6BC`" },
      { key: "B", markdown: "`6CD`" },
      { key: "C", markdown: "`7AD`" },
      { key: "D", markdown: "`5ED`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Repeated division by $16$:\n- $1741 \\div 16 = 108$ remainder **$13$ (`D`)**\n- $108 \\div 16 = 6$ remainder **$12$ (`C`)**\n- $6 \\div 16 = 0$ remainder **$6$**\nReading bottom-up: **`6CD`** ($6\\times 256 + 12\\times 16 + 13 = 1536 + 192 + 13 = 1741$).",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["number-systems"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [
      { org: "DESCO", post: "Assistant Engineer (ICT)", year: 2022, raw: "DESCO AE 2022" },
    ],
    bookSource: { bookTitle: "", chapter: "Digital Logic", section: "Number Systems" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown: "Convert the hexadecimal number **$(CF5)_{16}$** into **Octal**.",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$(6365)_8$" },
      { key: "B", markdown: "$(6765)_8$" },
      { key: "C", markdown: "$(5365)_8$" },
      { key: "D", markdown: "$(6355)_8$" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Convert each hex digit to 4-bit binary: `C` = `1100`, `F` = `1111`, `5` = `0101` → `110011110101`. Regroup into 3-bit octal groups from the right: `110` (`6`), `011` (`3`), `110` (`6`), `101` (`5`) → **`(6365)_8`**.",
    },
    subjectSlug: "digital-logic",
    topicSlugs: ["number-systems"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [
      { org: "BTRC", post: "Assistant Director / IT", year: 2021, raw: "BTRC 2021" },
    ],
    bookSource: { bookTitle: "", chapter: "Digital Logic", section: "Number Systems" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown:
        "A **complete (full) binary tree** contains exactly **$31$ nodes**. How many **levels** does the tree have (counting the root as Level 1)?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "4" },
      { key: "B", markdown: "5" },
      { key: "C", markdown: "6" },
      { key: "D", markdown: "15" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A full binary tree with $L$ levels has $N = 2^L - 1$ nodes. Setting $2^L - 1 = 31 \\Rightarrow 2^L = 32 \\Rightarrow L =$ **`5` levels** (root has 1 node, then 2, 4, 8, 16; sum = 31).",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [
      { org: "Bangladesh Army", post: "Assistant Programmer", year: 2022, raw: "Bangladesh Army AP" },
    ],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Trees" },
  },
];
