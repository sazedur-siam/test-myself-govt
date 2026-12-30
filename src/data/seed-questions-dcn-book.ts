import type { SeedQuestionInput } from "./seed-questions-it-book";

/**
 * Verified Data Communication & Computer Networking MCQ set covering
 * Transmission Modes & Media, Optical Fiber, Flow/Error Control (CRC/HDLC),
 * OSI & TCP/IP Layers, Routing (OSPF/RIP/BGP/EIGRP), IPv4/IPv6 Subnetting,
 * Summarization, NAT/PAT, ACLs, and Wireless Standards.
 */
export const SEED_QUESTIONS_DCN_BOOK: SeedQuestionInput[] = [
  // ======================== Data Communication (15 Qs) ========================
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "How many fundamental components make up a standard **Data Communication System**?",
    },
    options: [
      { key: "A", markdown: "3 components" },
      { key: "B", markdown: "**5 components** (Message, Sender, Receiver, Transmission Medium, Protocol)" },
      { key: "C", markdown: "7 components" },
      { key: "D", markdown: "4 components" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "The **5 components** of data communication are: **Message, Sender, Receiver, Transmission Medium, and Protocol**. Its **4 effectiveness characteristics** are *Delivery, Accuracy, Timeliness, and Jitter*.",
    },
    subjectSlug: "data-communication",
    topicSlugs: ["transmission-media"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Communication", section: "Fundamentals" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Communication that flows in **both directions, but only one direction at a time** (like a **Walkie-Talkie**), is called:",
    },
    options: [
      { key: "A", markdown: "Simplex" },
      { key: "B", markdown: "**Half-Duplex**" },
      { key: "C", markdown: "Full-Duplex" },
      { key: "D", markdown: "Isochronous" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **Simplex:** One-way only (TV/Radio broadcast, keyboard).\n- **Half-Duplex:** Two-way, one at a time (**Walkie-Talkie**, single railway track).\n- **Full-Duplex:** Two-way **simultaneously** (Mobile phone, modern switched Ethernet).",
    },
    subjectSlug: "data-communication",
    topicSlugs: ["transmission-media"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Communication", section: "Transmission Modes" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which serial transmission method frames each individual character with **Start and Stop bits**, and which method guarantees fixed low-jitter timing for **real-time audio/video**?",
    },
    options: [
      { key: "A", markdown: "Synchronous and Parallel" },
      { key: "B", markdown: "**Asynchronous** (start/stop bits) and **Isochronous** (real-time audio/video)" },
      { key: "C", markdown: "Simplex and Asynchronous" },
      { key: "D", markdown: "Parallel and Synchronous" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **Asynchronous:** Sends byte-by-byte with **Start (`0`) and Stop (`1`) bits** (e.g., keyboard/UART).\n- **Synchronous:** Sends large frames synchronized by a shared clock.\n- **Isochronous:** Guarantees fixed inter-packet timing for real-time audio/video.",
    },
    subjectSlug: "data-communication",
    topicSlugs: ["transmission-media"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Communication", section: "Transmission Modes" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which transmission medium carries data as **light pulses** using the optical principle of **Total Internal Reflection**, offering the highest long-distance bandwidth and **complete immunity to Electromagnetic Interference (EMI)**?",
    },
    options: [
      { key: "A", markdown: "Unshielded Twisted Pair (UTP)" },
      { key: "B", markdown: "Coaxial Cable" },
      { key: "C", markdown: "**Optical Fiber Cable** (Glass/Plastic Core surrounded by lower-index **Cladding**)" },
      { key: "D", markdown: "Microwave Link" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**Optical Fiber** traps light inside its high-refractive-index **core** using a lower-index **cladding** via **Total Internal Reflection**, making it immune to EMI, ultra-secure against tapping, and capable of multi-Tbps long-haul links.",
    },
    subjectSlug: "data-communication",
    topicSlugs: ["transmission-media"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Communication", section: "Transmission Media" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Which of the following is an **Unguided (Wireless)** transmission medium rather than a Guided medium?",
    },
    options: [
      { key: "A", markdown: "Twisted Pair (UTP/STP)" },
      { key: "B", markdown: "Coaxial Cable" },
      { key: "C", markdown: "Optical Fiber" },
      { key: "D", markdown: "**Radio Wave / Microwave / Infrared**" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "- **Guided (Wired):** Twisted Pair, Coaxial Cable (CATV), Optical Fiber.\n- **Unguided (Wireless):** Radio Waves (omni-directional), Microwaves (line-of-sight), Infrared (short-range remote controls, cannot penetrate walls).",
    },
    subjectSlug: "data-communication",
    topicSlugs: ["transmission-media"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Communication", section: "Transmission Media" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Among wireless media, which wave is **omni-directional**, which requires **Line-of-Sight (LOS)**, and which **cannot penetrate walls**?",
    },
    options: [
      { key: "A", markdown: "Microwave, Radio, Infrared" },
      { key: "B", markdown: "**Radio Wave** (omni-directional), **Microwave** (Line-of-Sight), **Infrared** (cannot penetrate walls)" },
      { key: "C", markdown: "Infrared, Microwave, Radio" },
      { key: "D", markdown: "Radio, Infrared, Microwave" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **Radio waves:** Omni-directional, penetrate walls (AM/FM, Wi-Fi).\n- **Microwaves:** Unidirectional, require Line-of-Sight towers/satellites.\n- **Infrared:** Very short range, blocked by walls (ideal for indoor remote controls with zero inter-room interference).",
    },
    subjectSlug: "data-communication",
    topicSlugs: ["transmission-media"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Communication", section: "Wireless Media" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Classic **Bluetooth (IEEE 802.15.1)** operates in the 2.4 GHz ISM band using which spread-spectrum technique?",
    },
    options: [
      { key: "A", markdown: "FDMA" },
      { key: "B", markdown: "TDMA" },
      { key: "C", markdown: "**FHSS (Frequency-Hopping Spread Spectrum)**" },
      { key: "D", markdown: "WDM" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "Bluetooth uses **FHSS** (*Frequency-Hopping Spread Spectrum*, hopping across 79 channels 1,600 times/sec) to avoid interference with Wi-Fi and other 2.4 GHz devices.",
    },
    subjectSlug: "data-communication",
    topicSlugs: ["transmission-media"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Communication", section: "Wireless Media" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Which guided cable consists of a **central copper conductor** surrounded by an insulating dielectric, braided metallic shield, and outer jacket (traditionally used in Cable TV)?",
    },
    options: [
      { key: "A", markdown: "UTP Cable" },
      { key: "B", markdown: "**Coaxial Cable**" },
      { key: "C", markdown: "Single-mode Fiber" },
      { key: "D", markdown: "Ribbon Cable" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Coaxial Cable** shields its central conductor against EMI better than UTP and is widely used in **Cable Television (CATV)** and broadband coax networks. **Twisted Pair (UTP)** is the cheapest LAN cable and most susceptible to EMI.",
    },
    subjectSlug: "data-communication",
    topicSlugs: ["transmission-media"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Communication", section: "Transmission Media" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Which Data Link Layer **error detection** technique appends the remainder of **modulo-2 polynomial division** (`Data / Generator Polynomial`) to every transmitted frame?",
    },
    options: [
      { key: "A", markdown: "Single Parity Bit" },
      { key: "B", markdown: "Internet Checksum" },
      { key: "C", markdown: "**CRC (Cyclic Redundancy Check)**" },
      { key: "D", markdown: "Bit Stuffing" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**CRC** divides the data polynomial by a generator polynomial using modulo-2 (XOR) division and appends the remainder (FCS) to the frame. It is extremely strong against **burst errors** (used in Ethernet and HDLC).",
    },
    subjectSlug: "data-communication",
    topicSlugs: ["transmission-media"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Communication", section: "Error Control" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "In **Stop-and-Wait** flow control, how does the sender behave compared to a **Sliding Window** protocol?",
    },
    options: [
      { key: "A", markdown: "Stop-and-Wait transmits multiple frames continuously without ACKs" },
      { key: "B", markdown: "**Stop-and-Wait sends 1 frame and waits for its ACK** before sending the next; **Sliding Window** keeps multiple in-flight frames for much higher channel utilization and supports both flow & error control" },
      { key: "C", markdown: "Sliding Window only works over Simplex links" },
      { key: "D", markdown: "Stop-and-Wait requires no acknowledgments" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Stop-and-Wait wastes bandwidth on high-delay links ($\\eta = \\frac{1}{1+2a}$). **Sliding Window** protocols (Go-Back-N, Selective Repeat, TCP) pipeline multiple frames before waiting for ACKs.",
    },
    subjectSlug: "data-communication",
    topicSlugs: ["transmission-media"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Communication", section: "Flow Control" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "**HDLC** (*High-Level Data Link Control*) is a **bit-oriented** Data Link Layer protocol. What 8-bit **frame delimiter (flag)** marks the start and end of every HDLC frame?",
    },
    options: [
      { key: "A", markdown: "`11111111`" },
      { key: "B", markdown: "`00000000`" },
      { key: "C", markdown: "**`01111110`** (`0x7E`)" },
      { key: "D", markdown: "`10101010`" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "HDLC frames begin and end with the flag **`01111110`** (`0x7E`). Its three station types are *Primary, Secondary, Combined* (no *Tertiary*), and its standard peer-to-peer mode is **ABM (Asynchronous Balanced Mode)**.",
    },
    subjectSlug: "data-communication",
    topicSlugs: ["transmission-media"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Communication", section: "HDLC Protocol" },
  },
  {
    language: "mixed",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "**Circuit Switching** (যেমন প্রচলিত PSTN টেলিফোন) এবং **Packet Switching** (যেমন ইন্টারনেট)-এর মধ্যে মূল পার্থক্য কী?",
    },
    options: [
      { key: "A", markdown: "Packet Switching ডেটা পাঠানোর আগেই একটি স্থায়ী dedicated physical path রিজার্ভ করে" },
      { key: "B", markdown: "**Circuit Switching** আগে একটি **dedicated path** স্থাপন করে (পুরো সেশন জুড়ে রিজার্ভ থাকে); **Packet Switching** ডেটাকে ছোট প্যাকেটে ভেঙে শেয়ার্ড লিঙ্কে গতিশীলভাবে পাঠায় (অনেক বেশি bandwidth-efficient)" },
      { key: "C", markdown: "Circuit Switching-এ কোনো connection setup লাগে না" },
      { key: "D", markdown: "ইন্টারনেট শুধুমাত্র Circuit Switching ব্যবহার করে" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Circuit Switching** has 3 phases (*Establish → Transfer → Release*) and wastes idle bandwidth; **Packet Switching** (Datagram / Virtual Circuit) statistically multiplexes packets across shared links.",
    },
    subjectSlug: "data-communication",
    topicSlugs: ["transmission-media"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Communication", section: "Switching Techniques" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Which device converts **digital signals to analog signals** (modulation) for transmission over telephone/cable lines and back again (demodulation)?",
    },
    options: [
      { key: "A", markdown: "Router" },
      { key: "B", markdown: "**Modem** (Modulator-Demodulator)" },
      { key: "C", markdown: "Switch" },
      { key: "D", markdown: "Repeater" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Modem** = **Mo**dulator + **Dem**odulator, translating between digital bitstreams and analog carrier waveforms.",
    },
    subjectSlug: "data-communication",
    topicSlugs: ["transmission-media"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Communication", section: "Devices" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Which transmission method sends **multiple bits simultaneously** over parallel wires (used inside short-distance computer buses), versus **one bit at a time** over long-distance Internet links?",
    },
    options: [
      { key: "A", markdown: "Serial inside computer; Parallel over Internet" },
      { key: "B", markdown: "**Parallel** inside short internal buses; **Serial** over long-distance Internet links" },
      { key: "C", markdown: "Simplex inside computer; Half-Duplex over Internet" },
      { key: "D", markdown: "Parallel is used for all Internet WAN cabling" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Parallel** buses send 8/32/64 bits together over short distances (where clock skew & crosstalk stay tiny). Long-distance networks (Ethernet, Fiber, USB, PCIe) use high-speed **Serial** transmission.",
    },
    subjectSlug: "data-communication",
    topicSlugs: ["transmission-media"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Communication", section: "Transmission Modes" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "In the **Point-to-Point Protocol (PPP)**, which sub-protocol configures and identifies the **Network Layer** protocol (e.g., IPv4/IPv6) carried over the link?",
    },
    options: [
      { key: "A", markdown: "**NCP (Network Control Protocol)**" },
      { key: "B", markdown: "LCP (Link Control Protocol)" },
      { key: "C", markdown: "HDLC" },
      { key: "D", markdown: "ISDN" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "PPP has two control layers: **LCP** establishes/configures/authenticates (PAP/CHAP) the physical data link, while **NCP** (such as IPCP) negotiates **Network Layer** parameters like IP addresses.",
    },
    subjectSlug: "data-communication",
    topicSlugs: ["transmission-media"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Communication", section: "Data Link Protocols" },
  },

  // ======================== Computer Networking (29 Qs) ========================
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "Which of the following pairs consists exclusively of **Transport Layer** protocols in the OSI / TCP-IP model?",
    },
    options: [
      { key: "A", markdown: "IP, ICMP" },
      { key: "B", markdown: "ARP, IP" },
      { key: "C", markdown: "TCP, IP" },
      { key: "D", markdown: "**UDP, TCP**" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "**TCP** (connection-oriented, reliable) and **UDP** (connectionless, fast) are the two core **Transport Layer (Layer 4)** protocols. `IP`, `ICMP`, and `ARP` operate at Network / Layer 2–3.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["osi-tcpip"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "AME", year: 2022, raw: "BPSC AME 2022" }],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "Which of the following pairs is an example of **Intra-Domain (Interior Gateway / IGP)** routing protocols?",
    },
    options: [
      { key: "A", markdown: "ALOHA, RIP" },
      { key: "B", markdown: "**OSPF, RIP**" },
      { key: "C", markdown: "RIP, FTP" },
      { key: "D", markdown: "BGP, SMTP" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **Intra-Domain (IGP — inside one Autonomous System):** **RIP** (Distance Vector), **OSPF** (Link State), IS-IS, EIGRP.\n- **Inter-Domain (EGP — between different Autonomous Systems on the Internet):** **BGP** (Border Gateway Protocol).",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["protocols-routing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "AME", year: 2022, raw: "BPSC AME 2022" }],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown: "Network **Bridges** and **Wireless Access Points (APs)** primarily operate at which layer of the OSI model?",
    },
    options: [
      { key: "A", markdown: "Physical Layer (Layer 1)" },
      { key: "B", markdown: "**Data Link Layer / MAC sublayer (Layer 2)**" },
      { key: "C", markdown: "Network Layer (Layer 3)" },
      { key: "D", markdown: "Transport Layer (Layer 4)" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Bridges**, **Switches**, and **Access Points** forward Ethernet/Wi-Fi frames using **MAC addresses** at **Layer 2 (Data Link Layer)**.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["osi-tcpip"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [
      { org: "BUET", post: "M.Sc", year: 2021, raw: "BUET M.Sc 2021" },
      { org: "Combined Bank", post: "SO (IT)", year: 2021, raw: "Combined Bank SO (IT) 2021" },
    ],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown:
        "How many layers are in the **OSI (Open Systems Interconnection)** reference model, and which OSI layer is responsible for **dialogue control and token management**?",
    },
    options: [
      { key: "A", markdown: "4 layers — Transport Layer" },
      { key: "B", markdown: "5 layers — Network Layer" },
      { key: "C", markdown: "**7 layers — Session Layer (Layer 5)**" },
      { key: "D", markdown: "7 layers — Presentation Layer (Layer 6)" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "The **7-layer OSI model**: Physical (1), Data Link (2), Network (3), Transport (4), **Session (5 — dialogue control, synchronization, token management)**, Presentation (6 — encryption, compression, encoding), Application (7).",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["osi-tcpip"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "Combined Bank", post: "O (IT)", year: 2020, raw: "Combined Bank O (IT) 2020" }],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown: "How many **valid usable host IP addresses** are available in the IPv4 network segment **`192.166.2.16/28`**?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "`16`" },
      { key: "B", markdown: "`8`" },
      { key: "C", markdown: "`15`" },
      { key: "D", markdown: "**`14`**" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "Host bits = $32 - 28 = 4$.\nTotal addresses = $2^4 = 16$.\nValid usable hosts = $2^4 - 2 = 16 - 2 = \\mathbf{14}$ (excluding network `.16` and broadcast `.31`).",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["ip-subnetting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET", post: "M.Sc", year: 2021, raw: "BUET M.Sc 2021" }],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown:
        "An organization is granted the CIDR block **`130.34.12.64/26`**. What is the **total number of IP addresses** (including network and broadcast) in this block?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "`128`" },
      { key: "B", markdown: "`32`" },
      { key: "C", markdown: "`256`" },
      { key: "D", markdown: "**`64`**" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "A `/26` prefix leaves $32 - 26 = 6$ host bits $\\implies$ total addresses = **$2^6 = 64$** (spanning `.64` through `.127`, with `62` usable host IPs).",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["ip-subnetting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET", post: "M.Sc", year: 2021, raw: "BUET M.Sc 2021" }],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown:
        "A Class C network has address **`192.120.105.0/24`**. What is the **maximum number of equal-sized subnets** that can be created if each subnet must accommodate **at most 14 usable hosts**?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "`20`" },
      { key: "B", markdown: "`32`" },
      { key: "C", markdown: "**`16`**" },
      { key: "D", markdown: "`8`" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "14 usable hosts requires 4 host bits ($2^4 - 2 = 14$, mask `/28`).\nRemaining subnet bits borrowed from the last octet = $8 - 4 = 4\\text{ bits} \\implies 2^4 = \\mathbf{16\\text{ subnets}}$.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["ip-subnetting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET", post: "M.Sc", year: 2021, raw: "BUET M.Sc 2021" }],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown:
        "You want to summarize (aggregate) the three networks **`192.168.5.0/24`**, **`192.168.6.0/24`**, and **`192.168.7.0/24`** into a single route. Which **subnet mask** combines them?",
    },
    options: [
      { key: "A", markdown: "**`255.255.252.0`** (`/22`)" },
      { key: "B", markdown: "`255.255.254.0` (`/23`)" },
      { key: "C", markdown: "`255.255.240.0` (`/20`)" },
      { key: "D", markdown: "`255.255.255.252` (`/30`)" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Inspect the 3rd octet in binary:\n- `5` = `000001` **`01`**\n- `6` = `000001` **`10`**\n- `7` = `000001` **`11`**\n\nCommon prefix = $8 + 8 + 6 = 22$ bits (`/22`) → **`255.255.252.0`** (summarizing `192.168.4.0/22`).",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["ip-subnetting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "hard",
    examTags: [{ org: "BUET", post: "M.Sc", year: 2021, raw: "BUET M.Sc 2021" }],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown:
        "Which IPv4 address is the standard **Loopback Address** (used to test the local host's TCP/IP stack), and what is its **IPv6** counterpart?",
    },
    options: [
      { key: "A", markdown: "`255.255.255.0` and `FE80::1`" },
      { key: "B", markdown: "**`127.0.0.1`** and **`::1`**" },
      { key: "C", markdown: "`0.0.0.0` and `2001::1`" },
      { key: "D", markdown: "`169.254.0.1` and `FF02::1`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **IPv4 Loopback:** `127.0.0.1` (`127.0.0.0/8` block)\n- **IPv6 Loopback:** **`::1`**\n- **IPv4 Link-Local (APIPA):** `169.254.0.0/16` (IPv6 Link-Local: `FE80::/10`).",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["ip-subnetting"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [
      { org: "Combined Bank", post: "AME, SO (IT)", year: 2021, raw: "Combined Bank AME, SO (IT) 2021" },
      { org: "PKB", post: "AP", year: 2018, raw: "PKB AP 2018" },
    ],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown:
        "How many total IP addresses can be assigned under **32-bit IPv4**, and how many network bits does a default **Class C** address use?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$2^{32}$ addresses; **24-bit network** (default mask `255.255.255.0`, max `254` usable hosts)" },
      { key: "B", markdown: "$2^{64}$ addresses; 16-bit network" },
      { key: "C", markdown: "$2^{128}$ addresses; 8-bit network" },
      { key: "D", markdown: "$2^{16}$ addresses; 32-bit network" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "IPv4 uses **32 bits** ($2^{32} \\approx 4.29\\text{ billion}$ addresses).\n- Class A: 8-bit net (`255.0.0.0`, most hosts per net)\n- Class B: 16-bit net (`255.255.0.0`)\n- Class C: **24-bit net** (`255.255.255.0`, $2^8 - 2 = 254$ hosts).",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["ip-subnetting"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [
      { org: "SBL", post: "ADA", year: 2020, raw: "SBL ADA 2020" },
      { org: "Combined Bank", post: "O (IT)", year: 2020, raw: "Combined Bank O (IT) 2020" },
    ],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "You have a Class A network `10.0.0.0/8` with **40 existing subnets** and must add **60 new subnets** soon (100 subnets total) while maximizing hosts per subnet. Which subnet mask should you assign?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "`255.240.0.0`" },
      { key: "B", markdown: "`255.248.0.0`" },
      { key: "C", markdown: "`255.252.0.0`" },
      { key: "D", markdown: "**`255.254.0.0`** (`/15`)" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "Need $40 + 60 = 100$ subnets.\n- $2^6 = 64 < 100 < 128 = 2^7$ → borrow **7 subnet bits** in the 2nd octet (`11111110₂ = 254`).\n- Mask = **`255.254.0.0`** (`/15`), giving `128` subnets with $2^{17} - 2 = 131,070$ hosts each!",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["ip-subnetting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "hard",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "Subnetting" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "What is the **valid usable host IP range** for the subnet containing **`192.168.10.188`** with mask **`255.255.255.192`** (`/26`)?",
    },
    options: [
      { key: "A", markdown: "**`192.168.10.129` – `192.168.10.190`**" },
      { key: "B", markdown: "`192.168.10.129` – `192.168.10.191`" },
      { key: "C", markdown: "`192.168.10.128` – `192.168.10.190`" },
      { key: "D", markdown: "`192.168.10.128` – `192.168.10.192`" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Block size = $256 - 192 = 64$. Subnets: `.0`, `.64`, **`.128`**, `.192`.\nSince `.188` sits in subnet `.128` (broadcast `.191`), valid hosts are **`.129` through `.190`**.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["ip-subnetting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "Subnetting" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown: "What is the **network (subnet) address** of the host **`172.16.66.0/21`**?",
    },
    options: [
      { key: "A", markdown: "`172.16.36.0`" },
      { key: "B", markdown: "`172.16.48.0`" },
      { key: "C", markdown: "**`172.16.64.0`**" },
      { key: "D", markdown: "`172.16.0.0`" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "A `/21` mask is `255.255.248.0`, giving a 3rd-octet block size of $256 - 248 = 8$. Multiples of 8: `0, 8, ..., 56, 64, 72`. Since `66` falls between `64` and `71`, the subnet address is **`172.16.64.0`**.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["ip-subnetting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "Subnetting" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "What is the **broadcast address** of the IPv4 subnet **`192.168.10.0/24`**, and which address is reserved as the **first IP** of any subnet?",
    },
    options: [
      { key: "A", markdown: "Broadcast: `192.168.10.0`; First IP: Host address" },
      { key: "B", markdown: "**Broadcast: `192.168.10.255`**; **First IP: Network Address** (neither is assignable to a host)" },
      { key: "C", markdown: "Broadcast: `192.168.10.254`; First IP: Gateway" },
      { key: "D", markdown: "Broadcast: `192.168.10.1`; First IP: Loopback" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "In every IPv4 subnet, the **all-0s host IP** (`192.168.10.0`) is the **Network Address**, and the **all-1s host IP** (`192.168.10.255`) is the **Broadcast Address** — neither can be assigned to an individual host.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["ip-subnetting"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "IP Addressing" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Which set of Application Layer services ALL use **TCP** (rather than UDP) at the Transport Layer?",
    },
    options: [
      { key: "A", markdown: "DHCP, TFTP, SNMP" },
      { key: "B", markdown: "**SMTP, HTTP, FTP**" },
      { key: "C", markdown: "DHCP, HTTP, TFTP" },
      { key: "D", markdown: "TFTP, RTP, DNS queries" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **TCP-based:** `HTTP/HTTPS`, `FTP`, `SSH`, `Telnet`, `SMTP`, `POP3`, `IMAP`, `BGP`.\n- **UDP-based:** `DHCP`, `TFTP`, `SNMP`, `RTP` (real-time voice/video), standard `DNS` queries.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["protocols-routing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "Protocols" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Which protocol maps a known **IPv4 address to a physical MAC address**, and which protocol handles **network error reporting** (used by `ping` and `traceroute`)?",
    },
    options: [
      { key: "A", markdown: "DHCP and DNS" },
      { key: "B", markdown: "**ARP (Address Resolution Protocol)** and **ICMP (Internet Control Message Protocol)**" },
      { key: "C", markdown: "RARP and IGMP" },
      { key: "D", markdown: "SNMP and SMTP" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **ARP:** IP → MAC resolution (`RARP` is the legacy reverse MAC → IP).\n- **ICMP:** Diagnostic & error reporting (`Echo Request/Reply` in `ping`, `TTL Exceeded` in `traceroute`).\n- **IGMP:** Manages IPv4 multicast group memberships.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["protocols-routing"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "Core Protocols" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Which email protocol sends mail **between mail servers**, and which protocol synchronizes mailboxes **across multiple devices** keeping emails on the server?",
    },
    options: [
      { key: "A", markdown: "POP3 sends; SMTP synchronizes" },
      { key: "B", markdown: "**SMTP** (port 25/587) sends mail; **IMAP** (port 143/993) synchronizes across multiple devices" },
      { key: "C", markdown: "HTTP sends; FTP synchronizes" },
      { key: "D", markdown: "SNMP sends; POP3 synchronizes" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **SMTP:** Outgoing mail transfer between clients and mail servers.\n- **IMAP:** Two-way mailbox sync across phones/laptops.\n- **POP3:** Downloads mail to a single device (typically deleting from server).",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["protocols-routing"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "Application Protocols" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Which protocol is used for **monitoring and managing network devices** (routers, switches, servers) remotely?",
    },
    options: [
      { key: "A", markdown: "**SNMP (Simple Network Management Protocol)**" },
      { key: "B", markdown: "SMTP" },
      { key: "C", markdown: "FTP" },
      { key: "D", markdown: "ARP" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**SNMP** (UDP ports `161/162`) collects device metrics (MIBs) and alerts (Traps) for network monitoring dashboards.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["protocols-routing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "Network Management" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Which flavor of Network Address Translation (**NAT**) allows **many private LAN hosts to share a single public IPv4 address** simultaneously by tracking unique TCP/UDP source ports?",
    },
    options: [
      { key: "A", markdown: "Static 1-to-1 NAT" },
      { key: "B", markdown: "**PAT (Port Address Translation / NAT Overload)**" },
      { key: "C", markdown: "ARP Proxy" },
      { key: "D", markdown: "ICMP Redirect" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**PAT (Port Address Translation / NAT Overload)** maps multiple private `(IP, Port)` pairs onto **one public IP** using unique translated port numbers — the main mechanism that extended IPv4 lifespan.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["ip-subnetting", "protocols-routing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "NAT & PAT" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Which wireless LAN standard (**IEEE 802.11**) operates at **2.4 GHz** with a maximum theoretical data rate of **54 Mbps** (upgrading 802.11b's 11 Mbps)?",
    },
    options: [
      { key: "A", markdown: "IEEE 802.11a (5 GHz, 54 Mbps)" },
      { key: "B", markdown: "IEEE 802.11b (2.4 GHz, 11 Mbps)" },
      { key: "C", markdown: "**IEEE 802.11g** (2.4 GHz, 54 Mbps)" },
      { key: "D", markdown: "IEEE 802.3 (Wired Ethernet)" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "Key Wi-Fi standards: `802.11b` (2.4 GHz, 11 Mbps), `802.11a` (5 GHz, 54 Mbps), **`802.11g` (2.4 GHz, 54 Mbps)**, `802.11n / Wi-Fi 4` (MIMO), `802.11ac / Wi-Fi 5`, `802.11ax / Wi-Fi 6`.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["osi-tcpip"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "Wireless Networking" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown: "What happens if you apply the following Cisco Extended Access Control List (**ACL**) to interface `E0 out` with **no `permit` statements**?",
      code: "access-list 110 deny tcp 10.1.1.128 0.0.0.63 any eq smtp\naccess-list 110 deny tcp any eq 23\nint ethernet 0\nip access-group 110 out",
      codeLang: "bash",
    },
    options: [
      { key: "A", markdown: "Everything except SMTP and Telnet is allowed out E0" },
      { key: "B", markdown: "Only Email and Telnet are allowed out E0" },
      { key: "C", markdown: "**NO IP traffic at all is allowed out E0** (due to the implicit `deny any` at the end of every ACL)" },
      { key: "D", markdown: "The router ignores ACL 110" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "Every Cisco Standard/Extended ACL ends with an invisible **implicit `deny any`** rule. If an ACL contains no `permit` statement, **100% of IP traffic is dropped** on that interface!",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["protocols-routing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "ACLs & Security" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "On Cisco routers, if a router learns routes to the same destination from **RIP**, **OSPF**, and **EIGRP**, which routing protocol wins based on the lowest **Default Administrative Distance (AD)**?",
    },
    options: [
      { key: "A", markdown: "RIP (AD = 120)" },
      { key: "B", markdown: "OSPF (AD = 110)" },
      { key: "C", markdown: "**EIGRP (AD = 90)**" },
      { key: "D", markdown: "External BGP (AD = 200)" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "Lower **Administrative Distance (AD)** = more trusted route:\n- Connected: `0` | Static: `1` | eBGP: `20` | **Internal EIGRP: `90`** | **OSPF: `110`** | **RIP: `120`**.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["protocols-routing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "Routing Protocols" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Which network device **separates Broadcast Domains** by default (whereas a Layer-2 Switch separates only Collision Domains)?",
    },
    options: [
      { key: "A", markdown: "Hub" },
      { key: "B", markdown: "Repeater" },
      { key: "C", markdown: "**Router**" },
      { key: "D", markdown: "Unmanaged Switch" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "- **Hub / Repeater:** 1 Collision Domain, 1 Broadcast Domain.\n- **Switch / Bridge:** Separate Collision Domain per port, **1 shared Broadcast Domain** (unless segmented with VLANs).\n- **Router:** Each interface is a separate **Broadcast Domain** and Collision Domain.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["osi-tcpip"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "Network Devices" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "In the **4-layer TCP/IP model**, which layer corresponds directly to the **Transport Layer** of the 7-layer OSI model?",
    },
    options: [
      { key: "A", markdown: "Network Access (Link) Layer" },
      { key: "B", markdown: "Internet Layer" },
      { key: "C", markdown: "**Host-to-Host (Transport) Layer**" },
      { key: "D", markdown: "Application Layer" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "TCP/IP 4 Layers mapped to OSI 7 Layers:\n- **Application** = OSI 5, 6, 7\n- **Transport (Host-to-Host)** = OSI 4\n- **Internet** = OSI 3\n- **Network Access** = OSI 1, 2.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["osi-tcpip"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "OSI & TCP/IP" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "What is the role of the **Default Gateway** configured on a host's network interface?",
    },
    options: [
      { key: "A", markdown: "Translates domain names into IP addresses" },
      { key: "B", markdown: "The **Router IP address** on the local subnet to which the host forwards packets destined for **external networks**" },
      { key: "C", markdown: "Assigns MAC addresses to NICs" },
      { key: "D", markdown: "Stores browser cookies" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Whenever a destination IP lies outside the host's local subnet (checked via bitwise AND with the subnet mask), the host sends the frame to its **Default Gateway (local router)**.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["ip-subnetting"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "IP Routing" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Which protocol provides **encrypted file transfer over SSH** (port 22), and which protocol carries **real-time audio/video streaming** (VoIP/conferencing)?",
    },
    options: [
      { key: "A", markdown: "TFTP and SMTP" },
      { key: "B", markdown: "**SFTP** (SSH File Transfer) and **RTP** (Real-time Transport Protocol)" },
      { key: "C", markdown: "FTP and ARP" },
      { key: "D", markdown: "HTTP and IGMP" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **SFTP** runs securely over SSH (TCP port 22), unlike plaintext `FTP` (20/21) or `TFTP` (UDP 69).\n- **RTP** (usually over UDP) delivers low-latency real-time audio/video packets.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["protocols-routing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "Protocols" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "What does **CIDR** (*Classless Inter-Domain Routing*) allow compared to legacy Classful IPv4 addressing?",
    },
    options: [
      { key: "A", markdown: "Restricts networks strictly to `/8`, `/16`, and `/24` masks" },
      { key: "B", markdown: "Allows **variable-length subnet prefixes** (`/1`–`/32`) and **route aggregation (supernetting)** to conserve IPv4 addresses and shrink routing tables" },
      { key: "C", markdown: "Replaces IP addresses with MAC addresses" },
      { key: "D", markdown: "Works exclusively with IPv4 Class A addresses" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**CIDR** eliminated wasteful fixed Class A/B/C boundaries by attaching an explicit prefix length (`/n`), enabling **VLSM** and hierarchical route summarization.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["ip-subnetting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "IP Addressing" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Which network device **learns MAC addresses** into a CAM/MAC table and forwards frames selectively out only the destination port?",
    },
    options: [
      { key: "A", markdown: "Passive Hub" },
      { key: "B", markdown: "**Layer-2 Switch**" },
      { key: "C", markdown: "Repeater" },
      { key: "D", markdown: "Modem" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Unlike a **Hub** (which blindly repeats bits out every port causing collisions), a **Switch** builds a **MAC Address Table** dynamically and unicasts frames directly to the target port.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["osi-tcpip"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "Network Devices" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "What is the primary purpose of a **Subnet Mask** in IPv4 networking?",
    },
    options: [
      { key: "A", markdown: "Encrypts the IP packet payload" },
      { key: "B", markdown: "Separates the **Network portion** (`1` bits) from the **Host portion** (`0` bits) of an IPv4 address via bitwise AND" },
      { key: "C", markdown: "Assigns DNS names automatically" },
      { key: "D", markdown: "Identifies the physical NIC vendor" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Performing `IP_Address BITWISE_AND Subnet_Mask` extracts the exact **Network ID** so hosts and routers know whether a destination is on the local LAN or requires routing.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["ip-subnetting"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "IP Addressing" },
  },
];
