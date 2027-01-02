export type OptionKey = "A" | "B" | "C" | "D";

export const OPTION_KEYS: OptionKey[] = ["A", "B", "C", "D"];

/**
 * Matches options whose meaning depends on their fixed letter/vertical position
 * (e.g., "All of the above", "Both A and B", "উপরের সবগুলো", "ক ও খ উভয়ই").
 * Questions containing these keep canonical option order to avoid confusing the reader.
 */
const POSITIONAL_OPTION_RE =
  /\b(both\s+[a-d]|all\s+of\s+the\s+above|none\s+of\s+the\s+above|all\s+the\s+above|above\s+all|options?\s+[a-d]|neither\s+[a-d]|a\s+and\s+b|b\s+and\s+c|a\s+and\s+c|a\s*&\s*b|b\s*&\s*c|a\s*,\s*b|none\s+of\s+these|all\s+of\s+these)\b|(উপরের\s*সব|উপরিউক্ত\s*সব|কোনোটিই\s*নয়|কোনটিই\s*নয়|সবগুলোই|সবগুলো|সবকটি|ক\s*ও\s*খ|খ\s*ও\s*গ|গ\s*ও\s*ঘ|ক\s*ও\s*গ|ক\s*এবং\s*খ|খ\s*এবং\s*গ|উভয়ই|উভয়টি)/i;

export function hasPositionalOptions(options: { markdown: string }[]): boolean {
  return options.some((o) => POSITIONAL_OPTION_RE.test(o.markdown));
}

export function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Builds a permutation of original option keys for a single attempt.
 * Example: ["C", "A", "D", "B"] means:
 *   displayed A -> original C
 *   displayed B -> original A
 *   displayed C -> original D
 *   displayed D -> original B
 *
 * Guarantees a different ordering from canonical ["A","B","C","D"] whenever shuffling is safe.
 */
export function buildOptionOrder(options: { key: OptionKey; markdown: string }[]): OptionKey[] {
  if (options.length !== 4 || hasPositionalOptions(options)) {
    return [...OPTION_KEYS];
  }

  let perm = shuffleArray(OPTION_KEYS);
  // Avoid accidentally returning the exact same A-B-C-D order (1 in 24 chance)
  if (perm.every((k, i) => k === OPTION_KEYS[i])) {
    perm = shuffleArray(OPTION_KEYS);
    if (perm.every((k, i) => k === OPTION_KEYS[i])) {
      perm = [perm[1], perm[2], perm[3], perm[0]];
    }
  }
  return perm;
}

export function normalizeOptionOrder(raw: unknown): OptionKey[] {
  if (
    Array.isArray(raw) &&
    raw.length === 4 &&
    OPTION_KEYS.every((k) => raw.includes(k))
  ) {
    return raw as OptionKey[];
  }
  return [...OPTION_KEYS];
}

export function applyOptionOrder<T extends { key: OptionKey; markdown: string }>(
  options: T[],
  order: OptionKey[]
): T[] {
  const safeOrder = normalizeOptionOrder(order);
  const byKey = new Map(options.map((o) => [o.key, o]));
  return safeOrder.map((origKey, idx) => {
    const orig = byKey.get(origKey) ?? options[idx];
    return {
      ...orig,
      key: OPTION_KEYS[idx],
    };
  });
}

export function mapDisplayedKeyToOriginal(
  displayedKey: OptionKey | null | undefined,
  order: OptionKey[] | undefined
): OptionKey | null {
  if (!displayedKey) return null;
  const safeOrder = normalizeOptionOrder(order);
  const idx = OPTION_KEYS.indexOf(displayedKey);
  if (idx < 0) return displayedKey;
  return safeOrder[idx];
}

export function mapOriginalKeyToDisplayed(
  originalKey: OptionKey,
  order: OptionKey[] | undefined
): OptionKey {
  const safeOrder = normalizeOptionOrder(order);
  const idx = safeOrder.indexOf(originalKey);
  if (idx < 0) return originalKey;
  return OPTION_KEYS[idx];
}

/**
 * When options are shuffled during review, rewrite hardcoded answer-key letters
 * like "সঠিক উত্তর: **B) ১১টি**" or "Correct answer: **C) foo**" to match the
 * displayed letter so the explanation never contradicts the highlighted bubble.
 */
export function rewriteExplanationAnswerKey(
  markdown: string | undefined,
  originalCorrectKey: OptionKey,
  displayedCorrectKey: OptionKey
): string {
  if (!markdown) return "";
  if (originalCorrectKey === displayedCorrectKey) return markdown;

  const esc = originalCorrectKey;
  return markdown
    .replace(
      new RegExp(`(সঠিক উত্তর:\\s*\\*{0,2})${esc}(\\))`, "g"),
      `$1${displayedCorrectKey}$2`
    )
    .replace(
      new RegExp(`(Correct answer:\\s*\\*{0,2})${esc}(\\))`, "gi"),
      `$1${displayedCorrectKey}$2`
    )
    .replace(
      new RegExp(`(^|\\n)(\\s*\\*{0,2}(?:Option\\s+)?)${esc}(\\))`, "g"),
      `$1$2${displayedCorrectKey}$3`
    );
}
