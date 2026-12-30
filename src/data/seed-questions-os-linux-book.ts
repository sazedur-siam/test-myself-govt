import type { SeedQuestionInput } from "./seed-questions-it-book";

/**
 * Verified Operating System & Basic Linux MCQ set covering
 * Kernels, Process States, Scheduling, Deadlocks, Virtual Memory/LRU,
 * RAID, Synchronization, and Linux CLI/Admin commands.
 */
export const SEED_QUESTIONS_OS_LINUX_BOOK: SeedQuestionInput[] = [
  // ======================== Operating System Core (22 Qs) ========================
  {
    language: "mixed",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "কোন ধরনের **Kernel Architecture**-এ প্রায় সব OS সার্ভিস (File System, Drivers, IPC) একত্রে কার্নেল স্পেসে থাকে, এবং Linux কোনটি ব্যবহার করে?",
    },
    options: [
      { key: "A", markdown: "Microkernel (Minix, QNX)" },
      { key: "B", markdown: "**Monolithic Kernel** (Linux, classic UNIX)" },
      { key: "C", markdown: "Exokernel" },
      { key: "D", markdown: "Batch Kernel" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "| Kernel Type | Characteristics | Examples |\n| :--- | :--- | :--- |\n| **Monolithic** | Core OS services & drivers inside kernel space (fast) | **Linux, UNIX** |\n| **Microkernel** | Minimal kernel; drivers/FS run in user space (fault-isolated) | Minix, QNX |\n| **Hybrid** | Combines Monolithic speed + Microkernel modularity | Windows NT, macOS |",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["scheduling-deadlock"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Operating System", section: "OS Architecture" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "In a **time-sharing operating system**, when the CPU time quantum (time slice) allocated to a running process expires, the process transitions from **Running** to which state?",
    },
    options: [
      { key: "A", markdown: "Blocked (Waiting) state" },
      { key: "B", markdown: "**Ready** state" },
      { key: "C", markdown: "Terminated state" },
      { key: "D", markdown: "New state" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "5-State Process Lifecycle: `New → Ready ↔ Running → Terminated` (plus `Running → Waiting/Blocked` on I/O wait). A **timer interrupt / quantum expiry** moves a process back to the **Ready** queue, whereas an **I/O request** moves it to **Waiting/Blocked**.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["scheduling-deadlock"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Operating System", section: "Process Management" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Switching the CPU from one process to another requires saving the PCB state of the current process and restoring the saved state of the next process. This operation is called:",
    },
    options: [
      { key: "A", markdown: "Swapping" },
      { key: "B", markdown: "**Context Switch**" },
      { key: "C", markdown: "Demand Paging" },
      { key: "D", markdown: "Spooling" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A **Context Switch** saves registers, Program Counter, and memory-management info into the outgoing process's PCB and loads the incoming process's PCB. The duration taken to stop one process and start another is **Dispatch Latency**.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["scheduling-deadlock"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Operating System", section: "Process Management" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Which OS scheduler is responsible for **swapping** processes out of main memory to disk (and later back in) to control the degree of multiprogramming?",
    },
    options: [
      { key: "A", markdown: "Short-Term Scheduler (CPU Scheduler)" },
      { key: "B", markdown: "Long-Term Scheduler (Job Scheduler)" },
      { key: "C", markdown: "**Medium-Term Scheduler**" },
      { key: "D", markdown: "I/O Dispatcher" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "- **Long-Term Scheduler:** Admits jobs from disk into Ready Queue (controls degree of multiprogramming).\n- **Short-Term Scheduler:** Runs very frequently to pick the next Ready process for the CPU.\n- **Medium-Term Scheduler:** Temporarily **swaps** processes between RAM and disk.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["scheduling-deadlock"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Operating System", section: "CPU Scheduling" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which CPU scheduling algorithm is specifically designed for **time-sharing systems**, and what technique solves **starvation (indefinite blocking)** in Priority Scheduling?",
    },
    options: [
      { key: "A", markdown: "FCFS and Swapping" },
      { key: "B", markdown: "**Round Robin** and **Aging**" },
      { key: "C", markdown: "SJF and Paging" },
      { key: "D", markdown: "Priority Scheduling and Compaction" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **Round Robin (RR)** assigns each process a fixed time quantum in cyclic order, ensuring responsive time-sharing.\n- **Aging** gradually increases the priority of processes waiting a long time in the ready queue, preventing **starvation**.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["scheduling-deadlock"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Operating System", section: "CPU Scheduling" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown: "Which CPU scheduling algorithm is best suited for **Real-Time Operating Systems (RTOS)** with strict task deadlines?",
    },
    options: [
      { key: "A", markdown: "First-Come, First-Served (FCFS)" },
      { key: "B", markdown: "**Earliest Deadline First (EDF)**" },
      { key: "C", markdown: "Random Scheduling" },
      { key: "D", markdown: "Batch Processing" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Earliest Deadline First (EDF)** is a dynamic-priority real-time scheduler that always dispatches the task with the closest upcoming deadline, achieving up to 100% theoretical CPU utilization on a uniprocessor.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["scheduling-deadlock"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Operating System", section: "CPU Scheduling" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "**Banker's Algorithm** is used in Operating Systems for **Deadlock Avoidance**. Under Banker's Algorithm, the OS grants a resource request ONLY if:",
    },
    options: [
      { key: "A", markdown: "The CPU is completely idle" },
      { key: "B", markdown: "The resulting allocation leaves the system in a **Safe State**" },
      { key: "C", markdown: "Every process has already terminated" },
      { key: "D", markdown: "No other process holds any resource" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Banker's Algorithm** requires prior knowledge of each process's maximum resource demand and only approves a request if a **safe sequence** exists allowing all processes to finish without deadlock.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["scheduling-deadlock"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Operating System", section: "Deadlocks" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In Deadlock Prevention, imposing a **strict global numbering/ordering** on all resource types breaks which of the four Coffman conditions?",
    },
    options: [
      { key: "A", markdown: "Mutual Exclusion" },
      { key: "B", markdown: "Hold and Wait" },
      { key: "C", markdown: "No Preemption" },
      { key: "D", markdown: "**Circular Wait**" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "Requiring every process to request resources strictly in increasing numerical order makes a cycle of dependencies impossible, directly breaking **Circular Wait**. (Note: **Mutual Exclusion** is impossible to eliminate for intrinsically non-sharable devices like printers.)",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["scheduling-deadlock"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Operating System", section: "Deadlocks" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What is the **Ostrich Algorithm** in Operating Systems, and which graph is used to detect deadlocks in single-instance resource systems?",
    },
    options: [
      { key: "A", markdown: "Preempting all resources; AVL Tree" },
      { key: "B", markdown: "**Ignoring the deadlock problem** (assuming it is rare, as in Linux/Windows); **Wait-For Graph / Resource Allocation Graph (cycle = deadlock)**" },
      { key: "C", markdown: "Preventing deadlocks completely; B+ Tree" },
      { key: "D", markdown: "Running Banker's Algorithm continuously; Binary Heap" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Most general-purpose OSes (Linux, Windows, UNIX) use the **Ostrich Algorithm** (ignoring rare deadlocks to avoid heavy runtime overhead). For deadlock detection with single resource instances, a **cycle** in the **Wait-For Graph** is both necessary and sufficient for deadlock.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["scheduling-deadlock"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Operating System", section: "Deadlocks" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Suppose a system with **3 page frames** uses **LRU (Least Recently Used)** page replacement. Given the page reference sequence `1, 2, 3, 1, 4` (with frames currently holding `1, 2, 3`), which page will be **replaced** when page `4` arrives?",
    },
    options: [
      { key: "A", markdown: "`1`" },
      { key: "B", markdown: "`2`" },
      { key: "C", markdown: "`3`" },
      { key: "D", markdown: "`4`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Trace recency before `4` arrives (`1, 2, 3, 1`):\n- Most recently used: `1`\n- Second most recent: `3`\n- **Least recently used: `2`** → LRU evicts page **`2`**!",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["virtual-memory"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Operating System", section: "Virtual Memory" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which memory management technique merges scattered free memory holes into one large contiguous block to overcome **External Fragmentation**?",
    },
    options: [
      { key: "A", markdown: "Thrashing" },
      { key: "B", markdown: "**Memory Compaction**" },
      { key: "C", markdown: "Buddy Allocation" },
      { key: "D", markdown: "Spooling" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Memory Compaction** shuffles allocated partitions to one end of RAM (requiring dynamic relocation at runtime) so all scattered free holes combine, eliminating **External Fragmentation**.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["virtual-memory"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Operating System", section: "Memory Management" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown: "In Operating System memory allocation, the **Buddy System** and **Paging** primarily suffer from which type of fragmentation?",
    },
    options: [
      { key: "A", markdown: "External Fragmentation" },
      { key: "B", markdown: "**Internal Fragmentation**" },
      { key: "C", markdown: "Zero fragmentation of any kind" },
      { key: "D", markdown: "Disk sector fragmentation" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **Paging** & **Buddy System** (allocating fixed page sizes or power-of-2 blocks) eliminate external fragmentation but waste unused bytes inside the last allocated block/page (**Internal Fragmentation**).\n- **Segmentation** & **Variable Contiguous Partitioning** suffer from **External Fragmentation**.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["virtual-memory"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Operating System", section: "Memory Management" },
  },
  {
    language: "mixed",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "**RAID (Redundant Array of Independent Disks)** লেভেলগুলোর মধ্যে কোনটি **Striping (no redundancy)**, কোনটি **Mirroring**, এবং কোনটি **Striping with Distributed Parity (min 3 disks)** ব্যবহার করে?",
    },
    options: [
      { key: "A", markdown: "RAID 1, RAID 0, RAID 10" },
      { key: "B", markdown: "**RAID 0** (Striping), **RAID 1** (Mirroring), **RAID 5** (Distributed Parity)" },
      { key: "C", markdown: "RAID 5, RAID 1, RAID 0" },
      { key: "D", markdown: "RAID 0, RAID 5, RAID 1" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "| RAID Level | Technique | Min Disks | Fault Tolerance |\n| :--- | :--- | :---: | :--- |\n| **RAID 0** | Striping only | 2 | None (fastest) |\n| **RAID 1** | Mirroring | 2 | 1 disk failure |\n| **RAID 5** | Striping + Distributed Parity | **3** | 1 disk failure |\n| **RAID 10** | Mirror + Stripe (1+0) | **4** | High speed + high safety |",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["virtual-memory"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Operating System", section: "Storage & RAID" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "When multiple concurrent processes access and modify shared data simultaneously such that the final outcome depends on the unpredictable execution order, the situation is called a:",
    },
    options: [
      { key: "A", markdown: "Deadlock" },
      { key: "B", markdown: "**Race Condition**" },
      { key: "C", markdown: "Page Fault" },
      { key: "D", markdown: "Context Switch" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A **Race Condition** occurs when unsynchronized concurrent processes/threads interleave reads and writes to shared data. It is prevented by protecting the **Critical Section** using **Semaphores**, **Mutexes**, or **Monitors**.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["scheduling-deadlock"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Operating System", section: "Process Synchronization" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In Operating Systems, which high-level synchronization construct encapsulates **shared data structures**, **procedures operating on them**, and **automatic mutual exclusion** between concurrent calls?",
    },
    options: [
      { key: "A", markdown: "Pipe" },
      { key: "B", markdown: "**Monitor**" },
      { key: "C", markdown: "Socket" },
      { key: "D", markdown: "Page Table" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A **Monitor** is a language-level synchronization module (like Java's `synchronized` objects) that ensures at most one thread is active inside the monitor at any time and uses **condition variables** (`wait`/`signal`) for coordination.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["scheduling-deadlock"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Operating System", section: "Process Synchronization" },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "bank",
    stem: {
      markdown:
        "In UNIX/Linux systems, what is the fixed Process ID (`PID`) of the root user-space initialization process (`init` / `systemd`), and which system call replaces a process's memory image with a new program after `fork()`?",
    },
    options: [
      { key: "A", markdown: "PID `0` and `wait()`" },
      { key: "B", markdown: "**PID `1`** and **`exec()`**" },
      { key: "C", markdown: "PID `2` and `exit()`" },
      { key: "D", markdown: "PID `100` and `kill()`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **`init` / `systemd`** always has **PID `1`** (and adopts orphan processes).\n- After **`fork()`** duplicates a process, **`exec()`** replaces the child's address space with a new executable program.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["scheduling-deadlock", "linux-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Operating System", section: "Processes" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which file system is the standard default in most modern Linux distributions, and which kernel family powers modern Microsoft Windows?",
    },
    options: [
      { key: "A", markdown: "FAT32 and Mach Kernel" },
      { key: "B", markdown: "**`ext4`** (Linux) and **NT Kernel** (Windows)" },
      { key: "C", markdown: "APFS and Monolithic DOS" },
      { key: "D", markdown: "NTFS and Linux Kernel" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **Linux default FS:** `ext4` (journaling file system; also XFS/Btrfs)\n- **Windows:** NT Kernel + `NTFS`\n- **macOS:** XNU Hybrid Kernel + `APFS` (GUI: Aqua)",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["linux-basics"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Operating System", section: "File Systems & OS" },
  },
  {
    language: "en",
    sourceCategory: "chapter_model_test",
    examPattern: "bank",
    stem: {
      markdown:
        "In a paging-based Operating System, the OS maintains a separate **Page Table** for:",
    },
    options: [
      { key: "A", markdown: "**Each process**" },
      { key: "B", markdown: "Each individual CPU instruction" },
      { key: "C", markdown: "Each disk sector only" },
      { key: "D", markdown: "Only one global table shared without isolation" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Each process has its own isolated virtual address space mapped to physical frames via its own **Page Table** (pointed to by the **PTBR** — Page Table Base Register, saved/restored on context switch).",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["virtual-memory"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Operating System", section: "Chapter Model Test" },
  },

  // ======================== Basic Linux (20 Qs) ========================
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown: "In UNIX / Linux operating systems, which system call is used to **create a new child process**?",
    },
    options: [
      { key: "A", markdown: "`exec()`" },
      { key: "B", markdown: "`create_process()`" },
      { key: "C", markdown: "**`fork()`**" },
      { key: "D", markdown: "`wait()`" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "`fork()` duplicates the calling process to create a new child process (`fork()` returns `0` to the child and the child's PID to the parent). In Windows API, the counterpart is `CreateProcess()`.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["linux-basics", "scheduling-deadlock"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Combined Bank", post: "AME, SO (IT)", year: 2021, raw: "Combined Bank AME, SO (IT) 2021" }],
    bookSource: { bookTitle: "", chapter: "Basic Linux", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown:
        "In UNIX/Linux, a process that has **finished execution**, but whose exit status has **not yet been collected** by its parent via `wait()`, is called a:",
    },
    options: [
      { key: "A", markdown: "Sleeping process" },
      { key: "B", markdown: "Stopped process" },
      { key: "C", markdown: "**Zombie process**" },
      { key: "D", markdown: "Orphan process" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "- **Zombie Process:** Child has terminated, but still holds an entry in the process table until its parent calls `wait()`.\n- **Orphan Process:** Child is still running after its parent terminated (adopted by `init`/`systemd`, PID 1).",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["linux-basics", "scheduling-deadlock"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "SBL, JBL", post: "O (IT/ICT)", year: 2019, raw: "SBL, JBL O(IT/ICT) 2019" }],
    bookSource: { bookTitle: "", chapter: "Basic Linux", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown:
        "Which Linux command displays active **swap space** summary (devices/files and amount of swap space used)?",
    },
    options: [
      { key: "A", markdown: "`lsps -a`" },
      { key: "B", markdown: "`swapinfo -m`" },
      { key: "C", markdown: "**`swapon -s`**" },
      { key: "D", markdown: "`swap -l`" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "In Linux, **`swapon -s`** (or `swapon --show` / `free -h`) displays swap space summary. (`lsps` is AIX, `swapinfo` is HP-UX, `swap -l` is Solaris.)",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["linux-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "SBL, JBL", post: "ADB", year: 2021, raw: "SBL, JBL ADB 2021" }],
    bookSource: { bookTitle: "", chapter: "Basic Linux", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown:
        "Which UNIX/Linux command makes **all files and subdirectories** inside the directory `progs` recursively **executable by all users**?",
    },
    options: [
      { key: "A", markdown: "**`chmod -R a+x progs`**" },
      { key: "B", markdown: "`chmod -R 222 progs`" },
      { key: "C", markdown: "`chmod -X a+x progs`" },
      { key: "D", markdown: "`chmod -X 222 progs`" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "- **`-R`**: recursive across all files & subdirectories.\n- **`a+x`**: add (`+`) execute (`x`) permission for **all** (`a` = user, group, others).",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["linux-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Combined Bank", post: "SO (IT)", year: 2021, raw: "Combined Bank SO (IT) 2021" }],
    bookSource: { bookTitle: "", chapter: "Basic Linux", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "others",
    stem: {
      markdown: "Which standard UNIX/Linux command is used to **remove (delete) files**?",
    },
    options: [
      { key: "A", markdown: "`dm`" },
      { key: "B", markdown: "**`rm`**" },
      { key: "C", markdown: "`delete`" },
      { key: "D", markdown: "`erase`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **`rm file`**: deletes a file (`rm -r dir` deletes a non-empty directory recursively).\n- **`rmdir dir`**: removes only an **empty** directory.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["linux-basics"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [{ org: "BREB", post: "AJE", year: 2019, raw: "BREB AJE 2019" }],
    bookSource: { bookTitle: "", chapter: "Basic Linux", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown: "Which UNIX/Linux daemon/utility allows **scheduling programs or scripts to run automatically** at specified recurring times?",
    },
    options: [
      { key: "A", markdown: "`nice`" },
      { key: "B", markdown: "**`cron`** (`crontab`)" },
      { key: "C", markdown: "`date`" },
      { key: "D", markdown: "`sync`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**`cron`** runs scheduled background jobs defined in a `crontab` file using 5 time fields: `minute hour day-of-month month day-of-week`.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["linux-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "SBL, JBL", post: "O (IT/ICT)", year: 2019, raw: "SBL, JBL O(IT/ICT) 2019" }],
    bookSource: { bookTitle: "", chapter: "Basic Linux", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "previous_year",
    examPattern: "bank",
    stem: {
      markdown: "UNIX / Linux Operating Systems are characterized as:",
    },
    options: [
      { key: "A", markdown: "Multi-Tasking Operating Systems" },
      { key: "B", markdown: "Time-Sharing Operating Systems" },
      { key: "C", markdown: "Multi-User Operating Systems" },
      { key: "D", markdown: "**All of the above**" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "UNIX and Linux are **multi-user, multi-tasking, time-sharing** operating systems. The Linux kernel was originally created by **Linus Torvalds in 1991** and paired with **GNU** (*GNU's Not Unix*) tools from the **Free Software Foundation (FSF)**.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["linux-basics"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [{ org: "PBL", post: "JO (IT)", year: 2016, raw: "PBL JO(IT) 2016" }],
    bookSource: { bookTitle: "", chapter: "Basic Linux", section: "Previous Year Questions" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "What does the recursive acronym **GNU** stand for, and who created the Linux Kernel in 1991?",
    },
    options: [
      { key: "A", markdown: "General Unix — Richard Stallman" },
      { key: "B", markdown: "**GNU's Not Unix** — **Linus Torvalds**" },
      { key: "C", markdown: "Global Network Utility — Ken Thompson" },
      { key: "D", markdown: "Graphic New Unix — Dennis Ritchie" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **GNU** (*GNU's Not Unix*) was founded by **Richard Stallman** (Free Software Foundation / FSF).\n- The **Linux Kernel** was written by **Linus Torvalds** in 1991.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["linux-basics"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Basic Linux", section: "Linux Basics" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Which Linux command is used to **create a file system** on a disk partition?",
    },
    options: [
      { key: "A", markdown: "`fdisk`" },
      { key: "B", markdown: "**`mkfs`** (e.g., `mkfs.ext4`)" },
      { key: "C", markdown: "`fsck`" },
      { key: "D", markdown: "`mount`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **`fdisk`**: partition disk\n- **`mkfs`**: build/format a Linux file system\n- **`fsck`**: check & repair a file system\n- **`mount`**: attach a file system to a directory tree.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["linux-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Basic Linux", section: "Linux Commands" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Which Linux command saves standard output to a **file** AND simultaneously **displays it on the terminal**?",
    },
    options: [
      { key: "A", markdown: "**`tee`**" },
      { key: "B", markdown: "`grep`" },
      { key: "C", markdown: "`cat`" },
      { key: "D", markdown: "`sync`" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "Like a T-splitter in plumbing, **`command | tee output.log`** splits stdout to both the screen and `output.log` (use `tee -a` to append).",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["linux-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Basic Linux", section: "Linux CLI" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Which Linux command counts **only the number of lines** in a text file?",
    },
    options: [
      { key: "A", markdown: "`wc -w`" },
      { key: "B", markdown: "`wc -c`" },
      { key: "C", markdown: "**`wc -l`**" },
      { key: "D", markdown: "`count -l`" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "`wc` (*word count*) flags: **`-l`** = lines, **`-w`** = words, **`-c`** = bytes, **`-m`** = characters.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["linux-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Basic Linux", section: "Linux CLI" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Which Linux command flushes all pending dirty kernel **buffers to disk**, and which command lists currently running **processes**?",
    },
    options: [
      { key: "A", markdown: "`flush` and `pid`" },
      { key: "B", markdown: "**`sync`** and **`ps`**" },
      { key: "C", markdown: "`save` and `du`" },
      { key: "D", markdown: "`commit` and `ls`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **`sync`**: forces buffered filesystem writes from RAM to disk.\n- **`ps`** (e.g., `ps aux`): snapshot of active processes (while **`top`**/`htop` shows real-time live processes).",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["linux-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Basic Linux", section: "Linux Administration" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "In Linux, which directory stores skeleton default files automatically copied into every newly created user's home directory, and which file controls name-service lookup order (e.g., `/etc/hosts` vs DNS)?",
    },
    options: [
      { key: "A", markdown: "`/usr/tmp` and `/etc/services`" },
      { key: "B", markdown: "**`/etc/skel`** and **`/etc/nsswitch.conf`**" },
      { key: "C", markdown: "`/etc/default` and `/etc/fstab`" },
      { key: "D", markdown: "`/var/log` and `/etc/resolv.conf`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **`/etc/skel`**: template dotfiles (`.bashrc`, `.profile`) copied on `useradd -m`.\n- **`/etc/nsswitch.conf`**: Name Service Switch configuration defining lookup priority (`files dns`).",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["linux-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Basic Linux", section: "Linux Administration" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "In the Linux **`vi` / `vim`** editor, which commands **save the file without quitting** and **search forward for a pattern** respectively?",
    },
    options: [
      { key: "A", markdown: "`:q!` and `?`" },
      { key: "B", markdown: "**`:w`** and **`/`**" },
      { key: "C", markdown: "`:x` and `//`" },
      { key: "D", markdown: "`:s` and `??`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Key `vi`/`vim` commands:\n- **`:w`**: write (save) and stay in editor (`:wq` or `:x` saves & quits; `:q!` quits without saving)\n- **`/`**: search forward (`?` searches backward)\n- **`A`**: append at end of line; **`b`**: move back to beginning of a word.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["linux-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Basic Linux", section: "vi Editor" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Which Linux CLI options list **all files including hidden dotfiles (`.`)**, and display the **last 10 lines** of a log file?",
    },
    options: [
      { key: "A", markdown: "`ls -r` and `head`" },
      { key: "B", markdown: "**`ls -a`** and **`tail`**" },
      { key: "C", markdown: "`ls -p` and `tac`" },
      { key: "D", markdown: "`ls -l` and `cat`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **`ls -a`**: shows hidden files starting with `.` (dot).\n- **`tail file`**: prints last 10 lines (`tail -f` follows live log updates); **`head file`** prints first 10 lines.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["linux-basics"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Basic Linux", section: "Linux CLI" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Which Linux server daemon powers **BIND DNS**, and on what default TCP port does the **Squid caching proxy server** listen?",
    },
    options: [
      { key: "A", markdown: "`httpd` and port `8080`" },
      { key: "B", markdown: "**`named`** and port **`3128`**" },
      { key: "C", markdown: "`sshd` and port `22`" },
      { key: "D", markdown: "`smbd` and port `445`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **BIND** (*Berkeley Internet Name Domain*) runs the **`named`** DNS daemon.\n- **Squid** caching web proxy listens on port **`3128`** by default.\n- **`smbclient`** accesses Windows SMB shares from Linux.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["linux-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Basic Linux", section: "Linux Networking Services" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "In a Linux terminal shell, what is the difference between pressing **`Ctrl + C`** and **`Ctrl + Z`**?",
    },
    options: [
      { key: "A", markdown: "`Ctrl + C` logs out; `Ctrl + Z` clears the line" },
      { key: "B", markdown: "**`Ctrl + C`** terminates/interrupts the foreground command (`SIGINT`); **`Ctrl + Z`** suspends/pauses it (`SIGTSTP`, resumable with `fg` or `bg`)" },
      { key: "C", markdown: "Both permanently kill the terminal window" },
      { key: "D", markdown: "`Ctrl + Z` sends EOF while `Ctrl + C` searches history" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Essential Linux shell shortcuts:\n- **`Ctrl + C`**: Interrupt/halt foreground process (`SIGINT`)\n- **`Ctrl + Z`**: Suspend process (`fg`/`bg` to resume)\n- **`Ctrl + D`**: Send EOF / logout of current shell\n- **`Ctrl + R`**: Reverse-search command history.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["linux-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Basic Linux", section: "Linux Shortcuts" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "On a traditional MBR-partitioned Linux hard drive, what is the maximum number of **primary partitions** allowed on one disk?",
    },
    options: [
      { key: "A", markdown: "16" },
      { key: "B", markdown: "**4** (or 3 primary + 1 extended partition)" },
      { key: "C", markdown: "2" },
      { key: "D", markdown: "128" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Legacy **MBR** (*Master Boot Record*) supports up to **4 primary partitions** (or 3 primary + 1 extended holding logical partitions) and disks up to 2 TB. Modern **GPT** (*GUID Partition Table*) supports up to **128** partitions.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["linux-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Basic Linux", section: "Linux Storage" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "In Red Hat / Fedora / CentOS Linux, what does **RPM** stand for, and which flag queries details about a specific installed package?",
    },
    options: [
      { key: "A", markdown: "Root Process Monitor — `rpm -d`" },
      { key: "B", markdown: "**Red Hat Package Manager** — **`rpm -q <package>`**" },
      { key: "C", markdown: "Remote Protocol Module — `rpm -l`" },
      { key: "D", markdown: "Runtime Partition Manager — `rpm -a`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**RPM** (*Red Hat Package Manager*) installs (`-ivh`), upgrades (`-Uvh`), erases (`-e`), and queries (**`-q`**) `.rpm` software packages.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["linux-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Basic Linux", section: "Linux Package Mgmt" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Which Linux command is used to navigate back to your **previous working directory** immediately?",
    },
    options: [
      { key: "A", markdown: "`cd ~`" },
      { key: "B", markdown: "**`cd -`**" },
      { key: "C", markdown: "`cd /`" },
      { key: "D", markdown: "`cd .`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **`cd -`**: switch to previous directory\n- **`cd ~`** (or `cd`): go to home directory\n- **`cd ..`**: go up one parent directory\n- **`cd /`**: go to root directory.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["linux-basics"],
    applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
    difficulty: "easy",
    examTags: [],
    bookSource: { bookTitle: "", chapter: "Basic Linux", section: "Linux Navigation" },
  },
];
