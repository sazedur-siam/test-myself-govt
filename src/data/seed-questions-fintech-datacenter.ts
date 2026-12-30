import type { SeedQuestionInput } from "./seed-questions-it-book";

/**
 * FinTech, Bangladesh Payment Systems, International Payments & CBDC (24 verified & researched MCQs)
 * High-priority syllabus for Bangladesh Bank AD (ICT), Combined Bank SO/Officer/IT, and Grade 9–11 Banking/General exams.
 */
export const SEED_QUESTIONS_FINTECH_CBDC_ALL: SeedQuestionInput[] = [
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "In Bangladesh's national payment infrastructure, what is the key difference between **BD-RTGS** and **BEFTN**?",
    },
    options: [
      { key: "A", markdown: "BD-RTGS settles individual high-value transactions in real time on a gross basis; BEFTN processes credit and debit transfers in scheduled batches" },
      { key: "B", markdown: "BD-RTGS handles only paper cheques; BEFTN handles only ATM cash withdrawals" },
      { key: "C", markdown: "BEFTN settles instantly 24/7; BD-RTGS settles once a month" },
      { key: "D", markdown: "Both are private cryptocurrency exchanges" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**BD-RTGS (Bangladesh Real-Time Gross Settlement)** settles each transaction **individually in real time** (typically high-value/urgent interbank transfers). **BEFTN (Bangladesh Electronic Funds Transfer Network)** settles bulk electronic credit/debit instructions (e.g., salaries, dividends) in **batches**.",
    },
    subjectSlug: "banking-finance",
    topicSlugs: ["central-banking"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "easy",
    examTags: [
      { org: "Bangladesh Bank", post: "AD (ICT)", year: 2026, raw: "Bangladesh Bank AD (ICT) Syllabus" },
    ],
    bookSource: { bookTitle: "", chapter: "FinTech & Payment Systems", section: "Bangladesh Payment Systems" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which Bangladesh Bank payment platform serves as the national **interbank electronic switch** enabling interoperability across **ATMs, POS terminals, and Internet Banking Fund Transfers (IBFT)**?",
    },
    options: [
      { key: "A", markdown: "BACPS" },
      { key: "B", markdown: "NPSB (National Payment Switch Bangladesh)" },
      { key: "C", markdown: "BEFTN" },
      { key: "D", markdown: "CIB" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**NPSB (National Payment Switch Bangladesh)** connects commercial banks for interoperable **ATM, POS, and IBFT** transactions. **BACPS** handles electronic cheque-image clearing under **BACH**.",
    },
    subjectSlug: "banking-finance",
    topicSlugs: ["central-banking"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "easy",
    examTags: [
      { org: "Bangladesh Bank", post: "AD (ICT)", year: 2026, raw: "Bangladesh Bank AD (ICT) Syllabus" },
    ],
    bookSource: { bookTitle: "", chapter: "FinTech & Payment Systems", section: "Bangladesh Payment Systems" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Under the **BACH (Bangladesh Automated Clearing House)** umbrella, what is the specific role of **BACPS**?",
    },
    options: [
      { key: "A", markdown: "Cross-border SWIFT wire messaging" },
      { key: "B", markdown: "Automated electronic cheque-image clearing and settlement (Bangladesh Automated Cheque Processing System)" },
      { key: "C", markdown: "Issuing credit cards to retail consumers" },
      { key: "D", markdown: "Managing mobile SIM biometric registration" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**BACH** is Bangladesh's automated clearing house umbrella operated by Bangladesh Bank, encompassing **BACPS** (cheque imaging/clearing) and **BEFTN** (electronic batch funds transfer).",
    },
    subjectSlug: "banking-finance",
    topicSlugs: ["central-banking"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "FinTech & Payment Systems", section: "Bangladesh Payment Systems" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What is **Bangla QR**, and when was the national EMVCo-compliant interoperable QR standard originally launched by Bangladesh Bank?",
    },
    options: [
      { key: "A", markdown: "A national QR payment standard ('One Country, One QR') launched on 6 January 2021" },
      { key: "B", markdown: "A passport barcode standard launched in 2010" },
      { key: "C", markdown: "A stock-market ticker system launched in 2015" },
      { key: "D", markdown: "An international shipping manifest standard launched in 2018" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**Bangla QR** ('One Country, One QR') was launched by Bangladesh Bank on **6 January 2021** to unify merchant QR payments across banks, MFS, and PSPs, advancing toward full interoperability (**1 Nov 2025**) and immediate merchant settlement (**1 Oct 2026**).",
    },
    subjectSlug: "banking-finance",
    topicSlugs: ["central-banking"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "medium",
    examTags: [
      { org: "Bangladesh Bank", post: "AD (ICT)", year: 2026, raw: "Bangladesh Bank AD (ICT) Syllabus" },
    ],
    bookSource: { bookTitle: "", chapter: "FinTech & Payment Systems", section: "Bangladesh Payment Systems" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What is **IIPS (Instant Interoperable Payment System)** being developed under Bangladesh Bank's next-generation roadmap (in partnership with the Gates Foundation)?",
    },
    options: [
      { key: "A", markdown: "A next-generation instant interoperable payment rail connecting banks, MFS, and PSPs seamlessly (targeted for June 2027)" },
      { key: "B", markdown: "An offline paper-voucher postal service" },
      { key: "C", markdown: "A customs tariff calculator for maritime ports" },
      { key: "D", markdown: "A private equity fund for telecom towers" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**IIPS (Instant Interoperable Payment System)** is Bangladesh Bank's upcoming instant, low-cost, open-loop payment infrastructure (backed by an MoU with the Gates Foundation, targeting **June 2027**) to unify real-time transfers across banks, MFS, and PSPs.",
    },
    subjectSlug: "banking-finance",
    topicSlugs: ["central-banking"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "medium",
    examTags: [
      { org: "Bangladesh Bank", post: "AD (ICT)", year: 2026, raw: "Bangladesh Bank AD (ICT) Syllabus" },
    ],
    bookSource: { bookTitle: "", chapter: "FinTech & Payment Systems", section: "Bangladesh Payment Systems" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What does **IDTP** stand for in the context of Bangladesh's digital financial interoperability initiatives?",
    },
    options: [
      { key: "A", markdown: "International Data Transfer Protocol" },
      { key: "B", markdown: "Interoperable Digital Transaction Platform" },
      { key: "C", markdown: "Integrated Debit Terminal Processor" },
      { key: "D", markdown: "Instant Deposit Treasury Portal" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**IDTP (Interoperable Digital Transaction Platform)** — branded **Binimoy** — was introduced to bridge banks, Mobile Financial Services (MFS), and Payment Service Providers (PSPs) for cross-platform digital transactions.",
    },
    subjectSlug: "banking-finance",
    topicSlugs: ["central-banking"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "FinTech & Payment Systems", section: "Bangladesh Payment Systems" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which statement about **SWIFT (Society for Worldwide Interbank Financial Telecommunication)** is **technically accurate**?",
    },
    options: [
      { key: "A", markdown: "SWIFT directly holds bank accounts and physically transfers cash between countries" },
      { key: "B", markdown: "SWIFT is a secure global financial messaging network that transmits standardized payment instructions; actual fund settlement occurs via correspondent/nostro-vostro accounts" },
      { key: "C", markdown: "SWIFT is a decentralized Bitcoin blockchain" },
      { key: "D", markdown: "SWIFT operates exclusively inside the European Union" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Exam Trap:** **SWIFT does NOT move or hold funds itself**—it securely transmits standardized payment messages (transitioning from MT formats to **ISO 20022** MX XML) while actual settlement occurs across correspondent banking accounts.",
    },
    subjectSlug: "banking-finance",
    topicSlugs: ["central-banking"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "medium",
    examTags: [
      { org: "Bangladesh Bank", post: "AD (ICT)", year: 2026, raw: "Bangladesh Bank AD (ICT) Syllabus" },
    ],
    bookSource: { bookTitle: "", chapter: "FinTech & Payment Systems", section: "International Payments" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What is **ISO 20022** in modern banking and cross-border payment architecture?",
    },
    options: [
      { key: "A", markdown: "A structured, data-rich global financial messaging standard (XML/JSON-based) replacing legacy fixed-field MT messages across SWIFT and RTGS systems" },
      { key: "B", markdown: "A wireless encryption standard for ATM routers" },
      { key: "C", markdown: "An international standard for physical banknote paper thickness" },
      { key: "D", markdown: "A database SQL dialect used only by retail stores" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**ISO 20022** is the modern universal financial messaging standard using rich structured XML/JSON schemas, improving cross-border automation, AML/sanctions screening, and interoperability across **SWIFT, BD-RTGS, SEPA, and Fedwire**.",
    },
    subjectSlug: "banking-finance",
    topicSlugs: ["central-banking"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "medium",
    examTags: [
      { org: "Bangladesh Bank", post: "AD (ICT)", year: 2026, raw: "Bangladesh Bank AD (ICT) Syllabus" },
    ],
    bookSource: { bookTitle: "", chapter: "FinTech & Payment Systems", section: "International Payments" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which pair accurately matches two globally celebrated **real-time retail instant payment systems** with their countries?",
    },
    options: [
      { key: "A", markdown: "UPI → India; PIX → Brazil" },
      { key: "B", markdown: "SEPA → Japan; Fedwire → Australia" },
      { key: "C", markdown: "PIX → Germany; UPI → Canada" },
      { key: "D", markdown: "TARGET2 → Brazil; CHIPS → India" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "- **UPI / IMPS**: India\n- **PIX**: Brazil (Central Bank of Brazil)\n- **Fedwire / CHIPS**: United States\n- **SEPA / TARGET2**: Eurozone / Europe",
    },
    subjectSlug: "banking-finance",
    topicSlugs: ["central-banking"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "FinTech & Payment Systems", section: "International Payments" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What is a **CBDC (Central Bank Digital Currency)**, and whose balance-sheet liability does it represent?",
    },
    options: [
      { key: "A", markdown: "A private commercial bank token backed by gold; commercial bank liability" },
      { key: "B", markdown: "A digital form of a nation's sovereign fiat currency issued by and representing a direct liability of the Central Bank" },
      { key: "C", markdown: "A decentralized proof-of-work cryptocurrency with no issuer liability" },
      { key: "D", markdown: "A prepaid telecom voucher regulated by mobile operators" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A **CBDC** is sovereign digital legal tender issued directly by a country's **Central Bank** and recorded as a **direct Central Bank liability** (just like physical banknotes, unlike commercial bank deposits or private cryptocurrencies).",
    },
    subjectSlug: "banking-finance",
    topicSlugs: ["central-banking"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "easy",
    examTags: [
      { org: "Bangladesh Bank", post: "AD (ICT)", year: 2026, raw: "Bangladesh Bank AD (ICT) Syllabus" },
    ],
    bookSource: { bookTitle: "", chapter: "CBDC & Digital Finance", section: "CBDC Fundamentals" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "How do **Retail CBDC** and **Wholesale CBDC** differ in target users and purpose?",
    },
    options: [
      { key: "A", markdown: "Retail CBDC is for everyday public/consumer payments; Wholesale CBDC is restricted to banks and financial institutions for interbank and cross-border settlement" },
      { key: "B", markdown: "Wholesale CBDC is for grocery stores; Retail CBDC is only for central banks" },
      { key: "C", markdown: "Retail CBDC is offline-only; Wholesale CBDC cannot settle securities" },
      { key: "D", markdown: "There is no functional difference between the two" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**Retail CBDC** acts as digital cash for households and merchants (financial inclusion, P2P/retail payments). **Wholesale CBDC** is used by commercial banks and clearing institutions for high-value interbank, securities (DvP), and cross-border settlement.",
    },
    subjectSlug: "banking-finance",
    topicSlugs: ["central-banking"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "easy",
    examTags: [
      { org: "Bangladesh Bank", post: "AD (ICT)", year: 2026, raw: "Bangladesh Bank AD (ICT) Syllabus" },
    ],
    bookSource: { bookTitle: "", chapter: "CBDC & Digital Finance", section: "CBDC Models" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which statement correctly compares **CBDC**, **Cryptocurrency** (e.g., Bitcoin), and **Stablecoin** (e.g., USDT/USDC)?",
    },
    options: [
      { key: "A", markdown: "All three are issued by central banks and backed by sovereign law" },
      { key: "B", markdown: "CBDC is sovereign central-bank money; Cryptocurrency is decentralized with market-driven volatile value; Stablecoins are privately issued tokens pegged to fiat or reserve assets" },
      { key: "C", markdown: "A CBDC must strictly run on a public permissionless blockchain" },
      { key: "D", markdown: "Stablecoins are always legal tender issued by the IMF" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Key Exam Trap:** A CBDC does **NOT** strictly require blockchain (it can use centralized ledgers or permissioned DLT). Cryptocurrencies are decentralized and unbacked; **Stablecoins** (USDT/USDC) are privately issued and pegged to fiat reserves; **CBDC** is sovereign legal tender.",
    },
    subjectSlug: "banking-finance",
    topicSlugs: ["central-banking"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "medium",
    examTags: [
      { org: "Bangladesh Bank", post: "AD (ICT)", year: 2026, raw: "Bangladesh Bank AD (ICT) Syllabus" },
    ],
    bookSource: { bookTitle: "", chapter: "CBDC & Digital Finance", section: "CBDC vs Crypto" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which country launched the world's first nationwide retail CBDC called **Sand Dollar**, and which countries run **e-CNY**, **e₹**, and **eNaira**?",
    },
    options: [
      { key: "A", markdown: "Sand Dollar → Bahamas; e-CNY → China; e₹ → India; eNaira → Nigeria" },
      { key: "B", markdown: "Sand Dollar → Jamaica; e-CNY → Japan; e₹ → Russia; eNaira → Kenya" },
      { key: "C", markdown: "Sand Dollar → Sweden; e-CNY → South Korea; e₹ → Nepal; eNaira → Egypt" },
      { key: "D", markdown: "Sand Dollar → UAE; e-CNY → Singapore; e₹ → Indonesia; eNaira → Ghana" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Notable global CBDC projects: **Sand Dollar** (Bahamas), **JAM-DEX** (Jamaica), **DCash** (Eastern Caribbean), **eNaira** (Nigeria), **e-CNY** (China), **Digital Rupee / e₹** (India), **e-Krona** (Sweden pilot). **Bangladesh Bank** is currently in the **research/feasibility** stage (not yet launched).",
    },
    subjectSlug: "banking-finance",
    topicSlugs: ["central-banking"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "medium",
    examTags: [
      { org: "Bangladesh Bank", post: "AD (ICT)", year: 2026, raw: "Bangladesh Bank AD (ICT) Syllabus" },
    ],
    bookSource: { bookTitle: "", chapter: "CBDC & Digital Finance", section: "Global CBDC Projects" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "In **AML/CFT (Anti-Money Laundering / Combating the Financing of Terrorism)** compliance reported to BFIU, what is the difference between **STR** and **CTR**?",
    },
    options: [
      { key: "A", markdown: "STR reports a transaction suspected of money laundering or illegal origin regardless of amount; CTR reports cash transactions exceeding a statutory threshold" },
      { key: "B", markdown: "CTR is for cyberattacks; STR is for ATM maintenance" },
      { key: "C", markdown: "STR is filed only once per year; CTR is filed only for foreign tourists" },
      { key: "D", markdown: "Both terms refer to bank capital adequacy ratios" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "- **STR (Suspicious Transaction Report)**: filed whenever a transaction raises reasonable suspicion of ML/TF, **no matter how small the amount**.\n- **CTR (Cash Transaction Report)**: automatically filed for cash deposits/withdrawals at or above the regulatory threshold.",
    },
    subjectSlug: "banking-finance",
    topicSlugs: ["central-banking"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "FinTech & Compliance", section: "AML / CFT" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "In financial technology regulation, how do **RegTech** and **SupTech** differ?",
    },
    options: [
      { key: "A", markdown: "RegTech is used by financial institutions to automate regulatory compliance; SupTech is used by regulators/central banks to supervise financial institutions" },
      { key: "B", markdown: "RegTech is used only by central banks; SupTech is used only by retail borrowers" },
      { key: "C", markdown: "RegTech replaces credit cards; SupTech replaces ATM machines" },
      { key: "D", markdown: "Both are programming languages for banking core ledgers" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**RegTech (Regulatory Technology)** helps *regulated banks/fintechs* streamline KYC, AML, and reporting. **SupTech (Supervisory Technology)** helps *supervisory authorities* (like Bangladesh Bank) perform real-time data analytics, risk monitoring, and oversight.",
    },
    subjectSlug: "banking-finance",
    topicSlugs: ["central-banking"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "FinTech & Compliance", section: "RegTech & SupTech" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What is **Open Banking**?",
    },
    options: [
      { key: "A", markdown: "Keeping physical bank branches unlocked 24 hours a day" },
      { key: "B", markdown: "A framework allowing customers to securely share their banking data and initiate payments with licensed third-party providers via standardized APIs with explicit consent" },
      { key: "C", markdown: "Publishing all customer balances publicly on the Internet" },
      { key: "D", markdown: "Operating a bank without a central bank license" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Open Banking** uses secure, consent-driven **APIs** (often OAuth 2.0 + FAPI) so customers can authorize licensed fintechs to aggregate account data or initiate payments directly from their bank accounts.",
    },
    subjectSlug: "banking-finance",
    topicSlugs: ["central-banking"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "FinTech & Compliance", section: "Modern FinTech" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Under Bangladesh Bank's payment regulations, how does a **PSP (Payment Service Provider)** differ from a **PSO (Payment System Operator)**?",
    },
    options: [
      { key: "A", markdown: "A PSP provides customer-facing e-wallets/payment accounts (e.g., iPay/TallyPay); a PSO operates the settlement/gateway infrastructure connecting merchants, banks, and networks (e.g., SSLCommerz)" },
      { key: "B", markdown: "A PSP prints banknotes; a PSO mints coins" },
      { key: "C", markdown: "A PSO is strictly a foreign bank; a PSP is strictly an insurance firm" },
      { key: "D", markdown: "There is no regulatory distinction between PSP and PSO" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "A **PSP** (Payment Service Provider) directly offers digital wallets/payment accounts to end users, whereas a **PSO** (Payment System Operator) runs the payment gateway, clearing switch, or aggregation rails between merchants, acquirers, and issuers.",
    },
    subjectSlug: "banking-finance",
    topicSlugs: ["central-banking"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "FinTech & Payment Systems", section: "Payment Entities" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What does the smart-card payment standard **EMV** stand for?",
    },
    options: [
      { key: "A", markdown: "Electronic Money Verification" },
      { key: "B", markdown: "Europay, Mastercard, and Visa" },
      { key: "C", markdown: "Encrypted Merchant Vault" },
      { key: "D", markdown: "Enterprise Monetary Vector" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**EMV** originally stood for **Europay, Mastercard, and Visa**—the global technical standard for chip-based payment cards, contactless NFC payments, and standardized QR specifications (like EMVCo QR used by Bangla QR).",
    },
    subjectSlug: "banking-finance",
    topicSlugs: ["central-banking"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "FinTech & Payment Systems", section: "Card Standards" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What is **e-KYC (Electronic Know Your Customer)** in Bangladesh's banking and MFS ecosystem?",
    },
    options: [
      { key: "A", markdown: "Paper-based manual passport photocopying at bank branches" },
      { key: "B", markdown: "Paperless digital identity verification of customers against the National ID (NID) database using biometric/facial authentication" },
      { key: "C", markdown: "An automated loan recovery auction system" },
      { key: "D", markdown: "A stock-exchange algorithmic trading bot" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**e-KYC** (guided by BFIU's 2020 Guidelines in Bangladesh) enables instant, paperless onboarding by verifying customer **NID** data and live biometric/photo match directly with the Election Commission's NID database.",
    },
    subjectSlug: "banking-finance",
    topicSlugs: ["central-banking"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "FinTech & Compliance", section: "KYC & CDD" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which term describes **digital-only banks** that operate completely online via mobile/web apps without physical brick-and-mortar branch networks?",
    },
    options: [
      { key: "A", markdown: "Neobanks (Digital Banks)" },
      { key: "B", markdown: "Land Mortgage Banks" },
      { key: "C", markdown: "Bullion Vaults" },
      { key: "D", markdown: "Cooperative Credit Unions" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**Neobanks / Digital Banks** operate purely through digital channels with cloud-native cores, low overhead, and API-driven services—without traditional branch networks.",
    },
    subjectSlug: "banking-finance",
    topicSlugs: ["central-banking"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "FinTech & Compliance", section: "Modern FinTech" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What is **Embedded Finance**?",
    },
    options: [
      { key: "A", markdown: "Integrating financial services (payments, lending, BNPL, insurance) seamlessly inside non-financial apps like ride-hailing or e-commerce platforms" },
      { key: "B", markdown: "Storing physical gold coins inside bank vaults" },
      { key: "C", markdown: "Embedding SQL queries inside COBOL mainframes" },
      { key: "D", markdown: "Printing QR codes on paper cheques" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**Embedded Finance** weaves banking/payment/lending features directly into everyday non-financial platforms (e.g., in-app wallets, instant checkout BNPL, or micro-insurance on ride-sharing apps).",
    },
    subjectSlug: "banking-finance",
    topicSlugs: ["central-banking"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "FinTech & Compliance", section: "Modern FinTech" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What does the FinTech credit model **BNPL** stand for?",
    },
    options: [
      { key: "A", markdown: "Bank National Payment Ledger" },
      { key: "B", markdown: "Buy Now, Pay Later" },
      { key: "C", markdown: "Base Net Portfolio Limit" },
      { key: "D", markdown: "Bilateral Non-Performing Loan" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**BNPL (Buy Now, Pay Later)** is a point-of-sale short-term installment financing model allowing consumers to split purchases over fixed installments, often interest-free if paid on time.",
    },
    subjectSlug: "banking-finance",
    topicSlugs: ["central-banking"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "FinTech & Compliance", section: "Modern FinTech" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What is the current operational status of **CBDC in Bangladesh** as of Bangladesh Bank's official policy roadmap?",
    },
    options: [
      { key: "A", markdown: "Physical Taka banknotes were completely abolished in 2024" },
      { key: "B", markdown: "Bangladesh Bank is conducting feasibility research and studying CBDC design—it has NOT launched a live public CBDC yet" },
      { key: "C", markdown: "Bangladesh adopted Bitcoin as legal tender" },
      { key: "D", markdown: "Bangladesh joined the Eurozone TARGET2 retail CBDC" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Bangladesh Bank has conducted feasibility studies and policy research on **Digital Taka (CBDC)**, but as of 2026 it remains in the **research/evaluation** phase and has **not** launched a live public CBDC.",
    },
    subjectSlug: "banking-finance",
    topicSlugs: ["central-banking"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "easy",
    examTags: [
      { org: "Bangladesh Bank", post: "AD (ICT)", year: 2026, raw: "Bangladesh Bank AD (ICT) Syllabus" },
    ],
    bookSource: { bookTitle: "", chapter: "CBDC & Digital Finance", section: "Bangladesh CBDC Status" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "In **Core Banking & Card Security**, what is **Payment Tokenization**?",
    },
    options: [
      { key: "A", markdown: "Replacing a sensitive Primary Account Number (PAN) with a non-sensitive unique digital token so merchants never store raw card numbers" },
      { key: "B", markdown: "Issuing physical metal coins at ATM kiosks" },
      { key: "C", markdown: "Splitting bank branches into smaller regional zones" },
      { key: "D", markdown: "Removing PIN requirements from debit cards" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**Tokenization** substitutes a real 16-digit card number (PAN) with a domain- or device-restricted **token**, drastically shrinking PCI-DSS breach exposure if a merchant database is compromised.",
    },
    subjectSlug: "banking-finance",
    topicSlugs: ["central-banking"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "FinTech & Payment Systems", section: "Payment Security" },
  },
];

/**
 * Data Center Engineering, Virtualization, Big Data & Emerging Tech (16 verified & researched MCQs)
 * High-priority syllabus for Bangladesh Bank AD (ICT) 2026 & BUET/MIST IT Officer exams.
 */
export const SEED_QUESTIONS_DATACENTER_EMERGING_ALL: SeedQuestionInput[] = [
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Under **Uptime Institute Data Center Tier Standards**, which Tier is defined as **Fault Tolerant (~99.995% availability)** and corresponds to Bangladesh's National Data Center at Kaliakoir?",
    },
    options: [
      { key: "A", markdown: "Tier I (Basic Site Infrastructure)" },
      { key: "B", markdown: "Tier II (Redundant Capacity Components)" },
      { key: "C", markdown: "Tier III (Concurrently Maintainable, ~99.982%)" },
      { key: "D", markdown: "Tier IV (Fault Tolerant, ~99.995%)" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "**Uptime Institute Tiers:**\n- **Tier I**: Basic Capacity (~99.671%)\n- **Tier II**: Redundant Capacity Components (~99.741%)\n- **Tier III**: Concurrently Maintainable (~99.982%)\n- **Tier IV**: **Fault Tolerant (~99.995%, ≤26.3 min downtime/year)** — Bangladesh's National Tier-IV Data Center at Bangabandhu Hi-Tech City, Kaliakoir (inaugurated 2019).",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [
      { org: "Bangladesh Bank", post: "AD (ICT)", year: 2026, raw: "Bangladesh Bank AD (ICT) Syllabus" },
    ],
    bookSource: { bookTitle: "", chapter: "Data Center & Cloud", section: "Tier Standards" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "How is **PUE (Power Usage Effectiveness)** calculated for a Data Center, and what is its **ideal theoretical value**?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$\\text{PUE} = \\frac{\\text{IT Equipment Energy}}{\\text{Total Facility Energy}}$; ideal approaches $0.0$" },
      { key: "B", markdown: "$\\text{PUE} = \\frac{\\text{Total Facility Energy}}{\\text{IT Equipment Energy}}$; ideal approaches $1.0$" },
      { key: "C", markdown: "$\\text{PUE} = \\text{Cooling Power} \\times \\text{Server Count}$; ideal approaches $100$" },
      { key: "D", markdown: "$\\text{PUE} = \\text{UPS Voltage} / \\text{Current}$; ideal approaches $2.5$" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "$$\\text{PUE} = \\frac{\\text{Total Facility Energy}}{\\text{IT Equipment Energy}}$$ Since total facility power includes cooling, lighting, and UPS losses, $\\text{PUE} \\ge 1.0$; the closer to **$1.0$**, the more energy-efficient the data center.",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [
      { org: "Bangladesh Bank", post: "AD (ICT)", year: 2026, raw: "Bangladesh Bank AD (ICT) Syllabus" },
    ],
    bookSource: { bookTitle: "", chapter: "Data Center & Cloud", section: "Energy & Cooling" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "In Disaster Recovery (DR) planning, what is the exact distinction between **RTO** and **RPO**?",
    },
    options: [
      { key: "A", markdown: "RTO is the maximum acceptable downtime to restore service; RPO is the maximum acceptable age of lost data (backup interval)" },
      { key: "B", markdown: "RPO measures server downtime; RTO measures disk storage capacity" },
      { key: "C", markdown: "RTO applies only to hardware; RPO applies only to network cables" },
      { key: "D", markdown: "Both measure annual electricity cost" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "- **RTO (Recovery Time Objective)**: *How quickly* systems must be back online after an outage (max tolerable **downtime**).\n- **RPO (Recovery Point Objective)**: *How much data* you can afford to lose measured backward in time (dictates backup/replication frequency).",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [
      { org: "Bangladesh Bank", post: "AD (ICT)", year: 2026, raw: "Bangladesh Bank AD (ICT) Syllabus" },
    ],
    bookSource: { bookTitle: "", chapter: "Data Center & Cloud", section: "Disaster Recovery" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "How do **SAN (Storage Area Network)** and **NAS (Network Attached Storage)** fundamentally differ?",
    },
    options: [
      { key: "A", markdown: "SAN provides block-level storage over dedicated high-speed fabrics (Fibre Channel/iSCSI); NAS provides file-level shared storage over standard LAN protocols (NFS/SMB)" },
      { key: "B", markdown: "NAS provides block-level storage; SAN provides only USB flash storage" },
      { key: "C", markdown: "SAN cannot be used with databases; NAS requires Fibre Channel switches" },
      { key: "D", markdown: "Both are identical to DAS (Direct-Attached Storage)" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "- **SAN**: **Block-level** high-performance storage (Fibre Channel / iSCSI) appearing like local disks to database servers.\n- **NAS**: **File-level** shared appliance over TCP/IP Ethernet using **SMB/CIFS** or **NFS**.\n- **DAS**: Directly attached to a single server without a storage network.",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [
      { org: "Bangladesh Bank", post: "AD (ICT)", year: 2026, raw: "Bangladesh Bank AD (ICT) Syllabus" },
    ],
    bookSource: { bookTitle: "", chapter: "Data Center & Cloud", section: "Storage Architecture" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which virtualization hypervisors are **Type 1 (Bare-Metal)** running directly on server hardware without a host OS?",
    },
    options: [
      { key: "A", markdown: "Oracle VirtualBox and VMware Workstation" },
      { key: "B", markdown: "VMware ESXi, Microsoft Hyper-V, and Linux KVM" },
      { key: "C", markdown: "Parallels Desktop and QEMU user-mode" },
      { key: "D", markdown: "Docker Desktop on Windows Home" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Type 1 (Bare-Metal)** hypervisors (**VMware ESXi, Hyper-V, KVM, Xen**) run directly on physical hardware for production data centers. **Type 2 (Hosted)** hypervisors (**VirtualBox, VMware Workstation**) run as applications inside a host OS.",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [
      { org: "Bangladesh Bank", post: "AD (ICT)", year: 2026, raw: "Bangladesh Bank AD (ICT) Syllabus" },
    ],
    bookSource: { bookTitle: "", chapter: "Data Center & Cloud", section: "Virtualization" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which **Disaster Recovery (DR) Site** keeps live synchronized data and fully powered servers ready for near-zero RTO failover?",
    },
    options: [
      { key: "A", markdown: "Cold Site" },
      { key: "B", markdown: "Warm Site" },
      { key: "C", markdown: "Hot Site" },
      { key: "D", markdown: "Archive Tape Vault" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "- **Hot Site**: fully equipped + real-time data replication → lowest RTO/RPO, highest cost.\n- **Warm Site**: hardware/network present, backups restored on demand (hours).\n- **Cold Site**: empty powered facility only (days/weeks to rebuild).",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Center & Cloud", section: "Disaster Recovery" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "How do **Incremental Backups** differ from **Differential Backups** during restoration?",
    },
    options: [
      { key: "A", markdown: "Incremental backs up only changes since the last backup of any type (fastest backup, requires Full + all incrementals to restore); Differential backs up all changes since the last Full backup (faster restore: Full + latest differential)" },
      { key: "B", markdown: "Differential backs up only 1 MB per day; Incremental copies the entire disk every time" },
      { key: "C", markdown: "Incremental cannot restore deleted files" },
      { key: "D", markdown: "Both require zero Full backups" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**Incremental** saves space & backup time (changes since *last backup*), but restoration needs the last Full + every subsequent incremental in chain. **Differential** saves all changes since the *last Full*, so restoration needs only **2 sets** (Full + latest differential).",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Center & Cloud", section: "Backup Strategies" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Why do mission-critical Tier III/IV data centers deploy **Online (Double-Conversion) UPS** systems instead of Offline/Standby UPS units?",
    },
    options: [
      { key: "A", markdown: "Online UPS has zero transfer time (0 ms) because the load is continuously powered via AC→DC→AC inverter conversion, completely isolating servers from power sags and spikes" },
      { key: "B", markdown: "Online UPS requires no batteries" },
      { key: "C", markdown: "Offline UPS cannot supply 220V AC" },
      { key: "D", markdown: "Online UPS eliminates the need for diesel generators" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "An **Online Double-Conversion UPS** continuously converts incoming AC to DC (charging batteries) and back to clean AC, giving **0 ms transfer time** during grid failure and total electrical isolation.",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Center & Cloud", section: "Power Infrastructure" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Why do modern data centers implement **Hot Aisle / Cold Aisle Containment** alongside **CRAC/CRAH** units?",
    },
    options: [
      { key: "A", markdown: "To prevent cold intake air from mixing with hot server exhaust air, improving cooling efficiency and lowering PUE" },
      { key: "B", markdown: "To keep server racks above 60°C for faster SSD writes" },
      { key: "C", markdown: "To route Ethernet cables through water pipes" },
      { key: "D", markdown: "To block radio signals inside the building" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Facing server fronts together (**Cold Aisle**) and backs together (**Hot Aisle**) with physical containment barriers stops thermal recirculation, allowing **CRAC/CRAH** cooling units to operate far more efficiently.",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Center & Cloud", section: "Cooling" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which fire detection and clean-agent suppression technologies are preferred inside **live server rooms** so electronic equipment is not destroyed by water?",
    },
    options: [
      { key: "A", markdown: "VESDA (early smoke aspiration) + Clean Agents like FM-200 or Novec 1230" },
      { key: "B", markdown: "Saltwater high-pressure foam cannons" },
      { key: "C", markdown: "Sand buckets and wet-chemical kitchen sprinklers" },
      { key: "D", markdown: "Unfiltered carbon dust blowers" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**VESDA (Very Early Smoke Detection Apparatus)** detects microscopic smoke particles early, and non-conductive **clean agents** (**FM-200 / Novec 1230 / Inergen**) extinguish fires without leaving conductive residue on live servers.",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Center & Cloud", section: "Physical Security & Safety" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "buet",
    stem: {
      markdown: "Which set lists the classic **5 Vs of Big Data**?",
    },
    options: [
      { key: "A", markdown: "Volume, Velocity, Variety, Veracity, Value" },
      { key: "B", markdown: "Voltage, Vector, Virtual, Version, Vendor" },
      { key: "C", markdown: "Volume, Video, Voice, Virus, Validation" },
      { key: "D", markdown: "Visibility, Vitality, Velocity, Veto, Variance" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "The **5 Vs of Big Data** are **Volume** (scale), **Velocity** (streaming speed), **Variety** (structured/semi-structured/unstructured formats), **Veracity** (trustworthiness/quality), and **Value** (actionable insight).",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [
      { org: "Bangladesh Army", post: "Assistant Programmer", year: 2022, raw: "Bangladesh Army AP" },
    ],
    bookSource: { bookTitle: "", chapter: "Emerging Technologies", section: "Big Data" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "In a modern Big Data stack, how do **Hadoop (HDFS + MapReduce)**, **Apache Spark**, and **Apache Kafka** differ in primary role?",
    },
    options: [
      { key: "A", markdown: "HDFS provides distributed storage & MapReduce does disk-based batch processing; Apache Spark performs fast in-memory analytics; Apache Kafka is a distributed real-time event-streaming platform" },
      { key: "B", markdown: "Kafka is a relational SQL database; Spark is a firewall; HDFS is a CSS framework" },
      { key: "C", markdown: "Hadoop runs strictly in RAM; Spark writes strictly to magnetic tape" },
      { key: "D", markdown: "All three are desktop antivirus utilities" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**HDFS** stores petabyte files across commodity clusters; **MapReduce** processes batches via disk I/O; **Apache Spark** accelerates iterative/ML workloads **in-memory** (up to 100× faster); **Apache Kafka** acts as a fault-tolerant distributed **event/message streaming** backbone.",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [
      { org: "Bangladesh Bank", post: "AD (ICT)", year: 2026, raw: "Bangladesh Bank AD (ICT) Syllabus" },
    ],
    bookSource: { bookTitle: "", chapter: "Emerging Technologies", section: "Big Data" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What are the **three foundational ITU use-case pillars of 5G mobile networks**?",
    },
    options: [
      { key: "A", markdown: "eMBB (Enhanced Mobile Broadband), URLLC (Ultra-Reliable Low-Latency Communications), mMTC (Massive Machine-Type Communications)" },
      { key: "B", markdown: "HTTP, SMTP, and FTP" },
      { key: "C", markdown: "GSM, GPRS, and EDGE" },
      { key: "D", markdown: "LAN, MAN, and PAN" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "5G targets three distinct verticals: **eMBB** (multi-Gbps high bandwidth), **URLLC** (sub-millisecond ultra-reliable latency for autonomous vehicles/surgery), and **mMTC** (massive IoT sensor density up to $10^6$ devices/km²).",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Emerging Technologies", section: "5G & Edge" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which two neural networks compete in a zero-sum game inside a **GAN (Generative Adversarial Network)**?",
    },
    options: [
      { key: "A", markdown: "Compiler and Assembler" },
      { key: "B", markdown: "Generator and Discriminator" },
      { key: "C", markdown: "Router and Switch" },
      { key: "D", markdown: "Tokenizer and Stemmer" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A **GAN** pits a **Generator** (creates synthetic samples from noise) against a **Discriminator** (distinguishes real data from fake samples) until the Generator produces highly realistic outputs.",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Emerging Technologies", section: "Generative AI" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What is a **Digital Twin** in Industry 4.0 and smart infrastructure?",
    },
    options: [
      { key: "A", markdown: "A real-time virtual replica of a physical asset, process, or system continuously updated with live IoT sensor data for simulation and predictive maintenance" },
      { key: "B", markdown: "Two identical hard drives configured in RAID 1" },
      { key: "C", markdown: "A dual-SIM smartphone" },
      { key: "D", markdown: "A backup copy of a PDF manual" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "A **Digital Twin** links a live physical object (e.g., power turbine, smart grid, or metro train) with a synchronized digital model via IoT telemetry to simulate stress, forecast failures, and optimize performance.",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Emerging Technologies", section: "IoT & Digital Twin" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Unlike a classical binary bit (`0` or `1`), what two quantum-mechanical properties allow a **Qubit** in **Quantum Computing** to represent exponentially large state spaces?",
    },
    options: [
      { key: "A", markdown: "Superposition and Entanglement" },
      { key: "B", markdown: "Fragmentation and Defragmentation" },
      { key: "C", markdown: "Reflection and Refraction" },
      { key: "D", markdown: "Pagination and Swapping" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "A **Qubit** can exist in a linear **Superposition** of $|0\\rangle$ and $|1\\rangle$ simultaneously and exhibit **Entanglement** across multiple qubits, enabling quantum speedups such as Shor's factoring algorithm and Grover's search.",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10", "general-9-11"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Emerging Technologies", section: "Quantum Computing" },
  },
];
