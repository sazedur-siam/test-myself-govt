import type { SeedQuestionInput } from "./seed-questions-it-book";

/**
 * Verified Database Management System (DBMS) & SQL MCQ set covering
 * ER Modeling, Keys, Integrity Constraints, Normalization (1NF–5NF/BCNF),
 * Relational Algebra, Indexing, Transactions/ACID, Triggers, and SQL Query Tracing.
 */
export const SEED_QUESTIONS_DBMS_BOOK: SeedQuestionInput[] = [
  {
    language: "mixed",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "নিচের কোনটি **Structured Query Language (SQL) / RDBMS** ভিত্তিক নয়?",
    },
    options: [
      { key: "A", markdown: "Java" },
      { key: "B", markdown: "MySQL" },
      { key: "C", markdown: "Oracle" },
      { key: "D", markdown: "PostgreSQL" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**Java** হলো একটি অবজেক্ট ওরিয়েন্টেড প্রোগ্রামিং ল্যাঙ্গুয়েজ; অপরদিকে **MySQL, Oracle, PostgreSQL** হলো SQL-ভিত্তিক রিলেশনাল ডাটাবেস ম্যানেজমেন্ট সিস্টেম (RDBMS)।",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "44th BCS", year: 2022, raw: "44th BCS" }],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown: "Which of the following is **NOT** a DDL (Data Definition Language) command?",
    },
    options: [
      { key: "A", markdown: "`CREATE`" },
      { key: "B", markdown: "`DROP`" },
      { key: "C", markdown: "`ALTER`" },
      { key: "D", markdown: "`UPDATE`" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "- **DDL:** `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `RENAME` (define/modify database schema).\n- **DML:** `INSERT`, **`UPDATE`**, `DELETE` (manipulate table rows).",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [
      { org: "SBL, JBL", post: "ADB", year: 2021, raw: "SBL, JBL ADB 2021" },
      { org: "Combined Bank", post: "AME, SO (IT)", year: 2021, raw: "Combined Bank AME, SO (IT) 2021" },
    ],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown: "The SQL `ROLLBACK` command (TCL) is used to undo uncommitted changes made by which class of commands?",
    },
    options: [
      { key: "A", markdown: "DDL commands (`DROP`, `TRUNCATE`)" },
      { key: "B", markdown: "DCL commands (`GRANT`, `REVOKE`)" },
      { key: "C", markdown: "DML commands (`INSERT`, `UPDATE`, `DELETE`)" },
      { key: "D", markdown: "Already `COMMIT`ted transactions" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**`ROLLBACK`** restores the database to the last committed state (or a `SAVEPOINT`) by undoing uncommitted **DML** operations (`INSERT`, `UPDATE`, `DELETE`).",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["transactions-acid", "sql-queries"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [
      { org: "SBL, JBL", post: "ADB", year: 2021, raw: "SBL, JBL ADB 2021" },
      { org: "Combined Bank", post: "AME, SO (IT)", year: 2021, raw: "Combined Bank AME, SO (IT) 2021" },
    ],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown: "In ER Modeling, which of the following is an **Entity** (rather than an Attribute)?",
    },
    options: [
      { key: "A", markdown: "Roll No." },
      { key: "B", markdown: "Student" },
      { key: "C", markdown: "Passport No." },
      { key: "D", markdown: "Department ID" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "An **Entity** is a real-world object or concept (`Student`, `Employee`, `Department`) represented by a **Rectangle** in an ER diagram. `Roll No.`, `Passport No.`, and `Department ID` are **Attributes** (Ovals) describing an entity.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["normalization"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [{ org: "Combined Bank", post: "O (IT)", year: 2020, raw: "Combined Bank O (IT) 2020" }],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown: "Which one is a **Data Control Language (DCL)** command in SQL?",
    },
    options: [
      { key: "A", markdown: "`INSERT`" },
      { key: "B", markdown: "`CREATE`" },
      { key: "C", markdown: "`DROP`" },
      { key: "D", markdown: "`GRANT`" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "**DCL (Data Control Language)** manages database access rights and privileges: **`GRANT`** gives permissions and **`REVOKE`** removes them.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [{ org: "SBL", post: "ADA", year: 2020, raw: "SBL ADA 2020" }],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown: "What type of SQL statement is the following?",
      code: "CREATE TABLE employee (name VARCHAR(50), id INTEGER);",
      codeLang: "sql",
    },
    options: [
      { key: "A", markdown: "DML" },
      { key: "B", markdown: "DDL" },
      { key: "C", markdown: "DCL" },
      { key: "D", markdown: "TCL" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "`CREATE TABLE` defines a new relational table schema in the database, so it belongs to **DDL (Data Definition Language)**.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [{ org: "Combined Bank", post: "AP", year: 2018, raw: "Combined Bank AP 2018" }],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "In an ER Diagram (ERD), what symbols represent a **Weak Entity**, a **Multivalued Attribute**, and a **Derived Attribute** respectively?",
    },
    options: [
      { key: "A", markdown: "Double Rectangle, Double Oval, Dashed Oval" },
      { key: "B", markdown: "Single Rectangle, Underlined Oval, Diamond" },
      { key: "C", markdown: "Double Diamond, Single Oval, Double Line" },
      { key: "D", markdown: "Dashed Rectangle, Double Oval, Solid Oval" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "| ER Construct | Symbol |\n| :--- | :--- |\n| **Strong Entity / Weak Entity** | Single Rectangle / **Double Rectangle** |\n| **Relationship / Identifying Rel.** | Single Diamond / Double Diamond |\n| **Key Attribute** | Underlined Oval |\n| **Multivalued Attribute** | **Double Oval** |\n| **Derived Attribute** | **Dashed Oval** |\n| **Total Participation** | Double Line |",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["normalization"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "ER Modeling" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "How is a **Many-to-Many ($M:N$)** relationship between two entities mapped into a relational database schema?",
    },
    options: [
      { key: "A", markdown: "Merge both entities into a single table" },
      { key: "B", markdown: "Place foreign keys inside both tables without an extra table" },
      { key: "C", markdown: "Create a **third junction (associative) table** whose composite primary key combines the primary keys of both entities" },
      { key: "D", markdown: "Store comma-separated IDs inside one column" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "A relational database cannot directly represent an $M:N$ relationship in two tables without violating 1NF. Mapping an $M:N$ relationship produces **3 tables**: the two entity tables plus a **junction/associative table** with a composite primary key `(Entity1_PK, Entity2_PK)`.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["normalization"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "ER to Relational Mapping" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "In a **One-to-Many ($1:N$)** relationship between `Department` (1 side) and `Employee` (Many side), where should the **Foreign Key** be placed?",
    },
    options: [
      { key: "A", markdown: "In the `Department` table" },
      { key: "B", markdown: "In the `Employee` table (`dept_id` referencing `Department.id`)" },
      { key: "C", markdown: "In both tables simultaneously" },
      { key: "D", markdown: "In a mandatory separate junction table" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Standard ER mapping rule: for a $1:N$ relationship, place the Primary Key of the **'1' (Parent)** side (`Department`) as a **Foreign Key** on the **'Many' (Child)** side (`Employee`).",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["normalization"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "ER to Relational Mapping" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown: "A group of one or more attributes that uniquely identifies a row (tuple) in a relational table is called a:",
    },
    options: [
      { key: "A", markdown: "Key" },
      { key: "B", markdown: "Tuple" },
      { key: "C", markdown: "Domain" },
      { key: "D", markdown: "Schema" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "A **Key** (Super Key / Candidate Key / Primary Key) is one or more columns that uniquely identify every tuple (row) in a relation. All Candidate Keys are Super Keys, and one Candidate Key is selected as the **Primary Key** (remaining ones become **Alternate Keys**).",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["normalization"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [
      { org: "PKB", post: "AP", year: 2018, raw: "PKB AP 2018" },
      { org: "ICB", post: "AP", year: 2017, raw: "ICB AP 2017" },
    ],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "What does the **Entity Integrity Rule** of the relational model state?",
    },
    options: [
      { key: "A", markdown: "No attribute of a **Primary Key** may contain a `NULL` value" },
      { key: "B", markdown: "A Primary Key can never be composite" },
      { key: "C", markdown: "A Foreign Key can never contain `NULL`" },
      { key: "D", markdown: "Every table must have at least two Foreign Keys" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "- **Entity Integrity:** Every Primary Key attribute must be **NOT NULL** and unique.\n- **Referential Integrity:** Every non-null Foreign Key value must match an existing Primary Key (or Unique Key) value in the referenced parent table.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["normalization"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Keys & Integrity Constraints" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Which of the following keys is always a **superset** of a Candidate Key?",
    },
    options: [
      { key: "A", markdown: "Foreign Key" },
      { key: "B", markdown: "Partial Key" },
      { key: "C", markdown: "Super Key" },
      { key: "D", markdown: "Secondary Key" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "A **Candidate Key** is a *minimal* Super Key (no proper subset uniquely identifies rows). Adding any extra attributes to a Candidate Key produces a **Super Key**.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["normalization"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Keys & Integrity Constraints" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Before dropping a column that is referenced or defined as a **Foreign Key** constraint, what must you do first?",
    },
    options: [
      { key: "A", markdown: "Drop the entire database" },
      { key: "B", markdown: "Truncate the parent table" },
      { key: "C", markdown: "Drop the Foreign Key constraint first (`ALTER TABLE ... DROP CONSTRAINT / DROP FOREIGN KEY`)" },
      { key: "D", markdown: "Remove the Primary Key of the child table" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "DBMS integrity enforcement blocks dropping a constrained foreign key column until its **FOREIGN KEY constraint** is dropped first.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Keys & Constraints" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Assuming an index exists on `ID`, `Salary`, `Name`, and `Date`, which `WHERE` predicate is **MOST likely to use the B+ Tree index efficiently** (SARGable query)?",
    },
    options: [
      { key: "A", markdown: "`WHERE Salary + 1000 > 50000`" },
      { key: "B", markdown: "`WHERE UPPER(Name) = 'RAHIM'`" },
      { key: "C", markdown: "`WHERE ID = 100`" },
      { key: "D", markdown: "`WHERE YEAR(Date) = 2025`" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "Applying arithmetic (`Salary + 1000`) or functions (`UPPER(Name)`, `YEAR(Date)`) directly on an indexed column prevents standard B+ Tree index seeks (causing a full table scan). Comparing the raw indexed column (`WHERE ID = 100`) is **SARGable** and uses the index directly.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["transactions-acid", "sql-queries"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Indexing" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "What is the correct **logical execution order** of clauses in an SQL `SELECT` query?",
    },
    options: [
      { key: "A", markdown: "`SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY`" },
      { key: "B", markdown: "`FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`" },
      { key: "C", markdown: "`FROM → SELECT → WHERE → HAVING → GROUP BY → ORDER BY`" },
      { key: "D", markdown: "`WHERE → FROM → GROUP BY → SELECT → HAVING → ORDER BY`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "SQL writes `SELECT` first, but the database engine logically evaluates:\n1. **`FROM` / `JOIN`** (identify source tables)\n2. **`WHERE`** (filter individual rows)\n3. **`GROUP BY`** (form groups)\n4. **`HAVING`** (filter groups using aggregates)\n5. **`SELECT` / `DISTINCT`** (project columns)\n6. **`ORDER BY` / `LIMIT`** (sort & paginate final output).",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "SQL Clauses" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Which SQL query correctly finds all departments having **more than 5 employees**?",
    },
    options: [
      { key: "A", markdown: "`SELECT Department FROM Employee WHERE COUNT(*) > 5;`" },
      { key: "B", markdown: "`SELECT Department FROM Employee GROUP BY Department HAVING COUNT(*) > 5;`" },
      { key: "C", markdown: "`SELECT Department FROM Employee HAVING COUNT(*) > 5;`" },
      { key: "D", markdown: "`SELECT Department FROM Employee ORDER BY COUNT(*) > 5;`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Aggregate functions like `COUNT(*)` cannot appear directly inside `WHERE`. You must group rows with **`GROUP BY Department`** and filter grouped counts using **`HAVING COUNT(*) > 5`**.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "SQL Clauses" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown: "To remove **partial functional dependency** (non-prime attribute depending on only part of a composite primary key), which normal form is applied?",
    },
    options: [
      { key: "A", markdown: "1NF" },
      { key: "B", markdown: "2NF" },
      { key: "C", markdown: "3NF" },
      { key: "D", markdown: "BCNF" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A relation is in **2NF** iff it is in **1NF** and every non-prime attribute is **fully functionally dependent** on the whole candidate key (no partial dependencies).",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["normalization"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Combined Bank", post: "AME, SO (IT)", year: 2021, raw: "Combined Bank AME, SO (IT) 2021" }],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Consider the relation `Student(SID, Course, Instructor)` with functional dependencies:\n- `SID, Course → Instructor`\n- `Instructor → Course`\n\nWhat is the **lowest** normal form violated by this relation?",
    },
    options: [
      { key: "A", markdown: "1NF" },
      { key: "B", markdown: "2NF" },
      { key: "C", markdown: "3NF" },
      { key: "D", markdown: "BCNF" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "Candidate keys are **`{SID, Course}`** and **`{SID, Instructor}`**, meaning ALL attributes (`SID`, `Course`, `Instructor`) are **prime attributes**.\n- Because `Course` is prime, `Instructor → Course` satisfies **3NF**.\n- However, `Instructor` is **NOT a superkey**, so the relation violates **BCNF** (classic example of a table in 3NF but NOT in BCNF!).",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["normalization"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "hard",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Normalization" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "Which normal forms specifically eliminate **Multivalued Dependencies (MVD)** and **Join Dependencies (JD)** respectively?",
    },
    options: [
      { key: "A", markdown: "2NF and 3NF" },
      { key: "B", markdown: "3NF and BCNF" },
      { key: "C", markdown: "4NF and 5NF (PJ/NF)" },
      { key: "D", markdown: "BCNF and 4NF" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "- **4NF (Fourth Normal Form):** In BCNF + no non-trivial **Multivalued Dependencies**.\n- **5NF (Project-Join Normal Form / PJNF):** In 4NF + eliminates **Join Dependencies** so a table can be losslessly reconstructed from projections.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["normalization"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Normalization" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown: "Which type of SQL `JOIN` returns matched rows **plus** rows that do **NOT** have matching values in the other table (filling unmatched columns with `NULL`)?",
    },
    options: [
      { key: "A", markdown: "Natural Join" },
      { key: "B", markdown: "Equi Join" },
      { key: "C", markdown: "Outer Join (`LEFT` / `RIGHT` / `FULL`)" },
      { key: "D", markdown: "Inner Join" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**Outer Joins** (`LEFT OUTER JOIN`, `RIGHT OUTER JOIN`, `FULL OUTER JOIN`) preserve unmatched rows from one or both tables with `NULL` placeholders, whereas Inner/Equi/Natural joins discard non-matching rows.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Combined Bank", post: "AME, SO (IT)", year: 2021, raw: "Combined Bank AME, SO (IT) 2021" }],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown: "Which one of the following is **NOT** one of the four **ACID** database transaction properties?",
    },
    options: [
      { key: "A", markdown: "Atomicity" },
      { key: "B", markdown: "Consistency" },
      { key: "C", markdown: "Durability" },
      { key: "D", markdown: "Quality" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "**ACID** stands for **A**tomicity, **C**onsistency, **I**solation, and **D**urability. *Quality* is not an ACID property.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["transactions-acid"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [{ org: "Combined Bank", post: "AME, SO (IT)", year: 2021, raw: "Combined Bank AME, SO (IT) 2021" }],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "If a system crashes immediately **after** a `COMMIT` completes, which ACID property guarantees that the committed changes are **NOT lost**?",
    },
    options: [
      { key: "A", markdown: "Atomicity" },
      { key: "B", markdown: "Isolation" },
      { key: "C", markdown: "Durability" },
      { key: "D", markdown: "Consistency" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**Durability** guarantees that once a transaction commits, its updates survive power failures or crashes (enforced via non-volatile Write-Ahead Logs and recovery protocols).",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["transactions-acid"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Transactions & ACID" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which ACID property prevents concurrency anomalies such as **Dirty Reads** and **Lost Updates** when multiple transactions execute simultaneously?",
    },
    options: [
      { key: "A", markdown: "Consistency" },
      { key: "B", markdown: "Atomicity" },
      { key: "C", markdown: "Durability" },
      { key: "D", markdown: "Isolation" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "**Isolation** ensures concurrent transactions execute without interfering with each other's intermediate uncommitted state (controlled via locking or MVCC isolation levels).",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["transactions-acid"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Transactions & ACID" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown: "In **Relational Algebra**, which operators correspond to SQL's `WHERE` clause and `SELECT <columns>` clause respectively?",
    },
    options: [
      { key: "A", markdown: "Projection ($\\pi$) and Selection ($\\sigma$)" },
      { key: "B", markdown: "Selection ($\\sigma$) and Projection ($\\pi$)" },
      { key: "C", markdown: "Rename ($\\rho$) and Division ($\\div$)" },
      { key: "D", markdown: "Union ($\\cup$) and Join ($\\bowtie$)" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **Selection ($\\sigma$):** Unary operator that filters **rows (tuples)** → corresponds to SQL `WHERE`.\n- **Projection ($\\pi$):** Unary operator that picks **columns (attributes)** and removes duplicate tuples → corresponds to SQL `SELECT DISTINCT <cols>`.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Relational Algebra" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown: "In Relational Algebra, what is the primary use of the **Division ($\\div$)** operator?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "Dividing numeric column values" },
      { key: "B", markdown: "Answering queries involving a **'for all'** universal quantification condition (e.g., students enrolled in ALL courses)" },
      { key: "C", markdown: "Splitting one table vertically into two tables" },
      { key: "D", markdown: "Computing Cartesian products" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Relational **Division ($R \\div S$)** returns tuples in $R$ that are associated with **every** tuple in $S$ (e.g., 'Find sailors who reserved **all** boats').",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Relational Algebra" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "How does a **Natural Join ($\\bowtie$)** differ from an **Equi Join** in Relational Algebra / SQL?",
    },
    options: [
      { key: "A", markdown: "Natural Join uses inequality (`<`, `>`) operators" },
      { key: "B", markdown: "Natural Join automatically joins on all same-named columns and **eliminates the duplicate join column(s)**" },
      { key: "C", markdown: "Equi Join returns unmatched rows with `NULL`" },
      { key: "D", markdown: "Natural Join does not require common attributes" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **Theta Join:** Join with any condition (`=`, `<`, `>`, `<=`).\n- **Equi Join:** Theta join using only equality (`=`); keeps both join columns.\n- **Natural Join:** Equi join on identically named attributes that **projects out duplicate columns** automatically.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Relational Algebra" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "If relation $R$ has **5 tuples** and relation $S$ has **4 tuples**, how many tuples are in their **Cartesian Product** $R \\times S$?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "9" },
      { key: "B", markdown: "20" },
      { key: "C", markdown: "25" },
      { key: "D", markdown: "1" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "For $R \\times S$: **Cardinality (rows)** = $|R| \\times |S| = 5 \\times 4 = \\mathbf{20}$, and **Degree (columns)** = $\\text{deg}(R) + \\text{deg}(S)$.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Relational Algebra" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown:
        "Consider the relational table `Employee` containing **3 rows** (`E101`, `E102`, `E103`). What is the exact output of the following SQL statement?",
      code: "SELECT COUNT(*) FROM Employee, Employee, Employee;",
      codeLang: "sql",
    },
    options: [
      { key: "A", markdown: "`4`" },
      { key: "B", markdown: "`27`" },
      { key: "C", markdown: "`9`" },
      { key: "D", markdown: "`3`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Listing three tables separated by commas without a `WHERE` join condition computes a **3-way Cartesian Product (CROSS JOIN)**:\n$$3 \\times 3 \\times 3 = \\mathbf{27}$$",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "RBL", post: "ANE", year: 2021, raw: "RBL ANE 2021" }],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown:
        "Table `Employee` has **10 records**, with a `NOT NULL` and `UNIQUE` column `SALARY`. What number does the following SQL query print?",
      code: "SELECT COUNT(*) FROM Employee\nWHERE SALARY > ANY (SELECT SALARY FROM Employee);",
      codeLang: "sql",
    },
    options: [
      { key: "A", markdown: "`0`" },
      { key: "B", markdown: "`5`" },
      { key: "C", markdown: "`9`" },
      { key: "D", markdown: "`10`" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "`SALARY > ANY (...)` is `TRUE` whenever a salary is strictly greater than **at least one** salary in the table (i.e., strictly greater than the minimum salary). Because all 10 salaries are unique and non-null, every record except the single minimum salary matches → $10 - 1 = \\mathbf{9}$.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "Combined Bank", post: "AP", year: 2021, raw: "Combined Bank AP 2021" }],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Table `Employee` has **10 records**, with a `NOT NULL` and `UNIQUE` column `SALARY`. What does the following query print when **`ALL`** is used instead of `ANY`?",
      code: "SELECT COUNT(*) FROM Employee\nWHERE SALARY > ALL (SELECT SALARY FROM Employee);",
      codeLang: "sql",
    },
    options: [
      { key: "A", markdown: "`10`" },
      { key: "B", markdown: "`9`" },
      { key: "C", markdown: "`1`" },
      { key: "D", markdown: "`0`" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "`SALARY > ALL (...)` requires a salary to be strictly greater than **every** salary in the table — including itself! No number can be strictly greater than itself, so the query prints **`0`**.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "SQL Queries" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown: "How do you select all rows from the `student` table where `name` **starts with the letter `'r'`**?",
    },
    options: [
      { key: "A", markdown: "`SELECT * FROM student WHERE name LIKE 'r%';`" },
      { key: "B", markdown: "`SELECT * FROM student WHERE name LIKE '%r%';`" },
      { key: "C", markdown: "`SELECT * FROM student WHERE name LIKE '%r';`" },
      { key: "D", markdown: "`SELECT * FROM student WHERE name LIKE '_r%';`" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "SQL `LIKE` wildcards:\n- **`%`** matches **zero or more** characters (`'r%'` = starts with `r`, `'%r'` = ends with `r`, `'%r%'` = contains `r`).\n- **`_`** matches **exactly one** character (`'_r%'` = `r` as the 2nd character).",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [{ org: "SBL, JBL", post: "ADB", year: 2021, raw: "SBL, JBL ADB 2021" }],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown: "Which SQL statement correctly finds the **second highest mark** from the `STUDENT` table using `NOT IN`?",
    },
    options: [
      { key: "A", markdown: "`SELECT MAX(marks) FROM STUDENT WHERE marks NOT IN (SELECT MAX(marks) FROM STUDENT);`" },
      { key: "B", markdown: "`SELECT MAX(marks) FROM STUDENT WHERE marks IN (SELECT MAX(marks) FROM STUDENT);`" },
      { key: "C", markdown: "`SELECT MAX(marks) FROM STUDENT;`" },
      { key: "D", markdown: "`SELECT MAX(marks) FROM STUDENT WHERE marks NOT IN (SELECT MIN(marks) FROM STUDENT);`" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "The inner subquery finds the overall maximum mark; excluding it via `NOT IN` (or `<`) and taking `MAX(marks)` over the remaining rows returns the **second highest mark**.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Combined Bank", post: "AME, SO (IT)", year: 2021, raw: "Combined Bank AME, SO (IT) 2021" }],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown: "In Oracle SQL, which command is used to **recompile** an invalid View?",
    },
    options: [
      { key: "A", markdown: "`COMPILE VIEW`" },
      { key: "B", markdown: "`DEFINE VIEW`" },
      { key: "C", markdown: "`ALTER VIEW`" },
      { key: "D", markdown: "`REBUILD VIEW`" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "In Oracle SQL, **`ALTER VIEW view_name COMPILE;`** recompiles a view whose underlying base table was modified.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "SBL, JBL", post: "O (IT/ICT)", year: 2019, raw: "SBL, JBL O(IT/ICT) 2019" }],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "bank",
    stem: {
      markdown: "What does the following Oracle SQL `ROUND` statement print?",
      code: "SELECT ROUND(45.926, -1) FROM DUAL;",
      codeLang: "sql",
    },
    options: [
      { key: "A", markdown: "Syntax Error (negative precision is illegal)" },
      { key: "B", markdown: "`45.9`" },
      { key: "C", markdown: "`46`" },
      { key: "D", markdown: "`50`" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "A **negative** second argument in `ROUND(num, -1)` rounds to the nearest **tens** place (left of the decimal point). Since `45.926` is $\\ge 45$, it rounds up to **`50`** (whereas `ROUND(44.678, -1)` prints `40`).",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Chapter Model Test" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown: "What is the exact output of the following Oracle SQL `SUBSTR` / `INSTR` statement?",
      code: "SELECT SUBSTR('123456789', INSTR('abcabcabc', 'b'), 4) FROM DUAL;",
      codeLang: "sql",
    },
    options: [
      { key: "A", markdown: "`6789`" },
      { key: "B", markdown: "`2345`" },
      { key: "C", markdown: "`1234`" },
      { key: "D", markdown: "`456789`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "1. `INSTR('abcabcabc', 'b')` finds the 1-indexed position of the first `'b'` → **`2`**.\n2. `SUBSTR('123456789', 2, 4)` extracts **4 characters** starting at index **2** → **`2345`**.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "SQL Queries" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown: "Determine the exact output of the following Oracle SQL statement:",
      code: "SELECT SUBSTR('abcdefghij', INSTR('123321234', '2', 3, 2), 2) FROM DUAL;",
      codeLang: "sql",
    },
    options: [
      { key: "A", markdown: "`gh`" },
      { key: "B", markdown: "`ef`" },
      { key: "C", markdown: "`bc`" },
      { key: "D", markdown: "`ab`" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "`INSTR(str, pattern, start_pos, nth)` searches `'123321234'` starting at position **3** for the **2nd** occurrence of `'2'`:\n- 1st `'2'` at/after pos 3 is at pos `5`; 2nd `'2'` is at pos **`7`**.\n- `SUBSTR('abcdefghij', 7, 2)` takes 2 characters starting at position 7 (`'g'`) → **`gh`**.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "hard",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "SQL Queries" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "What does the following SQL query output?",
      code: "SELECT 'Hi' FROM DUAL WHERE NULL = NULL;",
      codeLang: "sql",
    },
    options: [
      { key: "A", markdown: "`Hi`" },
      { key: "B", markdown: "`TRUE`" },
      { key: "C", markdown: "`FALSE`" },
      { key: "D", markdown: "Nothing (0 rows returned)" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "In SQL's **3-valued logic** (`TRUE`, `FALSE`, `UNKNOWN`), `NULL` represents an unknown/absent value. Comparing `NULL = NULL` evaluates to **`UNKNOWN`** (never `TRUE`), so the `WHERE` filter rejects the row and returns **nothing**. Always use **`IS NULL`** / **`IS NOT NULL`**.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "SQL Queries" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "What pattern does the SQL condition `WHERE feature LIKE '%0%0%'` match?",
    },
    options: [
      { key: "A", markdown: "Strings beginning with `'00'`" },
      { key: "B", markdown: "Strings ending with `'00'`" },
      { key: "C", markdown: "Strings containing **at least two `'0'` characters** at any position" },
      { key: "D", markdown: "Strings containing exactly two characters" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "Each `%` matches zero or more arbitrary characters, so `'%0%0%'` matches any string that contains **two or more `'0'`s** anywhere inside the string (contiguous or separated).",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "SQL Queries" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Which standard SQL statement correctly deletes a column named `ColumnName` from `TableName`?",
    },
    options: [
      { key: "A", markdown: "`MODIFY TABLE TableName DROP COLUMN ColumnName;`" },
      { key: "B", markdown: "`DELETE COLUMN ColumnName FROM TableName;`" },
      { key: "C", markdown: "`ALTER TABLE TableName DROP COLUMN ColumnName;`" },
      { key: "D", markdown: "`UPDATE TABLE TableName REMOVE ColumnName;`" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "Schema changes to existing tables use **`ALTER TABLE`**:\n- Drop column: `ALTER TABLE TableName DROP COLUMN ColumnName;`\n- Add column: `ALTER TABLE TableName ADD ColumnName DataType;`",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "SQL Queries" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "If `SELECT column1 FROM myTable;` returns **10 rows**, how many rows will `SELECT ALL column1 FROM myTable;` return?",
    },
    options: [
      { key: "A", markdown: "Fewer than 10 rows (removes duplicates)" },
      { key: "B", markdown: "More than 10 rows" },
      { key: "C", markdown: "**Exactly 10 rows** (`ALL` is the default behavior of `SELECT`)" },
      { key: "D", markdown: "Syntax Error (`ALL` is invalid in `SELECT`)" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "In SQL `SELECT`, **`ALL`** (keep duplicates) is the implicit default, whereas **`DISTINCT`** eliminates duplicate rows from the result set.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "SQL Queries" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Which of the following is **NOT** a standard SQL constraint keyword?",
    },
    options: [
      { key: "A", markdown: "`PRIMARY KEY`" },
      { key: "B", markdown: "`ALTERNATE KEY`" },
      { key: "C", markdown: "`FOREIGN KEY`" },
      { key: "D", markdown: "`UNIQUE`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Standard SQL constraints are `PRIMARY KEY`, `FOREIGN KEY`, `UNIQUE`, `NOT NULL`, `CHECK`, and `DEFAULT`. While *Alternate Key* is a relational theory concept, SQL implements it using the **`UNIQUE`** (and `NOT NULL`) constraint rather than an `ALTERNATE KEY` keyword.",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "SQL Queries" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "In Data Warehousing, what does the acronym **ETL** stand for, and what is the primary role of **XPath** in XML databases?",
    },
    options: [
      { key: "A", markdown: "Execute, Transfer, Log; XPath styles XML pages" },
      { key: "B", markdown: "**Extract, Transform, Load**; **XPath** queries and navigates elements & attributes inside an XML document" },
      { key: "C", markdown: "Encode, Truncate, Link; XPath compiles SQL queries" },
      { key: "D", markdown: "Extract, Translate, Lock; XPath encrypts XML" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **ETL (Extract, Transform, Load)** extracts data from operational sources, cleans/transforms it to warehouse rules, and loads it into a Data Warehouse.\n- **XPath** uses path expressions to select and navigate XML elements/attributes (and forms the foundation of **XQuery**).",
    },
    subjectSlug: "dbms-sql",
    topicSlugs: ["sql-queries"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "DBMS & SQL", section: "Data Warehouse & XML" },
  },
];
