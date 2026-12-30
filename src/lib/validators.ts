import { z } from "zod";

export const trackSlugSchema = z.enum([
  "technical-ict-8-10",
  "computer-ops-11-16",
  "general-9-11",
]);

export const examPatternSchema = z.enum([
  "bank",
  "bcs_bpsc",
  "buet",
  "others",
  "computer_operator",
  "general_9_11",
]);

export const sourceCategorySchema = z.enum([
  "previous_year",
  "practice_mcq",
  "chapter_model_test",
  "website_practice_mcq",
  "past_paper_set",
  "custom",
]);

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(80),
  mobile: z.string().trim().min(11, "Enter a valid Bangladeshi mobile number"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(72, "Password is too long"),
  recoveryPin: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "Recovery PIN must be exactly 6 digits")
    .optional()
    .or(z.literal("")),
  targetTracks: z.array(trackSlugSchema).min(1).default(["technical-ict-8-10", "computer-ops-11-16", "general-9-11"]),
});

export const loginSchema = z.object({
  mobile: z.string().trim().min(11, "Enter a valid Bangladeshi mobile number"),
  password: z.string().min(1, "Password is required"),
});

export const resetPasswordSchema = z.object({
  mobile: z.string().trim().min(11),
  recoveryPin: z.string().trim().regex(/^\d{6}$/, "Enter your 6-digit recovery PIN"),
  newPassword: z.string().min(8, "New password must be at least 8 characters").max(72),
});

export const optionSchema = z.object({
  key: z.enum(["A", "B", "C", "D"]),
  markdown: z.string().trim().min(1),
  imageUrl: z.string().url().optional().nullable(),
});

export const examTagSchema = z.object({
  org: z.string().trim().min(1),
  post: z.string().trim().optional().default(""),
  year: z.number().int().min(1990).max(2035).optional().nullable(),
  raw: z.string().trim().min(1),
});

export const questionInputSchema = z.object({
  questionType: z.enum(["mcq", "short_written", "coding", "sql"]).default("mcq"),
  language: z.enum(["bn", "en", "mixed"]).default("en"),
  sourceCategory: sourceCategorySchema.default("custom"),
  examPattern: examPatternSchema.optional().nullable(),
  stem: z.object({
    markdown: z.string().trim().min(3, "Question text is required"),
    code: z.string().optional().nullable(),
    codeLang: z.string().optional().nullable(),
    imageUrl: z.string().optional().nullable(),
    hasMath: z.boolean().default(false),
  }),
  options: z.array(optionSchema).length(4, "MCQ must have exactly 4 options (A-D)"),
  correctKey: z.enum(["A", "B", "C", "D"]),
  explanation: z
    .object({
      markdown: z.string().default(""),
      imageUrl: z.string().optional().nullable(),
    })
    .default({ markdown: "" }),
  subjectSlug: z.string().trim().min(1),
  topicSlugs: z.array(z.string().trim()).default([]),
  applicableTracks: z.array(trackSlugSchema).min(1),
  difficulty: z.enum(["easy", "medium", "hard"]).default("medium"),
  examTags: z.array(examTagSchema).default([]),
  bookSource: z
    .object({
      bookTitle: z.string().optional().default(""),
      chapter: z.string().optional().default(""),
      section: z.string().optional().default(""),
      page: z.number().int().positive().optional().nullable(),
      questionNo: z.number().int().positive().optional().nullable(),
    })
    .optional(),
  reviewStatus: z.enum(["verified", "needs_review"]).default("verified"),
  reviewNote: z.string().optional().nullable(),
  status: z.enum(["published", "draft", "flagged"]).default("published"),
});

export const bulkImportSchema = z.object({
  questions: z.array(questionInputSchema).min(1).max(500),
  skipDuplicates: z.boolean().default(true),
});

export const startAttemptSchema = z.object({
  modelTestId: z.string().optional(),
  mode: z.enum(["exam", "practice"]).default("exam"),
  customConfig: z
    .object({
      title: z.string().trim().optional(),
      trackSlug: trackSlugSchema.optional(),
      subjectSlugs: z.array(z.string()).default([]),
      topicSlugs: z.array(z.string()).default([]),
      examPattern: examPatternSchema.optional(),
      sourceCategory: sourceCategorySchema.optional(),
      pool: z.enum(["all", "unseen", "mistakes", "bookmarked"]).default("all"),
      count: z.number().int().min(1).max(200).default(20),
      durationMinutes: z.number().int().min(1).max(240).default(20),
      negativeMarkPerWrong: z.number().min(0).max(1).default(0.25),
      passPercentage: z.number().min(10).max(100).default(50),
    })
    .optional(),
});

export const saveAnswerSchema = z.object({
  questionId: z.string().min(1),
  selectedKey: z.enum(["A", "B", "C", "D"]).nullable().optional(),
  flagged: z.boolean().optional(),
  timeSpentSec: z.number().int().min(0).max(3600).optional(),
});

export const typingAttemptSchema = z.object({
  language: z.enum(["en", "bn"]),
  layout: z.enum(["qwerty", "unicode", "bijoy"]).default("qwerty"),
  benchmarkId: z.string().min(1),
  strictNoBackspace: z.boolean().default(false),
  durationSec: z.number().int().min(30).max(1800),
  grossWpm: z.number().min(0).max(250),
  netWpm: z.number().min(0).max(250),
  accuracyPercent: z.number().min(0).max(100),
  targetWpm: z.number().min(1).max(150),
  minAccuracy: z.number().min(50).max(100).default(90),
  totalChars: z.number().int().min(0),
  errorChars: z.number().int().min(0),
});
