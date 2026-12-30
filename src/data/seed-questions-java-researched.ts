import type { SeedQuestionInput } from "./seed-questions-it-book";

/**
 * Researched high-yield Java questions aligned with Bangladesh Bank IT,
 * Combined Bank Officer (IT), BPSC Assistant Programmer, and Power Sector BUET/MIST exams.
 * Covers JVM architecture, Collections Framework internals, Concurrency, Serialization,
 * Java 8+ Lambdas/Streams, and OOP runtime polymorphism.
 */
export const SEED_QUESTIONS_JAVA_RESEARCHED: SeedQuestionInput[] = [
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which of the following accurately describes the relationship between **JDK**, **JRE**, and **JVM**?",
    },
    options: [
      { key: "A", markdown: "JVM contains JRE, and JRE contains JDK" },
      { key: "B", markdown: "JDK contains JRE + development tools (`javac`, debugger); JRE contains JVM + core class libraries" },
      { key: "C", markdown: "JRE contains compiler (`javac`) while JDK only executes bytecode" },
      { key: "D", markdown: "JDK and JVM are independent with no overlap" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "| Component | Contains | Purpose |\n| :--- | :--- | :--- |\n| **JVM** | Execution engine, GC, ClassLoader | Executes `.class` bytecode |\n| **JRE** | JVM + standard libraries (`rt.jar`/modules) | Runs Java applications |\n| **JDK** | JRE + `javac`, `javadoc`, `jdb`, `jar` | Develops & compiles Java apps |",
    },
    subjectSlug: "programming-java",
    topicSlugs: ["jvm-collections"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "Officer (IT) Pattern", raw: "Bank IT High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Programming in Java", section: "JVM Architecture" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Starting from **Java 8**, the fixed-size `PermGen` (Permanent Generation) memory area was removed and replaced by which native-memory area for storing class metadata?",
    },
    options: [
      { key: "A", markdown: "Eden Space" },
      { key: "B", markdown: "Survivor Space" },
      { key: "C", markdown: "Metaspace" },
      { key: "D", markdown: "Code Cache" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**Metaspace** replaced `PermGen` in JDK 8. Unlike PermGen (which resided in a fixed-size portion of Heap and frequently threw `OutOfMemoryError: PermGen space`), Metaspace is allocated in **native OS memory** and expands dynamically by default.",
    },
    subjectSlug: "programming-java",
    topicSlugs: ["jvm-collections"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT)", raw: "BUET/Bank IT Pattern" }],
    bookSource: { bookTitle: "", chapter: "Programming in Java", section: "JVM Architecture" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "In the JVM Generational Garbage Collection model, where are newly created objects almost always allocated first?",
    },
    options: [
      { key: "A", markdown: "Old (Tenured) Generation" },
      { key: "B", markdown: "Eden Space inside Young Generation" },
      { key: "C", markdown: "Metaspace" },
      { key: "D", markdown: "Thread Stack Frame" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "The Java Heap is divided into **Young Generation** (`Eden` + two Survivor spaces `S0`, `S1`) and **Old (Tenured) Generation**. New objects start in **Eden**; objects that survive multiple **Minor GCs** are promoted to Old Generation.",
    },
    subjectSlug: "programming-java",
    topicSlugs: ["jvm-collections"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "Bank IT", post: "AP / SO (IT)", raw: "Bank IT High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Programming in Java", section: "JVM Memory & GC" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "What is the primary role of the **JIT (Just-In-Time) Compiler** inside the JVM?",
    },
    options: [
      { key: "A", markdown: "Convert `.java` source files into `.class` bytecode before execution" },
      { key: "B", markdown: "Compile frequently executed ('hot') bytecode into native machine code at runtime to boost speed" },
      { key: "C", markdown: "Manage automatic deallocation of unreferenced heap objects" },
      { key: "D", markdown: "Verify digital signatures of external JAR dependencies" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "`javac` translates `.java` → `.class` bytecode ahead of time. At runtime, the **JIT compiler** inside the JVM compiles hot bytecode paths directly into **native CPU instructions**, eliminating repeated interpretation overhead.",
    },
    subjectSlug: "programming-java",
    topicSlugs: ["jvm-collections"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "Assistant Programmer", raw: "BPSC AP Pattern" }],
    bookSource: { bookTitle: "", chapter: "Programming in Java", section: "JVM Architecture" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "Which Java ClassLoader sits at the top of the delegation hierarchy and loads core JDK classes like `java.lang.Object` and `java.lang.String`?",
    },
    options: [
      { key: "A", markdown: "Application (System) ClassLoader" },
      { key: "B", markdown: "Platform (Extension) ClassLoader" },
      { key: "C", markdown: "Bootstrap (Primordial) ClassLoader" },
      { key: "D", markdown: "Custom URLClassLoader" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "Under the **Parent Delegation Model**, requests travel upward: `Application → Platform/Extension → Bootstrap`. The **Bootstrap ClassLoader** (implemented in native C/C++) loads trusted core classes (`java.lang.*`, `java.util.*`), preventing malicious user classes from spoofing `java.lang.String`.",
    },
    subjectSlug: "programming-java",
    topicSlugs: ["jvm-collections"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT)", raw: "BUET ICT Pattern" }],
    bookSource: { bookTitle: "", chapter: "Programming in Java", section: "JVM Architecture" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which of the following interfaces in the Java Collections Framework does **NOT** extend `java.util.Collection`?",
    },
    options: [
      { key: "A", markdown: "`List`" },
      { key: "B", markdown: "`Set`" },
      { key: "C", markdown: "`Queue`" },
      { key: "D", markdown: "`Map`" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "`List`, `Set`, and `Queue` all extend `Collection` (which extends `Iterable`). **`Map`** stores **key-value pairs** rather than single elements, so it is a separate root hierarchy in `java.util` (though part of the Collections Framework).",
    },
    subjectSlug: "programming-java",
    topicSlugs: ["jvm-collections"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "Assistant Programmer", raw: "Bank IT / BPSC Classic" }],
    bookSource: { bookTitle: "", chapter: "Programming in Java", section: "Collections Framework" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In **Java 8+ `HashMap`**, when hash collisions in a single bucket exceed the threshold (`TREEIFY_THRESHOLD = 8`, with capacity $\\ge 64$), the bucket's internal linked list is converted into which data structure?",
      hasMath: true,
    },
    options: [
      { key: "A", markdown: "Binary Heap" },
      { key: "B", markdown: "Balanced Red-Black Tree" },
      { key: "C", markdown: "Skip List" },
      { key: "D", markdown: "B+ Tree" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Java 8 improved `HashMap` worst-case lookup complexity from $O(n)$ (linked list) to **$O(\\log n)$** by converting colliding buckets into a **Red-Black Tree** once bucket size reaches 8 (and table capacity $\\ge 64$).",
    },
    subjectSlug: "programming-java",
    topicSlugs: ["jvm-collections"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "hard",
    examTags: [{ org: "BUET Pattern", post: "Power AE / Bank AP", raw: "BUET / Bank AP High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Programming in Java", section: "Collections Framework" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "According to the Java `equals()` and `hashCode()` contract, which statement is **ALWAYS TRUE**?",
    },
    options: [
      { key: "A", markdown: "If `a.hashCode() == b.hashCode()`, then `a.equals(b)` must be `true`" },
      { key: "B", markdown: "If `a.equals(b)` is `true`, then `a.hashCode() == b.hashCode()` MUST be `true`" },
      { key: "C", markdown: "Overriding `equals()` automatically overrides `hashCode()`" },
      { key: "D", markdown: "Two unequal objects can never return the same `hashCode()`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "**Contract rule:**\n1. `a.equals(b) == true` $\\implies$ `a.hashCode() == b.hashCode()` (**mandatory**).\n2. Same `hashCode()` does **NOT** guarantee `equals() == true` (that is simply a hash collision).\n3. Always override `hashCode()` whenever you override `equals()` so `HashMap` / `HashSet` locate keys properly.",
    },
    subjectSlug: "programming-java",
    topicSlugs: ["jvm-collections"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "Bank IT", post: "Senior Officer (IT)", raw: "Bank IT High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Programming in Java", section: "Collections Framework" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Which `Map` implementation maintains entries strictly in **insertion order** while permitting one `null` key and multiple `null` values?",
    },
    options: [
      { key: "A", markdown: "`HashMap`" },
      { key: "B", markdown: "`TreeMap`" },
      { key: "C", markdown: "`LinkedHashMap`" },
      { key: "D", markdown: "`Hashtable`" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "| Implementation | Ordering | `null` Key | Thread-Safe |\n| :--- | :--- | :--- | :--- |\n| **`HashMap`** | Unordered | 1 allowed | No |\n| **`LinkedHashMap`** | **Insertion (or access) order** | 1 allowed | No |\n| **`TreeMap`** | Sorted by key (`Red-Black Tree`) | Not allowed | No |\n| **`Hashtable`** | Unordered | Not allowed | Yes (legacy) |",
    },
    subjectSlug: "programming-java",
    topicSlugs: ["jvm-collections"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "Officer (IT)", raw: "Bank IT / BPSC Pattern" }],
    bookSource: { bookTitle: "", chapter: "Programming in Java", section: "Collections Framework" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "What is the time complexity of `get(index)` on a Java `ArrayList` versus a `LinkedList`?",
    },
    options: [
      { key: "A", markdown: "`ArrayList`: $O(n)$, `LinkedList`: $O(1)$" },
      { key: "B", markdown: "`ArrayList`: $O(1)$, `LinkedList`: $O(n)$" },
      { key: "C", markdown: "Both are $O(1)$" },
      { key: "D", markdown: "Both are $O(\\log n)$" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "- **`ArrayList`** is backed by a contiguous resizable array (implements `RandomAccess`), so `get(i)` is **$O(1)$**.\n- **`LinkedList`** is a doubly linked list, so accessing index `i` requires traversing nodes in **$O(n)$** time (though inserting/deleting at the head/tail is $O(1)$).",
    },
    subjectSlug: "programming-java",
    topicSlugs: ["jvm-collections"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT)", raw: "BUET / Bank IT Pattern" }],
    bookSource: { bookTitle: "", chapter: "Programming in Java", section: "Collections Framework" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Modifying an `ArrayList` structurally (calling `list.add(...)` or `list.remove(...)`) directly while iterating over it with a standard `Iterator` throws which exception?",
    },
    options: [
      { key: "A", markdown: "`UnsupportedOperationException`" },
      { key: "B", markdown: "`IllegalStateException`" },
      { key: "C", markdown: "`ConcurrentModificationException`" },
      { key: "D", markdown: "`IndexOutOfBoundsException`" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "`ArrayList` and `HashMap` use **Fail-Fast** iterators that track a `modCount` counter. Any structural modification outside `iterator.remove()` triggers **`ConcurrentModificationException`**. In contrast, `CopyOnWriteArrayList` and `ConcurrentHashMap` use **Fail-Safe** (weakly consistent) iterators.",
    },
    subjectSlug: "programming-java",
    topicSlugs: ["jvm-collections"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "Bank IT", post: "AP / SO (IT)", raw: "Bank IT High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Programming in Java", section: "Collections Framework" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "Which statement accurately differentiates Java's `Comparable` and `Comparator` interfaces?",
    },
    options: [
      { key: "A", markdown: "`Comparable` (`compareTo`) defines natural order inside the class; `Comparator` (`compare`) allows multiple external custom sort orders" },
      { key: "B", markdown: "`Comparator` is in `java.lang`, whereas `Comparable` is in `java.util`" },
      { key: "C", markdown: "`Comparable` takes two parameters, whereas `Comparator` takes one" },
      { key: "D", markdown: "`Collections.sort()` works only with `Comparator`" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "| Feature | `Comparable<T>` | `Comparator<T>` |\n| :--- | :--- | :--- |\n| **Package** | `java.lang` | `java.util` |\n| **Method** | `compareTo(T o)` | `compare(T o1, T o2)` |\n| **Sorting** | Single natural ordering inside class | Multiple custom external orders |",
    },
    subjectSlug: "programming-java",
    topicSlugs: ["jvm-collections"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BPSC", post: "Assistant Programmer", raw: "BPSC AP Pattern" }],
    bookSource: { bookTitle: "", chapter: "Programming in Java", section: "Collections Framework" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown: "Internally, Java's `HashSet<E>` stores its unique elements using which underlying structure?",
    },
    options: [
      { key: "A", markdown: "A `TreeMap` sorted by hash codes" },
      { key: "B", markdown: "A `HashMap` where elements are stored as keys paired with a dummy constant value (`PRESENT`)" },
      { key: "C", markdown: "An `ArrayList` checked linearly on every insertion" },
      { key: "D", markdown: "A `PriorityQueue` min-heap" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "`HashSet` is a thin wrapper over **`HashMap<E, Object>`**. Calling `set.add(e)` executes `map.put(e, PRESENT) == null`, which gives $O(1)$ average insertion/lookup and guarantees uniqueness.",
    },
    subjectSlug: "programming-java",
    topicSlugs: ["jvm-collections"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "Officer (IT)", raw: "Bank IT High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Programming in Java", section: "Collections Framework" },
  },
  {
    language: "mixed",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown:
        "একক-থ্রেড (single-threaded) লুপে প্রচুর স্ট্রিং concatenation করার জন্য জাভায় কোন ক্লাসটি সবচেয়ে দ্রুত (fastest) ও মেমরি-সাশ্রয়ী?",
    },
    options: [
      { key: "A", markdown: "`String`" },
      { key: "B", markdown: "`StringBuffer`" },
      { key: "C", markdown: "`StringBuilder`" },
      { key: "D", markdown: "`StringTokenizer`" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "| Class | Mutability | Thread-Safe | Speed (Single Thread) |\n| :--- | :--- | :--- | :--- |\n| **`String`** | Immutable | Yes | Slowest (creates new objects) |\n| **`StringBuffer`** | Mutable | Yes (`synchronized`) | Moderate |\n| **`StringBuilder`** | Mutable | No | **Fastest** |",
    },
    subjectSlug: "programming-java",
    topicSlugs: ["jvm-collections"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "Assistant Programmer", raw: "BPSC / Bank Classic" }],
    bookSource: { bookTitle: "", chapter: "Programming in Java", section: "Strings & Immutability" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "Which statement accurately compares `final`, `finally`, and `finalize()` in Java?",
    },
    options: [
      { key: "A", markdown: "`final` is a modifier restricting change; `finally` is an exception-handling cleanup block; `finalize()` is a deprecated `Object` method called before GC" },
      { key: "B", markdown: "All three are exception-handling blocks" },
      { key: "C", markdown: "`finally` prevents class inheritance while `final` runs after `catch`" },
      { key: "D", markdown: "`finalize()` is guaranteed to run immediately when an object becomes null" },
    ],
    correctKey: "A",
    explanation: {
      markdown:
        "- **`final`** (keyword): constant variable, non-overridable method, or non-inheritable class.\n- **`finally`** (block): always executes after `try`/`catch` (unless `System.exit()` or JVM crash).\n- **`finalize()`** (method in `Object`, deprecated since Java 9): optional cleanup hook invoked by GC before reclaiming an object.",
    },
    subjectSlug: "programming-java",
    topicSlugs: ["jvm-collections"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "Assistant Programmer", raw: "BPSC / Bank Classic" }],
    bookSource: { bookTitle: "", chapter: "Programming in Java", section: "Core Keywords" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "During Java Object Serialization, what is the effect of marking an instance variable with the `transient` keyword?",
    },
    options: [
      { key: "A", markdown: "The variable is encrypted before being written to the stream" },
      { key: "B", markdown: "The variable is excluded from serialization and restored to its default value (`0`, `false`, or `null`) upon deserialization" },
      { key: "C", markdown: "The variable becomes shared across all instances like `static`" },
      { key: "D", markdown: "The compiler throws `NotSerializableException`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "The **`transient`** modifier tells the JVM serialization mechanism to **skip** that field (commonly used for passwords, tokens, or cached values). On deserialization, a `transient` field gets its type's default value (`null`, `0`, `false`).",
    },
    subjectSlug: "programming-java",
    topicSlugs: ["jvm-collections"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "Bank IT", post: "SO (IT) / AP", raw: "Bank IT High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Programming in Java", section: "Serialization & Keywords" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown: "What is the exact output of the following Java polymorphism program?",
      code: "class Parent {\n    int x = 10;\n    void show() { System.out.print(\"P \"); }\n}\nclass Child extends Parent {\n    int x = 20;\n    void show() { System.out.print(\"C \"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Parent obj = new Child();\n        obj.show();\n        System.out.print(obj.x);\n    }\n}",
      codeLang: "java",
    },
    options: [
      { key: "A", markdown: "`C 20`" },
      { key: "B", markdown: "`P 10`" },
      { key: "C", markdown: "`C 10`" },
      { key: "D", markdown: "`P 20`" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "**Crucial Java OOP Trap:**\n1. **Instance methods** use **Dynamic Method Dispatch** (resolved by actual runtime object `Child`), so `obj.show()` prints **`C `**.\n2. **Instance variables (fields)** are **NOT polymorphic** in Java — they bind at compile time to the reference type (`Parent`), so `obj.x` prints **`10`**.\n\nOutput = **`C 10`**.",
    },
    subjectSlug: "programming-java",
    topicSlugs: ["jvm-collections"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "hard",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT)", raw: "BUET / Bank Code Trace" }],
    bookSource: { bookTitle: "", chapter: "Programming in Java", section: "OOP & Polymorphism" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Since Java 8, interfaces can contain `default` and `static` methods with bodies. Which capability still remains **exclusive to an `abstract class`** and is NOT allowed in an `interface`?",
    },
    options: [
      { key: "A", markdown: "Declaring abstract methods" },
      { key: "B", markdown: "Having constructors and mutable non-static instance fields" },
      { key: "C", markdown: "Declaring `public static final` constants" },
      { key: "D", markdown: "Being referenced as a polymorphic type" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "An **abstract class** can define constructors, mutable instance state (non-static, non-final fields), and `protected`/`private` instance methods. An **interface** cannot have constructors, and all fields in an interface are implicitly `public static final`.",
    },
    subjectSlug: "programming-java",
    topicSlugs: ["jvm-collections"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "Bank IT", post: "Officer (IT)", raw: "Bank IT / BPSC Pattern" }],
    bookSource: { bookTitle: "", chapter: "Programming in Java", section: "OOP & Interfaces" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bcs_bpsc",
    stem: {
      markdown: "Which of the following is a **Checked Exception** (checked at compile time) in Java?",
    },
    options: [
      { key: "A", markdown: "`NullPointerException`" },
      { key: "B", markdown: "`ArrayIndexOutOfBoundsException`" },
      { key: "C", markdown: "`IOException`" },
      { key: "D", markdown: "`ArithmeticException`" },
    ],
    correctKey: "C",
    explanation: {
      markdown:
        "- **Checked Exceptions** (`IOException`, `SQLException`, `ClassNotFoundException`): inherit from `Exception` (not `RuntimeException`); the compiler requires either `try-catch` or `throws`.\n- **Unchecked Exceptions** (`NullPointerException`, `ArithmeticException`, `ArrayIndexOutOfBoundsException`): inherit from `RuntimeException`.",
    },
    subjectSlug: "programming-java",
    topicSlugs: ["jvm-collections"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "BPSC", post: "Assistant Programmer", raw: "BPSC / Bank Classic" }],
    bookSource: { bookTitle: "", chapter: "Programming in Java", section: "Exception Handling" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "What is the key concurrency difference between `Object.wait()` and `Thread.sleep()` in Java?",
    },
    options: [
      { key: "A", markdown: "`wait()` keeps the monitor lock, whereas `sleep()` releases it" },
      { key: "B", markdown: "`wait()` releases the object's monitor lock and must be called inside a `synchronized` context; `sleep()` retains all locks held by the thread" },
      { key: "C", markdown: "Both are static methods of `java.lang.Thread`" },
      { key: "D", markdown: "`sleep()` requires `notify()` to wake up" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "| Feature | `Object.wait()` | `Thread.sleep(ms)` |\n| :--- | :--- | :--- |\n| **Defined in** | `java.lang.Object` | `java.lang.Thread` (static) |\n| **Monitor Lock** | **Releases the lock** | **Holds the lock** |\n| **Requires `synchronized`?** | Yes (else `IllegalMonitorStateException`) | No |\n| **Wakes up via** | `notify()` / `notifyAll()` or timeout | Timeout or interrupt |",
    },
    subjectSlug: "programming-java",
    topicSlugs: ["jvm-collections"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "Power AE / Bank AP", raw: "BUET / Bank IT High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Programming in Java", section: "Multithreading" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In Java multithreading, declaring a shared variable `volatile int count = 0;` guarantees which property?",
    },
    options: [
      { key: "A", markdown: "Atomicity of compound operations like `count++`" },
      { key: "B", markdown: "Memory visibility across threads (reads/writes go directly to main memory) and happens-before ordering, but NOT atomicity for `count++`" },
      { key: "C", markdown: "Mutual exclusion identical to a `synchronized` block" },
      { key: "D", markdown: "The variable becomes immutable like `final`" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "`volatile` ensures every thread sees the latest write from main memory (no stale CPU cache reads) and prevents instruction reordering. However, `count++` is a 3-step read-modify-write operation, so for thread-safe increments use **`AtomicInteger`** or `synchronized`.",
    },
    subjectSlug: "programming-java",
    topicSlugs: ["jvm-collections"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "hard",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT)", raw: "BUET / Bank AP High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Programming in Java", section: "Multithreading" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "Why is `ConcurrentHashMap` preferred over legacy `Hashtable` in high-concurrency Java applications?",
    },
    options: [
      { key: "A", markdown: "`ConcurrentHashMap` allows `null` keys and values while `Hashtable` does not" },
      { key: "B", markdown: "`Hashtable` locks the entire map on every read/write, whereas `ConcurrentHashMap` uses fine-grained bucket-level CAS/node locking and lock-free reads" },
      { key: "C", markdown: "`ConcurrentHashMap` is not thread-safe, making it faster" },
      { key: "D", markdown: "`Hashtable` uses a linked list instead of hashing" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "In `Hashtable`, every method (`get`, `put`) is `synchronized` on the entire table, causing severe contention. Java 8+ **`ConcurrentHashMap`** provides **lock-free reads** and **per-bin CAS + synchronized bucket heads** for writes. (Note: neither `Hashtable` nor `ConcurrentHashMap` permits `null` keys or values.)",
    },
    subjectSlug: "programming-java",
    topicSlugs: ["jvm-collections"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "Bank IT", post: "Senior Officer (IT)", raw: "Bank IT High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Programming in Java", section: "Concurrency" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "What happens if you call `t.run()` directly instead of `t.start()` on a Java `Thread` object `t`?",
    },
    options: [
      { key: "A", markdown: "A new OS thread is spawned and runs concurrently" },
      { key: "B", markdown: "The `run()` method executes synchronously as a normal method call on the **current (calling) thread** without creating a new thread" },
      { key: "C", markdown: "It throws `IllegalThreadStateException`" },
      { key: "D", markdown: "Compilation fails because `run()` is private" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "Only **`t.start()`** registers a new thread with the JVM thread scheduler and creates a separate call stack before invoking `run()`. Calling `t.run()` directly simply executes on the caller's thread with no concurrency.",
    },
    subjectSlug: "programming-java",
    topicSlugs: ["jvm-collections"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "Officer (IT)", raw: "Bank IT / BPSC Classic" }],
    bookSource: { bookTitle: "", chapter: "Programming in Java", section: "Multithreading" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "bank",
    stem: {
      markdown:
        "In Java 8+, what is the strict requirement for an interface to qualify as a **Functional Interface** (usable as the target of a Lambda expression)?",
    },
    options: [
      { key: "A", markdown: "It must have zero methods (marker interface)" },
      { key: "B", markdown: "It must contain **exactly one abstract method** (it may also have any number of `default` or `static` methods)" },
      { key: "C", markdown: "It must extend `java.lang.Runnable`" },
      { key: "D", markdown: "It cannot declare any `default` methods" },
    ],
    correctKey: "B",
    explanation: {
      markdown:
        "A **Functional Interface** follows the **SAM (Single Abstract Method)** rule (optionally enforced by `@FunctionalInterface`). Examples: `Runnable`, `Callable<V>`, `Comparator<T>`, `Predicate<T>`, `Function<T,R>`.",
    },
    subjectSlug: "programming-java",
    topicSlugs: ["jvm-collections"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "easy",
    examTags: [{ org: "Bank IT", post: "Assistant Programmer", raw: "Bank IT Java 8+" }],
    bookSource: { bookTitle: "", chapter: "Programming in Java", section: "Java 8 Features" },
  },
  {
    language: "en",
    sourceCategory: "practice_mcq",
    examPattern: "buet",
    stem: {
      markdown:
        "In the Java 8 **Stream API**, which of the following is a **terminal operation** that triggers evaluation of a lazy stream pipeline?",
    },
    options: [
      { key: "A", markdown: "`filter()`" },
      { key: "B", markdown: "`map()`" },
      { key: "C", markdown: "`sorted()`" },
      { key: "D", markdown: "`collect()`" },
    ],
    correctKey: "D",
    explanation: {
      markdown:
        "- **Intermediate operations** (`filter`, `map`, `flatMap`, `distinct`, `sorted`) are **lazy** and return another `Stream`.\n- **Terminal operations** (`collect`, `forEach`, `reduce`, `count`, `anyMatch`) execute the pipeline and produce a final result or side effect.",
    },
    subjectSlug: "programming-java",
    topicSlugs: ["jvm-collections"],
    applicableTracks: ["technical-ict-8-10"],
    difficulty: "medium",
    examTags: [{ org: "BUET Pattern", post: "AE (ICT)", raw: "Java 8+ High-Yield" }],
    bookSource: { bookTitle: "", chapter: "Programming in Java", section: "Java 8 Streams" },
  },
];
