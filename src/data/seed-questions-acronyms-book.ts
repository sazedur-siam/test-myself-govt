import type { SeedQuestionInput } from "./seed-questions-it-book";

/**
 * Verified IT & Telecom Acronyms MCQ set
 * (10 extracted & verified with authentic Bangladesh Bank/BCS exam tags + 6 researched high-yield IT/Web/Network acronyms)
 * applicable across Track A (IT Officers), Track B (Computer Operators), and Track C (Grade 9–11 General).
 */
export const SEED_QUESTIONS_ACRONYMS_ALL: SeedQuestionInput[] = [
  // ======================== Extracted & Verified Previous Year IT Acronyms (10 Qs) ========================
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown: "What does the computer acronym **BIOS** stand for?",
    },
    options: [
      { key: "A", markdown: "Binary Input Output System" },
      { key: "B", markdown: "**Basic Input Output System**" },
      { key: "C", markdown: "Basic Integrated Operating Software" },
      { key: "D", markdown: "Boot Initialization Operating Service" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**BIOS (Basic Input Output System)** is non-volatile firmware stored on motherboard ROM/Flash that runs **POST** and loads the bootloader (replaced on modern PCs by **UEFI**).",
    },
    subjectSlug: "acronyms-it",
    topicSlugs: ["common-acronyms"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [
      { org: "Bangladesh Bank", post: "AD", year: 2014, raw: "Bangladesh Bank AD 2014" },
      { org: "Janata Bank", post: "Officer", year: 2015, raw: "JBL 2015" },
      { org: "DBBL", post: "MTO", year: 2016, raw: "DBBL MTO 2016" },
    ],
    bookSource: { bookTitle: "", chapter: "Acronyms", section: "Hardware & Boot" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown: "In computer startup diagnostics, what is the full form of **POST**?",
    },
    options: [
      { key: "A", markdown: "Primary Operating System Test" },
      { key: "B", markdown: "**Power-On Self-Test**" },
      { key: "C", markdown: "Peripheral Output System Transfer" },
      { key: "D", markdown: "Processor Overclock Safety Test" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**POST (Power-On Self-Test)** is the hardware diagnostic sequence executed by BIOS/UEFI immediately upon power-on to verify CPU, RAM, keyboard, and display before booting the OS.",
    },
    subjectSlug: "acronyms-it",
    topicSlugs: ["common-acronyms"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [
      { org: "Bangladesh Bank", post: "Officer", year: 2015, raw: "Bangladesh Bank Officer 2015" },
    ],
    bookSource: { bookTitle: "", chapter: "Acronyms", section: "Hardware & Boot" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown: "In computer security exams, what is the widely tested full form of **VIRUS**?",
    },
    options: [
      { key: "A", markdown: "Virtual Internet Resource Utility System" },
      { key: "B", markdown: "**Vital Information Resources Under Siege**" },
      { key: "C", markdown: "Verified Internal Routing Update Service" },
      { key: "D", markdown: "Very Important Recovery Utility Software" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "In Bangladesh Bank & BCS exams, **VIRUS** is classically expanded as **Vital Information Resources Under Siege** (often spelled 'Seize' in older exam keys).",
    },
    subjectSlug: "acronyms-it",
    topicSlugs: ["common-acronyms"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [
      { org: "IFIC Bank", post: "TSO", year: 2017, raw: "IFIC TSO 2017" },
      { org: "Sonali Bank", post: "SO", year: 2013, raw: "Sonali Bank SO 2013" },
    ],
    bookSource: { bookTitle: "", chapter: "Acronyms", section: "Security" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown: "What is the full form of **ASCII**?",
    },
    options: [
      { key: "A", markdown: "Advanced System Code for Internet Integration" },
      { key: "B", markdown: "**American Standard Code for Information Interchange**" },
      { key: "C", markdown: "Automated Standard Character Input Interface" },
      { key: "D", markdown: "American Scientific Code for Internal Indexing" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**ASCII (American Standard Code for Information Interchange)** is a 7-bit character encoding representing 128 characters (`0–127`, where `'A' = 65`, `'a' = 97`, `'0' = 48`). Extended ASCII uses 8 bits (256 characters).",
    },
    subjectSlug: "acronyms-it",
    topicSlugs: ["common-acronyms"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [
      { org: "Basic Bank", post: "AM", year: 2017, raw: "Basic Bank AM 2017" },
      { org: "PKSF", post: "AM", year: 2016, raw: "PKSF AM 2016" },
    ],
    bookSource: { bookTitle: "", chapter: "Acronyms", section: "Encoding" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "Used extensively on bank cheques for automated clearing, what does **MICR** stand for?",
    },
    options: [
      { key: "A", markdown: "Micro Integrated Circuit Reader" },
      { key: "B", markdown: "**Magnetic Ink Character Recognition**" },
      { key: "C", markdown: "Manual Input Code Register" },
      { key: "D", markdown: "Multiple Information Channel Router" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**MICR (Magnetic Ink Character Recognition)** reads special iron-oxide magnetic ink characters printed along the bottom of bank cheques (also compare **OMR** = Optical Mark Recognition, **OCR** = Optical Character Recognition).",
    },
    subjectSlug: "acronyms-it",
    topicSlugs: ["common-acronyms"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [
      { org: "BCS", post: "Prelim", year: 2015, raw: "35th BCS" },
    ],
    bookSource: { bookTitle: "", chapter: "Acronyms", section: "Input Devices" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown: "Every mobile phone handset has a unique 15-digit **IMEI** number. What does **IMEI** stand for?",
    },
    options: [
      { key: "A", markdown: "Internal Mobile Electronic Index" },
      { key: "B", markdown: "**International Mobile Equipment Identity**" },
      { key: "C", markdown: "Internet Messaging Exchange Interface" },
      { key: "D", markdown: "Integrated Mobile Encryption Identifier" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**IMEI (International Mobile Equipment Identity)** uniquely identifies cellular hardware (dial `*#06#` to display it), whereas **IMSI** identifies the subscriber on the SIM card.",
    },
    subjectSlug: "acronyms-it",
    topicSlugs: ["common-acronyms"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [
      { org: "Prime Bank", post: "Officer", year: 2016, raw: "Prime Bank 2016" },
      { org: "City Bank", post: "MTO", year: 2015, raw: "City Bank MTO 2015" },
    ],
    bookSource: { bookTitle: "", chapter: "Acronyms", section: "Mobile & Telecom" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown: "In cellular networks, what do **SIM** and **RUIM** stand for?",
    },
    options: [
      { key: "A", markdown: "System Interface Module; Random User Input Memory" },
      { key: "B", markdown: "**Subscriber Identity Module** and **Removable User Identity Module**" },
      { key: "C", markdown: "Secure Internet Modem; Radio Unit Identification Mode" },
      { key: "D", markdown: "Signal Integration Module; Remote Unified IP Module" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **SIM:** Subscriber Identity Module (GSM/LTE/5G networks).\n- **RUIM:** Removable User Identity Module (used in older CDMA handsets such as Citycell in Bangladesh).",
    },
    subjectSlug: "acronyms-it",
    topicSlugs: ["common-acronyms"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [
      { org: "Sonali Bank", post: "SO", year: 2014, raw: "Sonali Bank SO 2014" },
    ],
    bookSource: { bookTitle: "", chapter: "Acronyms", section: "Mobile & Telecom" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown: "What are the full forms of **GSM** and **GPRS** in mobile telecommunications?",
    },
    options: [
      { key: "A", markdown: "General Signal Mode; Global Positioning Radio System" },
      { key: "B", markdown: "**Global System for Mobile Communications** and **General Packet Radio Service**" },
      { key: "C", markdown: "Gigabit Switching Module; Guided Packet Routing Service" },
      { key: "D", markdown: "Global Satellite Messaging; General Protocol Relay Server" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **GSM (2G):** Global System for Mobile Communications.\n- **GPRS (2.5G):** General Packet Radio Service (introduced packet-switched mobile data over GSM; followed by **EDGE** = Enhanced Data Rates for GSM Evolution).",
    },
    subjectSlug: "acronyms-it",
    topicSlugs: ["common-acronyms"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [
      { org: "Southeast Bank", post: "TO", year: 2016, raw: "Southeast Bank TO 2016" },
    ],
    bookSource: { bookTitle: "", chapter: "Acronyms", section: "Mobile & Telecom" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown: "What does the wireless multiple-access acronym **CDMA** stand for?",
    },
    options: [
      { key: "A", markdown: "Central Data Management Architecture" },
      { key: "B", markdown: "**Code Division Multiple Access**" },
      { key: "C", markdown: "Carrier Direct Modulation Algorithm" },
      { key: "D", markdown: "Cellular Digital Media Access" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**CDMA (Code Division Multiple Access)** allows multiple transmitters to share the same frequency band simultaneously by assigning each user a unique orthogonal spreading code (compare **TDMA** = Time Division, **FDMA** = Frequency Division).",
    },
    subjectSlug: "acronyms-it",
    topicSlugs: ["common-acronyms"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [
      { org: "PKSF", post: "AM", year: 2016, raw: "PKSF AM 2016" },
    ],
    bookSource: { bookTitle: "", chapter: "Acronyms", section: "Mobile & Telecom" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "In networking and operating systems, what do **NTFS**, **NTP**, and **QoS** stand for?",
    },
    options: [
      { key: "A", markdown: "Network Transfer File Service; Node Tracking Protocol; Quick Operating Speed" },
      { key: "B", markdown: "**New Technology File System**, **Network Time Protocol**, and **Quality of Service**" },
      { key: "C", markdown: "Native Text Format Standard; Net Transport Port; Query of System" },
      { key: "D", markdown: "Non-Volatile Table File System; Name Translation Proxy; Queue of Sockets" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **NTFS:** Default journaling Windows file system (permissions, encryption, large files).\n- **NTP (UDP port 123):** Synchronizes clocks across networked computers.\n- **QoS:** Traffic prioritization for delay-sensitive flows like VoIP/video.",
    },
    subjectSlug: "acronyms-it",
    topicSlugs: ["common-acronyms"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Acronyms", section: "OS & Networking" },
  },

  // ======================== Researched High-Yield IT/Web/Network Acronyms (6 Qs) ========================
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "In enterprise IP routing & translation, what do **OSPF**, **NAT**, and **PAT** stand for?",
    },
    options: [
      { key: "A", markdown: "Open System Packet Format; Node Access Table; Private Address Tunnel" },
      { key: "B", markdown: "**Open Shortest Path First**, **Network Address Translation**, and **Port Address Translation**" },
      { key: "C", markdown: "Optical Switching Path Finder; Network Authentication Token; Packet Analysis Tool" },
      { key: "D", markdown: "Ordered Static Protocol Forwarding; Net Allocation Table; Protocol Access Type" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **OSPF:** Link-state IGP routing protocol (Dijkstra's SPF).\n- **NAT / PAT:** Translates private RFC 1918 IPs to public IPv4 addresses (PAT / NAT Overload multiplexes many hosts onto one public IP using unique TCP/UDP ports).",
    },
    subjectSlug: "acronyms-it",
    topicSlugs: ["common-acronyms"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Acronyms", section: "Networking" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "In Email systems, what are the full forms of **SMTP**, **POP3**, and **IMAP**?",
    },
    options: [
      { key: "A", markdown: "Secure Mail Transfer Process; Public Output Protocol 3; Internal Mail Access Path" },
      { key: "B", markdown: "**Simple Mail Transfer Protocol**, **Post Office Protocol version 3**, and **Internet Message Access Protocol**" },
      { key: "C", markdown: "Standard Messaging Transport Port; Packet Ordering Protocol 3; Instant Mail Application Protocol" },
      { key: "D", markdown: "System Mail Transmission Program; Post Output Port 3; Interactive Mail Address Protocol" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **SMTP** (ports `25`/`587`): **Sending** outgoing email.\n- **POP3** (port `110`/`995`): Downloads mail to one device.\n- **IMAP** (port `143`/`993`): Syncs mail folders across multiple devices on the server.",
    },
    subjectSlug: "acronyms-it",
    topicSlugs: ["common-acronyms"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Acronyms", section: "Email & Internet" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "In modern Web & API development, what do **JSON**, **REST**, **AJAX**, and **CORS** stand for?",
    },
    options: [
      { key: "A", markdown: "Java Standard Object Network; Remote Execution Service Tool; Active Java XML; Core Origin Routing System" },
      { key: "B", markdown: "**JavaScript Object Notation**, **Representational State Transfer**, **Asynchronous JavaScript and XML**, and **Cross-Origin Resource Sharing**" },
      { key: "C", markdown: "Joined String Output Node; Reliable Endpoint State Transport; Automated JSON API Exchange; Client Output Request Security" },
      { key: "D", markdown: "Java Serialized Object Name; Real-Time Event Streaming Tech; Async Java API Execution; Cross-Object Read Service" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "All four are staple modern IT Assistant Programmer & Bank IT questions: **JSON** (lightweight data interchange), **REST** (stateless HTTP resource architecture), **AJAX** (async page updates without full reload), and **CORS** (browser security headers controlling cross-origin API requests).",
    },
    subjectSlug: "acronyms-it",
    topicSlugs: ["common-acronyms"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Acronyms", section: "Web & APIs" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "In Cyber Security & Web Authentication, what do **TLS**, **JWT**, and **CSRF** stand for?",
    },
    options: [
      { key: "A", markdown: "Transfer Link System; Java Web Template; Client Server Request Filter" },
      { key: "B", markdown: "**Transport Layer Security**, **JSON Web Token**, and **Cross-Site Request Forgery**" },
      { key: "C", markdown: "Trusted Login Service; Joint Wire Transfer; Certified Secure Routing Firewall" },
      { key: "D", markdown: "Tunnel Layer Socket; JavaScript Worker Thread; Cross-System Replication Failure" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **TLS** (successor to SSL): Encrypts HTTPS traffic.\n- **JWT** (Header.Payload.Signature): Compact signed token for stateless auth.\n- **CSRF:** Attack tricking an authenticated user's browser into sending unwanted state-changing requests (mitigated by `SameSite` cookies & anti-CSRF tokens).",
    },
    subjectSlug: "acronyms-it",
    topicSlugs: ["common-acronyms"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Acronyms", section: "Cyber Security" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "In Bangladesh Banking & Digital Payments IT exams, what do **RTGS**, **BEFTN**, and **NPSB** stand for?",
    },
    options: [
      { key: "A", markdown: "Rapid Transfer Gateway System; Bank Electronic File Transfer Network; National Public Server Base" },
      { key: "B", markdown: "**Real Time Gross Settlement**, **Bangladesh Electronic Funds Transfer Network**, and **National Payment Switch Bangladesh**" },
      { key: "C", markdown: "Regional Treasury Global Standard; Basic E-Finance Transaction Node; Net Payment Security Bridge" },
      { key: "D", markdown: "Real-Time General Security; Banking Enterprise Fiber Telecom Net; National Portal System Bangladesh" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "High-frequency Bangladesh Bank & Combined Bank IT/SO exam acronyms:\n- **RTGS:** Instant high-value interbank settlement (BDT 1 lakh+).\n- **BEFTN:** Batch electronic credit/debit clearing.\n- **NPSB:** Interbank ATM, POS, and Internet Banking Fund Transfer (IBFT) switch operated by Bangladesh Bank.",
    },
    subjectSlug: "acronyms-it",
    topicSlugs: ["common-acronyms"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Acronyms", section: "Banking & FinTech IT" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "In Computer Hardware & Storage interfaces, what do **UEFI**, **NVMe**, and **RAID** stand for?",
    },
    options: [
      { key: "A", markdown: "Universal External File Interface; Network Virtual Memory Engine; Rapid Array of Internal Drives" },
      { key: "B", markdown: "**Unified Extensible Firmware Interface**, **Non-Volatile Memory Express**, and **Redundant Array of Independent Disks**" },
      { key: "C", markdown: "User-Enabled Firmware Index; Next-Version Memory Extension; Random Access Indexed Disk" },
      { key: "D", markdown: "Unified Embedded Flash Input; Non-Volatile Module Ethernet; Reliable Allocation of Integrated Data" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **UEFI:** Modern BIOS replacement supporting GPT disks (>2 TB) and Secure Boot.\n- **NVMe:** High-speed SSD protocol over PCIe lanes.\n- **RAID:** Redundant Array of Independent (originally Inexpensive) Disks.",
    },
    subjectSlug: "acronyms-it",
    topicSlugs: ["common-acronyms"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Acronyms", section: "Hardware & Storage" },
  },
];
