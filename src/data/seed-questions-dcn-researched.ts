import type { SeedQuestionInput } from "./seed-questions-it-book";

/**
 * Researched high-yield Data Communication & Computer Networking questions aligned with
 * Bangladesh Bank IT, BPSC Assistant Programmer, and BUET/MIST Power Sector exams.
 * Covers Nyquist/Shannon Capacity, Manchester Encoding, Multiplexing (WDM/TDM/FDM/CDMA),
 * Bit Stuffing, Go-Back-N vs Selective Repeat, TCP 3-Way Handshake & Congestion Control,
 * CSMA/CD vs CSMA/CA, RFC 1918 Private IPs, IPv6, DHCP DORA, OSPF/RIP/BGP,
 * DNS Records, HTTP/2 & HTTP/3 QUIC, VLAN 802.1Q, and STP 802.1D.
 */
export const SEED_QUESTIONS_DCN_RESEARCHED: SeedQuestionInput[] = [
  // ======================== Data Communication Researched (8 Qs) ========================
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Which two formulas give the theoretical maximum bit rate for a **noiseless channel (Nyquist)** and a **noisy channel (Shannon Capacity)** respectively?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "Nyquist: $B \\log_2(1 + \\text{SNR})$ • Shannon: $2B \\log_2 L$" },
      { key: "B", markdown: "**Nyquist: $C = 2B \\log_2 L$** • **Shannon: $C = B \\log_2(1 + \\text{SNR})$**" },
      { key: "C", markdown: "Both use $C = B \\times L$" },
      { key: "D", markdown: "Nyquist: $B / \\text{SNR}$ • Shannon: $2B \\cdot L$" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **Nyquist (Noiseless):** $C = 2B \\log_2 L$ bps (bandwidth $B$ Hz, $L$ discrete signal levels).\n- **Shannon-Hartley (Noisy):** $C = B \\log_2(1 + \\text{SNR})$ bps (sets the absolute upper bound regardless of $L$).",
    },
    subjectSlug: "data-communication",
    topicSlugs: ["transmission-media"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "Power AE (ICT)", raw: "BUET / Telecom Classic" }],
    bookSource: { bookTitle: "", chapter: "Data Communication", section: "Channel Capacity" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Why is **Manchester Encoding** (used in classic 10 Mbps Ethernet) considered **self-clocking**, and what is its main trade-off?",
    },
    options: [
      { key: "A", markdown: "It uses zero voltage transitions, halving bandwidth" },
      { key: "B", markdown: "Every bit period has a **guaranteed mid-bit transition** (keeping sender & receiver clocks synchronized with no DC component), at the cost of requiring **double the bandwidth** of NRZ" },
      { key: "C", markdown: "It transmits 4 bits per baud" },
      { key: "D", markdown: "It works only over optical fiber" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Unlike **NRZ** (where long runs of `0`s or `1`s cause receiver clock drift), **Manchester Encoding** puts a transition in the middle of every bit (`0` = high→low or low→high by convention), providing built-in clock synchronization at 2× baud rate.",
    },
    subjectSlug: "data-communication",
    topicSlugs: ["transmission-media"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT)", raw: "BUET Line Coding" }],
    bookSource: { bookTitle: "", chapter: "Data Communication", section: "Line Coding" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which multiplexing technique combines **multiple laser wavelengths (colors of light)** simultaneously over a single **optical fiber**?",
    },
    options: [
      { key: "A", markdown: "TDM (Time Division Multiplexing)" },
      { key: "B", markdown: "**WDM / DWDM (Wavelength Division Multiplexing)**" },
      { key: "C", markdown: "CDMA (Code Division Multiple Access)" },
      { key: "D", markdown: "Space Division Multiplexing" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **FDM:** Analog frequency bands (Radio/CATV)\n- **WDM / DWDM:** Optical equivalent of FDM combining distinct light **wavelengths** on one fiber\n- **TDM:** Digital time slots\n- **CDMA:** Unique orthogonal spreading codes.",
    },
    subjectSlug: "data-communication",
    topicSlugs: ["transmission-media"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "AP / Telecom", raw: "Data Comm Multiplexing" }],
    bookSource: { bookTitle: "", chapter: "Data Communication", section: "Multiplexing" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In **HDLC Bit Stuffing** (to prevent data bytes from accidentally matching the frame flag `01111110`), what does the sender automatically insert into the payload stream?",
    },
    options: [
      { key: "A", markdown: "A `1` after every five consecutive `0`s" },
      { key: "B", markdown: "**A `0` bit immediately after every five consecutive `1`s (`11111`)**" },
      { key: "C", markdown: "An `ESC` byte before every `0`" },
      { key: "D", markdown: "A parity bit after every 4 bits" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Whenever five consecutive `1`s appear in the payload, the transmitter stuffs a **`0`** (`11111` → `111110`), ensuring six consecutive `1`s occur **only** in the real `01111110` flag. The receiver strips the `0` following five `1`s.",
    },
    subjectSlug: "data-communication",
    topicSlugs: ["transmission-media"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT)", raw: "BUET Data Link Classic" }],
    bookSource: { bookTitle: "", chapter: "Data Communication", section: "Framing" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In Sliding Window ARQ error recovery, what is the key efficiency difference between **Go-Back-N ARQ** and **Selective Repeat ARQ** when a single frame is corrupted?",
    },
    options: [
      { key: "A", markdown: "Go-Back-N retransmits only the lost frame; Selective Repeat resends the entire window" },
      { key: "B", markdown: "**Go-Back-N** discards out-of-order frames and **retransmits the lost frame plus all subsequent frames** in the window; **Selective Repeat** buffers out-of-order frames and **retransmits ONLY the damaged/lost frame**" },
      { key: "C", markdown: "Selective Repeat requires a receiver window size of 1" },
      { key: "D", markdown: "Both have identical maximum sender window size $2^m - 1$" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **Go-Back-N:** Sender window $\\le 2^m - 1$, Receiver window $= 1$ (simpler receiver, wastes bandwidth on noisy links).\n- **Selective Repeat:** Sender & Receiver windows $\\le 2^{m-1}$ (buffers out-of-order frames, resends only lost frames).",
    },
    subjectSlug: "data-communication",
    topicSlugs: ["transmission-media"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT)", raw: "BUET ARQ Classic" }],
    bookSource: { bookTitle: "", chapter: "Data Communication", section: "ARQ Protocols" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which digital-to-analog modulation scheme varies **BOTH amplitude AND phase** simultaneously (widely used in Wi-Fi, 4G/5G, and cable modems for high spectral efficiency)?",
    },
    options: [
      { key: "A", markdown: "ASK (Amplitude Shift Keying)" },
      { key: "B", markdown: "FSK (Frequency Shift Keying)" },
      { key: "C", markdown: "**QAM (Quadrature Amplitude Modulation)**" },
      { key: "D", markdown: "NRZ-L" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "- **ASK:** varies amplitude | **FSK:** varies frequency | **PSK:** varies phase.\n- **QAM** (e.g., 64-QAM, 256-QAM, 1024-QAM) combines **amplitude + phase** to pack 6–10+ bits per single symbol (baud).",
    },
    subjectSlug: "data-communication",
    topicSlugs: ["transmission-media"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "AE / Telecom", raw: "Modulation High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Data Communication", section: "Modulation" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "If a **16-QAM** modem transmits at **2,000 baud** (symbols per second), what is its **bit rate**?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "`2,000 bps`" },
      { key: "B", markdown: "**`8,000 bps`**" },
      { key: "C", markdown: "`16,000 bps`" },
      { key: "D", markdown: "`32,000 bps`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "16-QAM carries $\\log_2(16) = 4$ bits per symbol (baud).\n$$\\text{Bit Rate} = \\text{Baud Rate} \\times \\text{bits/symbol} = 2000 \\times 4 = \\mathbf{8,000\\text{ bps}}$$",
    },
    subjectSlug: "data-communication",
    topicSlugs: ["transmission-media"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT)", raw: "BUET Bit vs Baud Math" }],
    bookSource: { bookTitle: "", chapter: "Data Communication", section: "Modulation" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What is the difference between **Baseband** and **Broadband** transmission?",
    },
    options: [
      { key: "A", markdown: "Baseband uses analog modulated FDM channels; Broadband sends raw digital pulses" },
      { key: "B", markdown: "**Baseband** sends unmodulated digital signals occupying the **entire channel bandwidth** (e.g., Ethernet); **Broadband** sends modulated analog signals divided into **multiple simultaneous frequency channels** (e.g., Cable TV)" },
      { key: "C", markdown: "Baseband is strictly wireless" },
      { key: "D", markdown: "Broadband cannot carry multiple channels" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Baseband** (e.g., `1000BASE-T` Ethernet) transmits digital signals directly over the whole cable bandwidth, whereas **Broadband** modulates multiple carriers onto different frequencies simultaneously.",
    },
    subjectSlug: "data-communication",
    topicSlugs: ["transmission-media"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "Officer (IT)", raw: "Data Comm Classic" }],
    bookSource: { bookTitle: "", chapter: "Data Communication", section: "Transmission Basics" },
  },

  // ======================== Computer Networking Researched (16 Qs) ========================
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What exact sequence of control flags establishes a reliable **TCP connection** (3-Way Handshake), and what is the minimum **TCP Header Size** versus fixed **UDP Header Size**?",
    },
    options: [
      { key: "A", markdown: "`ACK → SYN → FIN`; TCP 8 bytes, UDP 20 bytes" },
      { key: "B", markdown: "**`SYN → SYN-ACK → ACK`**; **TCP minimum 20 bytes** (up to 60 B with options), **UDP fixed 8 bytes**" },
      { key: "C", markdown: "`SYN → FIN → ACK`; Both 16 bytes" },
      { key: "D", markdown: "`DISCOVER → OFFER → ACK`; TCP 40 bytes, UDP 20 bytes" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **TCP Setup (3-Way Handshake):** Client `SYN` → Server `SYN-ACK` → Client `ACK` (Teardown uses 4-way `FIN/ACK`).\n- **Header Sizes:** TCP = **20–60 bytes** (sequence/ack numbers, window, flags); UDP = **8 bytes** (src port, dst port, length, checksum).",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["osi-tcpip", "protocols-routing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "AP / SO (IT)", raw: "Bank IT / BUET Classic" }],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "Transport Layer" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "During **TCP Congestion Control**, how does the congestion window (`cwnd`) grow during **Slow Start** versus **Congestion Avoidance**, and what triggers **Fast Retransmit**?",
    },
    options: [
      { key: "A", markdown: "Slow Start grows linearly; Congestion Avoidance grows exponentially" },
      { key: "B", markdown: "**Slow Start grows exponentially** (doubles every RTT until `ssthresh`); **Congestion Avoidance grows linearly** (+1 MSS/RTT); **3 Duplicate ACKs** trigger **Fast Retransmit**" },
      { key: "C", markdown: "`cwnd` stays constant for the whole connection" },
      { key: "D", markdown: "TCP has no congestion control — only flow control" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**TCP AIMD Congestion Control:**\n1. **Slow Start:** Exponential growth (`1, 2, 4, 8... MSS`) until `cwnd >= ssthresh`.\n2. **Congestion Avoidance:** Additive linear growth (`+1 MSS` per RTT).\n3. **3 Duplicate ACKs** → Fast Retransmit + halve `cwnd`; **Timeout** → severe loss, reset `cwnd = 1 MSS`.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["protocols-routing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "hard",
    examTags: [{ org: "BUET Pattern", post: "Power AE (ICT)", raw: "BUET TCP High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "TCP Congestion Control" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Why does **Wi-Fi (IEEE 802.11)** use **CSMA/CA (Collision Avoidance)** with optional `RTS/CTS` instead of Ethernet's **CSMA/CD (Collision Detection)**?",
    },
    options: [
      { key: "A", markdown: "Wi-Fi does not share a medium" },
      { key: "B", markdown: "Wireless radios cannot reliably listen while transmitting (half-duplex RF) and suffer from the **Hidden Terminal Problem**, so they avoid collisions using random backoff & `RTS/CTS` + `ACK`" },
      { key: "C", markdown: "CSMA/CD is illegal on 2.4 GHz" },
      { key: "D", markdown: "Ethernet uses RTS/CTS while Wi-Fi uses token passing" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **Wired Ethernet (IEEE 802.3):** CSMA/CD (*Collision Detection*, sends jam signal + binary exponential backoff).\n- **Wireless Wi-Fi (IEEE 802.11):** **CSMA/CA** (*Collision Avoidance*) + `RTS/CTS` handshake solves the **Hidden Node/Terminal Problem**.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["osi-tcpip"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "Bank IT", post: "AP / BUET", raw: "MAC Protocols High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "Data Link Layer" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which three IPv4 address blocks are officially reserved by **RFC 1918** as **Private (Non-Routable on Public Internet)** IP ranges?",
    },
    options: [
      { key: "A", markdown: "`10.0.0.0/8`, `172.16.0.0/12` (`172.16–172.31`), and `192.168.0.0/16`" },
      { key: "B", markdown: "`11.0.0.0/8`, `172.15.0.0/12`, and `192.169.0.0/16`" },
      { key: "C", markdown: "`127.0.0.0/8`, `169.254.0.0/16`, and `224.0.0.0/4`" },
      { key: "D", markdown: "`8.8.8.0/24`, `1.1.1.0/24`, and `192.168.0.0/16`" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**RFC 1918 Private IPv4 Ranges:**\n- Class A: **`10.0.0.0` – `10.255.255.255`** (`/8`)\n- Class B: **`172.16.0.0` – `172.31.255.255`** (`/12`)\n- Class C: **`192.168.0.0` – `192.168.255.255`** (`/16`).",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["ip-subnetting"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "Officer / AP (IT)", raw: "Bank IT / BPSC Classic" }],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "IP Addressing" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which statement is **TRUE** regarding **IPv6** compared to IPv4?",
    },
    options: [
      { key: "A", markdown: "IPv6 addresses are 64 bits long and written in dotted-decimal" },
      { key: "B", markdown: "IPv6 addresses are **128 bits** (8 colon-separated hex groups), **eliminates Broadcast** (using Multicast/Anycast instead), and has a fixed **40-byte** base header" },
      { key: "C", markdown: "IPv6 uses ARP broadcasts to discover MAC addresses" },
      { key: "D", markdown: "IPv6 requires NAT to connect to the Internet" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**IPv6 Key Facts:** `128-bit` address ($2^{128}$), fixed `40-byte` header (no header checksum, no intermediate router fragmentation), **no Broadcast** (uses **Multicast + NDP** instead of ARP), and `::` can compress one contiguous run of all-zero groups.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["ip-subnetting"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "AP / BPSC", raw: "IPv6 High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "IPv6" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What is the exact 4-step **DORA** message sequence used by **DHCP** (UDP ports 67/68) to automatically lease an IP address to a new client?",
    },
    options: [
      { key: "A", markdown: "Deliver → Open → Route → Accept" },
      { key: "B", markdown: "**Discover → Offer → Request → Acknowledge**" },
      { key: "C", markdown: "Dial → Obtain → Release → Abort" },
      { key: "D", markdown: "Data → Option → Reply → Authenticate" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**DHCP DORA:**\n1. Client broadcasts **DHCP Discover**\n2. Server replies with **DHCP Offer**\n3. Client broadcasts **DHCP Request**\n4. Server confirms with **DHCP Acknowledge (ACK)**.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["protocols-routing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "Officer / ANE", raw: "Networking Classic" }],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "DHCP" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "How does **ARP** (*Address Resolution Protocol*) transmit its initial **ARP Request** versus the target host's **ARP Reply**?",
    },
    options: [
      { key: "A", markdown: "ARP Request is Unicast; ARP Reply is Broadcast" },
      { key: "B", markdown: "**ARP Request is Broadcast** (to `FF:FF:FF:FF:FF:FF`); **ARP Reply is Unicast** directly back to the requester" },
      { key: "C", markdown: "Both are Broadcast" },
      { key: "D", markdown: "Both are Multicast across routers" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Because the sender doesn't yet know the target's MAC address, it **broadcasts** an ARP Request across the local LAN (`FF:FF:FF:FF:FF:FF`); only the matching owner sends a **unicast** ARP Reply with its MAC address.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["protocols-routing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT)", raw: "BUET / Bank Classic" }],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "ARP" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Which underlying graph algorithms and metrics do **RIP**, **OSPF**, and **BGP** use respectively?",
    },
    options: [
      { key: "A", markdown: "RIP: Dijkstra (bandwidth) • OSPF: Bellman-Ford (hops) • BGP: Flooding" },
      { key: "B", markdown: "**RIP:** Bellman-Ford Distance Vector (**hop count, max 15**) • **OSPF:** Dijkstra SPF Link-State (**cost / bandwidth**) • **BGP:** Path-Vector (**AS-Path & policies**)" },
      { key: "C", markdown: "All three use hop count with max 15 hops" },
      { key: "D", markdown: "OSPF is an inter-domain protocol while BGP is intra-domain" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "| Protocol | Type | Algorithm | Metric / Limit |\n| :--- | :--- | :--- | :--- |\n| **RIP** | Distance Vector (IGP) | Bellman-Ford | Hop count (**15 max**, 16 = unreachable) |\n| **OSPF** | Link-State (IGP) | **Dijkstra SPF** | Cost (inversely proportional to bandwidth) |\n| **BGP** | Path-Vector (EGP) | Policy-based | AS-Path attributes (TCP port 179) |",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["protocols-routing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "Power AE / ANE", raw: "BUET Routing High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "Routing Protocols" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "In **DNS**, what do the resource record types **`A`**, **`AAAA`**, **`MX`**, and **`CNAME`** map?",
    },
    options: [
      { key: "A", markdown: "`A`: IPv6, `AAAA`: IPv4, `MX`: Alias, `CNAME`: Mail Server" },
      { key: "B", markdown: "**`A`:** Domain → **IPv4** • **`AAAA`:** Domain → **IPv6** • **`MX`:** **Mail Exchange server** • **`CNAME`:** **Canonical Name alias**" },
      { key: "C", markdown: "`A`: MAC address • `PTR`: IPv4 forward lookup" },
      { key: "D", markdown: "`MX`: Subdomain alias • `CNAME`: Reverse DNS" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Key DNS records: **`A`** (IPv4), **`AAAA`** (IPv6), **`MX`** (Mail server), **`CNAME`** (Alias), **`NS`** (Name server), **`PTR`** (Reverse DNS IP → domain), **`TXT`** (SPF/DKIM verification).",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["protocols-routing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "AP / Officer (IT)", raw: "DNS High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "DNS" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which HTTP status codes represent **Unauthorized (authentication required)**, **Forbidden (authenticated but no permission)**, and **Service Unavailable** respectively?",
    },
    options: [
      { key: "A", markdown: "`400`, `404`, `500`" },
      { key: "B", markdown: "**`401`**, **`403`**, and **`503`**" },
      { key: "C", markdown: "`301`, `401`, `502`" },
      { key: "D", markdown: "`403`, `401`, `404`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Essential HTTP Status Codes:\n- `200` OK | `201` Created | `301` Moved Permanently\n- **`401` Unauthorized** (not logged in) | **`403` Forbidden** (lacks RBAC role) | `404` Not Found\n- `500` Internal Server Error | `502` Bad Gateway | **`503` Service Unavailable**.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["protocols-routing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "Assistant Programmer", raw: "Web/HTTP High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "HTTP" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Unlike HTTP/1.1 and HTTP/2 (which run over TCP), **HTTP/3** replaces TCP with which **UDP-based** encrypted transport protocol to eliminate TCP head-of-line blocking?",
    },
    options: [
      { key: "A", markdown: "ICMP" },
      { key: "B", markdown: "**QUIC** (over UDP)" },
      { key: "C", markdown: "SCTP" },
      { key: "D", markdown: "Telnet" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**HTTP/3** runs over **QUIC** (built on **UDP** with mandatory TLS 1.3 integrated into a 1-RTT/0-RTT handshake), eliminating TCP-level head-of-line blocking across multiplexed streams.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["protocols-routing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "Bank IT", post: "AP / Modern Web", raw: "Modern Networking High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "HTTP Evolution" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Which Layer-2 IEEE standard inserts a 4-byte **VLAN tag** onto Ethernet frames traversing trunk links, and which protocol prevents **Layer-2 switching loops and broadcast storms**?",
    },
    options: [
      { key: "A", markdown: "IEEE 802.11 and RIP" },
      { key: "B", markdown: "**IEEE 802.1Q** (VLAN tagging) and **STP — Spanning Tree Protocol (IEEE 802.1D / RSTP 802.1w)**" },
      { key: "C", markdown: "IEEE 802.3 and BGP" },
      { key: "D", markdown: "HDLC and DHCP" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **VLAN (IEEE 802.1Q):** Logically partitions one physical switch into multiple separate **Broadcast Domains**.\n- **STP (IEEE 802.1D):** Elects a Root Bridge and blocks redundant switch ports to build a loop-free Layer-2 tree.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["osi-tcpip"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "ANE / Power AE", raw: "Switching High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "VLAN & STP" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "How does **HTTPS (TLS)** combine **Asymmetric** and **Symmetric** cryptography for fast, secure web communication?",
    },
    options: [
      { key: "A", markdown: "It uses slow asymmetric RSA to encrypt every single video/HTML byte" },
      { key: "B", markdown: "It uses **Asymmetric crypto** (certificates + ECDHE/RSA) during the **TLS handshake** to authenticate & exchange a shared session key, then switches to fast **Symmetric crypto** (AES-GCM / ChaCha20) for bulk data" },
      { key: "C", markdown: "It uses MD5 hashing to encrypt traffic" },
      { key: "D", markdown: "TLS encrypts only the IP header, leaving the payload plaintext" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Hybrid encryption delivers the best of both worlds: **Asymmetric** public-key crypto solves authentication & secure key agreement without a pre-shared secret, while **Symmetric** AES-GCM encrypts gigabytes of data at wire speed.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["protocols-routing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "AP / Security", raw: "HTTPS / TLS High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "Network Security" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "What is the purpose of the **TTL (Time-To-Live)** field in an IPv4 packet header (called **Hop Limit** in IPv6)?",
    },
    options: [
      { key: "A", markdown: "Measures packet latency in milliseconds" },
      { key: "B", markdown: "Decremented by **1 at every router hop**; when it hits `0`, the packet is **dropped** (and ICMP Time Exceeded sent) to prevent **infinite routing loops**" },
      { key: "C", markdown: "Sets TCP window size" },
      { key: "D", markdown: "Controls DHCP lease duration" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Each router decrements **TTL** by `1`. Dropping packets at `TTL = 0` prevents routing loops from saturating the Internet indefinitely — and **`traceroute`** cleverly exploits incrementing `TTL = 1, 2, 3...` to discover every router hop along a path!",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["ip-subnetting", "protocols-routing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "AE / ANE", raw: "IPv4 Header Classic" }],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "Network Layer" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "How long is an Ethernet **MAC (Hardware) Address**, and how many bits are the **OUI (Vendor Prefix)** versus the device-specific **NIC ID**?",
    },
    options: [
      { key: "A", markdown: "32 bits (16 + 16)" },
      { key: "B", markdown: "**48 bits (6 bytes / 12 hex digits)**: first **24 bits = OUI (Manufacturer)**, last **24 bits = NIC serial**" },
      { key: "C", markdown: "64 bits (32 + 32)" },
      { key: "D", markdown: "128 bits (64 + 64)" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A MAC address (e.g., `00:1A:2B:3C:4D:5E`) is **48 bits (6 bytes)** burned into the NIC at Layer 2: first 24 bits identify the vendor (**OUI** assigned by IEEE), last 24 bits uniquely identify the card.",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["osi-tcpip"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "Officer (IT) / CO", raw: "Networking Basics Classic" }],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "Data Link Layer" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What is the **Maximum Transmission Unit (MTU)** payload size of a standard untagged **Ethernet v2 frame** (excluding the 14-byte header and 4-byte FCS)?",
    },
    options: [
      { key: "A", markdown: "`512 bytes`" },
      { key: "B", markdown: "**`1500 bytes`** (total frame `64` to `1518` bytes)" },
      { key: "C", markdown: "`4096 bytes`" },
      { key: "D", markdown: "`65535 bytes`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Standard Ethernet has a **1500-byte MTU** (min frame = `64` bytes for CSMA/CD collision detection, max untagged frame = `1518` bytes; `1522` bytes with a 4-byte 802.1Q VLAN tag).",
    },
    subjectSlug: "computer-networking",
    topicSlugs: ["osi-tcpip"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "Bank IT", post: "ANE / AP", raw: "Ethernet Frame High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Computer Networking", section: "Ethernet" },
  },
];
