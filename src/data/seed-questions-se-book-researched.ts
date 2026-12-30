import type { SeedQuestionInput } from "./seed-questions-it-book";

/**
 * Verified Software Engineering & Software Architecture MCQ set
 * (20 extracted & verified + 16 researched high-yield Bangladesh Govt IT exam questions)
 * covering SDLC, Testing, SRS, Maintenance, COCOMO/PERT/CPM, MVC, Architecture Styles,
 * Cohesion/Coupling, SOLID, GoF Design Patterns, Agile/Scrum, Cyclomatic Complexity, and UML.
 */
export const SEED_QUESTIONS_SE_ALL: SeedQuestionInput[] = [
  // ======================== Extracted & Verified (20 Qs) ========================
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown:
        "Testing modified software in the **user's live/actual environment with real data** before final release is referred to as:",
    },
    options: [
      { key: "A", markdown: "Alpha testing" },
      { key: "B", markdown: "**Beta testing**" },
      { key: "C", markdown: "Unit testing" },
      { key: "D", markdown: "White-box testing" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **Alpha Testing:** Performed by internal QA/testers in a controlled developer environment before Beta.\n- **Beta Testing:** Performed by real end-users in an actual production-like environment before final launch.",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [
      { org: "Combined Bank", post: "AP", year: 2020, raw: "Combined Bank AP 2020" },
      { org: "PKB", post: "Programmer", year: 2019, raw: "PKB Programmer 2019" },
    ],
    bookSource: { bookTitle: "", chapter: "Software Engineering", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown:
        "Which integration/build verification testing is run frequently on time-critical software builds to confirm that core critical functionalities work before deeper testing begins?",
    },
    options: [
      { key: "A", markdown: "Unit testing" },
      { key: "B", markdown: "Stress testing" },
      { key: "C", markdown: "Usability testing" },
      { key: "D", markdown: "**Smoke testing**" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "**Smoke Testing** ('build verification testing') acts as a fast pacing check on every new build so broken builds are rejected immediately before full QA runs.",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Combined Bank", post: "AP", year: 2020, raw: "Combined Bank AP 2020" }],
    bookSource: { bookTitle: "", chapter: "Software Engineering", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown:
        "Which **non-functional** software testing checks whether the user interface is intuitive, easy to learn, and user-friendly?",
    },
    options: [
      { key: "A", markdown: "Security Testing" },
      { key: "B", markdown: "Unit Testing" },
      { key: "C", markdown: "Load Testing" },
      { key: "D", markdown: "**Usability Testing**" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "**Usability Testing** evaluates user experience (learnability, navigation clarity, accessibility). **Load Testing** tests expected traffic, while **Stress Testing** pushes beyond normal capacity to find the breaking point.",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "PKB", post: "Programmer", year: 2019, raw: "PKB Programmer 2019" }],
    bookSource: { bookTitle: "", chapter: "Software Engineering", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown:
        "Which type of software testing is performed after bug fixes or new feature additions to ensure **existing working features have NOT been broken**?",
    },
    options: [
      { key: "A", markdown: "Recursive testing" },
      { key: "B", markdown: "**Regression testing**" },
      { key: "C", markdown: "Alpha testing" },
      { key: "D", markdown: "Acceptance testing" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Regression Testing** re-runs existing test suites after every code change to verify that no unintended side effects broke previously working functionality.",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "PKB", post: "Programmer", year: 2019, raw: "PKB Programmer 2019" }],
    bookSource: { bookTitle: "", chapter: "Software Engineering", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What is the difference between **Static Testing** and **Dynamic Testing**?",
    },
    options: [
      { key: "A", markdown: "Static executes code; Dynamic reads documents" },
      { key: "B", markdown: "**Static Testing** finds defects **without executing code** (code reviews, inspections, static analyzers); **Dynamic Testing** finds defects by **executing the running program**" },
      { key: "C", markdown: "Dynamic Testing never uses test cases" },
      { key: "D", markdown: "Static Testing is done only after production deployment" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Static Testing** (walkthroughs, peer reviews, linters) catches bugs early and cheaply before execution; **Dynamic Testing** (unit, integration, system testing) verifies runtime behavior.",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Software Engineering", section: "Software Testing" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which type of software maintenance improves **performance, maintainability, or adds new user enhancements** rather than fixing bugs?",
    },
    options: [
      { key: "A", markdown: "Corrective Maintenance (fixes bugs)" },
      { key: "B", markdown: "Adaptive Maintenance (adapts to new OS/hardware)" },
      { key: "C", markdown: "**Perfective Maintenance**" },
      { key: "D", markdown: "Preventive Maintenance (refactoring against future issues)" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "4 Software Maintenance Types:\n- **Corrective:** Fix reported bugs/defects.\n- **Adaptive:** Keep software working in a new OS/DB/cloud environment.\n- **Perfective:** Enhance features, speed, and usability (accounts for ~50–60% of maintenance effort).\n- **Preventive:** Refactor legacy code to prevent future failures.",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Software Engineering", section: "Maintenance" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What does **SRS** stand for in SDLC, and which **IEEE standard** is classically associated with SRS documentation?",
    },
    options: [
      { key: "A", markdown: "System Runtime Schema — IEEE 802" },
      { key: "B", markdown: "**Software Requirements Specification — IEEE 830** (superseded by ISO/IEC/IEEE 29148)" },
      { key: "C", markdown: "Software Review Sheet — IEEE 754" },
      { key: "D", markdown: "Structured Requirement System — IEEE 488" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "The **SRS (Software Requirements Specification — IEEE 830)** acts as the formal contract between client and developer produced during **Requirement Analysis**. It must be *unambiguous, complete, consistent, and verifiable*.",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Software Engineering", section: "Requirements Engineering" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Which of the following is a **Functional Requirement** (defining *what* the system does), rather than a Non-Functional Requirement?",
    },
    options: [
      { key: "A", markdown: "System response time must be under 2 seconds" },
      { key: "B", markdown: "System uptime availability must reach 99.9%" },
      { key: "C", markdown: "**A user can register an account and submit an exam**" },
      { key: "D", markdown: "Passwords must be hashed with bcrypt" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "- **Functional Requirements:** Specific features/actions the system performs (*User can register, take exams, download PDF*).\n- **Non-Functional Requirements:** Quality attributes (*Performance/latency, 99.9% availability, security, scalability, usability*).",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Software Engineering", section: "Requirements Engineering" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "In Software Project Management, what are the **'Triple Constraints'**, and which model estimates software development **cost & effort**?",
    },
    options: [
      { key: "A", markdown: "CPU, RAM, Storage — OSI Model" },
      { key: "B", markdown: "**Time, Cost, Scope** — **COCOMO** (Constructive Cost Model)" },
      { key: "C", markdown: "Design, Coding, Testing — Waterfall Model" },
      { key: "D", markdown: "Hardware, Security, Network — Spiral Model" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **Triple Constraint (Iron Triangle):** **Time, Cost, and Scope** (governing Quality).\n- **COCOMO** (Barry Boehm) estimates effort in person-months based on KLOC (Organic, Semi-Detached, Embedded).",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Software Engineering", section: "Project Management" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which project management document decomposes a project hierarchically into smaller manageable tasks, and which diagram tracks task schedules & identifies the **longest dependent task sequence (Critical Path)**?",
    },
    options: [
      { key: "A", markdown: "ERD and Pie Chart" },
      { key: "B", markdown: "**WBS (Work Breakdown Structure)**, **Gantt Chart** (schedule timeline), and **CPM / PERT** (Critical Path)" },
      { key: "C", markdown: "DFD and Scatter Plot" },
      { key: "D", markdown: "SRS and Histogram" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **WBS:** Hierarchical task breakdown.\n- **Gantt Chart:** Horizontal bar timeline of tasks.\n- **CPM / PERT:** Network diagrams identifying the **Critical Path** (zero-slack path determining minimum project duration).",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Software Engineering", section: "Project Management" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "In **Top-Down Integration Testing** (starting from the main control module downward), what are its major advantages, and what placeholder components are required?",
    },
    options: [
      { key: "A", markdown: "Uses **Drivers** only; low-level modules never tested" },
      { key: "B", markdown: "**Major control/decision points are tested early** and **no Drivers need to be written** (it uses **Stubs** to simulate unfinished lower modules)" },
      { key: "C", markdown: "Requires neither Stubs nor Drivers" },
      { key: "D", markdown: "Cannot test user interfaces until the very end" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **Top-Down Integration:** Tests high-level control early using **Stubs** (dummy called sub-modules); no Drivers needed.\n- **Bottom-Up Integration:** Tests utility modules first using **Drivers** (dummy calling harnesses); no Stubs needed.",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Software Engineering", section: "Integration Testing" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "In the **MVC** three-part software architectural pattern, what are the three core components?",
    },
    options: [
      { key: "A", markdown: "Machine, View, Controller" },
      { key: "B", markdown: "Model, View, Content" },
      { key: "C", markdown: "**Model** (data & business logic), **View** (UI display), **Controller** (handles user input & coordinates Model/View)" },
      { key: "D", markdown: "Memory, Validator, Compiler" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**MVC (Model–View–Controller)** enforces Separation of Concerns between data/business rules (**Model**), presentation UI (**View**), and request/input routing (**Controller**).",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Software Engineering", section: "Software Architecture" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Which of the following is an SDLC process model rather than a **Software Architectural Style**?",
    },
    options: [
      { key: "A", markdown: "Layered (N-Tier) Architecture" },
      { key: "B", markdown: "Client-Server Architecture" },
      { key: "C", markdown: "**Waterfall Model**" },
      { key: "D", markdown: "Event-Driven Architecture" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**Waterfall** is a sequential **SDLC process model**, whereas Layered, Client-Server, Microservices, Pipe-and-Filter, and Event-Driven are **Software Architectural Styles** defining high-level system structure.",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Software Engineering", section: "Software Architecture" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "In a standard **3-Tier / Layered Architecture**, which layer typically encapsulates core **Business Logic**?",
    },
    options: [
      { key: "A", markdown: "Presentation Layer (UI)" },
      { key: "B", markdown: "**Application / Business Logic Layer (Middle Tier)**" },
      { key: "C", markdown: "Data Access / Database Layer" },
      { key: "D", markdown: "Physical Network Layer" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "3-Tier Architecture separates **Presentation Tier** (Browser/App UI) → **Business Logic Tier** (API/domain rules) → **Data Tier** (MongoDB/PostgreSQL).",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Software Engineering", section: "Software Architecture" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Among the four **Costs of Quality** (Prevention, Appraisal, Internal Failure, External Failure), which is almost always the **MOST expensive**?",
    },
    options: [
      { key: "A", markdown: "Prevention costs (training, reviews)" },
      { key: "B", markdown: "Appraisal costs (testing, audits)" },
      { key: "C", markdown: "Internal failure costs (pre-release rework)" },
      { key: "D", markdown: "**External failure costs** (defects discovered by customers in production — recalls, downtime, emergency patches)" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "Fixing a defect in **production (External Failure)** costs 10×–100× more than catching it during Requirements or Design reviews — which is why early **Formal Technical Reviews (FTRs)** save massive budget.",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Software Engineering", section: "SQA" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "What is the primary focus of **Software Configuration Management (SCM)** and distributed Version Control tools like **Git**?",
    },
    options: [
      { key: "A", markdown: "CPU clock tuning" },
      { key: "B", markdown: "**Tracking, versioning, and controlling software artifacts and changes** systematically across teams" },
      { key: "C", markdown: "Hardware repair" },
      { key: "D", markdown: "Database normalization" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**SCM** (Version Control, Change Control, Baselines, Configuration Audits) ensures every code/config revision is traceable, reversible, and conflict-free.",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Software Engineering", section: "SCM" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "What is the primary objective of a **Formal Technical Review (FTR)** in Software Quality Assurance (SQA)?",
    },
    options: [
      { key: "A", markdown: "To blame or evaluate individual programmer salary performance" },
      { key: "B", markdown: "**To uncover errors and defects in software work products early** before moving to the next phase" },
      { key: "C", markdown: "To replace all automated unit testing" },
      { key: "D", markdown: "To write marketing documentation" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "An FTR reviews the **product, not the producer** — focusing strictly on uncovering defects and verifying requirements/standards conformance, documented in a Review Summary Report (*what was reviewed, who reviewed it, what were the findings*).",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Software Engineering", section: "SQA" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Which software quality management standard series published by ISO specifically certifies an organization's **Quality Management System (QMS)** processes?",
    },
    options: [
      { key: "A", markdown: "ISO 27001 (Information Security)" },
      { key: "B", markdown: "**ISO 9000 / ISO 9001** (with ISO 9000-3 guiding software)" },
      { key: "C", markdown: "ISO/OSI 7498" },
      { key: "D", markdown: "IEEE 802.11" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**ISO 9001** defines Quality Management System (QMS) standards for design, development, production, and servicing (while **CMMI** measures software process maturity across Levels 1–5: Initial → Managed → Defined → Quantitatively Managed → Optimizing).",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Software Engineering", section: "Quality Standards" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Which three essential elements define every **Software Design Pattern**?",
    },
    options: [
      { key: "A", markdown: "CPU, Memory, Bus" },
      { key: "B", markdown: "**Context**, **Problem**, and **Solution** (plus Pattern Name & Consequences)" },
      { key: "C", markdown: "HTML, CSS, JavaScript" },
      { key: "D", markdown: "Alpha, Beta, Gamma" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A Design Pattern documents a reusable blueprint using: **Context** (where it applies), **Problem** (recurring design challenge), and **Solution** (proven structural/behavioral arrangement).",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Software Engineering", section: "Design Patterns" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Software that acts as a communication and integration bridge between distributed applications and the underlying OS/databases (e.g., message brokers, API gateways) is called:",
    },
    options: [
      { key: "A", markdown: "Firmware" },
      { key: "B", markdown: "**Middleware**" },
      { key: "C", markdown: "Assembler" },
      { key: "D", markdown: "BIOS" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Middleware** provides common glue services (messaging, authentication, API routing, transaction management) between applications and OS/network layers.",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Software Engineering", section: "Software Systems" },
  },

  // ======================== Researched High-Yield (16 Qs) ========================
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "What is the **ideal goal** of modular software design regarding **Cohesion** (intra-module relatedness) and **Coupling** (inter-module dependency)?",
    },
    options: [
      { key: "A", markdown: "Low Cohesion and High Coupling" },
      { key: "B", markdown: "**High Cohesion** (best: **Functional Cohesion**) and **Low Coupling** (best: **Data Coupling**)" },
      { key: "C", markdown: "High Cohesion and High Coupling" },
      { key: "D", markdown: "Coincidental Cohesion and Content Coupling" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **Cohesion (Best → Worst):** **Functional** > Sequential > Communicational > Procedural > Temporal > Logical > **Coincidental**.\n- **Coupling (Best/Loosest → Worst/Tightest):** **Data** > Stamp > Control > External > Common > **Content**.",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "Power AE / Bank AP", raw: "SE Classic #1" }],
    bookSource: { bookTitle: "", chapter: "Software Engineering", section: "Modular Design" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In White-Box Path Testing, a Control Flow Graph (CFG) has **$E = 11$ edges**, **$N = 9$ nodes**, and 1 connected component. What is its **McCabe Cyclomatic Complexity $V(G)$**?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "`2`" },
      { key: "B", markdown: "`3`" },
      { key: "C", markdown: "**`4`**" },
      { key: "D", markdown: "`5`" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "McCabe's Cyclomatic Complexity gives the number of linearly independent paths (minimum basis path test cases):\n$$V(G) = E - N + 2P = 11 - 9 + 2(1) = \\mathbf{4}$$\n(Equivalently: $V(G) = \\text{Predicate Nodes} + 1 = \\text{Bounded Regions} + 1$.)",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT)", raw: "BUET / GATE SE Math" }],
    bookSource: { bookTitle: "", chapter: "Software Engineering", section: "White-Box Testing" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "In **SOLID** Object-Oriented Design principles, what does the **Open/Closed Principle (OCP)** state?",
    },
    options: [
      { key: "A", markdown: "All classes must be open-source" },
      { key: "B", markdown: "Software entities should be **open for extension, but closed for modification**" },
      { key: "C", markdown: "Every class must have at most one open database connection" },
      { key: "D", markdown: "High-level modules must depend directly on low-level concrete classes" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**SOLID:** **S**ingle Responsibility, **O**pen/Closed (*extend via interfaces/polymorphism without editing working code*), **L**iskov Substitution, **I**nterface Segregation, **D**ependency Inversion.",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "AP / Senior Officer (IT)", raw: "Modern SE High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Software Engineering", section: "SOLID Principles" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Among the Gang of Four (GoF) Design Patterns, which category do **Singleton & Factory**, **Adapter & Decorator**, and **Observer & Strategy** belong to respectively?",
    },
    options: [
      { key: "A", markdown: "Structural, Behavioral, Creational" },
      { key: "B", markdown: "**Creational** (Singleton/Factory), **Structural** (Adapter/Decorator), **Behavioral** (Observer/Strategy)" },
      { key: "C", markdown: "Behavioral, Creational, Structural" },
      { key: "D", markdown: "All six are Creational patterns" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **Creational:** Singleton, Factory Method, Abstract Factory, Builder, Prototype.\n- **Structural:** Adapter, Decorator, Facade, Proxy, Composite.\n- **Behavioral:** Observer, Strategy, Command, Iterator, State, Template Method.",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "Bank IT", post: "Assistant Programmer", raw: "Design Patterns High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Software Engineering", section: "Design Patterns" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "Which SDLC model explicitly makes **Risk Analysis** a dedicated quadrant of every iterative loop (best suited for large, high-risk, evolving projects)?",
    },
    options: [
      { key: "A", markdown: "Classic Waterfall Model" },
      { key: "B", markdown: "**Spiral Model** (Barry Boehm)" },
      { key: "C", markdown: "Big-Bang Model" },
      { key: "D", markdown: "Code-and-Fix Model" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Boehm's **Spiral Model** combines iterative prototyping with systematic **Risk Analysis** in every spiral cycle (4 quadrants: Objectives → **Risk Analysis** → Engineering/Testing → Planning next iteration).",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "Assistant Programmer", raw: "BPSC / Bank SDLC Classic" }],
    bookSource: { bookTitle: "", chapter: "Software Engineering", section: "SDLC Models" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What is the classic distinction between **Verification** and **Validation** in Software Quality Assurance?",
    },
    options: [
      { key: "A", markdown: "Verification asks 'Are we building the right product?'; Validation asks 'Are we building the product right?'" },
      { key: "B", markdown: "**Verification** = *'Are we building the product right?'* (static reviews against specs); **Validation** = *'Are we building the right product?'* (dynamic testing against actual user needs)" },
      { key: "C", markdown: "Both mean compiling without syntax errors" },
      { key: "D", markdown: "Validation occurs before writing any code" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Barry Boehm's famous rule: **Verification** checks conformance to design specs (*static*), while **Validation** confirms the delivered software satisfies real customer needs (*dynamic*).",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "Officer / AP (IT)", raw: "SQA Classic" }],
    bookSource: { bookTitle: "", chapter: "Software Engineering", section: "Verification & Validation" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "In **Scrum (Agile)**, who is responsible for prioritizing the **Product Backlog** to maximize business value, and who facilitates the Scrum process by removing team impediments?",
    },
    options: [
      { key: "A", markdown: "Scrum Master prioritizes backlog; QA Lead removes impediments" },
      { key: "B", markdown: "**Product Owner** owns/prioritizes the Product Backlog; **Scrum Master** coaches the team and removes impediments" },
      { key: "C", markdown: "Database Admin owns both roles" },
      { key: "D", markdown: "Scrum has no defined roles" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Scrum defines 3 accountabilities (**Product Owner, Scrum Master, Developers**) working in fixed-length **Sprints** (1–4 weeks) with Daily Scrums, Sprint Reviews, and Sprint Retrospectives.",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "AP / Modern SE", raw: "Agile & Scrum High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Software Engineering", section: "Agile & Scrum" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "In **UML (Unified Modeling Language)**, which diagram shows **time-ordered message exchanges between objects** (Behavioral), and which diagram models **classes, attributes, methods & relationships** (Structural)?",
    },
    options: [
      { key: "A", markdown: "Deployment Diagram and State Diagram" },
      { key: "B", markdown: "**Sequence Diagram** (Behavioral) and **Class Diagram** (Structural)" },
      { key: "C", markdown: "Use Case Diagram and Component Diagram" },
      { key: "D", markdown: "Activity Diagram and Package Diagram" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **UML Structural:** Class, Object, Component, Deployment, Package.\n- **UML Behavioral:** Use Case, **Sequence** (lifelines & chronological messages), Activity, State Machine.",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "AP / BPSC", raw: "UML Classic" }],
    bookSource: { bookTitle: "", chapter: "Software Engineering", section: "UML Modeling" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "If an input field accepts valid exam ages from **`18` to `30`** inclusive, which set of test values specifically applies **Boundary Value Analysis (BVA)**?",
    },
    options: [
      { key: "A", markdown: "`{20, 24, 28}`" },
      { key: "B", markdown: "**`{17, 18, 19, 29, 30, 31}`** (testing right at, just below, and just above each boundary)" },
      { key: "C", markdown: "`{0, 100}` only" },
      { key: "D", markdown: "`{24}` only" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Off-by-one bugs (`<` vs `<=`) cluster at range edges. **Boundary Value Analysis (BVA)** — a **Black-Box** technique paired with **Equivalence Partitioning** — tests `min-1, min, min+1, max-1, max, max+1`.",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "AE / AP", raw: "Black-Box Testing Classic" }],
    bookSource: { bookTitle: "", chapter: "Software Engineering", section: "Black-Box Testing" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What is the key difference between **Horizontal Scaling (Scaling Out)** and **Vertical Scaling (Scaling Up)** in System Architecture?",
    },
    options: [
      { key: "A", markdown: "Horizontal adds RAM to one server; Vertical adds more servers" },
      { key: "B", markdown: "**Vertical Scaling** upgrades CPU/RAM on a **single server**; **Horizontal Scaling** adds **more server machines behind a Load Balancer** (higher fault tolerance & elastic scale)" },
      { key: "C", markdown: "Horizontal scaling cannot use Load Balancers" },
      { key: "D", markdown: "Vertical scaling has zero hardware upper limit" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Vertical Scaling** hits single-machine hardware limits and creates a single point of failure; **Horizontal Scaling** distributes traffic across multiple stateless nodes behind a Load Balancer.",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "AP / System Design", raw: "System Architecture High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Software Engineering", section: "System Design" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "In **Microservices Architecture** compared to a **Monolithic Architecture**, which statement is **TRUE**?",
    },
    options: [
      { key: "A", markdown: "All microservices must share one single monolithic database schema and deploy together" },
      { key: "B", markdown: "Microservices decompose an app into **independently deployable, loosely coupled services** communicating over APIs/events, at the cost of higher distributed-systems complexity" },
      { key: "C", markdown: "Microservices eliminate all network latency" },
      { key: "D", markdown: "Monoliths cannot be scaled vertically" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Microservices** enable independent scaling, tech-stack flexibility, and fault isolation per bounded context, while introducing distributed tracing, network latency, and eventual consistency trade-offs.",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "AP / SO (IT)", raw: "Modern Architecture" }],
    bookSource: { bookTitle: "", chapter: "Software Engineering", section: "Software Architecture" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "In modern DevOps, what does **CI/CD** stand for?",
    },
    options: [
      { key: "A", markdown: "Code Inspection / Code Debugging" },
      { key: "B", markdown: "**Continuous Integration / Continuous Delivery (or Deployment)**" },
      { key: "C", markdown: "Central Interface / Cloud Database" },
      { key: "D", markdown: "Compiled Image / Container Daemon" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**CI** automatically builds and runs unit/integration tests on every commit/PR; **CD** automates staging and reliable production releases.",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "AP / DevOps", raw: "DevOps High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Software Engineering", section: "DevOps & CI/CD" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "In **UML Class Diagrams**, what is the difference between **Aggregation** (hollow diamond `◇`) and **Composition** (filled diamond `◆`)?",
    },
    options: [
      { key: "A", markdown: "Aggregation has strict lifetime ownership; Composition does not" },
      { key: "B", markdown: "**Aggregation** is a weak *'has-a'* relationship where the child can exist independently of the parent; **Composition** is a strong ownership *'part-of'* relationship where destroying the parent also destroys its parts" },
      { key: "C", markdown: "Both represent class inheritance (`extends`)" },
      { key: "D", markdown: "Composition is used only in procedural C" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **Aggregation (`◇`):** `Department ◇— Teacher` (deleting the department does not destroy the teacher).\n- **Composition (`◆`):** `House ◆— Room` (destroying the house destroys its rooms).",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "Bank IT", post: "AP / OOP Design", raw: "UML Relationships" }],
    bookSource: { bookTitle: "", chapter: "Software Engineering", section: "UML Modeling" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "In the **V-Model** of SDLC, every development phase on the left side maps directly to a corresponding **testing phase** on the right. What maps directly to **Requirements Analysis** and **Low-Level Design (Unit Design)**?",
    },
    options: [
      { key: "A", markdown: "Unit Testing and Acceptance Testing" },
      { key: "B", markdown: "**Acceptance Testing** (maps to Requirements) and **Unit Testing** (maps to Low-Level Design)" },
      { key: "C", markdown: "Smoke Testing and Load Testing" },
      { key: "D", markdown: "Regression Testing and Alpha Testing" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**V-Model pairs:** Requirements ↔ **Acceptance Testing** | System Design ↔ **System Testing** | Architectural (HLD) ↔ **Integration Testing** | Module/LLD ↔ **Unit Testing**.",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "Officer / AP", raw: "SDLC V-Model" }],
    bookSource: { bookTitle: "", chapter: "Software Engineering", section: "SDLC Models" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "In **Data Flow Diagrams (DFD)**, what four graphical elements are used, and what is a **Level-0 DFD** called?",
    },
    options: [
      { key: "A", markdown: "Classes, Objects, Lifelines, Packages — Class Diagram" },
      { key: "B", markdown: "**External Entity, Process, Data Store, and Data Flow** — Level-0 DFD is called the **Context Diagram**" },
      { key: "C", markdown: "Tables, Primary Keys, Foreign Keys, Joins — Schema Diagram" },
      { key: "D", markdown: "Nodes, Edges, Routers, Switches — Topology Diagram" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A **Context Diagram (Level-0 DFD)** shows the entire software system as a **single process bubble** interacting with all external entities via data flows (no data stores yet).",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "AP / BPSC", raw: "System Analysis Classic" }],
    bookSource: { bookTitle: "", chapter: "Software Engineering", section: "System Analysis" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Which White-Box test coverage criterion is **strictly stronger** than Statement Coverage because it ensures every `if`/`else` true AND false outcome executes at least once?",
    },
    options: [
      { key: "A", markdown: "Random Testing" },
      { key: "B", markdown: "**Branch (Decision) Coverage**" },
      { key: "C", markdown: "Alpha Testing" },
      { key: "D", markdown: "Equivalence Partitioning" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Coverage strength hierarchy: **Path Coverage > Condition/MC-DC Coverage > Branch (Decision) Coverage > Statement Coverage**. 100% Branch Coverage always guarantees 100% Statement Coverage, but not vice versa.",
    },
    subjectSlug: "software-engineering",
    topicSlugs: ["sdlc-testing"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT)", raw: "White-Box Coverage" }],
    bookSource: { bookTitle: "", chapter: "Software Engineering", section: "White-Box Testing" },
  },
];
