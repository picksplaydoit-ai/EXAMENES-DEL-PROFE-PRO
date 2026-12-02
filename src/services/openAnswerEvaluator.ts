import { Question } from '../types';

/**
 * Parses a purely numeric string (supporting optional sign, '.' or ',' decimal separator,
 * and scientific notation like 1.5e-3). Returns null if not purely numeric.
 */
function parseStrictNumber(raw: string): number | null {
  let cleaned = raw.trim().replace(/\s+/g, '');
  if (!cleaned) return null;

  // Handle thousands separators vs decimal comma:
  // If only comma(s) and no dot: if single comma with <= 6 digits after or not 3-digit grouping, treat as decimal
  if (cleaned.includes(',') && !cleaned.includes('.')) {
    const parts = cleaned.split(',');
    if (parts.length === 2) {
      cleaned = `${parts[0]}.${parts[1]}`;
    } else {
      return null;
    }
  } else if (cleaned.includes(',') && cleaned.includes('.')) {
    // e.g. 1,200.5 -> remove commas
    cleaned = cleaned.replace(/,/g, '');
  }

  if (!/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?$/i.test(cleaned)) {
    return null;
  }

  const num = Number(cleaned);
  return Number.isFinite(num) ? num : null;
}

/**
 * Extracts a leading number + optional unit from strings like "42 g", "9.8 m/s2", "25%", "-3.5".
 */
function parseNumberWithUnit(raw: string): { num: number; unit: string } | null {
  const trimmed = raw.trim();
  const match = trimmed.match(/^([+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)(?:e[+-]?\d+)?)\s*(.*)$/i);
  if (!match) return null;

  const num = parseStrictNumber(match[1]);
  if (num === null) return null;

  const unit = match[2].trim().toLowerCase().replace(/\s+/g, '');
  return { num, unit };
}

function numbersMatch(a: number, b: number): boolean {
  const tolerance = Math.max(1e-6, Math.abs(b) * 1e-4);
  return Math.abs(a - b) <= tolerance;
}

function normalizeText(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ');
}

/**
 * Evaluates whether a student's open-ended answer is correct.
 *
 * - If `question.referenceAnswer` is numeric (e.g. "42", "3.14", "18 g/mol"),
 *   compares numerically (supporting '.' or ',', scientific notation, and optional matching unit).
 * - If `question.referenceAnswer` is a short text (< 15 chars), compares normalized text.
 * - If `question.referenceAnswer` is a long essay model answer (or omitted),
 *   gives provisional credit when the student wrote a substantive response (>= 10 chars)
 *   or matches the model answer.
 */
export function evaluateOpenAnswer(
  studentAns: unknown,
  question: Question,
  manualOverride?: boolean
): boolean {
  if (typeof manualOverride === 'boolean') return manualOverride;
  if (typeof studentAns !== 'string') return false;
  const studentTrimmed = studentAns.trim();
  if (!studentTrimmed) return false;

  const ref = (question.referenceAnswer || '').trim();
  if (!ref) {
    return studentTrimmed.length >= 10;
  }

  // 1. Direct normalized text match
  if (normalizeText(studentTrimmed) === normalizeText(ref)) {
    return true;
  }

  // 2. Numeric reference answer (pure number)
  const refStrictNum = parseStrictNumber(ref);
  if (refStrictNum !== null) {
    const studentStrictNum = parseStrictNumber(studentTrimmed);
    if (studentStrictNum !== null) {
      return numbersMatch(studentStrictNum, refStrictNum);
    }
    // Also allow "42 g" or "x = 42" if there is exactly one number in the student response
    const numTokens = studentTrimmed.match(/[+-]?(?:\d+(?:[.,]\d+)?|\.\d+)(?:e[+-]?\d+)?/gi);
    if (numTokens && numTokens.length === 1) {
      const extracted = parseStrictNumber(numTokens[0]);
      if (extracted !== null) {
        return numbersMatch(extracted, refStrictNum);
      }
    }
    return false;
  }

  // 3. Number + unit reference answer (e.g. "18 g/mol", "25%")
  const refWithUnit = parseNumberWithUnit(ref);
  if (refWithUnit !== null && refWithUnit.unit.length > 0 && refWithUnit.unit.length <= 15) {
    const studentWithUnit = parseNumberWithUnit(studentTrimmed);
    if (studentWithUnit !== null && numbersMatch(studentWithUnit.num, refWithUnit.num)) {
      // Accept if unit is omitted or matches (normalized)
      if (!studentWithUnit.unit || normalizeText(studentWithUnit.unit) === normalizeText(refWithUnit.unit)) {
        return true;
      }
    }
    return false;
  }

  // 4. Short non-numeric reference answer (< 15 chars): require exact normalized match (already checked above)
  if (ref.length < 15) {
    return false;
  }

  // 5. Long essay / development question: provisional credit for substantive response (>= 10 chars)
  return studentTrimmed.length >= 10;
}
