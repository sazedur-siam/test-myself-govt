import type { SeedQuestionInput } from "./seed-questions-it-book";

/**
 * Researched high-yield Operating System & Linux questions aligned with
 * Bangladesh Bank IT, BPSC Assistant Programmer, and BUET/MIST Power Sector exams.
 * Covers fork() math, Scheduling calculations, TLB EMAT, Virtual Address translation,
 * Thrashing, Disk Scheduling, Thread vs Process memory, Mutex vs Semaphore,
 * Hard vs Symbolic links, Inodes, umask, I/O redirection, kill signals, and grep/awk/sed.
 */
export const SEED_QUESTIONS_OS_LINUX_RESEARCHED: SeedQuestionInput[] = [
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "If a C program executes **`fork()` three consecutive times** unconditionally (assuming all calls succeed), how many **total processes** (including the original parent) and how many **new child processes** exist?",
      code: "fork();\nfork();\nfork();\nprintf(\"Hello\\n\");",
      codeLang: "c",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "3 total processes (2 children)" },
      { key: "B", markdown: "6 total processes (5 children)" },
      { key: "C", markdown: "**8 total processes (7 new children)**" },
      { key: "D", markdown: "4 total processes (3 children)" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "Each unconditional `fork()` doubles the number of active processes. After $n$ calls:\n- Total processes = **$2^n = 2^3 = 8$** (so `Hello` prints **8 times**)\n- New child processes = **$2^n - 1 = 7$**.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["scheduling-deadlock", "linux-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "Power AE / Bank AP", raw: "BUET / GATE Classic" }],
    bookSource: { bookTitle: "", chapter: "Operating System", section: "Process Creation" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Which CPU scheduling algorithm is mathematically proven to give the **minimum average waiting time** for a given set of processes — and which algorithm suffers from the **Convoy Effect**?",
    },
    options: [
      { key: "A", markdown: "FCFS gives minimum waiting time; Round Robin has Convoy Effect" },
      { key: "B", markdown: "**SJF / SRTF** gives minimum average waiting time; **FCFS** suffers from the **Convoy Effect**" },
      { key: "C", markdown: "Round Robin gives minimum waiting time; SJF has Convoy Effect" },
      { key: "D", markdown: "Priority Scheduling gives minimum waiting time; EDF has Convoy Effect" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **SJF** (*Shortest Job First*) / **SRTF** (*preemptive SJF*) is provably optimal for minimizing average waiting time (though burst times must be estimated and long jobs may starve).\n- **FCFS** suffers from the **Convoy Effect** when short I/O-bound processes get stuck waiting behind one huge CPU-bound process.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["scheduling-deadlock"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT)", raw: "BUET / BPSC Classic" }],
    bookSource: { bookTitle: "", chapter: "Operating System", section: "CPU Scheduling" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "A computer uses **32-bit virtual addresses** and a **4 KB ($2^{12}$ bytes) page size**. How many bits are used for the **Page Offset** and how many **virtual pages** exist in one process's address space?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "10-bit offset and $2^{22}$ pages" },
      { key: "B", markdown: "**12-bit offset** and **$2^{20}$ (1,048,576) virtual pages**" },
      { key: "C", markdown: "16-bit offset and $2^{16}$ pages" },
      { key: "D", markdown: "20-bit offset and $2^{12}$ pages" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- Page size = $4\\text{ KB} = 2^{12}\\text{ B} \\implies$ **Page Offset = 12 bits**.\n- Virtual Page Number (VPN) bits = $32 - 12 = 20\\text{ bits} \\implies$ **$2^{20}$ virtual pages**.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["virtual-memory"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "AE (CSE/ICT)", raw: "BUET Virtual Memory Math" }],
    bookSource: { bookTitle: "", chapter: "Operating System", section: "Paging Calculations" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "A paging system has a **TLB hit ratio of 80%**, a **TLB lookup time of 10 ns**, and a **main memory access time of 100 ns**. What is the **Effective Memory Access Time (EMAT)**?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "`110 ns`" },
      { key: "B", markdown: "**`130 ns`**" },
      { key: "C", markdown: "`150 ns`" },
      { key: "D", markdown: "`210 ns`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **TLB Hit (80%):** TLB (10 ns) + RAM data (100 ns) = `110 ns`\n- **TLB Miss (20%):** TLB (10 ns) + Page Table in RAM (100 ns) + RAM data (100 ns) = `210 ns`\n\n$$\\text{EMAT} = 0.80(110) + 0.20(210) = 88 + 42 = \\mathbf{130\\text{ ns}}$$",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["virtual-memory"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "hard",
    examTags: [{ org: "BUET Pattern", post: "Power AE (ICT)", raw: "BUET / GATE TLB Math" }],
    bookSource: { bookTitle: "", chapter: "Operating System", section: "TLB & Paging" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "In Virtual Memory systems, what is **Thrashing**, and what primarily causes it?",
    },
    options: [
      { key: "A", markdown: "CPU executing instructions too quickly" },
      { key: "B", markdown: "**Excessive paging activity** where a process spends more time swapping pages in/out of disk than executing useful work — caused by **insufficient physical frames** (too high a degree of multiprogramming)" },
      { key: "C", markdown: "Corrupt hard disk boot sector" },
      { key: "D", markdown: "Running an infinite loop inside CPU cache" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "When the sum of active processes' **Working Sets** exceeds available RAM frames, page faults skyrocket and CPU utilization collapses (**Thrashing**). Solutions: Working-Set Model, Page-Fault Frequency (PFF) control, or suspending processes.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["virtual-memory"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "AP / SO (IT)", raw: "Bank IT / BPSC Classic" }],
    bookSource: { bookTitle: "", chapter: "Operating System", section: "Virtual Memory" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which memory resources are **SHARED** among threads belonging to the same process, and which are **PRIVATE** to each individual thread?",
    },
    options: [
      { key: "A", markdown: "Shared: Stack & Registers • Private: Heap & Code" },
      { key: "B", markdown: "**Shared: Code, Data, Heap, Open Files** • **Private: Stack, CPU Registers, Program Counter (PC)**" },
      { key: "C", markdown: "Everything including Stack is shared" },
      { key: "D", markdown: "Threads share nothing with each other" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Because threads inside one process share the same virtual address space (**Code, Global Data, Heap, File Descriptors**), thread context switches are much lighter than full process switches — while each thread keeps its own **Stack, Registers, and Program Counter**.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["scheduling-deadlock"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "AP / Officer (IT)", raw: "Bank IT / BUET Classic" }],
    bookSource: { bookTitle: "", chapter: "Operating System", section: "Threads" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown: "What is the key conceptual difference between a **Mutex** and a **Binary Semaphore**?",
    },
    options: [
      { key: "A", markdown: "Semaphores cannot block threads" },
      { key: "B", markdown: "A **Mutex has ownership** (only the thread that locked it can unlock it), whereas a **Semaphore is a signaling mechanism** where one thread can `signal()`/`V()` what another `wait()`/`P()`ed on" },
      { key: "C", markdown: "Mutexes allow multiple threads simultaneously into a critical section" },
      { key: "D", markdown: "Semaphores only work on single-core CPUs" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **Mutex** (*Mutual Exclusion lock*): strict ownership (unlock by locking thread only; supports priority inheritance).\n- **Semaphore**: integer counter accessed via atomic `wait(P)` and `signal(V)` — ideal for producer-consumer signaling as well as resource counting.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["scheduling-deadlock"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "Power AE (ICT)", raw: "BUET Concurrency High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Operating System", section: "Synchronization" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In **Disk Scheduling**, which algorithm is known as the **Elevator Algorithm**, and why does **C-SCAN** provide more uniform wait times than SCAN?",
    },
    options: [
      { key: "A", markdown: "FCFS is the Elevator Algorithm" },
      { key: "B", markdown: "**SCAN** sweeps the disk arm back and forth like an elevator; **C-SCAN** services requests only in one direction and jumps back to cylinder 0, giving **uniform wait times** across inner and outer tracks" },
      { key: "C", markdown: "SSTF guarantees zero starvation" },
      { key: "D", markdown: "C-SCAN never moves the disk head" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **SSTF** (Shortest Seek Time First): low average seek time, but can **starve** distant tracks.\n- **SCAN (Elevator)**: eliminates starvation.\n- **C-SCAN (Circular SCAN)**: treats cylinders as a circular list, offering the most **uniform wait time**.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["virtual-memory"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT)", raw: "BUET / BPSC Disk Scheduling" }],
    bookSource: { bookTitle: "", chapter: "Operating System", section: "Disk Scheduling" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In Linux/UNIX, how does **`Copy-on-Write (CoW)`** optimize the `fork()` system call?",
    },
    options: [
      { key: "A", markdown: "It copies the entire physical RAM immediately on `fork()`" },
      { key: "B", markdown: "Parent and child initially **share read-only physical pages**, and a page is duplicated **only if either process writes to it**" },
      { key: "C", markdown: "It writes all process memory to swap before returning" },
      { key: "D", markdown: "It prevents the child from calling `exec()`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Because most `fork()` calls are immediately followed by `exec()`, **Copy-on-Write** avoids wasteful copying of the parent's entire address space by duplicating pages lazily only on write page-faults.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["virtual-memory", "linux-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT)", raw: "BUET OS High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Operating System", section: "Virtual Memory" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What is the difference between a **Hard Link** (`ln orig hard`) and a **Symbolic / Soft Link** (`ln -s orig soft`) in Linux?",
    },
    options: [
      { key: "A", markdown: "Hard links can span across different file systems; Soft links cannot" },
      { key: "B", markdown: "A **Hard Link** shares the **same Inode number** directly (survives deleting the original name, same FS only); a **Soft Link** has its **own Inode** storing a path pointer (works across filesystems & directories, breaks if target is deleted)" },
      { key: "C", markdown: "Soft links duplicate the file's full data blocks" },
      { key: "D", markdown: "Hard links work only on directories" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "| Feature | Hard Link (`ln`) | Symbolic / Soft Link (`ln -s`) |\n| :--- | :--- | :--- |\n| **Inode** | Same inode as target | Own separate inode |\n| **Target deleted?** | Data still accessible | Becomes a broken/dangling link |\n| **Cross filesystems / Dirs?** | No | **Yes** |",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["linux-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "Bank IT", post: "AP / System Admin", raw: "Linux Admin High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Basic Linux", section: "Filesystems & Inodes" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In Linux, if your shell's **`umask`** is set to **`022`**, what default octal permissions are assigned to a newly created **regular file** and a newly created **directory** respectively?",
    },
    options: [
      { key: "A", markdown: "File: `755`, Directory: `644`" },
      { key: "B", markdown: "**File: `644` (`rw-r--r--`), Directory: `755` (`rwxr-xr-x`)**" },
      { key: "C", markdown: "File: `777`, Directory: `666`" },
      { key: "D", markdown: "File: `600`, Directory: `700`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "`umask` masks (subtracts) bits from default base permissions:\n- Regular files base = `666` → `666 - 022` = **`644`** (`rw-r--r--`)\n- Directories base = `777` → `777 - 022` = **`755`** (`rwxr-xr-x`).",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["linux-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "Power AE / SysAdmin", raw: "Linux Permissions Math" }],
    bookSource: { bookTitle: "", chapter: "Basic Linux", section: "Permissions & umask" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "In Linux shell I/O redirection, what do file descriptors **`0`**, **`1`**, and **`2`** represent, and what does `cmd > out.log 2>&1` do?",
    },
    options: [
      { key: "A", markdown: "`0`=stdout, `1`=stderr, `2`=stdin" },
      { key: "B", markdown: "**`0` = stdin, `1` = stdout, `2` = stderr**; `2>&1` redirects standard error into the same destination (`out.log`) as standard output" },
      { key: "C", markdown: "`2>&1` appends stdout to file descriptor 2" },
      { key: "D", markdown: "`>` appends without overwriting" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Standard POSIX file descriptors: `0` (**stdin**), `1` (**stdout**), `2` (**stderr**). Writing `> out.log 2>&1` captures both regular output and error messages into `out.log` (use `>>` to append instead of overwrite).",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["linux-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "AP / DevOps", raw: "Linux Shell High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Basic Linux", section: "I/O Redirection" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What is the critical difference between **`kill -15 <PID>` (`SIGTERM`)** and **`kill -9 <PID>` (`SIGKILL`)** in Linux?",
    },
    options: [
      { key: "A", markdown: "`kill -9` asks politely; `kill -15` force-kills immediately" },
      { key: "B", markdown: "**`SIGTERM` (`-15`, default)** lets the process catch the signal and shut down gracefully; **`SIGKILL` (`-9`)** cannot be caught or ignored and immediately terminates the process via the kernel" },
      { key: "C", markdown: "Both reboot the Linux server" },
      { key: "D", markdown: "`kill -9` only pauses the process" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Always try **`kill <PID>`** (`SIGTERM` = 15) first so databases/servers can flush buffers and close files cleanly; reserve **`kill -9 <PID>`** (`SIGKILL`) strictly for hung/unresponsive processes.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["linux-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "AP / SysAdmin", raw: "Linux Signals High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Basic Linux", section: "Process Signals" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which Linux file stores **hashed user passwords** (readable only by `root`), in contrast to `/etc/passwd` (world-readable account metadata)?",
    },
    options: [
      { key: "A", markdown: "`/etc/group`" },
      { key: "B", markdown: "**`/etc/shadow`**" },
      { key: "C", markdown: "`/etc/hosts`" },
      { key: "D", markdown: "`/etc/fstab`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **`/etc/passwd`**: username, UID, GID, home dir, login shell (password field shows `x`).\n- **`/etc/shadow`**: actual salted password hashes + password aging policies (`root`-only readable).",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["linux-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "IT Security / AP", raw: "Linux Security Classic" }],
    bookSource: { bookTitle: "", chapter: "Basic Linux", section: "Users & Security" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What is the difference between the Linux commands **`df -h`** and **`du -sh <dir>`**?",
    },
    options: [
      { key: "A", markdown: "Both display CPU temperature" },
      { key: "B", markdown: "**`df -h`** shows **disk free/used space per mounted filesystem**; **`du -sh <dir>`** reports the **disk usage size of a specific directory/files**" },
      { key: "C", markdown: "`df` deletes files while `du` formats disks" },
      { key: "D", markdown: "`du` shows RAM usage while `df` shows swap" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **`df -h`** (*disk free*, human-readable): overall filesystem capacity & free space.\n- **`du -sh /var/log`** (*disk usage*, summary + human-readable): total size occupied by `/var/log`.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["linux-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "Officer (IT)", raw: "Linux CLI High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Basic Linux", section: "Linux Storage" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which Linux command searches for the text `'ERROR'` **case-insensitively** across all files inside `/var/log` recursively?",
    },
    options: [
      { key: "A", markdown: "`find /var/log ERROR`" },
      { key: "B", markdown: "**`grep -ri \"ERROR\" /var/log`**" },
      { key: "C", markdown: "`ls -ri /var/log`" },
      { key: "D", markdown: "`chmod -ri ERROR /var/log`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "`grep` flags: **`-r`** (recursive through directories), **`-i`** (case-insensitive), **`-n`** (show line numbers), **`-v`** (invert match — lines NOT matching).",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["linux-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "AP / SysAdmin", raw: "Linux Text Processing" }],
    bookSource: { bookTitle: "", chapter: "Basic Linux", section: "Linux CLI" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What does the Linux archive command **`tar -czvf backup.tar.gz /var/www`** perform?",
    },
    options: [
      { key: "A", markdown: "Extracts `backup.tar.gz` into `/var/www`" },
      { key: "B", markdown: "**Creates (`-c`)** a **gzip-compressed (`-z`)** archive file (**`-f`**) named `backup.tar.gz` from `/var/www` with **verbose (`-v`)** output" },
      { key: "C", markdown: "Deletes `/var/www` permanently" },
      { key: "D", markdown: "Changes ownership of `/var/www`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Key `tar` flags: **`-c`** create, **`-x`** extract, **`-z`** gzip (`.tar.gz`), **`-v`** verbose, **`-f`** filename. To extract later: `tar -xzvf backup.tar.gz`.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["linux-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "Officer (IT)", raw: "Linux CLI High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Basic Linux", section: "Linux Archiving" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which Linux command changes the **owner** and **group** of a directory `/srv/app` recursively to user `deploy` and group `www-data`?",
    },
    options: [
      { key: "A", markdown: "`chmod -R deploy:www-data /srv/app`" },
      { key: "B", markdown: "**`chown -R deploy:www-data /srv/app`**" },
      { key: "C", markdown: "`useradd -R deploy:www-data /srv/app`" },
      { key: "D", markdown: "`mv deploy:www-data /srv/app`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**`chown`** (*change owner*) updates user and group ownership (`chown -R user:group path`), whereas **`chmod`** updates read/write/execute permission bits.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["linux-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "AP / SysAdmin", raw: "Linux Admin High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Basic Linux", section: "Permissions & Ownership" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "On modern Linux distributions (Ubuntu, RHEL, Debian), which command restarts and enables the `nginx` service at boot under **`systemd`**?",
    },
    options: [
      { key: "A", markdown: "`crontab nginx restart`" },
      { key: "B", markdown: "**`systemctl restart nginx`** and **`systemctl enable nginx`**" },
      { key: "C", markdown: "`mkfs nginx`" },
      { key: "D", markdown: "`ps -ef nginx`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**`systemctl`** is the primary control utility for **`systemd`** (PID 1): `start`, `stop`, `restart`, `status`, `enable` (start at boot), and `journalctl -u nginx` to inspect service logs.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["linux-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "System Engineer", raw: "Modern Linux High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Basic Linux", section: "Systemd & Services" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In a Linux/UNIX **Inode**, which piece of information is **NOT** stored inside the inode itself?",
    },
    options: [
      { key: "A", markdown: "File size, permissions, and owner UID/GID" },
      { key: "B", markdown: "Timestamps (`mtime`, `ctime`, `atime`) and data block pointers" },
      { key: "C", markdown: "**The file's name** (stored inside the parent directory entry mapping `filename → inode#`)" },
      { key: "D", markdown: "Hard link count" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**Classic OS/Linux Exam Trap:** A file's **name** is NOT stored inside its inode — directory entries map `(filename → inode number)`. That is why multiple **hard links** (different filenames) can point to the exact same inode!",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["linux-basics", "virtual-memory"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "hard",
    examTags: [{ org: "BUET Pattern", post: "Power AE (ICT)", raw: "BUET / Linux Internals Trap" }],
    bookSource: { bookTitle: "", chapter: "Basic Linux", section: "Filesystems & Inodes" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Consider three processes arriving at $t = 0$ with CPU burst times $P_1 = 24,\\; P_2 = 3,\\; P_3 = 3$. What is the **average waiting time** under **FCFS** (`P1, P2, P3`) versus **SJF** (`P2, P3, P1`)?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "FCFS: `10`, SJF: `17`" },
      { key: "B", markdown: "**FCFS: `17`, SJF: `3`**" },
      { key: "C", markdown: "FCFS: `15`, SJF: `5`" },
      { key: "D", markdown: "Both have average waiting time `10`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **FCFS (`P1 → P2 → P3`):** Wait times = $0, 24, 27 \\implies \\text{Avg} = (0+24+27)/3 = \\mathbf{17}$.\n- **SJF (`P2 → P3 → P1`):** Wait times = $0, 3, 6 \\implies \\text{Avg} = (0+3+6)/3 = \\mathbf{3}$.\nThis dramatically illustrates the **Convoy Effect** of FCFS!",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["scheduling-deadlock"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT)", raw: "BUET Scheduling Math" }],
    bookSource: { bookTitle: "", chapter: "Operating System", section: "CPU Scheduling" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which Linux command extracts the **1st and 3rd colon-separated columns** (`username` and `UID`) from `/etc/passwd`?",
    },
    options: [
      { key: "A", markdown: "**`cut -d: -f1,3 /etc/passwd`** (or `awk -F: '{print $1,$3}' /etc/passwd`)" },
      { key: "B", markdown: "`tr -d: /etc/passwd`" },
      { key: "C", markdown: "`wc -f1,3 /etc/passwd`" },
      { key: "D", markdown: "`sort -d: /etc/passwd`" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "**`cut -d<delimiter> -f<fields>`** extracts column fields cleanly (e.g., `cut -d: -f1,3 /etc/passwd`). For more complex column filtering/formatting, **`awk`** is the standard POSIX text processor.",
    },
    subjectSlug: "operating-system",
    topicSlugs: ["linux-basics"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "AP / Linux CLI", raw: "Linux Text Tools" }],
    bookSource: { bookTitle: "", chapter: "Basic Linux", section: "Linux CLI" },
  },
];
