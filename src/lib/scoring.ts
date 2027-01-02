import crypto from "crypto";

export interface ScoreableAnswer {
  questionId: string;
  subjectSlug: string;
  subjectName: string;
  selectedKey: "A" | "B" | "C" | "D" | null;
  correctKey: "A" | "B" | "C" | "D";
}

export interface SubjectBreakdownItem {
  subjectSlug: string;
  subjectName: string;
  total: number;
  attempted: number;
  correct: number;
  wrong: number;
  skipped: number;
  netScore: number;
  accuracyPercent: number;
}

export interface AttemptScoreSummary {
  totalQuestions: number;
  attempted: number;
  correct: number;
  wrong: number;
  skipped: number;
  markPerQuestion: number;
  negativeMarkPerWrong: number;
  positiveMarks: number;
  negativePenalty: number;
  netScore: number;
  maxScore: number;
  percentage: number;
  accuracyPercent: number;
  passed: boolean;
  subjectBreakdown: SubjectBreakdownItem[];
}

/** Standard passing mark percentage enforced across all exams. */
export const DEFAULT_PASS_PERCENTAGE = 50;

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function scoreAttempt(
  items: ScoreableAnswer[],
  opts: {
    markPerQuestion?: number;
    negativeMarkPerWrong?: number;
    passPercentage?: number;
  } = {}
): AttemptScoreSummary {
  const markPerQuestion = opts.markPerQuestion ?? 1;
  const negativeMarkPerWrong = opts.negativeMarkPerWrong ?? 0.25;
  const passPercentage = opts.passPercentage ?? DEFAULT_PASS_PERCENTAGE;

  let attempted = 0;
  let correct = 0;
  let wrong = 0;
  let skipped = 0;

  const subjectMap = new Map<
    string,
    {
      subjectSlug: string;
      subjectName: string;
      total: number;
      attempted: number;
      correct: number;
      wrong: number;
      skipped: number;
    }
  >();

  for (const item of items) {
    const entry = subjectMap.get(item.subjectSlug) ?? {
      subjectSlug: item.subjectSlug,
      subjectName: item.subjectName,
      total: 0,
      attempted: 0,
      correct: 0,
      wrong: 0,
      skipped: 0,
    };

    entry.total += 1;
    if (!item.selectedKey) {
      skipped += 1;
      entry.skipped += 1;
    } else {
      attempted += 1;
      entry.attempted += 1;
      if (item.selectedKey === item.correctKey) {
        correct += 1;
        entry.correct += 1;
      } else {
        wrong += 1;
        entry.wrong += 1;
      }
    }

    subjectMap.set(item.subjectSlug, entry);
  }

  const totalQuestions = items.length;
  const positiveMarks = round2(correct * markPerQuestion);
  const negativePenalty = round2(wrong * negativeMarkPerWrong);
  const netScore = round2(positiveMarks - negativePenalty);
  const maxScore = round2(totalQuestions * markPerQuestion);
  const percentage = maxScore > 0 ? round2((netScore / maxScore) * 100) : 0;
  const accuracyPercent = attempted > 0 ? round2((correct / attempted) * 100) : 0;

  const subjectBreakdown: SubjectBreakdownItem[] = Array.from(subjectMap.values()).map((s) => {
    const subNet = round2(s.correct * markPerQuestion - s.wrong * negativeMarkPerWrong);
    return {
      ...s,
      netScore: subNet,
      accuracyPercent: s.attempted > 0 ? round2((s.correct / s.attempted) * 100) : 0,
    };
  });

  return {
    totalQuestions,
    attempted,
    correct,
    wrong,
    skipped,
    markPerQuestion,
    negativeMarkPerWrong,
    positiveMarks,
    negativePenalty,
    netScore,
    maxScore,
    percentage,
    accuracyPercent,
    passed: percentage >= passPercentage,
    subjectBreakdown,
  };
}

export function computeQuestionContentHash(
  stemMarkdown: string,
  options: { key: string; markdown: string }[]
): string {
  const normalizedStem = stemMarkdown.toLowerCase().replace(/\s+/g, " ").trim();
  const normalizedOpts = [...options]
    .sort((a, b) => a.key.localeCompare(b.key))
    .map((o) => `${o.key}:${o.markdown.toLowerCase().replace(/\s+/g, " ").trim()}`)
    .join("|");
  return crypto.createHash("sha256").update(`${normalizedStem}::${normalizedOpts}`).digest("hex");
}
