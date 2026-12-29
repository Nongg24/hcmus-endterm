const OUTER_DOUBLE_DOLLAR_RE = /^\$\$([^$]*)\$\$$/;
const OUTER_SINGLE_DOLLAR_RE = /^\$([^$]*)\$$/;
const UNICODE_MINUS_RE = /[\u2212\u2013\u2014]/g;
const OPERATOR_SPACE_RE = /\s*([/,+\-*=^()])\s*/g;
const NUMERIC_DOT_RE = /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?$/i;
const NUMERIC_COMMA_RE = /^[+-]?(?:\d+,\d+|,\d+)$/;
const NUMERIC_EPSILON = 1e-9;

/**
 * Normalizes a student's short answer for deterministic grading:
 * - Trims surrounding whitespace
 * - Strips balanced outer `$...$` or `$$...$$` delimiters if typed
 * - Standardizes unicode minus (`−`, `–`, `—`) to ASCII `-`
 * - Collapses internal whitespace and lowercases
 * - Removes spaces around `/`, `,`, `+`, `-`, `*`, `=`, `^`, `(`, `)`
 */
export function normalizeShortAnswer(raw: string): string {
  let s = raw.trim();

  const doubleDollar = OUTER_DOUBLE_DOLLAR_RE.exec(s);
  if (doubleDollar) {
    s = doubleDollar[1].trim();
  } else {
    const singleDollar = OUTER_SINGLE_DOLLAR_RE.exec(s);
    if (singleDollar) {
      s = singleDollar[1].trim();
    }
  }

  return s
    .replace(UNICODE_MINUS_RE, '-')
    .replace(/\s+/g, ' ')
    .toLowerCase()
    .replace(OPERATOR_SPACE_RE, '$1')
    .trim();
}

function parseFiniteDecimal(normalized: string): number | null {
  if (normalized.length === 0) {
    return null;
  }

  let candidate = normalized;
  if (NUMERIC_COMMA_RE.test(candidate)) {
    candidate = candidate.replace(',', '.');
  } else if (!NUMERIC_DOT_RE.test(candidate)) {
    return null;
  }

  const parsed = Number(candidate);
  return Number.isFinite(parsed) ? parsed : null;
}

/**
 * Checks whether a student's short answer matches any accepted answer.
 * - Returns `false` if input is empty/whitespace or `acceptedAnswers` is missing/empty.
 * - Matches normalized strings OR numerically equivalent finite decimals
 *   (e.g., `0.5` vs `0,5`, `120.0` vs `120`, `+5` vs `5`).
 */
export function isShortAnswerCorrect(
  userInput: string | undefined,
  acceptedAnswers: string[] | undefined
): boolean {
  if (!userInput || !acceptedAnswers || acceptedAnswers.length === 0) {
    return false;
  }

  const normalizedUser = normalizeShortAnswer(userInput);
  if (normalizedUser.length === 0) {
    return false;
  }

  const userNumber = parseFiniteDecimal(normalizedUser);

  for (const accepted of acceptedAnswers) {
    const normalizedAccepted = normalizeShortAnswer(accepted);
    if (normalizedAccepted.length === 0) {
      continue;
    }

    if (normalizedUser === normalizedAccepted) {
      return true;
    }

    if (userNumber !== null) {
      const acceptedNumber = parseFiniteDecimal(normalizedAccepted);
      if (acceptedNumber !== null && Math.abs(userNumber - acceptedNumber) <= NUMERIC_EPSILON) {
        return true;
      }
    }
  }

  return false;
}
