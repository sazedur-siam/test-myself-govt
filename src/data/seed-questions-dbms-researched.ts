import type { SeedQuestionInput } from "./seed-questions-it-book";

/**
 * Researched high-yield DBMS & SQL questions aligned with Bangladesh Bank IT,
 * Combined Bank Officer/AP (IT), BPSC Assistant Programmer, and BUET/MIST Power Sector exams.
 * Covers TRUNCATE/DELETE/DROP, Isolation Levels, Conflict Serializability, Strict 2PL,
 * WAL Recovery, Clustered vs Non-Clustered & B+ Tree Indexes, Attribute Closure,
 * Lossless-Join & 3NF/BCNF Trade-offs, Window Functions, NULL Traps, Views, and CAP Theorem.
 */
export const SEED_QUESTIONS_DBMS_RESEARCHED: SeedQuestionInput[] = [
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which statement accurately compares **`DELETE`**, **`TRUNCATE`**, and **`DROP`** in SQL?",
    },
    options: [
      { key: "A", markdown: "`TRUNCATE` supports a `WHERE` clause, whereas `DELETE` removes the table structure" },
      { key: "B", markdown: "`DELETE` (DML) removes rows with optional `WHERE` & logs each row; `TRUNCATE` (DDL) quickly clears all rows keeping schema; `DROP` (DDL) removes both data and schema" },
      { key: "C", markdown: "`DROP` keeps table indexes intact while `TRUNCATE` deletes the table definition" },
      { key: "D", markdown: "All three are DML commands that fire row-level `DELETE` triggers" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "| Command | Type | `WHERE`? | Keeps Schema? | Speed |\n| :--- | :--- | :--- | :--- | :--- |\n| **`DELETE`** | DML | Yes | Yes | Slower (row-by-row log, triggers fire) |\n| **`TRUNCATE`** | DDL | No | Yes (resets identity) | Very fast (deallocates pages) |\n| **`DROP`** | DDL | No | **No** (removes table) | Instant |",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "AP / Officer (IT)", raw: "Bank IT / BPSC Classic" }],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "DDL vs DML" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Under ANSI SQL Transaction **Isolation Levels**, which is the lowest isolation level that prevents **Dirty Reads** and **Non-Repeatable Reads**, while still potentially permitting **Phantom Reads**?",
    },
    options: [
      { key: "A", markdown: "`READ UNCOMMITTED`" },
      { key: "B", markdown: "`READ COMMITTED`" },
      { key: "C", markdown: "`REPEATABLE READ`" },
      { key: "D", markdown: "`SERIALIZABLE`" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "| Isolation Level | Dirty Read | Non-Repeatable Read | Phantom Read |\n| :--- | :---: | :---: | :---: |\n| **`READ UNCOMMITTED`** | Possible | Possible | Possible |\n| **`READ COMMITTED`** | Prevented | Possible | Possible |\n| **`REPEATABLE READ`** | **Prevented** | **Prevented** | Possible (ANSI) |\n| **`SERIALIZABLE`** | Prevented | Prevented | Prevented |",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["transactions-acid"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "Power AE / Bank AP", raw: "BUET / Bank IT High-Yield" }],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Concurrency Control" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "A concurrent transaction schedule $S$ is **Conflict Serializable** if and only if its **Precedence (Serialization) Graph** is:",
    },
    options: [
      { key: "A", markdown: "A Complete Graph" },
      { key: "B", markdown: "**Acyclic** (contains no directed cycles)" },
      { key: "C", markdown: "A Bipartite Graph" },
      { key: "D", markdown: "Strongly Connected" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "In a **Precedence Graph**, draw an edge $T_i \\to T_j$ whenever $T_i$ executes a conflicting operation (RW, WR, or WW on the same item) before $T_j$. The schedule is **conflict serializable** iff the graph is a **DAG (no cycles)** — and any topological order of the graph gives an equivalent serial schedule.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["transactions-acid"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT)", raw: "BUET / GATE Classic" }],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Concurrency Control" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "What does **Strict Two-Phase Locking (Strict 2PL)** guarantee — and what concurrency issue can it still **NOT** prevent on its own?",
    },
    options: [
      { key: "A", markdown: "Prevents Deadlocks, but allows Dirty Reads" },
      { key: "B", markdown: "Guarantees **Conflict Serializability** and **Cascadeless / Recoverable** schedules (by holding exclusive locks until commit/abort), but **Deadlocks can still occur**" },
      { key: "C", markdown: "Allows transactions to acquire new locks after releasing locks" },
      { key: "D", markdown: "Requires no lock manager" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Basic 2PL (growing phase + shrinking phase) ensures conflict serializability, while **Strict 2PL** holds all exclusive (`X`) locks until `COMMIT`/`ROLLBACK`, preventing dirty reads and cascading aborts. However, **Deadlocks** remain possible and require deadlock detection (Wait-For Graph) or prevention.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["transactions-acid"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "hard",
    examTags: [{ org: "BUET Pattern", post: "Power AE (ICT)", raw: "BUET Concurrency High-Yield" }],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Concurrency Control" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In timestamp-based deadlock prevention schemes (**Wait-Die** vs **Wound-Wait**), what happens when an **older** transaction $T_{\\text{old}}$ requests a lock currently held by a **younger** transaction $T_{\\text{young}}$?",
    },
    options: [
      { key: "A", markdown: "Wait-Die: $T_{\\text{old}}$ **waits** (non-preemptive); Wound-Wait: $T_{\\text{old}}$ **wounds/aborts** $T_{\\text{young}}$ (preemptive)" },
      { key: "B", markdown: "Wait-Die: $T_{\\text{old}}$ aborts; Wound-Wait: $T_{\\text{old}}$ waits" },
      { key: "C", markdown: "Both schemes abort the older transaction" },
      { key: "D", markdown: "Both schemes allow circular waiting" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "- **Wait-Die (Non-preemptive):** Older waits for younger; younger dies (aborts) if older holds lock.\n- **Wound-Wait (Preemptive):** Older wounds (forces rollback of) younger; younger waits for older.\nBoth prevent deadlocks and starvation (restarted transactions keep their original timestamp).",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["transactions-acid"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "hard",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT)", raw: "BUET / GATE High-Yield" }],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Concurrency Control" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What is the fundamental rule of **Write-Ahead Logging (WAL)** used for crash recovery in modern RDBMSs (PostgreSQL, MySQL InnoDB, Oracle)?",
    },
    options: [
      { key: "A", markdown: "Data pages are flushed to disk before any log records are created" },
      { key: "B", markdown: "**Log records describing a modification must be written to stable storage BEFORE the corresponding modified data pages are flushed to disk**" },
      { key: "C", markdown: "Logs are stored only in volatile RAM" },
      { key: "D", markdown: "Checkpoints delete all committed data from tables" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**WAL** guarantees both **Atomicity** (UNDO uncommitted transactions using old values in the log) and **Durability** (REDO committed transactions whose dirty pages hadn't yet reached disk before a crash).",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["transactions-acid"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "Bank IT", post: "AP / SO (IT)", raw: "Bank IT Recovery High-Yield" }],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Recovery & Logging" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "How many **Clustered Indexes** can a single database table have, and why?",
    },
    options: [
      { key: "A", markdown: "Unlimited, just like Non-Clustered Indexes" },
      { key: "B", markdown: "**At most ONE**, because a clustered index determines the **physical storage order** of data rows on disk" },
      { key: "C", markdown: "Exactly two (one for Primary Key and one for Foreign Key)" },
      { key: "D", markdown: "Zero — clustered indexes only exist on Views" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **Clustered Index:** Physically orders table rows on disk (so a table can have **only 1**; usually created automatically on the Primary Key).\n- **Non-Clustered Index:** Separate structure holding `(key, row_pointer)` entries, so a table can have **many** non-clustered indexes.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["transactions-acid"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "Officer / AP (IT)", raw: "Bank IT / BPSC Classic" }],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Indexing" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Why do relational database engines prefer **B+ Trees** over standard **B-Trees** for disk indexing?",
    },
    options: [
      { key: "A", markdown: "B+ Trees store actual row records inside every internal node" },
      { key: "B", markdown: "B+ Tree internal nodes store **only routing keys** (higher fan-out & shallower height) and **all leaf nodes are linked sequentially** for fast range queries" },
      { key: "C", markdown: "B+ Trees do not require balancing after insertions" },
      { key: "D", markdown: "B-Trees cannot support equality lookups" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "In a **B+ Tree**, removing data pointers from internal nodes lets far more keys fit inside each 4 KB/16 KB disk block (higher branching factor $\\implies$ fewer disk I/Os), while the doubly-linked leaf level turns `BETWEEN` / `ORDER BY` range scans into a single linear sweep.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["transactions-acid"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT)", raw: "BUET / Bank AP High-Yield" }],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Indexing" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Given relation $R(A, B, C, D)$ with functional dependencies $A \\to B,\\; B \\to C,\\; C \\to D$, what is the **minimal Candidate Key** of $R$?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$\\{A\\}$" },
      { key: "B", markdown: "$\\{A, B\\}$" },
      { key: "C", markdown: "$\\{B, C\\}$" },
      { key: "D", markdown: "$\\{A, D\\}$" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Compute the attribute closure of $A$ using Armstrong's Transitivity Axiom:\n$$A^+ = \\{A, B, C, D\\} = R$$\nSince a single attribute $A$ determines all attributes of $R$, **$\\{A\\}$** is the unique minimal Candidate Key (while $\\{A, B\\}$ is a non-minimal Super Key).",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["normalization"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "Power AE (ICT)", raw: "BUET Normalization Trace" }],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Functional Dependencies" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Decomposing a relation $R$ into two relations $R_1$ and $R_2$ is guaranteed to be a **Lossless-Join Decomposition** if and only if the common attribute set $(R_1 \\cap R_2)$ satisfies:",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$(R_1 \\cap R_2) = \\emptyset$" },
      { key: "B", markdown: "$(R_1 \\cap R_2) \\to R_1$ **OR** $(R_1 \\cap R_2) \\to R_2$ (the intersection is a superkey of at least one decomposed relation)" },
      { key: "C", markdown: "$R_1$ and $R_2$ have the same number of columns" },
      { key: "D", markdown: "Both $R_1$ and $R_2$ are in 5NF" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Binary Lossless-Join Test:** Joining $R_1 \\bowtie R_2$ reproduces $R$ with zero spurious tuples iff $R_1 \\cap R_2$ functionally determines all attributes of $R_1$ **or** all attributes of $R_2$.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["normalization"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "hard",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT)", raw: "BUET / GATE Classic" }],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Normalization" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Which statement accurately compares **3NF** and **BCNF** decomposition guarantees?",
    },
    options: [
      { key: "A", markdown: "BCNF always guarantees both lossless-join and dependency preservation" },
      { key: "B", markdown: "**3NF** always allows a **lossless-join AND dependency-preserving** decomposition; **BCNF** guarantees lossless-join but **may NOT always preserve all functional dependencies**" },
      { key: "C", markdown: "3NF is stricter than BCNF" },
      { key: "D", markdown: "Neither 3NF nor BCNF guarantees lossless-join" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Every relation in BCNF is in 3NF, so **BCNF is stricter** (eliminates all FD-based redundancy). However, **3NF** is widely preferred in practice whenever achieving BCNF would sacrifice **dependency preservation**.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["normalization"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "Power AE / Bank AP", raw: "BUET / BPSC High-Yield" }],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Normalization" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What is the key behavioral and performance difference between SQL **`UNION`** and **`UNION ALL`**?",
    },
    options: [
      { key: "A", markdown: "`UNION` keeps duplicate rows; `UNION ALL` removes duplicate rows" },
      { key: "B", markdown: "`UNION` removes duplicate rows (incurring extra sort/hash cost); **`UNION ALL`** retains all rows including duplicates and is **faster**" },
      { key: "C", markdown: "`UNION ALL` works on tables with different numbers of columns" },
      { key: "D", markdown: "`UNION` performs an inner join while `UNION ALL` performs a cross join" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Both `UNION` and `UNION ALL` require the same number of columns with compatible data types. Prefer **`UNION ALL`** whenever duplicates are acceptable or impossible, because it avoids the expensive deduplication step.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "Officer / AP (IT)", raw: "Bank IT / BPSC Classic" }],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "SQL Set Operators" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Given tables `customers(id, name)` and `orders(id, customer_id)`, which SQL query finds all customers who have **NEVER placed an order**?",
      code: "SELECT c.id, c.name\nFROM customers c\nLEFT JOIN orders o ON c.id = o.customer_id\nWHERE ???;",
      codeLang: "sql",
    },
    options: [
      { key: "A", markdown: "`o.customer_id = NULL`" },
      { key: "B", markdown: "`o.customer_id IS NULL`" },
      { key: "C", markdown: "`o.customer_id IS NOT NULL`" },
      { key: "D", markdown: "`c.id != o.customer_id`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "The **LEFT JOIN + `WHERE right.key IS NULL`** anti-join pattern preserves every customer and fills `o.*` with `NULL` whenever no order matches. Filtering **`o.customer_id IS NULL`** isolates customers with zero orders (remember: `= NULL` never works in SQL!).",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "Assistant Programmer", raw: "Bank IT SQL Pattern" }],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "SQL Joins" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Suppose table `scores` has 4 rows with column `val` containing `(10, NULL, 10, 20)`. What does the following SQL query return?",
      code: "SELECT COUNT(*), COUNT(val), COUNT(DISTINCT val) FROM scores;",
      codeLang: "sql",
    },
    options: [
      { key: "A", markdown: "`4, 4, 3`" },
      { key: "B", markdown: "`4, 3, 2`" },
      { key: "C", markdown: "`3, 3, 2`" },
      { key: "D", markdown: "`4, 3, 3`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **`COUNT(*)`** counts **all rows** (including `NULL`s) → **`4`**.\n- **`COUNT(val)`** ignores `NULL`s (`10, 10, 20`) → **`3`**.\n- **`COUNT(DISTINCT val)`** counts unique non-null values (`10, 20`) → **`2`**.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT) / Bank AP", raw: "BUET / Bank SQL Trap" }],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "SQL Aggregates & NULL" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What does the ANSI SQL function **`COALESCE(NULL, NULL, 'Dhaka', 'Chattogram')`** return?",
    },
    options: [
      { key: "A", markdown: "`NULL`" },
      { key: "B", markdown: "`'Dhaka'`" },
      { key: "C", markdown: "`'Chattogram'`" },
      { key: "D", markdown: "`'DhakaChattogram'`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**`COALESCE(e1, e2, ...)`** evaluates arguments left-to-right and returns the **first non-NULL expression** (`'Dhaka'`), or `NULL` if every argument is `NULL`.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "Officer (IT)", raw: "SQL Standard Functions" }],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "SQL Functions" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "For salaries ordered descending as `[500, 500, 400]`, what values do the SQL Window Functions **`ROW_NUMBER()`**, **`RANK()`**, and **`DENSE_RANK()`** assign respectively?",
    },
    options: [
      { key: "A", markdown: "`ROW_NUMBER`: `1,2,3` • `RANK`: `1,1,3` • `DENSE_RANK`: `1,1,2`" },
      { key: "B", markdown: "`ROW_NUMBER`: `1,1,2` • `RANK`: `1,1,2` • `DENSE_RANK`: `1,2,3`" },
      { key: "C", markdown: "`ROW_NUMBER`: `1,2,3` • `RANK`: `1,1,2` • `DENSE_RANK`: `1,1,3`" },
      { key: "D", markdown: "All three assign `1, 1, 2`" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "| Salary | `ROW_NUMBER()` | `RANK()` | `DENSE_RANK()` |\n| :---: | :---: | :---: | :---: |\n| 500 | 1 | 1 | 1 |\n| 500 | 2 | 1 | 1 |\n| 400 | 3 | **3** (skips 2) | **2** (no gap) |",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "Power AE / Bank AP", raw: "Modern SQL High-Yield" }],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "SQL Window Functions" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Consider a table `items` with `id` values `(1, 2, 3, 4)`. How many rows are returned by the following SQL query containing a `NULL` inside `NOT IN`?",
      code: "SELECT id FROM items WHERE id NOT IN (1, 2, NULL);",
      codeLang: "sql",
    },
    options: [
      { key: "A", markdown: "`2` rows (`3` and `4`)" },
      { key: "B", markdown: "`4` rows" },
      { key: "C", markdown: "**`0` rows** (empty result set)" },
      { key: "D", markdown: "Syntax Error" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**Classic SQL NULL Trap:** `id NOT IN (1, 2, NULL)` expands to `id <> 1 AND id <> 2 AND id <> NULL`. Since `id <> NULL` is always `UNKNOWN`, the whole `AND` expression is NEVER `TRUE` — returning **0 rows**! Use **`NOT EXISTS`** (or filter out `NULL` in the subquery) instead.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "hard",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT) / Bank AP", raw: "BUET / Bank SQL Trap" }],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "SQL Subqueries & NULL" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What is the key difference between a standard SQL **View** and a **Materialized View**?",
    },
    options: [
      { key: "A", markdown: "A standard View stores physical rows on disk; a Materialized View is always virtual" },
      { key: "B", markdown: "A standard View stores only the **query definition** (computed on read); a **Materialized View physically persists the query result on disk** (requiring periodic refresh)" },
      { key: "C", markdown: "Materialized Views cannot be indexed" },
      { key: "D", markdown: "Standard Views cannot join multiple tables" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Standard Views provide security/abstraction with zero data storage (always fresh, re-executed per query). **Materialized Views** pre-compute and store heavy aggregations/joins on disk for fast analytics, refreshed via `REFRESH MATERIALIZED VIEW`.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "SO / AP (IT)", raw: "Bank IT High-Yield" }],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Views" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "Which formal relational query language is **procedural** (specifies *how* to compute results), and which is **non-procedural / declarative** (specifies *what* results are wanted)?",
    },
    options: [
      { key: "A", markdown: "Relational Algebra = Procedural • Relational Calculus (TRC/DRC) = Non-Procedural" },
      { key: "B", markdown: "Relational Algebra = Non-Procedural • Relational Calculus = Procedural" },
      { key: "C", markdown: "Both are procedural" },
      { key: "D", markdown: "Both are low-level assembly languages" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "- **Relational Algebra** is **procedural** (gives a step-by-step sequence of operators like $\\sigma, \\pi, \\bowtie$).\n- **Relational Calculus** (Tuple & Domain Relational Calculus) is **declarative / non-procedural** — both have identical expressive power (**Codd's Theorem**).",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "Assistant Programmer", raw: "BPSC / BUET Classic" }],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Relational Query Theory" },
  },
  {
    language: "mixed",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "ANSI/SPARC **Three-Schema Architecture**-এ Physical Storage (যেমন Index যোগ করা বা ফাইল স্ট্রাকচার পরিবর্তন) বদলালেও Conceptual Schema পরিবর্তন করতে না হওয়াকে কী বলে?",
    },
    options: [
      { key: "A", markdown: "Logical Data Independence" },
      { key: "B", markdown: "**Physical Data Independence**" },
      { key: "C", markdown: "Referential Integrity" },
      { key: "D", markdown: "Normalization" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **Physical Data Independence:** Internal (physical storage/index) schema পরিবর্তন হলেও Conceptual schema অপরিবর্তিত থাকে।\n- **Logical Data Independence:** Conceptual schema (যেমন নতুন কলাম/টেবিল) পরিবর্তন হলেও External (User View) schema ও অ্যাপ্লিকেশন অপরিবর্তিত থাকে।",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["normalization"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "AP / BCS", raw: "BPSC / Bank Classic" }],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "DBMS Architecture" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "In a **Dense Index** versus a **Sparse Index** on a database file, which statement is TRUE?",
    },
    options: [
      { key: "A", markdown: "A Dense Index has one entry per disk block; a Sparse Index has one entry per record" },
      { key: "B", markdown: "A **Dense Index** has an index entry for every search-key value in the file; a **Sparse Index** has entries only for some values (typically one per disk block) and **requires the data file to be physically sorted**" },
      { key: "C", markdown: "Sparse Indexes use more space than Dense Indexes" },
      { key: "D", markdown: "Dense Indexes cannot be used on unsorted heap files" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Sparse Index** saves space (1 entry per data block) and requires the underlying file to be **ordered** on the search key. **Dense Index** maps every search key value directly and works even on secondary/non-clustered unsorted files.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["transactions-acid"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "Bank IT", post: "AP", raw: "Bank IT / BUET Indexing" }],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Indexing" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "According to Brewer's **CAP Theorem** for distributed databases, when a **Network Partition (`P`)** occurs, a distributed system can guarantee at most:",
    },
    options: [
      { key: "A", markdown: "Both full Consistency (`C`) and 100% Availability (`A`) simultaneously" },
      { key: "B", markdown: "Either **Consistency (`C`)** OR **Availability (`A`)**, not both simultaneously" },
      { key: "C", markdown: "Neither Consistency nor Availability" },
      { key: "D", markdown: "Atomicity and Durability only" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**CAP Theorem:** A distributed store cannot simultaneously guarantee **C**onsistency, **A**vailability, and **P**artition Tolerance. Since network partitions (`P`) are unavoidable in distributed networks, systems choose either **CP** (e.g., MongoDB with majority write/read, HBase) or **AP** (e.g., Cassandra, DynamoDB).",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["transactions-acid"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "Bank IT", post: "SO / AP (IT)", raw: "Modern Distributed DB High-Yield" }],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Distributed & NoSQL Databases" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which NoSQL database category do **MongoDB**, **Redis**, and **Neo4j** belong to respectively?",
    },
    options: [
      { key: "A", markdown: "Column-Family, Graph, Document" },
      { key: "B", markdown: "**Document Store**, **Key-Value Store**, **Graph Database**" },
      { key: "C", markdown: "Key-Value Store, Document Store, Relational" },
      { key: "D", markdown: "Graph Database, Document Store, Time-Series" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Four main NoSQL families:\n- **Document:** MongoDB, CouchDB (JSON/BSON documents)\n- **Key-Value:** Redis, Memcached\n- **Wide-Column:** Apache Cassandra, HBase\n- **Graph:** Neo4j",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "Assistant Programmer", raw: "Modern IT High-Yield" }],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "NoSQL Databases" },
  },
];
