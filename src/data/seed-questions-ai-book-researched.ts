import type { SeedQuestionInput } from "./seed-questions-it-book";

/**
 * Verified Artificial Intelligence, Cloud Computing & IoT MCQ set
 * (14 extracted & verified + 14 researched high-yield Bangladesh Govt IT exam questions)
 * covering AI Search (Minimax, Alpha-Beta, A*), Expert Systems, CNNs, ML Paradigms,
 * Overfitting/Metrics, Transformers, Cloud Models, Docker/K8s, and IoT/Edge Protocols.
 */
export const SEED_QUESTIONS_AI_ALL: SeedQuestionInput[] = [
  // ======================== Extracted & Verified AI (14 Qs) ========================
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which classical logic & functional programming languages are historically foundational for **Artificial Intelligence (AI)** symbolic reasoning (unlike scripting language `Perl`)?",
    },
    options: [
      { key: "A", markdown: "COBOL and Fortran" },
      { key: "B", markdown: "**PROLOG** (logic programming) and **LISP** (list processing) — alongside modern **Python**" },
      { key: "C", markdown: "Perl and PHP" },
      { key: "D", markdown: "HTML and CSS" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**LISP** (John McCarthy, 1958) and **PROLOG** (declarative predicate logic) are the classic symbolic AI languages, while **Python** dominates modern Machine Learning & Deep Learning.",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Artificial Intelligence", section: "AI Fundamentals" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In adversarial game-tree search, **Minimax Search** traverses the game tree in a pattern similar to which graph traversal, and what does **Alpha-Beta Pruning** track?",
    },
    options: [
      { key: "A", markdown: "Breadth-First Search; tracks shortest path only" },
      { key: "B", markdown: "**Depth-First Search (DFS)**; **Alpha ($\\alpha$)** tracks the best (maximum) value found so far for MAX, and **Beta ($\\beta$)** tracks the best (minimum) value found so far for MIN — pruning branches whenever $\\alpha \\ge \\beta$" },
      { key: "C", markdown: "Random Walk; can only prune leaf nodes at depth 6" },
      { key: "D", markdown: "Hill Climbing; tracks only leaf counts" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Alpha-Beta Pruning** produces the exact same optimal move as Minimax while pruning entire subtrees at **any depth** whenever $\\alpha \\ge \\beta$ (reducing effective branching factor from $b$ to $\\sqrt{b}$ in the best move ordering).",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Artificial Intelligence", section: "Adversarial Search" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "In game-playing AI, what is the role of an **Evaluation (Heuristic) Function** and a **Transposition Table**?",
    },
    options: [
      { key: "A", markdown: "Evaluation function draws 3D graphics; Transposition Table sorts arrays" },
      { key: "B", markdown: "**Evaluation Function** estimates the utility of non-terminal states at a cutoff depth; **Transposition Table** caches previously evaluated board positions (like Graph Search's closed list)" },
      { key: "C", markdown: "Both are used only for hardware cooling" },
      { key: "D", markdown: "Transposition Table replaces neural weights" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Because games like Chess have astronomical state spaces ($\\sim 10^{120}$), AI cuts off search at depth $d$ using an **Evaluation Function** and avoids re-evaluating identical board states reached via different move orders using a **Transposition Table**.",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Artificial Intelligence", section: "Game Search" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Which of the following is **NOT** a core component of a traditional AI **Expert System**?",
    },
    options: [
      { key: "A", markdown: "Knowledge Base (facts & IF-THEN rules)" },
      { key: "B", markdown: "Inference Engine (forward/backward chaining)" },
      { key: "C", markdown: "User Interface" },
      { key: "D", markdown: "**Optical Scanner**" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "An **Expert System** (e.g., MYCIN, DENDRAL) consists of: (1) **Knowledge Base**, (2) **Inference Engine** (deduces new facts from rules), (3) **User Interface**, and (4) Explanation Facility — built by a **Knowledge Engineer** through **Knowledge Acquisition**.",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Artificial Intelligence", section: "Expert Systems" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "In **Convolutional Neural Networks (CNNs)** for Computer Vision, what are the roles of **Convolution** layers and **Pooling** layers respectively?",
    },
    options: [
      { key: "A", markdown: "Convolution encrypts images; Pooling translates languages" },
      { key: "B", markdown: "**Convolution** extracts spatial features (edges, textures, shapes) via learnable kernels; **Pooling** (Max/Average) **downsamples** feature maps to reduce spatial dimensions & computation" },
      { key: "C", markdown: "Pooling increases image resolution; Convolution removes color" },
      { key: "D", markdown: "CNNs do not use filters or pooling" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "CNN pipeline for **Image Classification / Object Detection**: `Input Image → [Conv + ReLU → Pooling] × N → Flatten → Fully Connected → Softmax`.",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Artificial Intelligence", section: "Computer Vision & CNN" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "How does **Symbolic AI Learning** (e.g., Decision Trees, Inductive Logic Programming) differ from **Non-Symbolic / Sub-Symbolic Learning** (e.g., Neural Networks, SVMs)?",
    },
    options: [
      { key: "A", markdown: "Symbolic uses only raw pixels; Non-symbolic uses IF-THEN rules" },
      { key: "B", markdown: "**Symbolic learning** manipulates explicit human-readable symbols & logical rules; **Non-symbolic learning** learns statistical patterns/weights directly from numerical data" },
      { key: "C", markdown: "Neural Networks are purely symbolic" },
      { key: "D", markdown: "Decision Trees are unsupervised neural models" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Symbolic AI** excels at explainable rule-based logic (Decision Trees, ILP, Expert Systems), whereas **Non-Symbolic / Connectionist AI** (Deep Neural Networks, CNNs, Transformers) dominates perception tasks like vision & speech.",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Artificial Intelligence", section: "Knowledge Representation" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "What is the biggest practical bottleneck during **Knowledge Acquisition** when building an Expert System?",
    },
    options: [
      { key: "A", markdown: "CPUs are too slow to store rules" },
      { key: "B", markdown: "**Human experts' tacit/intuitive knowledge is hard to articulate and formalize** into rigid rules" },
      { key: "C", markdown: "Monitors cannot display text" },
      { key: "D", markdown: "Lack of RAM" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Extracting **tacit knowledge** from human domain experts via interviews and encoding it consistently into a Knowledge Base is famously known as the **Knowledge Acquisition Bottleneck**.",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Artificial Intelligence", section: "Expert Systems" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "In AI Classical Planning, which data structure is specifically constructed to compute accurate **heuristic estimates** and detect **mutex (mutually exclusive)** action relationships?",
    },
    options: [
      { key: "A", markdown: "B+ Tree" },
      { key: "B", markdown: "**Planning Graph** (GraphPlan algorithm)" },
      { key: "C", markdown: "Circular Queue" },
      { key: "D", markdown: "Skip List" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A **Planning Graph** alternates state-levels and action-levels while tracking **3 mutex conditions** (*Inconsistent Effects, Interference, Competing Needs*) to derive admissible planning heuristics.",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "hard",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Artificial Intelligence", section: "AI Planning" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "In Rule-Based Expert Systems, how do **Forward Chaining** and **Backward Chaining** differ?",
    },
    options: [
      { key: "A", markdown: "Forward starts from goal; Backward starts from facts" },
      { key: "B", markdown: "**Forward Chaining** is **data-driven** (starts from known facts to infer conclusions); **Backward Chaining** is **goal-driven** (starts from a hypothesis/goal and works backward to verify supporting facts)" },
      { key: "C", markdown: "Both start from random guesses" },
      { key: "D", markdown: "PROLOG uses Forward Chaining exclusively" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **Forward Chaining:** Facts → Rules → New Conclusions (monitoring/planning).\n- **Backward Chaining:** Goal → Required Sub-goals → Facts (diagnostic systems & **PROLOG**).",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Artificial Intelligence", section: "Inference" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "What is the primary objective of **Computer Vision** and **Natural Language Processing (NLP)** in AI?",
    },
    options: [
      { key: "A", markdown: "Computer Vision compiles C++; NLP routes IP packets" },
      { key: "B", markdown: "**Computer Vision** analyzes and interprets visual images/video; **NLP** enables machines to understand, generate, and translate human language" },
      { key: "C", markdown: "Both strictly encrypt database rows" },
      { key: "D", markdown: "NLP is only for image segmentation" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Core AI domains: **Computer Vision** (classification, object detection, OCR), **NLP** (translation, summarization, LLMs), **Robotics**, **Planning**, and **Machine Learning**.",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Artificial Intelligence", section: "AI Applications" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Who proposed the famous **'Imitation Game' (Turing Test)** in 1950 to evaluate whether a machine can exhibit indistinguishable intelligent conversational behavior?",
    },
    options: [
      { key: "A", markdown: "John von Neumann" },
      { key: "B", markdown: "**Alan Turing**" },
      { key: "C", markdown: "Claude Shannon" },
      { key: "D", markdown: "Edsger Dijkstra" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Alan Turing** proposed the Turing Test in 1950 (*'Computing Machinery and Intelligence'*). **John McCarthy** later coined the term *'Artificial Intelligence'* at the 1956 Dartmouth Conference.",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16", "general-9-11"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Artificial Intelligence", section: "AI History" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown: "Why can **Hill Climbing** local search fail to find the global optimal solution?",
    },
    options: [
      { key: "A", markdown: "It uses too much memory ($O(b^d)$)" },
      { key: "B", markdown: "It can get stuck in **Local Maxima, Plateaus (flat shoulders), or Ridges** because it never makes downhill moves" },
      { key: "C", markdown: "It searches every state exhaustively" },
      { key: "D", markdown: "It requires labeled training images" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Hill Climbing** greedily moves only to better neighbors ($O(1)$ space), risking traps at **local optima**. **Simulated Annealing** escapes local optima by probabilistically accepting occasional worse moves.",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Artificial Intelligence", section: "Local Search" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "In AI Intelligent Agent design, what does the acronym **PEAS** stand for?",
    },
    options: [
      { key: "A", markdown: "Process, Execution, Algorithm, Storage" },
      { key: "B", markdown: "**Performance measure, Environment, Actuators, Sensors**" },
      { key: "C", markdown: "Python, Engine, AI, System" },
      { key: "D", markdown: "Prediction, Evaluation, Accuracy, Speed" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Task environments for rational agents are formally specified using **PEAS**: **P**erformance measure, **E**nvironment, **A**ctuators (actions), and **S**ensors (percepts).",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Artificial Intelligence", section: "Intelligent Agents" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "In **Genetic Algorithms** (evolutionary optimization), what are the three primary bio-inspired operators applied across generations?",
    },
    options: [
      { key: "A", markdown: "Push, Pop, Peek" },
      { key: "B", markdown: "**Selection**, **Crossover (Recombination)**, and **Mutation**" },
      { key: "C", markdown: "Compile, Link, Load" },
      { key: "D", markdown: "Map, Filter, Reduce" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Genetic Algorithms evolve a population of candidate solutions via **Fitness Evaluation → Selection → Crossover → Mutation**.",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Artificial Intelligence", section: "Evolutionary Search" },
  },

  // ======================== Researched AI, ML, Cloud & IoT (14 Qs) ========================
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In the **A* (`A-Star`)** informed search algorithm ($f(n) = g(n) + h(n)$), what property guarantees that A* Tree Search finds the **optimal shortest path**?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "$h(n)$ always overestimates the true remaining cost" },
      { key: "B", markdown: "The heuristic $h(n)$ is **Admissible** ($0 \\le h(n) \\le h^*(n)$ — it **never overestimates** the true remaining cost to the goal)" },
      { key: "C", markdown: "$g(n)$ is always ignored" },
      { key: "D", markdown: "The graph must have negative cycles" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "$f(n) = g(n)$ (cost so far) $+\\; h(n)$ (estimated cost to goal). An **admissible** heuristic guarantees optimality in A* Tree Search; a **consistent (monotonic)** heuristic guarantees optimality in A* Graph Search.",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "Power AE (ICT)", raw: "BUET AI Search Classic" }],
    bookSource: { bookTitle: "", chapter: "Artificial Intelligence", section: "Heuristic Search" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which Machine Learning paradigm matches **K-Means Clustering & PCA**, **Linear Regression & Random Forest**, and **Q-Learning** respectively?",
    },
    options: [
      { key: "A", markdown: "Supervised, Unsupervised, Reinforcement" },
      { key: "B", markdown: "**Unsupervised** (K-Means/PCA — unlabeled data), **Supervised** (Regression/Random Forest — labeled data), **Reinforcement Learning** (Q-Learning — rewards & penalties)" },
      { key: "C", markdown: "Reinforcement, Supervised, Unsupervised" },
      { key: "D", markdown: "All three are Unsupervised" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **Supervised:** Labeled `(X, y)` pairs → Classification & Regression.\n- **Unsupervised:** Unlabeled `X` → Clustering (`K-Means`) & Dimensionality Reduction (`PCA`).\n- **Reinforcement:** Agent interacts with environment maximizing cumulative **reward** (`Q-Learning`, Policy Gradients).",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "AP / Data Science", raw: "ML Fundamentals High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Artificial Intelligence", section: "Machine Learning" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "When a Machine Learning model achieves **99% training accuracy** but only **58% test accuracy**, what phenomenon is occurring, and which techniques reduce it?",
    },
    options: [
      { key: "A", markdown: "Underfitting (High Bias) — reduce training data" },
      { key: "B", markdown: "**Overfitting (High Variance)** — mitigated by **Regularization (L1/L2), Dropout, Cross-Validation, Early Stopping, or more training data**" },
      { key: "C", markdown: "Perfect generalization" },
      { key: "D", markdown: "Vanishing dataset" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **Overfitting (High Variance):** Model memorizes training noise, failing on unseen test data.\n- **Underfitting (High Bias):** Model is too simple, performing poorly on **both** train and test sets.",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "AE / AP", raw: "ML High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Artificial Intelligence", section: "Machine Learning" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In a binary classification Confusion Matrix (`TP, FP, TN, FN`), what are the formulas for **Precision**, **Recall (Sensitivity)**, and **F1-Score**?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "Precision = $TP/(TP+FN)$; Recall = $TP/(TP+FP)$" },
      { key: "B", markdown: "**Precision = $\\frac{TP}{TP + FP}$**, **Recall = $\\frac{TP}{TP + FN}$**, and **F1-Score = harmonic mean $\\frac{2 \\cdot P \\cdot R}{P + R}$**" },
      { key: "C", markdown: "F1-Score is always $(TP + TN) / N$" },
      { key: "D", markdown: "Recall ignores False Negatives" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "On imbalanced datasets (e.g., bank fraud detection), raw Accuracy is misleading — **Precision**, **Recall**, and their harmonic mean **F1-Score** accurately evaluate classifier quality.",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "Bank IT / AP", raw: "ML Metrics Classic" }],
    bookSource: { bookTitle: "", chapter: "Artificial Intelligence", section: "Evaluation Metrics" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which neural network activation function $f(x) = \\max(0, x)$ is the default choice for hidden layers in modern Deep Learning (mitigating vanishing gradients), and which outputs a multi-class probability distribution summing to `1`?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "Step function and Linear" },
      { key: "B", markdown: "**ReLU** (hidden layers) and **Softmax** (multi-class output layer)" },
      { key: "C", markdown: "Softmax (hidden layers) and ReLU (output)" },
      { key: "D", markdown: "Sigmoid only for every layer" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **ReLU** ($\\max(0, x)$): fast, avoids positive-side vanishing gradient.\n- **Sigmoid** ($\\frac{1}{1+e^{-x}}$): binary classification output `(0, 1)`.\n- **Softmax:** converts logits into normalized class probabilities summing to `1.0`.",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "AP / AI", raw: "Deep Learning High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Artificial Intelligence", section: "Deep Learning" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which neural architecture introduced the **Self-Attention** mechanism (*'Attention Is All You Need'*, 2017), enabling massive parallel training and powering modern Large Language Models (LLMs)?",
    },
    options: [
      { key: "A", markdown: "Single-Layer Perceptron" },
      { key: "B", markdown: "**Transformer Architecture**" },
      { key: "C", markdown: "Hopfield Network" },
      { key: "D", markdown: "K-Nearest Neighbors" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Unlike sequential RNNs/LSTMs, **Transformers** process all sequence tokens in parallel via **Multi-Head Self-Attention**, powering GPT, Gemini, Claude, and BERT.",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "AP / Modern Tech", raw: "Modern AI High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Artificial Intelligence", section: "Transformers & LLMs" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Which algorithm computes loss gradients layer-by-layer using the **Chain Rule** to train Artificial Neural Networks via **Gradient Descent**?",
    },
    options: [
      { key: "A", markdown: "Dijkstra's Algorithm" },
      { key: "B", markdown: "**Backpropagation**" },
      { key: "C", markdown: "Kruskal's Algorithm" },
      { key: "D", markdown: "Apriori Algorithm" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Backpropagation** propagates output errors backward through the network via the calculus Chain Rule to compute $\\frac{\\partial L}{\\partial w}$, after which **Gradient Descent** (SGD/Adam) updates weights $w \\leftarrow w - \\eta \\frac{\\partial L}{\\partial w}$.",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT)", raw: "Neural Networks Classic" }],
    bookSource: { bookTitle: "", chapter: "Artificial Intelligence", section: "Deep Learning" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "others",
    stem: {
      markdown:
        "In **Cloud Computing**, what is the key architectural difference between **Virtual Machines (VMs)** and **Containers (Docker)**?",
    },
    options: [
      { key: "A", markdown: "Containers bundle a full separate Guest OS kernel; VMs share the host kernel" },
      { key: "B", markdown: "**VMs virtualize hardware** and run a full **Guest OS** via a Hypervisor; **Containers share the Host OS kernel** (using namespaces & cgroups), making them far lighter and faster to start" },
      { key: "C", markdown: "VMs cannot run Linux" },
      { key: "D", markdown: "Containers require a Type-1 hardware hypervisor" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Docker Containers** isolate processes & filesystems atop the shared host Linux kernel (MBs, millisecond startup), orchestrated at scale by **Kubernetes (K8s)**.",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BDCCL", post: "Cloud / AP", raw: "Cloud Virtualization High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Cloud Computing", section: "Containers & VMs" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "others",
    stem: {
      markdown:
        "What is the difference between a **Type-1 (Bare-Metal) Hypervisor** and a **Type-2 (Hosted) Hypervisor**?",
    },
    options: [
      { key: "A", markdown: "Type-1 runs on top of Windows/macOS; Type-2 runs directly on server hardware" },
      { key: "B", markdown: "**Type-1** (VMware ESXi, KVM, Hyper-V) runs **directly on physical hardware** (data centers); **Type-2** (VirtualBox, VMware Workstation) runs as an app on top of a **Host OS**" },
      { key: "C", markdown: "Type-2 is faster than Type-1 in production servers" },
      { key: "D", markdown: "Hypervisors are used only for DNS routing" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Production cloud providers (AWS, GCP, Azure, BDCCL) run **Type-1 Bare-Metal Hypervisors** (KVM/Nitro/Hyper-V) for near-native hardware performance and strong tenant isolation.",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BDCCL", post: "AM (Cloud)", raw: "Cloud Architecture Classic" }],
    bookSource: { bookTitle: "", chapter: "Cloud Computing", section: "Virtualization" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which Cloud Deployment Model combines an organization's **on-premise Private Cloud** (for sensitive banking/govt records) with a **Public Cloud** (for elastic web scaling)?",
    },
    options: [
      { key: "A", markdown: "Public Cloud only" },
      { key: "B", markdown: "**Hybrid Cloud**" },
      { key: "C", markdown: "Personal LAN" },
      { key: "D", markdown: "Peer-to-Peer Mesh" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "NIST 4 Cloud Deployment Models: **Public**, **Private**, **Hybrid** (private + public), and **Community** (shared by organizations with common compliance needs).",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "SO / AP (IT)", raw: "Cloud Deployment Models" }],
    bookSource: { bookTitle: "", chapter: "Cloud Computing", section: "Cloud Models" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "In **Serverless Computing (FaaS — e.g., AWS Lambda, Cloud Functions)**, how is compute billed and scaled?",
    },
    options: [
      { key: "A", markdown: "Fixed monthly fee per physical rack even when idle" },
      { key: "B", markdown: "Event-driven functions **scale automatically (including to zero)** and bill strictly for **actual execution duration & invocations**" },
      { key: "C", markdown: "Developers manually patch the Linux kernel on every server" },
      { key: "D", markdown: "Requires dedicated bare-metal routers" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**FaaS / Serverless** abstracts server management completely — code runs on-demand per HTTP/queue/timer trigger and incurs zero idle cost.",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "AP / Cloud", raw: "Modern Cloud High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Cloud Computing", section: "Serverless" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which lightweight **Publish/Subscribe** messaging protocol (running over TCP port `1883`/`8883`) is the most widely used application protocol for constrained **IoT (Internet of Things)** sensors?",
    },
    options: [
      { key: "A", markdown: "SMTP" },
      { key: "B", markdown: "**MQTT (Message Queuing Telemetry Transport)**" },
      { key: "C", markdown: "FTP" },
      { key: "D", markdown: "Telnet" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **MQTT:** Ultra-lightweight TCP **Publish/Subscribe** broker protocol with tiny 2-byte header (ideal for battery/low-bandwidth IoT).\n- **CoAP:** Lightweight REST-style **UDP** IoT protocol.",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "AP / Power AE", raw: "IoT Protocols High-Yield" }],
    bookSource: { bookTitle: "", chapter: "IoT", section: "IoT Protocols" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Why is **Edge Computing** paired with IoT smart-grid / autonomous devices instead of sending all raw sensor data directly to a distant Cloud data center?",
    },
    options: [
      { key: "A", markdown: "Edge devices have larger storage than cloud data centers" },
      { key: "B", markdown: "Processing data **locally near the sensor** drastically **reduces latency, saves WAN bandwidth**, and preserves real-time operation during internet outages" },
      { key: "C", markdown: "Edge computing replaces TCP/IP" },
      { key: "D", markdown: "Cloud servers cannot run analytics" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Edge / Fog Computing** processes time-critical sensor telemetry right at the device/local gateway (millisecond response) and sends only aggregated summaries to the Cloud.",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "AE / IoT", raw: "Edge & Cloud High-Yield" }],
    bookSource: { bookTitle: "", chapter: "IoT", section: "Edge Computing" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "others",
    stem: {
      markdown:
        "Which low-power wide-area wireless technology (**LPWAN**) enables battery-powered IoT agricultural/utility meters to transmit small payloads across **10+ kilometers**?",
    },
    options: [
      { key: "A", markdown: "NFC (centimeters)" },
      { key: "B", markdown: "**LoRaWAN** (or NB-IoT)" },
      { key: "C", markdown: "Infrared (meters, line-of-sight)" },
      { key: "D", markdown: "USB 3.0" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "IoT wireless range spectrum: **NFC/RFID** (cm) < **Bluetooth/Zigbee** (10–100 m) < **Wi-Fi** (~100 m) < **LoRaWAN / NB-IoT** (5–15+ km ultra-low power).",
    },
    subjectSlug: "ai-cloud-iot",
    topicSlugs: ["cloud-ai-iot"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "Power Sector", post: "AE (ICT)", raw: "IoT Connectivity" }],
    bookSource: { bookTitle: "", chapter: "IoT", section: "IoT Connectivity" },
  },
];
