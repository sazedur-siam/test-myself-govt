import type { SeedQuestionInput } from "./seed-questions-it-book";

/**
 * Researched high-yield Data Structures & Algorithms questions aligned with
 * Bangladesh Bank IT, BPSC Assistant Programmer, and BUET/MIST Power Sector exams.
 * Covers Master Theorem, Sorting Stability & Lower Bounds, Non-Comparison Sorts,
 * Heap Build Complexity, Hashing/Probing, Tries, Union-Find, Topological Sort,
 * Shortest Paths, DP Requirements, KMP String Matching, and Tree Reconstruction.
 */
export const SEED_QUESTIONS_DSA_RESEARCHED: SeedQuestionInput[] = [
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Using the **Master Theorem**, what is the tight asymptotic solution to the recurrence relation $T(n) = 2T(n/2) + n$?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$\\Theta(n)$" },
      { key: "B", markdown: "$\\Theta(n \\log n)$" },
      { key: "C", markdown: "$\\Theta(n^2)$" },
      { key: "D", markdown: "$\\Theta(\\log n)$" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "For $T(n) = aT(n/b) + f(n)$ with $a = 2, b = 2, f(n) = n$:\n- Compute $n^{\\log_b a} = n^{\\log_2 2} = n^1 = n$.\n- Since $f(n) = \\Theta(n^{\\log_b a})$ (**Master Theorem Case 2**), $T(n) = \\mathbf{\\Theta(n \\log n)}$ (the exact recurrence of Merge Sort).",
    },
    subjectSlug: "dsa",
    topicSlugs: ["complexity-sorting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "Power AE (ICT)", raw: "BUET / Bank AP High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Recurrences & Master Theorem" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Using the **Master Theorem**, what is the tight bound for $T(n) = 2T(n/2) + c$ (where $c$ is a positive constant)?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$\\Theta(\\log n)$" },
      { key: "B", markdown: "$\\Theta(n)$" },
      { key: "C", markdown: "$\\Theta(n \\log n)$" },
      { key: "D", markdown: "$\\Theta(n^2)$" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Here $a = 2, b = 2 \\implies n^{\\log_2 2} = n$, while $f(n) = c = O(n^{1 - \\epsilon})$ (**Master Theorem Case 1**). Work is dominated by the leaves, yielding **$T(n) = \\Theta(n)$**.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["complexity-sorting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "AE (CSE/ICT)", raw: "BUET Recurrence Classic" }],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Recurrences & Master Theorem" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which set contains **ONLY stable** sorting algorithms (preserving the relative order of records with equal keys)?",
    },
    options: [
      { key: "A", markdown: "Quick Sort, Heap Sort, Selection Sort" },
      { key: "B", markdown: "Merge Sort, Insertion Sort, Bubble Sort" },
      { key: "C", markdown: "Merge Sort, Heap Sort, Insertion Sort" },
      { key: "D", markdown: "Quick Sort, Shell Sort, Merge Sort" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "| Stability | Sorting Algorithms |\n| :--- | :--- |\n| **Stable** | **Merge Sort, Insertion Sort, Bubble Sort, Counting Sort, Radix Sort, TimSort** |\n| **Unstable (standard)** | **Quick Sort, Heap Sort, Selection Sort, Shell Sort** |",
    },
    subjectSlug: "dsa",
    topicSlugs: ["complexity-sorting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "SO / AP (IT)", raw: "Bank IT / BPSC Classic" }],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Sorting Properties" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "What is the theoretical **worst-case lower bound** on the number of comparisons required by **any comparison-based sorting algorithm** on $n$ elements?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$\\Omega(n)$" },
      { key: "B", markdown: "$\\Omega(n \\log n)$" },
      { key: "C", markdown: "$\\Omega(n^2)$" },
      { key: "D", markdown: "$\\Omega(\\log n)$" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A decision tree distinguishing all $n!$ permutations must have at least $n!$ leaves, so its height is at least $\\log_2(n!) = \\mathbf{\\Omega(n \\log n)}$ (by Stirling's approximation). Only **non-comparison** sorts (Counting, Radix, Bucket) can run in linear $O(n)$ under key constraints.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["complexity-sorting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT)", raw: "BUET / GATE Classic" }],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Sorting Theory" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which sorting algorithm sorts $n$ integers lying in a small known range $[0, k]$ in **$O(n + k)$** linear time without comparing elements directly?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "Heap Sort" },
      { key: "B", markdown: "Quick Sort" },
      { key: "C", markdown: "Counting Sort" },
      { key: "D", markdown: "Shell Sort" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**Counting Sort** counts occurrences of each key in an auxiliary array of size $k + 1$, running in **$O(n + k)$** time and space (and is also used as the stable subroutine inside **Radix Sort**).",
    },
    subjectSlug: "dsa",
    topicSlugs: ["complexity-sorting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "Assistant Programmer", raw: "Bank IT High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Linear-Time Sorting" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "What is the tight worst-case time complexity of **building a Binary Heap** (`buildHeap`) bottom-up (Floyd's algorithm) from an unsorted array of $n$ elements?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$O(\\log n)$" },
      { key: "B", markdown: "$O(n)$" },
      { key: "C", markdown: "$O(n \\log n)$" },
      { key: "D", markdown: "$O(n^2)$" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Classic BUET / Bank Exam Trap:** Although inserting $n$ elements one-by-one takes $O(n \\log n)$, bottom-up **`buildHeap` (heapify from $\\lfloor n/2 \\rfloor$ down to $0$)** runs in **$O(n)$** because most nodes sit near the bottom with tiny subtree height ($\\sum \\frac{n}{2^{h+1}} \\cdot O(h) = O(n)$).",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "hard",
    examTags: [{ org: "BUET Pattern", post: "Power AE / Bank AP", raw: "BUET / Bank AP Trap" }],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Heaps & Priority Queues" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "In a **0-indexed array representation** of a Complete Binary Tree (or Binary Heap), for a node stored at index `i`, what are the indices of its **left child**, **right child**, and **parent**?",
    },
    options: [
      { key: "A", markdown: "Left: `2i`, Right: `2i + 1`, Parent: `floor(i / 2)`" },
      { key: "B", markdown: "Left: `2i + 1`, Right: `2i + 2`, Parent: `floor((i - 1) / 2)`" },
      { key: "C", markdown: "Left: `i + 1`, Right: `i + 2`, Parent: `i - 1`" },
      { key: "D", markdown: "Left: `2i - 1`, Right: `2i`, Parent: `floor(i / 2)`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **0-indexed array (root at `0`):** Left = `2i + 1`, Right = `2i + 2`, Parent = `floor((i - 1) / 2)`.\n- **1-indexed array (root at `1`):** Left = `2i`, Right = `2i + 1`, Parent = `floor(i / 2)`.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "Assistant Programmer", raw: "BPSC / BUET Classic" }],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Heaps & Trees" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "In **Hash Table Open Addressing**, which collision-resolution technique suffers most severely from **Primary Clustering** (long contiguous runs of occupied slots)?",
    },
    options: [
      { key: "A", markdown: "Linear Probing" },
      { key: "B", markdown: "Double Hashing" },
      { key: "C", markdown: "Separate Chaining" },
      { key: "D", markdown: "Cuckoo Hashing" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "- **Linear Probing** ($h(k) + i$): Causes **Primary Clustering**.\n- **Quadratic Probing** ($h(k) + c_1 i + c_2 i^2$): Eliminates primary clustering, still has **Secondary Clustering**.\n- **Double Hashing** ($h_1(k) + i \\cdot h_2(k)$): Eliminates both primary and secondary clustering.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "Bank IT", post: "SO / AP (IT)", raw: "Bank IT / BUET High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Hashing" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which tree-based data structure is specifically designed for fast **prefix search, autocomplete, and IP longest-prefix matching** in $O(L)$ time (where $L$ is the key length)?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "Binary Heap" },
      { key: "B", markdown: "Trie (Prefix Tree)" },
      { key: "C", markdown: "Fenwick Tree" },
      { key: "D", markdown: "Spanning Tree" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A **Trie (Prefix Tree)** stores characters along edges so inserting or searching a word of length $L$ takes **$O(L)$** time regardless of how many million keys are stored.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "Assistant Programmer", raw: "Bank IT High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Advanced Trees" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Which auxiliary data structure allows **Kruskal's MST algorithm** to detect whether adding an edge creates a cycle in nearly constant amortized time $O(\\alpha(V))$?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "Priority Queue" },
      { key: "B", markdown: "Disjoint Set Union (Union-Find with Path Compression & Union by Rank)" },
      { key: "C", markdown: "Adjacency Matrix" },
      { key: "D", markdown: "Circular Queue" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Kruskal's algorithm sorts edges in $O(E \\log E)$ and uses **Disjoint Set Union (DSU / Union-Find)** with **Path Compression** and **Union by Rank** to test connectivity (`find(u) != find(v)`) and merge components in amortized **$O(\\alpha(V))$** (inverse Ackermann, practically $\\le 4$).",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "Power AE (ICT)", raw: "BUET / Bank AP High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Graph Algorithms" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown: "**Topological Sorting** is defined exclusively for which class of graphs?",
    },
    options: [
      { key: "A", markdown: "Any connected undirected graph" },
      { key: "B", markdown: "Directed Acyclic Graph (DAG)" },
      { key: "C", markdown: "Complete Bipartite Graph" },
      { key: "D", markdown: "Cyclic Weighted Graph" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A **Topological Sort** orders vertices so that for every directed edge $u \\to v$, $u$ appears before $v$. This exists **if and only if** the graph is a **DAG (Directed Acyclic Graph)** — computed in $O(V + E)$ using Kahn's BFS (in-degree queue) or DFS finish times.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT)", raw: "BUET / BPSC Classic" }],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Graph Algorithms" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Which shortest-path algorithm computes **All-Pairs Shortest Paths (APSP)** using Dynamic Programming in **$O(V^3)$** time?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "Dijkstra's Algorithm" },
      { key: "B", markdown: "Bellman-Ford Algorithm" },
      { key: "C", markdown: "Floyd-Warshall Algorithm" },
      { key: "D", markdown: "Prim's Algorithm" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "| Algorithm | Problem | Neg Weights? | Time Complexity |\n| :--- | :--- | :--- | :--- |\n| **BFS** | Single-Source (Unweighted) | N/A | $O(V + E)$ |\n| **Dijkstra** | Single-Source (Greedy) | No | $O((V + E)\\log V)$ |\n| **Bellman-Ford** | Single-Source (DP) | Yes (detects neg cycles) | $O(VE)$ |\n| **Floyd-Warshall** | **All-Pairs (DP)** | Yes (no neg cycles) | **$O(V^3)$** |",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT) / Bank AP", raw: "BUET / Bank Classic" }],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Shortest Paths" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "How many edge-relaxation iterations does the **Bellman-Ford algorithm** perform on a graph with $V$ vertices to guarantee shortest paths (and detect negative-weight cycles)?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$V - 1$ passes over all edges (plus 1 extra pass to detect negative cycles)" },
      { key: "B", markdown: "$\\log V$ passes over all edges" },
      { key: "C", markdown: "$E$ passes over all vertices" },
      { key: "D", markdown: "Only 1 single pass" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Any simple shortest path has at most **$V - 1$ edges**, so **Bellman-Ford** relaxes all $E$ edges **$V - 1$ times** ($O(VE)$). If any edge can still be relaxed on the $V$-th pass, a **negative-weight cycle** is reachable from the source.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT)", raw: "BUET Graph High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Shortest Paths" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "What are the **two essential properties** a problem must possess for **Dynamic Programming** to be applicable?",
    },
    options: [
      { key: "A", markdown: "Greedy Choice Property and Independent Subproblems" },
      { key: "B", markdown: "**Optimal Substructure** and **Overlapping Subproblems**" },
      { key: "C", markdown: "Sorted Input and Constant Extra Space" },
      { key: "D", markdown: "NP-Hardness and Polynomial Verification" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **Divide & Conquer** (Merge Sort, Quick Sort): Subproblems are **independent** (disjoint).\n- **Dynamic Programming** (0/1 Knapsack, LCS, Floyd-Warshall): Requires **Optimal Substructure** (Bellman's Principle of Optimality) + **Overlapping Subproblems**.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["complexity-sorting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "Assistant Programmer", raw: "BPSC / Bank Classic" }],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Dynamic Programming" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "What is the time complexity of the **Longest Common Subsequence (LCS)** DP algorithm for two strings of lengths $m$ and $n$, and why is 0/1 Knapsack $O(nW)$ called **pseudo-polynomial**?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "LCS is $O(m + n)$; 0/1 Knapsack is exponential in $n$" },
      { key: "B", markdown: "LCS is **$O(mn)$**; 0/1 Knapsack $O(nW)$ is polynomial in the *numeric value* of capacity $W$ (exponential in the bit-length $\\log W$)" },
      { key: "C", markdown: "LCS is $O(2^{m+n})$; 0/1 Knapsack is $O(n \\log W)$" },
      { key: "D", markdown: "Both run in $O(n \\log n)$" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **LCS** fills an $(m+1) \\times (n+1)$ table in **$O(mn)$** time.\n- **0/1 Knapsack** takes **$O(nW)$** time, which depends on the magnitude of integer $W$ rather than its input size in bits ($\\log_2 W$), making it **pseudo-polynomial** (and weakly NP-complete).",
    },
    subjectSlug: "dsa",
    topicSlugs: ["complexity-sorting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "hard",
    examTags: [{ org: "BUET Pattern", post: "Power AE (ICT)", raw: "BUET DP High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Dynamic Programming" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "What is the worst-case time complexity of the **KMP (Knuth-Morris-Pratt)** string-matching algorithm for finding a pattern of length $m$ inside a text of length $n$?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$O(n \\cdot m)$" },
      { key: "B", markdown: "$O(n + m)$" },
      { key: "C", markdown: "$O(n \\log m)$" },
      { key: "D", markdown: "$O(m^2)$" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Naive string matching takes $O(nm)$ in the worst case. **KMP** precomputes an LPS (Longest Proper Prefix-Suffix) failure array in $O(m)$ and scans the text without ever backtracking in $O(n)$, totaling **$O(n + m)$**.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["complexity-sorting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT)", raw: "BUET / Bank AP High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "String Algorithms" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which pair of tree traversals is sufficient to **uniquely reconstruct** any general Binary Tree (with distinct node keys)?",
    },
    options: [
      { key: "A", markdown: "Preorder and Postorder only" },
      { key: "B", markdown: "**Inorder + Preorder** (or **Inorder + Postorder**)" },
      { key: "C", markdown: "Level-order only" },
      { key: "D", markdown: "Inorder only" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Preorder** (first item = root) or **Postorder** (last item = root) identifies the root, while **Inorder** splits the remaining nodes into left and right subtrees. Without Inorder, Preorder + Postorder cannot uniquely determine a general binary tree (unless it is guaranteed to be a *full* binary tree).",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "Bank IT", post: "AP / SO (IT)", raw: "Bank IT / BUET Classic" }],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Trees" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "When deleting a node that has **both a left and a right child** in a **Binary Search Tree (BST)**, what value replaces the deleted node to preserve the BST property?",
    },
    options: [
      { key: "A", markdown: "The root of the entire tree" },
      { key: "B", markdown: "Its **Inorder Successor** (minimum node in right subtree) or **Inorder Predecessor** (maximum node in left subtree)" },
      { key: "C", markdown: "Any leaf node at random" },
      { key: "D", markdown: "Its left child's leftmost leaf" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Replacing a 2-child BST node with its **Inorder Successor** (leftmost node in its right subtree) or **Inorder Predecessor** (rightmost node in its left subtree) keeps all left keys smaller and all right keys larger, and that successor/predecessor has at most 1 child so it is trivial to remove.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "Officer (IT)", raw: "Bank IT / BPSC Classic" }],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Binary Search Trees" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "What is the time complexity of checking whether a direct edge `(u, v)` exists in an **Adjacency Matrix** versus an **Adjacency List**?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "Adjacency Matrix: $O(V)$, Adjacency List: $O(1)$" },
      { key: "B", markdown: "Adjacency Matrix: **$O(1)$**, Adjacency List: **$O(\\text{deg}(u))$**" },
      { key: "C", markdown: "Both are $O(1)$" },
      { key: "D", markdown: "Both are $O(V + E)$" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "| Operation | Adjacency Matrix | Adjacency List |\n| :--- | :--- | :--- |\n| **Space** | $O(V^2)$ | $O(V + E)$ |\n| **Check edge `(u, v)`** | **$O(1)$** (`M[u][v]`) | **$O(\\text{deg}(u))$** |\n| **Iterate neighbors of `u`** | $O(V)$ | $O(\\text{deg}(u))$ |",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT)", raw: "BUET / Bank Classic" }],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Graphs" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "When implementing a **FIFO Queue** using **two Stacks** (`inStack` for enqueue, `outStack` for dequeue transferring only when empty), what is the **amortized time complexity** per enqueue/dequeue operation?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$O(n)$" },
      { key: "B", markdown: "$O(\\log n)$" },
      { key: "C", markdown: "$O(1)$ amortized" },
      { key: "D", markdown: "$O(n^2)$" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "Each element is pushed onto `inStack` once, moved to `outStack` at most once, and popped from `outStack` once — at most 3 stack ops per element across its entire lifetime, yielding **$O(1)$ amortized** time per operation.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "Bank IT", post: "Assistant Programmer", raw: "Bank IT / Coding Interview Classic" }],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Stack & Queue" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "A dynamic array (such as C++ `std::vector` or Java `ArrayList`) doubles its capacity whenever it becomes full. What is the **amortized time complexity** of appending (`push_back` / `add`) an element?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$O(n)$" },
      { key: "B", markdown: "$O(\\log n)$" },
      { key: "C", markdown: "$O(1)$ amortized" },
      { key: "D", markdown: "$O(n \\log n)$" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "Although an occasional resize copies $k$ elements in $O(k)$, the geometric doubling series $1 + 2 + 4 + \\dots + n < 2n$ spreads total copy cost across $n$ insertions, yielding **$O(1)$ amortized** cost per append.",
    },
    subjectSlug: "dsa",
    topicSlugs: ["complexity-sorting"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT)", raw: "BUET Amortized Analysis" }],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Amortized Analysis" },
  },
  {
    language: "mixed",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "একটি **Unbalanced Binary Search Tree (BST)**-এ আগে থেকেই sorted ডেটা (`10, 20, 30, 40, 50`) একে একে insert করলে ট্রি-টি Skewed হয়ে যায় এবং search-এর worst-case time complexity কত হয়?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$O(1)$" },
      { key: "B", markdown: "$O(\\log n)$" },
      { key: "C", markdown: "$O(n)$" },
      { key: "D", markdown: "$O(n \\log n)$" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "Sorted ডেটা সাধারণ BST-তে insert করলে প্রতিটি নোড শুধু ডানদিকে (right-skewed linked list-এর মতো) যুক্ত হয়, ফলে উচ্চতা $h = n - 1$ হয় এবং search-এর worst-case complexity **$O(n)$** হয়ে যায়। এটি সমাধান করতে **AVL Tree** বা **Red-Black Tree** ব্যবহার করা হয়।",
    },
    subjectSlug: "dsa",
    topicSlugs: ["trees-graphs"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "Assistant Programmer", raw: "BPSC / Bank BST Classic" }],
    bookSource: { bookTitle: "", chapter: "Data Structures & Algorithms", section: "Binary Search Trees" },
  },
];
