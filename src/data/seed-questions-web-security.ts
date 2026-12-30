import type { SeedQuestionInput } from "./seed-questions-it-book";

/**
 * Web Technology & Protocols (28 verified & researched MCQs)
 * Covers Bangladesh Bank AD (ICT), BUET/MIST Power Sector, and BPSC Assistant Programmer syllabi:
 * Client-Server, Proxies, Load Balancers, HTTP/2 & HTTP/3 (QUIC), Methods, Status Codes,
 * Standard Ports, DNS Records, HTML5/CSS3/JS/PHP, WebSockets/SSE/CORS, OAuth/OIDC/JWT & Cookies.
 */
export const SEED_QUESTIONS_WEB_ALL: SeedQuestionInput[] = [
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which transport-layer protocol does **HTTP/3** run on top of to eliminate TCP head-of-line blocking?",
    },
    options: [
      { key: "A", markdown: "TCP with TLS 1.2" },
      { key: "B", markdown: "QUIC over UDP" },
      { key: "C", markdown: "SCTP over IP" },
      { key: "D", markdown: "ICMP over Raw IP" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**HTTP/3** runs over **QUIC (Quick UDP Internet Connections)** on top of **UDP** (typically port 443), integrating TLS 1.3 natively to deliver faster handshakes and independent stream multiplexing without TCP head-of-line blocking.",
    },
    subjectSlug: "web-technology",
    topicSlugs: ["http-frontend-backend"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [
      { org: "Bangladesh Bank", post: "AD (ICT)", year: 2026, raw: "Bangladesh Bank AD (ICT) Syllabus" },
    ],
    bookSource: { bookTitle: "", chapter: "Web Technology", section: "HTTP Versions" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What is the exact semantic difference between HTTP status codes **401 Unauthorized** and **403 Forbidden**?",
    },
    options: [
      { key: "A", markdown: "401 means server overload; 403 means missing route" },
      { key: "B", markdown: "401 indicates missing or invalid authentication; 403 indicates authenticated user lacks authorization/permission" },
      { key: "C", markdown: "401 is a client redirect; 403 is a permanent redirect" },
      { key: "D", markdown: "401 applies only to GET requests; 403 applies only to POST requests" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**401 Unauthorized** actually means *unauthenticated* (missing/invalid credentials or expired token). **403 Forbidden** means the server knows who the user is, but the user does not have **authorization** to access the resource.",
    },
    subjectSlug: "web-technology",
    topicSlugs: ["http-frontend-backend"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [
      { org: "Bangladesh Bank", post: "AD (ICT)", year: 2026, raw: "Bangladesh Bank AD (ICT) Syllabus" },
    ],
    bookSource: { bookTitle: "", chapter: "Web Technology", section: "HTTP Status Codes" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which HTTP status code indicates that a reverse proxy or gateway did **not receive a timely response** from an upstream server?",
    },
    options: [
      { key: "A", markdown: "500 Internal Server Error" },
      { key: "B", markdown: "502 Bad Gateway" },
      { key: "C", markdown: "503 Service Unavailable" },
      { key: "D", markdown: "504 Gateway Timeout" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "**504 Gateway Timeout** occurs when a gateway/proxy times out waiting for an upstream server. By contrast, **502 Bad Gateway** means it received an *invalid* response from upstream, and **503** means temporary overload or maintenance.",
    },
    subjectSlug: "web-technology",
    topicSlugs: ["http-frontend-backend"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Web Technology", section: "HTTP Status Codes" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which HTTP status code is returned when a client exceeds an API's **rate limit**?",
    },
    options: [
      { key: "A", markdown: "405 Method Not Allowed" },
      { key: "B", markdown: "409 Conflict" },
      { key: "C", markdown: "429 Too Many Requests" },
      { key: "D", markdown: "304 Not Modified" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**429 Too Many Requests** signals rate limiting (often accompanied by a `Retry-After` header). `409 Conflict` indicates state conflict, `405` disallowed HTTP verb, and `304` cached resource unchanged.",
    },
    subjectSlug: "web-technology",
    topicSlugs: ["http-frontend-backend"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Web Technology", section: "HTTP Status Codes" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "In RESTful API design, which pair correctly contrasts **PUT** and **PATCH**?",
    },
    options: [
      { key: "A", markdown: "PUT is read-only; PATCH creates new resources only" },
      { key: "B", markdown: "PUT replaces the entire target resource (idempotent); PATCH applies a partial modification" },
      { key: "C", markdown: "PUT is non-idempotent; PATCH always replaces the full record" },
      { key: "D", markdown: "PUT deletes headers; PATCH deletes request bodies" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**PUT** replaces the complete target representation and is **idempotent** (repeating the same PUT leaves the server in the same state). **PATCH** sends only the fields to modify (partial update).",
    },
    subjectSlug: "web-technology",
    topicSlugs: ["http-frontend-backend"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [
      { org: "Bangladesh Bank", post: "AD (ICT)", year: 2026, raw: "Bangladesh Bank AD (ICT) Syllabus" },
    ],
    bookSource: { bookTitle: "", chapter: "Web Technology", section: "HTTP Methods" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Which HTTP method is **neither safe nor idempotent** by standard specification?",
    },
    options: [
      { key: "A", markdown: "GET" },
      { key: "B", markdown: "HEAD" },
      { key: "C", markdown: "DELETE" },
      { key: "D", markdown: "POST" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "`GET` and `HEAD` are both **safe** and **idempotent**. `PUT` and `DELETE` are **idempotent** (not safe). **`POST`** is neither safe nor idempotent because submitting it twice can create two separate resources or transactions.",
    },
    subjectSlug: "web-technology",
    topicSlugs: ["http-frontend-backend"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Web Technology", section: "HTTP Methods" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What is the primary role of a **Reverse Proxy** (such as Nginx or Cloudflare) placed in front of backend web servers?",
    },
    options: [
      { key: "A", markdown: "Hiding client IP addresses from external websites on a corporate LAN" },
      { key: "B", markdown: "Receiving client requests on behalf of origin servers for load balancing, TLS termination, caching, and server protection" },
      { key: "C", markdown: "Converting IPv4 packets directly into Ethernet MAC frames" },
      { key: "D", markdown: "Compiling client-side JavaScript into WebAssembly" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A **Forward Proxy** sits in front of *clients* (hiding clients and filtering outbound access), whereas a **Reverse Proxy** sits in front of *origin servers* to handle load balancing, SSL/TLS termination, caching, and shielding backend infrastructure.",
    },
    subjectSlug: "web-technology",
    topicSlugs: ["http-frontend-backend"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [
      { org: "Bangladesh Bank", post: "AD (ICT)", year: 2026, raw: "Bangladesh Bank AD (ICT) Syllabus" },
    ],
    bookSource: { bookTitle: "", chapter: "Web Technology", section: "Client-Server & Proxy" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "How does a **Layer 7 (Application) Load Balancer** differ from a **Layer 4 (Transport) Load Balancer**?",
    },
    options: [
      { key: "A", markdown: "Layer 7 routes traffic based on HTTP URL path, headers, or cookies; Layer 4 routes based only on IP address and TCP/UDP port" },
      { key: "B", markdown: "Layer 7 cannot inspect TLS traffic; Layer 4 decrypts HTTPS payloads" },
      { key: "C", markdown: "Layer 7 operates on MAC addresses; Layer 4 operates on DNS zones" },
      { key: "D", markdown: "Layer 4 is slower because it parses JSON bodies" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**Layer 4 Load Balancers** make fast routing decisions using transport metadata (IP + TCP/UDP port) without inspecting payload. **Layer 7 Load Balancers** understand HTTP/HTTPS and route intelligently by URL path (`/api` vs `/static`), host header, or cookies.",
    },
    subjectSlug: "web-technology",
    topicSlugs: ["http-frontend-backend"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Web Technology", section: "Load Balancing" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which feature introduced in **HTTP/2** allows multiple requests and responses to be interleaved concurrently over a single TCP connection?",
    },
    options: [
      { key: "A", markdown: "ASCII chunked polling" },
      { key: "B", markdown: "Binary framing and stream multiplexing" },
      { key: "C", markdown: "Mandatory UDP broadcast" },
      { key: "D", markdown: "Multiple parallel port-80 sockets per image" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**HTTP/2** replaced HTTP/1.1's text protocol with a **binary framing layer**, enabling **multiplexing** of multiple independent streams over one TCP connection along with **HPACK header compression**.",
    },
    subjectSlug: "web-technology",
    topicSlugs: ["http-frontend-backend"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Web Technology", section: "HTTP Versions" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which set correctly matches the standard default **TCP/UDP port numbers** for **SSH, DNS, SMTP (submission/relay), and RDP**?",
    },
    options: [
      { key: "A", markdown: "SSH: 23, DNS: 53, SMTP: 110, RDP: 445" },
      { key: "B", markdown: "SSH: 22, DNS: 53, SMTP: 25/587, RDP: 3389" },
      { key: "C", markdown: "SSH: 21, DNS: 67, SMTP: 143, RDP: 3306" },
      { key: "D", markdown: "SSH: 22, DNS: 69, SMTP: 161, RDP: 5432" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Standard ports: **SSH = 22**, **DNS = 53**, **SMTP = 25 (relay) / 587 (submission) / 465 (SMTPS)**, **RDP = 3389**. (Port 23 = Telnet, 110 = POP3, 143 = IMAP, 161 = SNMP, 445 = SMB.)",
    },
    subjectSlug: "web-technology",
    topicSlugs: ["http-frontend-backend"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [
      { org: "Bangladesh Bank", post: "AD (ICT)", year: 2026, raw: "Bangladesh Bank AD (ICT) Syllabus" },
    ],
    bookSource: { bookTitle: "", chapter: "Web Technology", section: "Protocols & Ports" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which DNS record maps an **IP address back to a domain name** (Reverse DNS lookup), and which record maps a domain to an **IPv6 address**?",
    },
    options: [
      { key: "A", markdown: "CNAME for Reverse DNS; A for IPv6" },
      { key: "B", markdown: "PTR for Reverse DNS; AAAA for IPv6" },
      { key: "C", markdown: "MX for Reverse DNS; NS for IPv6" },
      { key: "D", markdown: "SOA for Reverse DNS; TXT for IPv6" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**PTR (Pointer)** records perform reverse DNS lookups (IP → hostname), while **`AAAA`** maps a domain to a 128-bit **IPv6** address (`A` = IPv4, `MX` = mail server, `CNAME` = alias, `TXT` = SPF/DKIM verification).",
    },
    subjectSlug: "web-technology",
    topicSlugs: ["http-frontend-backend"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [
      { org: "Bangladesh Bank", post: "AD (ICT)", year: 2026, raw: "Bangladesh Bank AD (ICT) Syllabus" },
    ],
    bookSource: { bookTitle: "", chapter: "Web Technology", section: "DNS Records" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which DNS record is used to publish **SPF, DKIM, DMARC**, or domain ownership verification strings?",
    },
    options: [
      { key: "A", markdown: "TXT" },
      { key: "B", markdown: "SRV" },
      { key: "C", markdown: "PTR" },
      { key: "D", markdown: "NS" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**TXT** records hold arbitrary text strings and are universally used for email authentication (**SPF, DKIM, DMARC**) and cloud domain-ownership verification.",
    },
    subjectSlug: "web-technology",
    topicSlugs: ["http-frontend-backend"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Web Technology", section: "DNS Records" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "Which group consists **exclusively of HTML5 semantic elements**?",
    },
    options: [
      { key: "A", markdown: "`<div>`, `<span>`, `<font>`, `<center>`" },
      { key: "B", markdown: "`<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`" },
      { key: "C", markdown: "`<b>`, `<i>`, `<br>`, `<hr>`" },
      { key: "D", markdown: "`<marquee>`, `<blink>`, `<frame>`, `<applet>`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "HTML5 semantic elements (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>`) explicitly describe content structure to browsers, screen readers, and search engines—unlike generic `<div>`/`<span>`.",
    },
    subjectSlug: "web-technology",
    topicSlugs: ["http-frontend-backend"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Web Technology", section: "HTML5" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In the **CSS Box Model**, what is the exact order of layers from **innermost to outermost**?",
    },
    options: [
      { key: "A", markdown: "Content → Margin → Border → Padding" },
      { key: "B", markdown: "Content → Border → Padding → Margin" },
      { key: "C", markdown: "Content → Padding → Border → Margin" },
      { key: "D", markdown: "Padding → Content → Border → Margin" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "From inside out, every CSS box consists of **Content → Padding → Border → Margin**. Setting `box-sizing: border-box` includes padding and border inside the declared `width` and `height`.",
    },
    subjectSlug: "web-technology",
    topicSlugs: ["http-frontend-backend"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Web Technology", section: "CSS3" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "What is the primary layout difference between **CSS Flexbox** and **CSS Grid**?",
    },
    options: [
      { key: "A", markdown: "Flexbox is two-dimensional (rows and columns simultaneously); Grid is strictly one-dimensional" },
      { key: "B", markdown: "Flexbox is one-dimensional (a single row OR column axis); Grid is two-dimensional (rows AND columns simultaneously)" },
      { key: "C", markdown: "Flexbox works only in HTML4; Grid requires JavaScript" },
      { key: "D", markdown: "Grid cannot align items vertically" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**CSS Flexbox** is a **1D layout system** ideal for distributing items along one axis (row or column). **CSS Grid** is a **2D layout system** designed to control rows and columns simultaneously.",
    },
    subjectSlug: "web-technology",
    topicSlugs: ["http-frontend-backend"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Web Technology", section: "CSS3" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown: "What is the output of the following JavaScript expressions?",
      code: `console.log(0 == "0", 0 === "0", null == undefined, null === undefined);`,
      codeLang: "javascript",
    },
    options: [
      { key: "A", markdown: "`true true true true`" },
      { key: "B", markdown: "`true false true false`" },
      { key: "C", markdown: "`false false true false`" },
      { key: "D", markdown: "`true false false false`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "`==` performs **type coercion** (`0 == \"0\"` is `true`, and `null == undefined` is `true` by spec). `===` checks **strict equality** (both value and type without coercion), so `0 === \"0\"` and `null === undefined` are both `false`.",
    },
    subjectSlug: "web-technology",
    topicSlugs: ["http-frontend-backend"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Web Technology", section: "JavaScript" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown: "What will be printed to the console by the following JavaScript **Event Loop** snippet?",
      code: `console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => console.log("3"));
console.log("4");`,
      codeLang: "javascript",
    },
    options: [
      { key: "A", markdown: "`1, 2, 3, 4`" },
      { key: "B", markdown: "`1, 4, 2, 3`" },
      { key: "C", markdown: "`1, 4, 3, 2`" },
      { key: "D", markdown: "`1, 3, 4, 2`" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "Synchronous code runs first (`1`, `4`). Next, the JavaScript Event Loop drains the **Microtask Queue** (`Promise.then` → `3`) *before* taking the next task from the **Macrotask / Callback Queue** (`setTimeout` → `2`). Output: **`1, 4, 3, 2`**.",
    },
    subjectSlug: "web-technology",
    topicSlugs: ["http-frontend-backend"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "hard",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Web Technology", section: "JavaScript" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "In **PHP**, what happens when a referenced file is missing while using `require` versus `include`?",
    },
    options: [
      { key: "A", markdown: "`include` halts execution with a Fatal Error; `require` emits a Warning and continues" },
      { key: "B", markdown: "`require` halts execution with a Fatal Error (`E_COMPILE_ERROR`); `include` emits a Warning (`E_WARNING`) and continues script execution" },
      { key: "C", markdown: "Both silently ignore missing files" },
      { key: "D", markdown: "`require` only loads JSON files while `include` loads PHP files" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "In PHP, **`require`** (and `require_once`) produces a **Fatal Error** and stops script execution if the file cannot be found, whereas **`include`** emits only a **Warning** and allows the rest of the script to execute.",
    },
    subjectSlug: "web-technology",
    topicSlugs: ["http-frontend-backend"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Web Technology", section: "PHP & Backend" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which web communication technology provides a **persistent, full-duplex (bi-directional)** channel over a single TCP connection initiated via an HTTP `Upgrade` handshake?",
    },
    options: [
      { key: "A", markdown: "Server-Sent Events (SSE)" },
      { key: "B", markdown: "WebSocket" },
      { key: "C", markdown: "Webhook" },
      { key: "D", markdown: "HTTP Short Polling" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**WebSocket (`ws://` / `wss://`)** upgrades an HTTP connection to a persistent **full-duplex** channel where client and server push frames simultaneously. **SSE** is one-way (server → client), and **Webhooks** are event-driven HTTP POST callbacks between servers.",
    },
    subjectSlug: "web-technology",
    topicSlugs: ["http-frontend-backend"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [
      { org: "Bangladesh Bank", post: "AD (ICT)", year: 2026, raw: "Bangladesh Bank AD (ICT) Syllabus" },
    ],
    bookSource: { bookTitle: "", chapter: "Web Technology", section: "Real-Time Web" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What is the primary purpose of **CORS (Cross-Origin Resource Sharing)** headers such as `Access-Control-Allow-Origin`?",
    },
    options: [
      { key: "A", markdown: "Compressing static CSS assets across CDN nodes" },
      { key: "B", markdown: "Allowing a server to safely relax the browser's Same-Origin Policy for approved cross-origin web apps" },
      { key: "C", markdown: "Encrypting SQL queries between a Node.js server and PostgreSQL" },
      { key: "D", markdown: "Blocking DDoS UDP floods at the ISP router" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Browsers enforce the **Same-Origin Policy (SOP)** (same scheme + host + port). **CORS** is a server-sent HTTP header mechanism (often preceded by an `OPTIONS` preflight request) telling the browser which external origins are allowed to read responses.",
    },
    subjectSlug: "web-technology",
    topicSlugs: ["http-frontend-backend"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Web Technology", section: "Browser Security & CORS" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which cookie attribute prevents client-side JavaScript (`document.cookie`) from reading a session cookie, thereby mitigating session theft via **XSS**?",
    },
    options: [
      { key: "A", markdown: "`Secure`" },
      { key: "B", markdown: "`HttpOnly`" },
      { key: "C", markdown: "`SameSite=None`" },
      { key: "D", markdown: "`Max-Age`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **`HttpOnly`**: blocks JavaScript access (`document.cookie`), protecting tokens from XSS.\n- **`Secure`**: transmits the cookie only over HTTPS.\n- **`SameSite=Strict` / `Lax`**: mitigates Cross-Site Request Forgery (CSRF).",
    },
    subjectSlug: "web-technology",
    topicSlugs: ["http-frontend-backend"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [
      { org: "Bangladesh Bank", post: "AD (ICT)", year: 2026, raw: "Bangladesh Bank AD (ICT) Syllabus" },
    ],
    bookSource: { bookTitle: "", chapter: "Web Technology", section: "Cookies & Sessions" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "How do **OAuth 2.0** and **OpenID Connect (OIDC)** differ in modern web identity architecture?",
    },
    options: [
      { key: "A", markdown: "OAuth 2.0 is an authorization framework (delegated access); OIDC is an authentication layer built on top of OAuth 2.0 that issues an ID Token" },
      { key: "B", markdown: "OAuth 2.0 encrypts databases; OIDC manages DNS zones" },
      { key: "C", markdown: "OIDC replaces TLS; OAuth 2.0 replaces HTTP" },
      { key: "D", markdown: "They are identical names for Basic HTTP Authentication" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**OAuth 2.0** handles **Authorization** (granting an app scoped access via an Access Token). **OpenID Connect (OIDC)** adds an **Authentication** identity layer on top of OAuth 2.0 by returning a signed **JWT ID Token** verifying who the user is.",
    },
    subjectSlug: "web-technology",
    topicSlugs: ["http-frontend-backend"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [
      { org: "Bangladesh Bank", post: "AD (ICT)", year: 2026, raw: "Bangladesh Bank AD (ICT) Syllabus" },
    ],
    bookSource: { bookTitle: "", chapter: "Web Technology", section: "Identity & Auth" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What are the **three dot-separated Base64URL-encoded parts** of a standard signed **JSON Web Token (JWT)**?",
    },
    options: [
      { key: "A", markdown: "Protocol . Host . Checksum" },
      { key: "B", markdown: "Header . Payload . Signature" },
      { key: "C", markdown: "Username . Password . Salt" },
      { key: "D", markdown: "PublicKey . Ciphertext . Nonce" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A signed JWT (JWS) has the structure **`Header.Payload.Signature`**. Note: the Payload is only Base64URL-*encoded* (readable by anyone), **not encrypted** unless JWE is used—so never store raw secrets in JWT claims.",
    },
    subjectSlug: "web-technology",
    topicSlugs: ["http-frontend-backend"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Web Technology", section: "Identity & Auth" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "In a classic **3-Tier Client-Server Architecture**, what are the three logical tiers?",
    },
    options: [
      { key: "A", markdown: "Physical Tier, Network Tier, Transport Tier" },
      { key: "B", markdown: "Presentation Tier, Application (Business Logic) Tier, Data Tier" },
      { key: "C", markdown: "Compiler Tier, Linker Tier, Loader Tier" },
      { key: "D", markdown: "Cache Tier, Firewall Tier, Backup Tier" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A **3-Tier Architecture** separates **Presentation (UI/Browser)**, **Application / Business Logic (API Server)**, and **Data (Database Server)** so each tier can be scaled, secured, and maintained independently.",
    },
    subjectSlug: "web-technology",
    topicSlugs: ["http-frontend-backend"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [
      { org: "Bangladesh Bank", post: "AD (ICT)", year: 2026, raw: "Bangladesh Bank AD (ICT) Syllabus" },
    ],
    bookSource: { bookTitle: "", chapter: "Web Technology", section: "Architecture" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Why is **HTTP** called a **stateless protocol**, and how do web applications maintain user login state across requests?",
    },
    options: [
      { key: "A", markdown: "HTTP encrypts every request; state is maintained by DNS TTL" },
      { key: "B", markdown: "Each HTTP request is independent with no built-in memory of prior requests; state is maintained using cookies, server-side sessions, or bearer tokens (JWT)" },
      { key: "C", markdown: "HTTP does not support response bodies; state is kept in UDP headers" },
      { key: "D", markdown: "HTTP only allows one user per server at a time" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Because HTTP does not natively retain client state between requests, web apps simulate stateful sessions by passing **Session IDs in Cookies** or **stateless signed tokens (JWT)** in headers/cookies on each request.",
    },
    subjectSlug: "web-technology",
    topicSlugs: ["http-frontend-backend"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Web Technology", section: "HTTP Fundamentals" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "Which pair accurately distinguishes **DOM (Document Object Model)** from **BOM (Browser Object Model)** in client-side web development?",
    },
    options: [
      { key: "A", markdown: "DOM represents the HTML document tree (`document`); BOM represents browser-level objects like `window`, `navigator`, `location`, and `history`" },
      { key: "B", markdown: "DOM runs only on the server; BOM runs only inside CSS" },
      { key: "C", markdown: "DOM handles HTTP routing; BOM compiles TypeScript" },
      { key: "D", markdown: "BOM is a subset of SQL; DOM is an XML database" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "The **DOM** (`document`) models HTML/XML elements as a manipulable node tree, whereas the **BOM** (`window`, `location`, `history`, `navigator`, `screen`) exposes browser-environment APIs outside the page content itself.",
    },
    subjectSlug: "web-technology",
    topicSlugs: ["http-frontend-backend"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Web Technology", section: "JavaScript & Browser" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What is the primary advantage of **GraphQL** over traditional multi-endpoint **REST** APIs?",
    },
    options: [
      { key: "A", markdown: "GraphQL eliminates the need for HTTPS" },
      { key: "B", markdown: "Clients specify the exact fields they need in a single request, avoiding over-fetching and under-fetching" },
      { key: "C", markdown: "GraphQL stores data directly inside the browser's CSS engine" },
      { key: "D", markdown: "GraphQL only uses XML envelopes like SOAP" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**GraphQL** exposes a strongly typed schema over a single endpoint, letting clients request *exact* nested fields in one round-trip—solving REST's common **over-fetching** and **under-fetching (N+1)** issues.",
    },
    subjectSlug: "web-technology",
    topicSlugs: ["http-frontend-backend"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Web Technology", section: "APIs" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "How does a **CDN (Content Delivery Network)** accelerate global web application performance?",
    },
    options: [
      { key: "A", markdown: "By replacing TCP with Telnet on all routers" },
      { key: "B", markdown: "By caching static and edge content on geographically distributed PoP servers close to end users, reducing latency and origin load" },
      { key: "C", markdown: "By increasing database normalization to 5NF" },
      { key: "D", markdown: "By disabling TLS certificates for static files" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A **CDN** serves cached assets (images, JS/CSS, videos, edge HTML) from the nearest **Point of Presence (PoP)** edge node, slashing round-trip latency, offloading the origin server, and absorbing volumetric DDoS traffic.",
    },
    subjectSlug: "web-technology",
    topicSlugs: ["http-frontend-backend"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Web Technology", section: "Web Performance" },
  },
];

/**
 * Cyber Security, OWASP Top 10:2025, Cryptography & Network Defense (28 verified & researched MCQs)
 * Covers Bangladesh Bank AD (ICT) 2026 Syllabus, MIST/BUET Past Papers (DMTCL, DESCO, SPARRSO, Army AP),
 * and BPSC Assistant Programmer Information Security topics.
 */
export const SEED_QUESTIONS_SECURITY_ALL: SeedQuestionInput[] = [
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "In the **OWASP Top 10:2025** web application security list, which category holds the **#1 (`A01:2025`)** position?",
    },
    options: [
      { key: "A", markdown: "Injection" },
      { key: "B", markdown: "Broken Access Control" },
      { key: "C", markdown: "Cryptographic Failures" },
      { key: "D", markdown: "Security Misconfiguration" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**A01:2025 — Broken Access Control** remains the #1 risk in OWASP Top 10:2025 (including IDOR, privilege escalation, and SSRF consolidation). `A02` is Security Misconfiguration, `A03` Software Supply Chain Failures, `A04` Cryptographic Failures, and `A05` Injection.",
    },
    subjectSlug: "cyber-security",
    topicSlugs: ["cryptography-attacks"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [
      { org: "Bangladesh Bank", post: "AD (ICT)", year: 2026, raw: "Bangladesh Bank AD (ICT) Syllabus" },
    ],
    bookSource: { bookTitle: "", chapter: "Cyber Security", section: "OWASP Top 10:2025" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which **two categories** are highlighted as key additions/elevations at **`A03:2025`** and **`A10:2025`** in **OWASP Top 10:2025**?",
    },
    options: [
      { key: "A", markdown: "A03: Software Supply Chain Failures; A10: Mishandling of Exceptional Conditions" },
      { key: "B", markdown: "A03: Buffer Overflow; A10: Telnet Cleartext Login" },
      { key: "C", markdown: "A03: XML External Entities; A10: Clickjacking" },
      { key: "D", markdown: "A03: DNS Spoofing; A10: ARP Poisoning" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "In **OWASP Top 10:2025**, **`A03:2025`** expands vulnerable components into **Software Supply Chain Failures**, and **`A10:2025`** introduces **Mishandling of Exceptional Conditions** (fail-open logic, leaked stack traces, unhandled error states).",
    },
    subjectSlug: "cyber-security",
    topicSlugs: ["cryptography-attacks"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "hard",
    examTags: [
      { org: "Bangladesh Bank", post: "AD (ICT)", year: 2026, raw: "Bangladesh Bank AD (ICT) Syllabus" },
    ],
    bookSource: { bookTitle: "", chapter: "Cyber Security", section: "OWASP Top 10:2025" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What is the **primary and most reliable defense** against **SQL Injection (SQLi)** in application code?",
    },
    options: [
      { key: "A", markdown: "Hiding database error messages in HTML comments" },
      { key: "B", markdown: "Using Parameterized Queries (Prepared Statements) that separate SQL code from user-supplied data" },
      { key: "C", markdown: "Renaming database tables to random strings" },
      { key: "D", markdown: "Using client-side JavaScript regex validation only" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Parameterized Queries / Prepared Statements** send the SQL template and user parameters separately to the DB engine so user input can never alter the SQL query structure. Client-side validation alone is trivially bypassed.",
    },
    subjectSlug: "cyber-security",
    topicSlugs: ["cryptography-attacks"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [
      { org: "Bangladesh Bank", post: "AD (ICT)", year: 2026, raw: "Bangladesh Bank AD (ICT) Syllabus" },
    ],
    bookSource: { bookTitle: "", chapter: "Cyber Security", section: "Secure Programming" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which HTTP response security header forces browsers to communicate with a site **strictly over HTTPS**, preventing protocol-downgrade and cookie-hijacking attacks?",
    },
    options: [
      { key: "A", markdown: "`X-Content-Type-Options: nosniff`" },
      { key: "B", markdown: "`Strict-Transport-Security` (HSTS)" },
      { key: "C", markdown: "`X-Frame-Options: DENY`" },
      { key: "D", markdown: "`Referrer-Policy: no-referrer`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**HSTS (`Strict-Transport-Security`)** instructs browsers to automatically upgrade all HTTP requests to HTTPS for the specified `max-age`. `X-Frame-Options` prevents Clickjacking, and `X-Content-Type-Options: nosniff` prevents MIME-type sniffing.",
    },
    subjectSlug: "cyber-security",
    topicSlugs: ["cryptography-attacks"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [
      { org: "Bangladesh Bank", post: "AD (ICT)", year: 2026, raw: "Bangladesh Bank AD (ICT) Syllabus" },
    ],
    bookSource: { bookTitle: "", chapter: "Cyber Security", section: "Security Headers" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which HTTP security header restricts the **allowed origins for scripts, styles, and media** to strongly mitigate **Cross-Site Scripting (XSS)** and data injection?",
    },
    options: [
      { key: "A", markdown: "`Content-Security-Policy` (CSP)" },
      { key: "B", markdown: "`Cache-Control`" },
      { key: "C", markdown: "`ETag`" },
      { key: "D", markdown: "`Accept-Encoding`" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**Content-Security-Policy (CSP)** whitelists trusted script/style/image/frame sources (and can block inline scripts), acting as a powerful defense-in-depth layer against **XSS** alongside context-aware output encoding.",
    },
    subjectSlug: "cyber-security",
    topicSlugs: ["cryptography-attacks"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [
      { org: "Bangladesh Bank", post: "AD (ICT)", year: 2026, raw: "Bangladesh Bank AD (ICT) Syllabus" },
    ],
    bookSource: { bookTitle: "", chapter: "Cyber Security", section: "Security Headers" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which attack is specifically prevented by setting **`X-Frame-Options: DENY`** (or CSP `frame-ancestors 'none'`)?",
    },
    options: [
      { key: "A", markdown: "SQL Injection" },
      { key: "B", markdown: "Clickjacking (UI Redressing)" },
      { key: "C", markdown: "ARP Cache Poisoning" },
      { key: "D", markdown: "DNS Tunneling" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Clickjacking** tricks a user into clicking hidden buttons by embedding a legitimate site inside a transparent `<iframe>`. Setting `X-Frame-Options: DENY` or CSP `frame-ancestors 'none'` forbids framing.",
    },
    subjectSlug: "cyber-security",
    topicSlugs: ["cryptography-attacks"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Cyber Security", section: "Security Headers" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "In DevSecOps application security testing, how do **SAST**, **DAST**, and **SCA** differ?",
    },
    options: [
      { key: "A", markdown: "SAST scans source/bytecode statically without running it; DAST tests a running app from outside (black-box); SCA scans third-party open-source dependencies for known CVEs" },
      { key: "B", markdown: "SAST tests hardware routers; DAST tests databases; SCA tests keyboards" },
      { key: "C", markdown: "DAST reads source code; SAST only runs in production" },
      { key: "D", markdown: "All three are antivirus engines for Windows desktops" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "- **SAST** (Static Application Security Testing): white-box analysis of source/bytecode early in SDLC.\n- **DAST** (Dynamic): black-box testing of a running application.\n- **SCA** (Software Composition Analysis): detects vulnerable third-party libraries/packages (crucial for OWASP A03 Supply Chain).",
    },
    subjectSlug: "cyber-security",
    topicSlugs: ["cryptography-attacks"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [
      { org: "Bangladesh Bank", post: "AD (ICT)", year: 2026, raw: "Bangladesh Bank AD (ICT) Syllabus" },
    ],
    bookSource: { bookTitle: "", chapter: "Cyber Security", section: "AppSec Testing" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown:
        "What is the fundamental cryptographic difference between **Hashing** and **Encryption**?",
    },
    options: [
      { key: "A", markdown: "Hashing is reversible with a public key; Encryption is irreversible" },
      { key: "B", markdown: "Hashing is a one-way fixed-length digest (irreversible); Encryption is a two-way reversible transformation using a key" },
      { key: "C", markdown: "Hashing requires AES; Encryption requires SHA-256" },
      { key: "D", markdown: "Hashing only works on images; Encryption only works on text" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Hashing** (e.g., SHA-256, Argon2) produces a fixed-size **one-way** digest for integrity verification or password storage—you cannot decrypt a hash back to plaintext. **Encryption** (AES, RSA) is **two-way reversible** with the proper key to provide confidentiality.",
    },
    subjectSlug: "cyber-security",
    topicSlugs: ["cryptography-attacks"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [
      { org: "DESCO", post: "Assistant Engineer (ICT)", year: 2022, raw: "DESCO AE 2022" },
    ],
    bookSource: { bookTitle: "", chapter: "Cyber Security", section: "Cryptography" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Why should user passwords be stored using **salted slow adaptive hash functions** (`Argon2`, `bcrypt`, `scrypt`, `PBKDF2`) instead of plain `MD5` or `SHA-256`?",
    },
    options: [
      { key: "A", markdown: "Plain SHA-256 is reversible into plaintext" },
      { key: "B", markdown: "A unique per-user Salt defeats precomputed Rainbow Tables, and slow memory-hard work factors drastically slow down offline GPU brute-force cracking" },
      { key: "C", markdown: "MD5 cannot hash strings longer than 8 characters" },
      { key: "D", markdown: "Argon2 compresses passwords so databases need less RAM" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Fast general-purpose hashes (MD5/SHA-256) allow billions of guesses/second on GPUs. Adding a **random unique Salt** prevents identical hashes & Rainbow Table lookups, while **Argon2/bcrypt/scrypt** intentionally consume CPU/memory to thwart brute-force attacks.",
    },
    subjectSlug: "cyber-security",
    topicSlugs: ["cryptography-attacks"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Cyber Security", section: "Password Security" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In **Public Key Infrastructure (PKI)**, which key does a sender use to **create a Digital Signature**, and which key does the receiver use to **verify** it?",
    },
    options: [
      { key: "A", markdown: "Sign with Receiver's Public Key; Verify with Sender's Private Key" },
      { key: "B", markdown: "Sign with Sender's Private Key; Verify with Sender's Public Key" },
      { key: "C", markdown: "Sign with Shared AES Key; Verify with CA's Private Key" },
      { key: "D", markdown: "Sign with Sender's Public Key; Verify with Receiver's Public Key" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "To **sign**, the sender hashes the message and encrypts the digest with the **Sender's Private Key**. Anyone can verify authenticity, integrity, and **non-repudiation** using the **Sender's Public Key**. (For *confidentiality*, encrypt with the *Receiver's Public Key*.)",
    },
    subjectSlug: "cyber-security",
    topicSlugs: ["cryptography-attacks"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Cyber Security", section: "Digital Signatures & PKI" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown: "What is a **Zero-Day Attack** in cyber security?",
    },
    options: [
      { key: "A", markdown: "An attack scheduled at 00:00 UTC on New Year's Day" },
      { key: "B", markdown: "An attack exploiting a previously unknown software vulnerability before the vendor has released a patch" },
      { key: "C", markdown: "A DDoS attack that lasts less than one second" },
      { key: "D", markdown: "Deleting all system logs so file timestamps become zero" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A **Zero-Day vulnerability/attack** targets an undisclosed flaw for which the vendor has had **zero days** to create and distribute a security patch.",
    },
    subjectSlug: "cyber-security",
    topicSlugs: ["cryptography-attacks"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [
      { org: "Bangladesh Army", post: "Assistant Programmer", year: 2022, raw: "Bangladesh Army AP" },
    ],
    bookSource: { bookTitle: "", chapter: "Cyber Security", section: "Threats & Attacks" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown:
        "Which statement about a **VPN (Virtual Private Network)** is **TRUE**?",
    },
    options: [
      { key: "A", markdown: "Using a VPN alone guarantees complete endpoint protection against malware and phishing" },
      { key: "B", markdown: "A VPN creates an encrypted tunnel over a public network to protect data in transit and mask IP traffic, but does not replace endpoint security" },
      { key: "C", markdown: "A VPN removes the need for firewalls inside an organization" },
      { key: "D", markdown: "VPNs operate strictly at the Physical Layer of the OSI model" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A **VPN** establishes an encrypted tunnel (e.g., IPSec, WireGuard, OpenVPN) over untrusted networks to secure data in transit. However, it does **not** by itself stop endpoint malware, phishing, or weak credentials.",
    },
    subjectSlug: "cyber-security",
    topicSlugs: ["cryptography-attacks"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [
      { org: "DMTCL", post: "Assistant Engineer (ICT)", year: 2023, raw: "DMTCL AE ICT 2023" },
    ],
    bookSource: { bookTitle: "", chapter: "Cyber Security", section: "Network Security" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown:
        "How does a **Firewall** differ from a **Network Gateway**?",
    },
    options: [
      { key: "A", markdown: "A Firewall enforces security rules to permit or block traffic; a Gateway translates/connects networks using different architectures or protocols" },
      { key: "B", markdown: "A Firewall connects LAN to WAN without filtering; a Gateway only scans viruses" },
      { key: "C", markdown: "Both devices perform only Layer 1 signal amplification" },
      { key: "D", markdown: "A Gateway works strictly on Windows; a Firewall works strictly on Linux" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "A **Firewall** monitors and filters incoming/outgoing traffic according to security policies (stateless/stateful/next-gen), whereas a **Gateway** acts as a boundary translator/entry point connecting dissimilar networks or protocols.",
    },
    subjectSlug: "cyber-security",
    topicSlugs: ["cryptography-attacks"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [
      { org: "DMTCL", post: "Assistant Engineer (ICT)", year: 2023, raw: "DMTCL AE ICT 2023" },
      { org: "SPARRSO", post: "IT Officer", year: 2021, raw: "SPARRSO" },
    ],
    bookSource: { bookTitle: "", chapter: "Cyber Security", section: "Network Defense" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which security control specifically inspects **Layer 7 HTTP/HTTPS payloads** to block **SQLi, XSS, and malicious web bots**?",
    },
    options: [
      { key: "A", markdown: "WAF (Web Application Firewall)" },
      { key: "B", markdown: "Unmanaged Layer 2 Switch" },
      { key: "C", markdown: "ARP Table" },
      { key: "D", markdown: "DHCP Relay" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "A **WAF (Web Application Firewall)** operates at **OSI Layer 7** (HTTP/HTTPS) to inspect request paths, headers, and payloads against web attack signatures like SQL Injection and XSS.",
    },
    subjectSlug: "cyber-security",
    topicSlugs: ["cryptography-attacks"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Cyber Security", section: "Network Defense" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What is the key operational difference between an **IDS (Intrusion Detection System)** and an **IPS (Intrusion Prevention System)**?",
    },
    options: [
      { key: "A", markdown: "IDS sits out-of-band to monitor and alert; IPS sits inline and actively drops/blocks malicious traffic in real time" },
      { key: "B", markdown: "IDS blocks packets; IPS only generates monthly PDF reports" },
      { key: "C", markdown: "IDS works only on Wi-Fi; IPS works only on fiber optic cables" },
      { key: "D", markdown: "IPS cannot detect signature-based attacks" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "An **IDS** is a passive sensor that logs and sends alerts when suspicious patterns appear. An **IPS** is deployed **inline** in the traffic path so it can actively **drop packets, reset connections, or block IPs** immediately.",
    },
    subjectSlug: "cyber-security",
    topicSlugs: ["cryptography-attacks"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Cyber Security", section: "Network Defense" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What is the primary purpose of a **DMZ (Demilitarized Zone)** in enterprise network architecture?",
    },
    options: [
      { key: "A", markdown: "To disable all authentication on internal database servers" },
      { key: "B", markdown: "To isolate public-facing servers (web, mail, DNS) in a perimeter subnet so compromising them does not give direct access to the internal LAN" },
      { key: "C", markdown: "To increase Wi-Fi signal strength across floors" },
      { key: "D", markdown: "To store offline magnetic tape backups" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A **DMZ (Perimeter Network)** buffers the untrusted Internet from the trusted internal LAN by placing outward-facing services (Web/Mail/DNS) in an isolated zone behind firewall rules.",
    },
    subjectSlug: "cyber-security",
    topicSlugs: ["cryptography-attacks"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Cyber Security", section: "Network Defense" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which web attack forces an **already authenticated user's browser** to send an unintended state-changing request (e.g., funds transfer) to a trusted site using their stored session cookie?",
    },
    options: [
      { key: "A", markdown: "Cross-Site Request Forgery (CSRF)" },
      { key: "B", markdown: "Directory Traversal" },
      { key: "C", markdown: "Buffer Underflow" },
      { key: "D", markdown: "SYN Flood" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**CSRF** abuses the browser's automatic cookie attachment to execute forged actions as the victim. Standard defenses: **Synchronizer Anti-CSRF Tokens**, **`SameSite=Strict`/`Lax` cookies**, and `Origin`/`Referer` header validation.",
    },
    subjectSlug: "cyber-security",
    topicSlugs: ["cryptography-attacks"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [
      { org: "Bangladesh Bank", post: "AD (ICT)", year: 2026, raw: "Bangladesh Bank AD (ICT) Syllabus" },
    ],
    bookSource: { bookTitle: "", chapter: "Cyber Security", section: "Web Attacks" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "In **SSRF (Server-Side Request Forgery)**, what does the attacker trick the vulnerable web server into doing?",
    },
    options: [
      { key: "A", markdown: "Rendering bold CSS fonts in the victim's browser" },
      { key: "B", markdown: "Making unintended HTTP/network requests from the server to internal services or cloud metadata endpoints (e.g., `169.254.169.254`)" },
      { key: "C", markdown: "Overclocking the server's CPU frequency" },
      { key: "D", markdown: "Sending spam emails via the user's phone" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**SSRF** exploits server-side URL fetching (e.g., webhook/image preview features) to reach internal firewalls, localhost services, or cloud instance metadata (`169.254.169.254`). Mitigate with strict allowlists and blocking private/link-local IP ranges.",
    },
    subjectSlug: "cyber-security",
    topicSlugs: ["cryptography-attacks"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [
      { org: "Bangladesh Bank", post: "AD (ICT)", year: 2026, raw: "Bangladesh Bank AD (ICT) Syllabus" },
    ],
    bookSource: { bookTitle: "", chapter: "Cyber Security", section: "Web Attacks" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "An attacker submits `?file=../../../../etc/passwd` to read sensitive server files outside the web root. What is this vulnerability called?",
    },
    options: [
      { key: "A", markdown: "Path / Directory Traversal" },
      { key: "B", markdown: "DNS Amplification" },
      { key: "C", markdown: "Session Fixation" },
      { key: "D", markdown: "Timing Side-Channel" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**Directory / Path Traversal** uses dot-dot-slash (`../`) sequences to escape the intended base directory and read arbitrary OS files. Prevent it by avoiding raw file paths from user input and canonicalizing + validating paths against a fixed root.",
    },
    subjectSlug: "cyber-security",
    topicSlugs: ["cryptography-attacks"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Cyber Security", section: "Web Attacks" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What is the difference between **Stored XSS**, **Reflected XSS**, and **DOM-Based XSS**?",
    },
    options: [
      { key: "A", markdown: "Stored XSS persists the malicious script in the server database; Reflected XSS bounces it immediately from a request/URL; DOM XSS executes solely via unsafe client-side JS DOM sinks" },
      { key: "B", markdown: "Stored XSS only affects SQLite; Reflected XSS only affects mirrors" },
      { key: "C", markdown: "DOM XSS runs only inside the Linux kernel" },
      { key: "D", markdown: "There is no difference; all three require root SSH access" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "- **Stored (Persistent) XSS**: saved in DB (e.g., comment/profile) and served to every viewer.\n- **Reflected XSS**: embedded in a crafted link and echoed directly in the response.\n- **DOM-based XSS**: payload never needs server reflection; vulnerable JS writes untrusted input into `innerHTML`/`eval`.",
    },
    subjectSlug: "cyber-security",
    topicSlugs: ["cryptography-attacks"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Cyber Security", section: "Web Attacks" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which term describes an attack where stolen username–password pairs leaked from **one breached website** are automatically tested across **other banking or email sites**?",
    },
    options: [
      { key: "A", markdown: "Credential Stuffing" },
      { key: "B", markdown: "Session Fixation" },
      { key: "C", markdown: "MAC Spoofing" },
      { key: "D", markdown: "Logic Bomb" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**Credential Stuffing** exploits password reuse across services using leaked breach lists. Defenses include **MFA**, rate limiting/lockout, and breached-password screening.",
    },
    subjectSlug: "cyber-security",
    topicSlugs: ["cryptography-attacks"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Cyber Security", section: "Authentication Attacks" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which pair correctly lists the **three core pillars of the CIA Triad** plus the security property guaranteeing a sender cannot later deny signing a transaction?",
    },
    options: [
      { key: "A", markdown: "Confidentiality, Integrity, Availability + Non-Repudiation" },
      { key: "B", markdown: "Compression, Indexing, Allocation + Replication" },
      { key: "C", markdown: "Cryptography, Internet, Access + Notification" },
      { key: "D", markdown: "Compliance, Inspection, Auditing + Virtualization" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "The **CIA Triad** is **Confidentiality** (only authorized parties read), **Integrity** (no unauthorized alteration), and **Availability** (accessible when needed). **Non-Repudiation** (via digital signatures) proves origin so a party cannot deny an action.",
    },
    subjectSlug: "cyber-security",
    topicSlugs: ["cryptography-attacks"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Cyber Security", section: "Security Fundamentals" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which type of malware **self-replicates across networks autonomously without requiring a host program or user click**?",
    },
    options: [
      { key: "A", markdown: "Trojan Horse" },
      { key: "B", markdown: "Worm" },
      { key: "C", markdown: "Adware" },
      { key: "D", markdown: "Keylogger" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A **Worm** is standalone self-replicating malware that spreads across network vulnerabilities without needing to attach to a host file (unlike a classic **Virus**). A **Trojan** disguises itself as legitimate software and does not self-replicate.",
    },
    subjectSlug: "cyber-security",
    topicSlugs: ["cryptography-attacks"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Cyber Security", section: "Malware" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "What happens during a **MAC Flooding (CAM Table Overflow)** attack on an Ethernet Layer-2 switch?",
    },
    options: [
      { key: "A", markdown: "The switch upgrades its firmware automatically" },
      { key: "B", markdown: "The switch's CAM/MAC table fills up, causing it to fail open and broadcast frames out all ports like a hub so the attacker can sniff traffic" },
      { key: "C", markdown: "All IPv4 addresses convert to IPv6" },
      { key: "D", markdown: "BGP peering sessions encrypt with RSA" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Flooding a switch with thousands of spoofed source MACs exhausts its **CAM (Content Addressable Memory)** table, forcing the switch to flood unicast frames out every port (hub-like behavior). Defend with **Switch Port Security**.",
    },
    subjectSlug: "cyber-security",
    topicSlugs: ["cryptography-attacks"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Cyber Security", section: "Layer 2 Attacks" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What is the core guiding motto of **Zero Trust Security Architecture**?",
    },
    options: [
      { key: "A", markdown: "Trust everything inside the corporate LAN; block only external IPs" },
      { key: "B", markdown: "Never trust, always verify (explicitly authenticate and authorize every user, device, and request regardless of network location)" },
      { key: "C", markdown: "Disable encryption internally to maximize throughput" },
      { key: "D", markdown: "Grant admin privileges by default to all new accounts" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Zero Trust** eliminates implicit trust based on network perimeter: every access request must be continuously verified using strong identity, device posture, **Least Privilege**, and micro-segmentation.",
    },
    subjectSlug: "cyber-security",
    topicSlugs: ["cryptography-attacks"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Cyber Security", section: "Security Architecture" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What is the primary function of a **SIEM (Security Information and Event Management)** platform in a SOC?",
    },
    options: [
      { key: "A", markdown: "Compiling C++ applications into Docker containers" },
      { key: "B", markdown: "Aggregating, normalizing, and correlating security logs across servers, firewalls, and endpoints in real time for threat detection and compliance" },
      { key: "C", markdown: "Issuing TLS certificates to public domains" },
      { key: "D", markdown: "Routing BGP autonomous system prefixes" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A **SIEM** (e.g., Splunk, Microsoft Sentinel, QRadar, Wazuh) centralizes logs from across the enterprise to detect correlated attack chains, trigger SOC alerts, and preserve audit trails.",
    },
    subjectSlug: "cyber-security",
    topicSlugs: ["cryptography-attacks"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Cyber Security", section: "SOC & Monitoring" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which international standard specifies the requirements for establishing, implementing, maintaining, and continually improving an **Information Security Management System (ISMS)**?",
    },
    options: [
      { key: "A", markdown: "ISO/IEC 27001" },
      { key: "B", markdown: "IEEE 802.11ax" },
      { key: "C", markdown: "ISO 20022" },
      { key: "D", markdown: "RFC 1918" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**ISO/IEC 27001** is the global standard for an **ISMS**. (By contrast, ISO 20022 is financial messaging, IEEE 802.11ax is Wi-Fi 6, and RFC 1918 defines private IPv4 ranges.)",
    },
    subjectSlug: "cyber-security",
    topicSlugs: ["cryptography-attacks"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Cyber Security", section: "Governance & Standards" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which encryption algorithm is **symmetric** (same secret key for encryption and decryption) and standardized by NIST as the modern replacement for DES?",
    },
    options: [
      { key: "A", markdown: "RSA" },
      { key: "B", markdown: "AES (Advanced Encryption Standard)" },
      { key: "C", markdown: "Diffie-Hellman" },
      { key: "D", markdown: "ECC (Elliptic Curve Cryptography)" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**AES** (128/192/256-bit keys, 128-bit block size) is the gold-standard **symmetric** cipher. **RSA**, **Diffie-Hellman**, and **ECC** are **asymmetric** (public-key) algorithms.",
    },
    subjectSlug: "cyber-security",
    topicSlugs: ["cryptography-attacks"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Cyber Security", section: "Cryptography" },
  },
];
