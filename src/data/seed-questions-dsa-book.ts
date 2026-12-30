import type { SeedQuestionInput } from "./seed-questions-it-book";

/**
 * Verified Data Structures & Algorithms MCQ set covering Asymptotic Complexity,
 * Linked Lists, Stack/Queue, Trees, Graphs, Searching/Sorting, Expression Parsing,
 * Greedy, Dynamic Programming, Backtracking, and NP-Completeness.
 */
export const SEED_QUESTIONS_DSA_BOOK: SeedQuestionInput[] = [
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown: "The step-by-step finite sequence of instructions that solves a computational problem is called:",
    },
    options: [
      { key: "A", markdown: "An algorithm" },
      { key: "B", markdown: "A list" },
      { key: "C", markdown: "A plan" },
      { key: "D", markdown: "A sequential structure" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "An **Algorithm** is a finite, unambiguous, step-by-step procedure that takes zero or more inputs and produces at least one output. Its five classical criteria (Knuth) are: *Input, Output, Definiteness, Finiteness, and Effectiveness*.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["complexity-sorting"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [
      { org: "BREB", post: "AJE", year: 2019, raw: "BREB AJE 2019" },
      { org: "Combined Bank", post: "AME", year: 2018, raw: "Combined Bank AME 2018" },
    ],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown: "An algorithm design technique that reuses results computed in previous steps (subproblems) to avoid redundant calculation is called:",
    },
    options: [
      { key: "A", markdown: "Brute force" },
      { key: "B", markdown: "Divide and conquer" },
      { key: "C", markdown: "Dynamic programming" },
      { key: "D", markdown: "Random sampling" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**Dynamic Programming (DP)** stores solutions to overlapping subproblems (via memoization or tabulation) so each subproblem is computed only once.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["complexity-sorting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Combined Bank", post: "AP", year: 2018, raw: "Combined Bank AP 2018" }],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown: "Which of the following data structures are **linear** data structures?",
    },
    options: [
      { key: "A", markdown: "Strings" },
      { key: "B", markdown: "Lists" },
      { key: "C", markdown: "Queues" },
      { key: "D", markdown: "All of the above" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "- **Linear Data Structures:** Arrays, Strings, Linked Lists, Stacks, Queues (elements arranged sequentially).\n- **Non-Linear Data Structures:** Trees, Graphs, Heaps (hierarchical or network relationships).",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [{ org: "PKB", post: "AP", year: 2018, raw: "PKB AP 2018" }],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "The time factor when determining the efficiency of an algorithm is measured primarily by:",
    },
    options: [
      { key: "A", markdown: "Counting microseconds on a specific CPU" },
      { key: "B", markdown: "Counting the number of key (basic) operations" },
      { key: "C", markdown: "Counting the total lines of source code" },
      { key: "D", markdown: "Counting the kilobytes occupied by the binary" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Machine-independent time complexity measures how the **number of key operations** (comparisons, swaps, multiplications) grows as a function of input size $n$, independent of hardware clock speed.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["complexity-sorting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Algorithm Analysis" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "When does the **worst case** occur in the Linear Search algorithm?",
    },
    options: [
      { key: "A", markdown: "Item is somewhere near the middle of the array" },
      { key: "B", markdown: "Item is the first element of the array" },
      { key: "C", markdown: "Item is at index 1" },
      { key: "D", markdown: "Item is the last element in the array or is not present at all" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "Linear Search scans elements sequentially from index `0` to `n - 1`.\n- **Best Case:** $O(1)$ (found at first element).\n- **Worst Case:** $O(n)$ (found at the last element or absent after checking all $n$ items).",
    },
    subjectSlug: "dsa",
    topicSlugs: ["complexity-sorting"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Searching" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown: "Both **Kruskal's** and **Prim's** algorithms follow which design paradigm and produce what output?",
    },
    options: [
      { key: "A", markdown: "Dynamic Programming — Shortest Path Tree" },
      { key: "B", markdown: "Divide and Conquer — Maximum Spanning Tree" },
      { key: "C", markdown: "Greedy Method — Minimum Spanning Tree (MST)" },
      { key: "D", markdown: "Backtracking — Topological Order" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "Both **Kruskal's** (edge-based, sorts edges by weight) and **Prim's** (vertex-based, grows tree from a start node) are **Greedy** algorithms that compute a **Minimum Spanning Tree (MST)** of a connected weighted undirected graph.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Graph Algorithms" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Which statement accurately describes **Dijkstra's algorithm**?",
    },
    options: [
      { key: "A", markdown: "Uses both greedy and dynamic approaches to find all-pairs shortest paths" },
      { key: "B", markdown: "Uses dynamic programming to handle negative-weight cycles" },
      { key: "C", markdown: "Uses a **greedy approach** to compute **single-source shortest paths** to all other vertices (non-negative weights)" },
      { key: "D", markdown: "Uses backtracking to find Hamiltonian cycles" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**Dijkstra's algorithm** greedily finalizes the closest unvisited vertex at each step to compute **single-source shortest paths** on graphs with **non-negative edge weights**.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Graph Algorithms" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "Which asymptotic notation represents the **tight bound** (both upper and lower bound) of an algorithm's growth rate?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$O$ (Big-O)" },
      { key: "B", markdown: "$\\Omega$ (Big-Omega)" },
      { key: "C", markdown: "$\\Theta$ (Big-Theta)" },
      { key: "D", markdown: "$o$ (Little-o)" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "| Notation | Bound Type | Meaning |\n| :--- | :--- | :--- |\n| **$O$ (Big-O)** | Upper bound | $f(n) \\le c \\cdot g(n)$ |\n| **$\\Omega$ (Big-Omega)** | Lower bound | $f(n) \\ge c \\cdot g(n)$ |\n| **$\\Theta$ (Big-Theta)** | **Tight bound** | $c_1 g(n) \\le f(n) \\le c_2 g(n)$ |\n| **$o$ (Little-o)** | Strictly smaller | $\\lim_{n\\to\\infty} f(n)/g(n) = 0$ |",
    },
    subjectSlug: "dsa",
    topicSlugs: ["complexity-sorting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Asymptotic Analysis" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown: "What is the time complexity of the following loop?",
      code: "for (int i = 1; i <= n; i = i * 2) {\n    // constant work O(1)\n}",
      codeLang: "c",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$O(n)$" },
      { key: "B", markdown: "$O(\\log n)$" },
      { key: "C", markdown: "$O(n^2)$" },
      { key: "D", markdown: "$O(1)$" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "`i` takes values $1, 2, 4, 8, \\dots, 2^k \\le n$. Solving $2^k = n$ yields $k = \\log_2 n$ iterations, giving time complexity **$O(\\log n)$**.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["complexity-sorting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Asymptotic Analysis" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "In a **singly linked list** (with a `head` pointer), what is the time complexity to insert a new node at the **beginning**?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$O(n)$" },
      { key: "B", markdown: "$O(\\log n)$" },
      { key: "C", markdown: "$O(1)$" },
      { key: "D", markdown: "$O(n^2)$" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "Inserting at the head requires only two pointer updates (`newNode->next = head; head = newNode;`), taking constant **$O(1)$** time regardless of list length.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Linked List" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "In a non-empty **Circular Doubly Linked List**, which pointer condition is always **TRUE**?",
    },
    options: [
      { key: "A", markdown: "`head->prev == NULL`" },
      { key: "B", markdown: "`tail->next == NULL`" },
      { key: "C", markdown: "`head->prev == tail` and `tail->next == head`" },
      { key: "D", markdown: "Traversal is only possible in the forward direction" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "A Circular Doubly Linked List has **no `NULL` links**: the last node's `next` points back to `head`, and `head`'s `prev` points directly to `tail`, enabling $O(1)$ bidirectional wrap-around.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Linked List" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Why is a **Circular Queue** introduced over a standard array-based Linear Queue?",
    },
    options: [
      { key: "A", markdown: "To convert FIFO into LIFO" },
      { key: "B", markdown: "To eliminate the `front` pointer" },
      { key: "C", markdown: "To overcome **memory wastage** by reusing freed slots at the front via modulo wrap-around" },
      { key: "D", markdown: "To allow $O(1)$ sorting of elements" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "In a linear array queue, slots vacated by `dequeue()` at the front cannot be reused once `rear == size - 1`. A **Circular Queue** wraps `(rear + 1) % size` back to index `0`, eliminating wasted space.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Stack & Queue" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "A linear list in which **insertion and deletion** can be performed at **both ends** is called a:",
    },
    options: [
      { key: "A", markdown: "Circular Queue" },
      { key: "B", markdown: "Priority Queue" },
      { key: "C", markdown: "Deque (Double-Ended Queue)" },
      { key: "D", markdown: "Linear Queue" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "A **Deque** (*Double-Ended Queue*) supports `insertFront`, `insertRear`, `deleteFront`, and `deleteRear`. Its two restricted variants are **Input-restricted deque** (insert at 1 end, delete at both) and **Output-restricted deque** (delete at 1 end, insert at both).",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Stack & Queue" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown:
        "To implement Dijkstra's shortest path algorithm on **unweighted graphs** so that it runs in **linear time $O(V + E)$**, which data structure should be used?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "Queue" },
      { key: "B", markdown: "Stack" },
      { key: "C", markdown: "Binary Heap" },
      { key: "D", markdown: "B-Tree" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "When all edges have equal weight (unweighted graph), Dijkstra's algorithm reduces directly to **Breadth-First Search (BFS)** using a simple FIFO **Queue**, achieving optimal linear time **$O(V + E)$**.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "Combined Bank", post: "AP", year: 2021, raw: "Combined Bank AP 2021" }],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Previous Year Questions" },
  },
  {
    language: "mixed",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "LIFO (Last-In-First-Out) data structure কোনটি?",
    },
    options: [
      { key: "A", markdown: "Queue" },
      { key: "B", markdown: "Stack" },
      { key: "C", markdown: "Priority Queue" },
      { key: "D", markdown: "Graph" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Stack** হলো **LIFO (Last-In-First-Out)** ডেটা স্ট্রাকচার, যেখানে `push` ও `pop` উভয়ই `top` প্রান্তে ঘটে। বিপরীতে **Queue** হলো **FIFO (First-In-First-Out)**।",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [
      { org: "BPSC", post: "ANE", year: 2019, raw: "BPSC ANE 2019" },
      { org: "BPSC", post: "AME", year: 2022, raw: "BPSC AME 2022" },
    ],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown: "Which data structure is required to **evaluate a postfix (Reverse Polish) expression** and to implement **Undo/Redo** operations?",
    },
    options: [
      { key: "A", markdown: "Queue" },
      { key: "B", markdown: "Stack" },
      { key: "C", markdown: "Binary Tree" },
      { key: "D", markdown: "Hash Table" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Stack** powers postfix evaluation (push operands; pop two operands whenever an operator arrives), recursion call stacks, syntax/bracket balancing, and editor Undo/Redo history.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [
      { org: "ICB", post: "AP", year: 2017, raw: "ICB AP 2017" },
      { org: "PKB", post: "AP", year: 2018, raw: "PKB AP 2018" },
    ],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown:
        "Find the exact sequence of popped elements after executing the following **Stack** operations:\n`push(1), push(2), pop, push(1), push(2), pop, pop, pop, push(2), pop`",
    },
    options: [
      { key: "A", markdown: "`2 2 1 1 2`" },
      { key: "B", markdown: "`2 2 1 2 1`" },
      { key: "C", markdown: "`2 2 2 2 1`" },
      { key: "D", markdown: "`2 2 2 1 2`" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Step-by-step stack trace (bottom → top):\n1. `push(1), push(2)` → `[1, 2]` → `pop` prints **`2`** (stack: `[1]`)\n2. `push(1), push(2)` → `[1, 1, 2]` → `pop` prints **`2`**, `pop` prints **`1`**, `pop` prints **`1`** (stack: `[]`)\n3. `push(2)` → `[2]` → `pop` prints **`2`**\n\nOutput sequence = **`2 2 1 1 2`**.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "Bangladesh Bank", post: "AP", year: 2016, raw: "BB AP 2016" }],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown: "In a **full (strict) binary tree** (every node has either 0 or 2 children), if the number of **leaf nodes** is $L$, how many **internal nodes** are in the tree?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$L$" },
      { key: "B", markdown: "$L + 1$" },
      { key: "C", markdown: "$L - 1$" },
      { key: "D", markdown: "$2L$" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "Key Binary Tree identities:\n- Full binary tree with $I$ internal nodes and $L$ leaves: **$L = I + 1 \\implies I = L - 1$**.\n- Maximum nodes at level $l$ (root = 0): **$2^l$**.\n- Maximum total nodes in a binary tree of height $h$ (root = height 0): **$2^{h+1} - 1$**.\n- Total edges in any tree with $n$ nodes: **$n - 1$**.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Trees" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "In a **Threaded Binary Tree**, unused `NULL` child pointers are replaced by special pointers called **threads** for what purpose?",
    },
    options: [
      { key: "A", markdown: "To turn the tree into a Min-Heap" },
      { key: "B", markdown: "To point to inorder predecessor/successor so traversal runs without recursion or an explicit stack" },
      { key: "C", markdown: "To balance subtree heights automatically" },
      { key: "D", markdown: "To allow multiple parents per node" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "একটি **Threaded Binary Tree**-তে খালি `NULL` বাম/ডান পয়েন্টারগুলোতে **thread** বসানো হয় যা inorder predecessor বা successor নোডকে নির্দেশ করে—ফলে অতিরিক্ত stack বা recursion ছাড়াই দ্রুত tree traversal করা যায়।",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Trees" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown:
        "Suppose you have a **complete undirected graph ($K_4$)** with **4 nodes**. What is the maximum number of distinct **spanning trees** you can form?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "4" },
      { key: "B", markdown: "8" },
      { key: "C", markdown: "16" },
      { key: "D", markdown: "12" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "By **Cayley's Formula**, the total number of labeled spanning trees of a complete graph $K_n$ is:\n$$T(n) = n^{n - 2}$$\nFor $n = 4$: $4^{4 - 2} = 4^2 = \\mathbf{16}$. (If all edge weights are equal, all 16 are also Minimum Spanning Trees.)",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "Combined Bank", post: "AME, SO (IT)", year: 2021, raw: "Combined Bank AME, SO (IT) 2021" }],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown: "In which self-balancing binary search tree does the height of the left and right subtrees of every node differ by **at most 1**?",
    },
    options: [
      { key: "A", markdown: "General Binary Tree" },
      { key: "B", markdown: "Standard BST" },
      { key: "C", markdown: "AVL Tree" },
      { key: "D", markdown: "Binary Heap" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "In an **AVL Tree** (Adelson-Velsky & Landis), every node maintains a Balance Factor $\\text{BF} = h(L) - h(R) \\in \\{-1, 0, +1\\}$, guaranteeing **$O(\\log n)$** worst-case search, insertion, and deletion.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "SBL", post: "ADA", year: 2020, raw: "SBL ADA 2020" }],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Previous Year Questions" },
  },
  {
    language: "mixed",
    sourceCategory: "previous_year",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "নিচের কোন ডেটা স্ট্রাকচার দিয়ে একটি **Graph** (বিশেষত Sparse Graph) মেমরি-সাশ্রয়ীভাবে represent করা যায়?",
    },
    options: [
      { key: "A", markdown: "Queue" },
      { key: "B", markdown: "Stack" },
      { key: "C", markdown: "Adjacency List" },
      { key: "D", markdown: "Binary Heap" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "Graph মূলত দুইভাবে represent করা হয়: **Adjacency Matrix** ($O(V^2)$ space) এবং **Adjacency List** ($O(V + E)$ space — Sparse Graph-এর জন্য সবচেয়ে মেমরি-সাশ্রয়ী)।",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "ANE", year: 2019, raw: "BPSC ANE 2019" }],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown: "What is the maximum number of edges possible in a **simple undirected graph** with **5 vertices**?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "5" },
      { key: "B", markdown: "8" },
      { key: "C", markdown: "10" },
      { key: "D", markdown: "20" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "A simple undirected graph (no self-loops, no parallel edges) has at most:\n$$E_{\\max} = \\frac{n(n - 1)}{2} = \\frac{5 \\times 4}{2} = \\mathbf{10}$$\n(For a simple *directed* graph without self-loops, $E_{\\max} = n(n - 1) = 20$.)",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Graphs" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown: "Which shortest-path algorithm **may produce incorrect results** when a graph contains **negative edge weights**?",
    },
    options: [
      { key: "A", markdown: "Bellman-Ford Algorithm" },
      { key: "B", markdown: "Floyd-Warshall Algorithm" },
      { key: "C", markdown: "Dijkstra's Algorithm" },
      { key: "D", markdown: "Johnson's Algorithm" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**Dijkstra's algorithm** assumes once a vertex is popped as minimum-distance, no longer path can reduce its distance — an assumption violated by **negative edge weights**. Use **Bellman-Ford** (single-source) or **Floyd-Warshall** (all-pairs) when negative weights exist (without negative cycles).",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Graph Algorithms" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown: "Which of the following is **NOT** an in-place sorting algorithm?",
    },
    options: [
      { key: "A", markdown: "Insertion Sort" },
      { key: "B", markdown: "Selection Sort" },
      { key: "C", markdown: "Merge Sort" },
      { key: "D", markdown: "Heap Sort" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "Standard array-based **Merge Sort** requires **$O(n)$ auxiliary memory** for merging sorted halves, so it is **not** in-place. Insertion Sort, Selection Sort, Bubble Sort, and Heap Sort all run in **$O(1)$ extra space**.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["complexity-sorting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Combined Bank", post: "AP", year: 2021, raw: "Combined Bank AP 2021" }],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown: "What is the **average-case** time complexity of the **Binary Search** algorithm on a sorted array of size $n$?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$O(n / 2)$" },
      { key: "B", markdown: "$O(n \\log n)$" },
      { key: "C", markdown: "$O(\\log n)$" },
      { key: "D", markdown: "$O(1)$" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "Binary Search halves the search interval at every comparison ($T(n) = T(n/2) + O(1)$):\n- **Best Case:** $O(1)$ (target is the middle element)\n- **Average & Worst Case:** **$O(\\log n)$**.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["complexity-sorting"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [
      { org: "Combined Bank", post: "SO (IT)", year: 2021, raw: "Combined Bank SO (IT) 2021" },
      { org: "ICB", post: "AP", year: 2017, raw: "ICB AP 2017" },
    ],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown: "Which of the following is a correct characteristic of **Selection Sort**?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "Time complexity is $O(n)$ in the best case" },
      { key: "B", markdown: "It is a non-comparison-based sorting algorithm" },
      { key: "C", markdown: "Time complexity is $O(n^2)$ in best, average, and worst cases (and at most $n - 1$ swaps)" },
      { key: "D", markdown: "It is not an in-place sorting algorithm" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**Selection Sort** scans the unsorted portion to select the minimum element on every pass, so it always executes $\\frac{n(n-1)}{2}$ comparisons (**$\\Theta(n^2)$** in best, average, and worst cases), is **in-place ($O(1)$ space)**, **unstable**, and performs at most **$n - 1$ swaps**.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["complexity-sorting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Combined Bank", post: "AME, SO (IT)", year: 2021, raw: "Combined Bank AME, SO (IT) 2021" }],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown: "What is the standard worst-case time complexity of **Bubble Sort**?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$O(n)$" },
      { key: "B", markdown: "$O(\\log n)$" },
      { key: "C", markdown: "$O(n^2)$" },
      { key: "D", markdown: "$O(n \\log n)$" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**Bubble Sort** compares and swaps adjacent out-of-order elements across nested passes:\n- **Worst / Average Case:** **$O(n^2)$**\n- **Best Case (optimized with swapped flag on sorted array):** **$O(n)$**.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["complexity-sorting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [
      { org: "PKB", post: "AP", year: 2019, raw: "PKB AP 2019" },
      { org: "Combined Bank", post: "AME", year: 2018, raw: "Combined Bank AME 2018" },
    ],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Previous Year Questions" },
  },
  {
    language: "mixed",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "What are the **worst-case** time complexities of **Normal Quick Sort** and **Randomized Quick Sort** respectively?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$O(n^2),\\; O(n \\log n)$" },
      { key: "B", markdown: "$O(n^2),\\; O(n^2)$" },
      { key: "C", markdown: "$O(n \\log n),\\; O(n^2)$" },
      { key: "D", markdown: "$O(n \\log n),\\; O(n \\log n)$" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Note:** Normal Quick Sort-এ খারাপ pivot (সবচেয়ে ছোট বা বড়) নিলে worst case **$O(n^2)$** হয়। **Randomized Quick Sort**-এ এলোমেলো pivot নেওয়ায় *expected* (average) সময় $O(n \\log n)$ হয়, কিন্তু অত্যন্ত কম সম্ভাবনায় তাত্ত্বিক **worst case-ও $O(n^2)$**-ই থাকে!",
    },
    subjectSlug: "dsa",
    topicSlugs: ["complexity-sorting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "hard",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Sorting" },
  },
  {
    language: "mixed",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown: "What is the **postfix** expression of the infix string `a + (b - c) * d`?",
    },
    options: [
      { key: "A", markdown: "`abc-d*+`" },
      { key: "B", markdown: "`abcd-*+`" },
      { key: "C", markdown: "`ad*bc-+`" },
      { key: "D", markdown: "`abc-d+*`" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**ধাপসমূহ:**\n1. প্রথমে bracket: `(b - c)` → `bc-`\n2. এরপর multiplication (`*` > `+`): `(bc-) * d` → `bc-d*`\n3. শেষে addition: `a + (bc-d*)` → **`abc-d*+`**।",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [
      { org: "Combined Bank", post: "AME, SO (IT)", year: 2021, raw: "Combined Bank AME, SO (IT) 2021" },
      { org: "SBL", post: "ADA", year: 2020, raw: "SBL ADA 2020" },
    ],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "What is the result of evaluating the **prefix** expression `*/b+-dacd`, where `a = 3, b = 6, c = 1, d = 5`?",
    },
    options: [
      { key: "A", markdown: "`0`" },
      { key: "B", markdown: "`5`" },
      { key: "C", markdown: "`10`" },
      { key: "D", markdown: "`15`" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "Evaluate prefix right-to-left (or recursively):\n- `- d a` = `5 - 3 = 2`\n- `+ (- d a) c` = `2 + 1 = 3`\n- `/ b 3` = `6 / 3 = 2`\n- `* 2 d` = `2 * 5` = **`10`**.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Expression Parsing" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "What is the value of the **prefix** expression `+, -, *, 3, 2, /, 8, 4, 1`?",
    },
    options: [
      { key: "A", markdown: "`12`" },
      { key: "B", markdown: "`11`" },
      { key: "C", markdown: "`5`" },
      { key: "D", markdown: "`4`" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "Parsing `+, (-, (*, 3, 2), (/, 8, 4)), 1`:\n1. `* 3 2` = `6`\n2. `/ 8 4` = `2`\n3. `- 6 2` = `4`\n4. `+ 4 1` = **`5`**.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Expression Parsing" },
  },
  {
    language: "mixed",
    sourceCategory: "website_practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Which sorting algorithm is predominantly used for **External Sorting** (when the dataset is too large to fit inside RAM)?",
    },
    options: [
      { key: "A", markdown: "Bubble Sort" },
      { key: "B", markdown: "Quick Sort" },
      { key: "C", markdown: "Merge Sort" },
      { key: "D", markdown: "Insertion Sort" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**External Merge Sort** বিশাল ডেটাকে ছোট ছোট sorted run-এ ভাগ করে ডিস্কে লেখে এবং পরে $k$-way sequential merge করে। ডিস্কে sequential read/write অত্যন্ত দ্রুত হওয়ায় **Merge Sort** External Sorting-এর সেরা পদ্ধতি।",
    },
    subjectSlug: "dsa",
    topicSlugs: ["complexity-sorting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Website Based Practice MCQ" },
  },
  {
    language: "en",
    sourceCategory: "website_practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Using the standard stack-based algorithm to check balanced parentheses on `(()(()()))`, what is the **maximum number of `'('` characters** on the stack at any one time?",
    },
    options: [
      { key: "A", markdown: "`1`" },
      { key: "B", markdown: "`2`" },
      { key: "C", markdown: "`3`" },
      { key: "D", markdown: "`4`" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "Track stack height character by character:\n`(` → 1, `(` → 2, `)` → 1, `(` → 2, `(` → **3**, `)` → 2, `(` → **3**, `)` → 2, `)` → 1, `)` → 0.\n\nMaximum stack size = **`3`**.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Website Based Practice MCQ" },
  },
  {
    language: "en",
    sourceCategory: "website_practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Consider the following two statements about **NP-Completeness**:\n- **I.** The theory of NP-completeness provides a method for obtaining polynomial-time algorithms for NP problems.\n- **II.** All NP-Complete problems are NP-Hard.\n\nWhich option is correct?",
    },
    options: [
      { key: "A", markdown: "I is FALSE and II is TRUE" },
      { key: "B", markdown: "I is TRUE and II is FALSE" },
      { key: "C", markdown: "Both I and II are TRUE" },
      { key: "D", markdown: "Both I and II are FALSE" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "- **I is FALSE:** NP-completeness identifies intractable problems unlikely to have polynomial-time algorithms (unless $P = NP$).\n- **II is TRUE:** By definition, a problem $L$ is **NP-Complete** iff $L \\in \\text{NP}$ **AND** $L$ is **NP-Hard**.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["complexity-sorting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Website Based Practice MCQ" },
  },
  {
    language: "en",
    sourceCategory: "website_practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Three sorted files $x_1, x_2, x_3$ have lengths **30, 20, and 10** records respectively. Using the **Optimal Merge Pattern** (Greedy), what is the minimum total number of record movements to merge all three files?",
    },
    options: [
      { key: "A", markdown: "`110`" },
      { key: "B", markdown: "`60`" },
      { key: "C", markdown: "`90`" },
      { key: "D", markdown: "`50`" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**Greedy Optimal Merge Pattern** always merges the **two smallest** files first:\n1. Merge `10 + 20 = 30` (cost = `30`)\n2. Merge `30 + 30 = 60` (cost = `60`)\n\nTotal optimal merge cost = `30 + 60` = **`90`** (merging 30+20 first would cost `50 + 60 = 110`).",
    },
    subjectSlug: "dsa",
    topicSlugs: ["complexity-sorting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Website Based Practice MCQ" },
  },
  {
    language: "en",
    sourceCategory: "website_practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "Which algorithm design paradigms correctly solve the **Fractional Knapsack** and **0/1 Knapsack** problems optimally?",
    },
    options: [
      { key: "A", markdown: "Both are solved optimally by the Greedy method" },
      { key: "B", markdown: "Fractional Knapsack → **Greedy** (sort by profit/weight ratio); 0/1 Knapsack → **Dynamic Programming**" },
      { key: "C", markdown: "Fractional Knapsack → Backtracking; 0/1 Knapsack → Greedy" },
      { key: "D", markdown: "Both require Divide and Conquer" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **Fractional Knapsack:** Taking items greedily in descending order of $P_i / W_i$ guarantees an optimal solution in $O(n \\log n)$.\n- **0/1 Knapsack:** Items cannot be split, so Greedy fails; **Dynamic Programming** (or Branch & Bound) finds the optimal value in $O(nW)$.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["complexity-sorting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Website Based Practice MCQ" },
  },
  {
    language: "en",
    sourceCategory: "website_practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "To which of the following data structures can **Binary Search** **NOT** be efficiently applied in $O(\\log n)$ time?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "Sorted linked list" },
      { key: "B", markdown: "Sorted linear array" },
      { key: "C", markdown: "Balanced Binary Search Tree" },
      { key: "D", markdown: "Sorted dynamic array (`ArrayList`/`vector`)" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Binary Search requires **$O(1)$ random access** to jump directly to the midpoint `mid`. A **sorted linked list** only supports sequential traversal ($O(n)$ to reach the middle), degrading binary search to $O(n)$.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["complexity-sorting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Website Based Practice MCQ" },
  },
];
