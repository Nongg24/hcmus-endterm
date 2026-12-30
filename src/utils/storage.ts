import type { MasteryStatus, MockExamAttempt, StudyProgressStore } from '../types/exam';

export const STUDY_STORE_STORAGE_KEY = 'hcmus_endterm_study_store_v1';
export const MAX_MOCK_EXAM_ATTEMPTS = 100;

export interface SaveStudyStoreResult {
  ok: boolean;
  error?: string;
}

export type ParseStudyStoreResult =
  | { ok: true; data: StudyProgressStore }
  | { ok: false; error: string };

const VALID_MASTERY_STATUSES = new Set<MasteryStatus>([
  'not_started',
  'reviewing',
  'mastered',
]);

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isMasteryStatus(value: unknown): value is MasteryStatus {
  return typeof value === 'string' && VALID_MASTERY_STATUSES.has(value as MasteryStatus);
}

function isNonNegativeFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0;
}

function uniqueNonEmptyStrings(items: unknown[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const item of items) {
    if (typeof item === 'string' && item.length > 0 && !seen.has(item)) {
      seen.add(item);
      result.push(item);
    }
  }
  return result;
}

function sanitizeStringArrayMap(raw: unknown): Record<string, string[]> {
  const result: Record<string, string[]> = {};
  if (!isPlainObject(raw)) {
    return result;
  }
  for (const [key, val] of Object.entries(raw)) {
    if (key.length > 0 && Array.isArray(val)) {
      result[key] = uniqueNonEmptyStrings(val);
    }
  }
  return result;
}

function sanitizeStringMap(raw: unknown): Record<string, string> {
  const result: Record<string, string> = {};
  if (!isPlainObject(raw)) {
    return result;
  }
  for (const [key, val] of Object.entries(raw)) {
    if (key.length > 0 && typeof val === 'string') {
      result[key] = val;
    }
  }
  return result;
}

function sanitizeNumberMap(raw: unknown): Record<string, number> {
  const result: Record<string, number> = {};
  if (!isPlainObject(raw)) {
    return result;
  }
  for (const [key, val] of Object.entries(raw)) {
    if (key.length > 0 && isNonNegativeFiniteNumber(val)) {
      result[key] = val;
    }
  }
  return result;
}

function sanitizeMockExamAttempt(raw: unknown): MockExamAttempt | null {
  if (!isPlainObject(raw)) {
    return null;
  }
  if (
    typeof raw.id !== 'string' ||
    raw.id.trim().length === 0 ||
    typeof raw.examId !== 'string' ||
    raw.examId.trim().length === 0 ||
    typeof raw.subjectCode !== 'string' ||
    raw.subjectCode.trim().length === 0
  ) {
    return null;
  }

  const submittedAt =
    typeof raw.submittedAt === 'string' &&
    raw.submittedAt.trim().length > 0 &&
    !Number.isNaN(Date.parse(raw.submittedAt))
      ? raw.submittedAt
      : new Date().toISOString();

  return {
    id: raw.id,
    examId: raw.examId,
    subjectCode: raw.subjectCode,
    submittedAt,
    elapsedSeconds: isNonNegativeFiniteNumber(raw.elapsedSeconds) ? raw.elapsedSeconds : 0,
    earnedPoints: isNonNegativeFiniteNumber(raw.earnedPoints) ? raw.earnedPoints : 0,
    totalPoints: isNonNegativeFiniteNumber(raw.totalPoints) ? raw.totalPoints : 0,
    correctCount: isNonNegativeFiniteNumber(raw.correctCount) ? raw.correctCount : 0,
    totalAutoGraded: isNonNegativeFiniteNumber(raw.totalAutoGraded) ? raw.totalAutoGraded : 0,
    answers: sanitizeStringArrayMap(raw.answers),
    shortAnswers: sanitizeStringMap(raw.shortAnswers),
    writtenNotes: sanitizeStringMap(raw.writtenNotes),
    writtenScores: sanitizeNumberMap(raw.writtenScores),
    checkedRubrics: sanitizeStringArrayMap(raw.checkedRubrics),
  };
}

function sanitizeMockExamAttempts(raw: unknown): MockExamAttempt[] {
  if (!Array.isArray(raw)) {
    return [];
  }
  const seen = new Set<string>();
  const result: MockExamAttempt[] = [];
  for (const item of raw) {
    const clean = sanitizeMockExamAttempt(item);
    if (clean && !seen.has(clean.id)) {
      seen.add(clean.id);
      result.push(clean);
      if (result.length >= MAX_MOCK_EXAM_ATTEMPTS) {
        break;
      }
    }
  }
  return result;
}

function validateImportedMockExamAttempt(
  raw: unknown,
  index: number
): { ok: true; data: MockExamAttempt } | { ok: false; error: string } {
  const prefix = `mockExamAttempts[${index}]`;
  if (!isPlainObject(raw)) {
    return { ok: false, error: `Mục ${prefix} phải là một object.` };
  }
  if (typeof raw.id !== 'string' || raw.id.trim().length === 0) {
    return { ok: false, error: `Mục ${prefix}.id bị thiếu hoặc không hợp lệ.` };
  }
  if (typeof raw.examId !== 'string' || raw.examId.trim().length === 0) {
    return { ok: false, error: `Mục ${prefix}.examId bị thiếu hoặc không hợp lệ.` };
  }
  if (typeof raw.subjectCode !== 'string' || raw.subjectCode.trim().length === 0) {
    return { ok: false, error: `Mục ${prefix}.subjectCode bị thiếu hoặc không hợp lệ.` };
  }
  if (
    typeof raw.submittedAt !== 'string' ||
    raw.submittedAt.trim().length === 0 ||
    Number.isNaN(Date.parse(raw.submittedAt))
  ) {
    return { ok: false, error: `Mục ${prefix}.submittedAt không phải chuỗi thời gian ISO hợp lệ.` };
  }

  const numericFields = [
    'elapsedSeconds',
    'earnedPoints',
    'totalPoints',
    'correctCount',
    'totalAutoGraded',
  ] as const;
  for (const field of numericFields) {
    if (!isNonNegativeFiniteNumber(raw[field])) {
      return {
        ok: false,
        error: `Mục ${prefix}.${field} phải là số không âm hợp lệ.`,
      };
    }
  }

  if (!isPlainObject(raw.answers)) {
    return { ok: false, error: `Mục ${prefix}.answers bị thiếu hoặc không phải object.` };
  }
  const answers: Record<string, string[]> = {};
  for (const [qId, chosen] of Object.entries(raw.answers)) {
    if (!Array.isArray(chosen) || !chosen.every((x) => typeof x === 'string')) {
      return { ok: false, error: `Mục ${prefix}.answers["${qId}"] phải là mảng chuỗi.` };
    }
    if (qId.length > 0) {
      answers[qId] = uniqueNonEmptyStrings(chosen);
    }
  }

  const shortAnswers: Record<string, string> = {};
  if (raw.shortAnswers !== undefined) {
    if (!isPlainObject(raw.shortAnswers)) {
      return { ok: false, error: `Mục ${prefix}.shortAnswers không phải object hợp lệ.` };
    }
    for (const [qId, val] of Object.entries(raw.shortAnswers)) {
      if (typeof val !== 'string') {
        return { ok: false, error: `Mục ${prefix}.shortAnswers["${qId}"] phải là chuỗi.` };
      }
      if (qId.length > 0) {
        shortAnswers[qId] = val;
      }
    }
  }

  if (!isPlainObject(raw.writtenNotes)) {
    return { ok: false, error: `Mục ${prefix}.writtenNotes bị thiếu hoặc không phải object.` };
  }
  const writtenNotes: Record<string, string> = {};
  for (const [qId, note] of Object.entries(raw.writtenNotes)) {
    if (typeof note !== 'string') {
      return { ok: false, error: `Mục ${prefix}.writtenNotes["${qId}"] phải là chuỗi.` };
    }
    if (qId.length > 0) {
      writtenNotes[qId] = note;
    }
  }

  if (!isPlainObject(raw.writtenScores)) {
    return { ok: false, error: `Mục ${prefix}.writtenScores bị thiếu hoặc không phải object.` };
  }
  const writtenScores: Record<string, number> = {};
  for (const [qId, score] of Object.entries(raw.writtenScores)) {
    if (!isNonNegativeFiniteNumber(score)) {
      return { ok: false, error: `Mục ${prefix}.writtenScores["${qId}"] phải là số không âm.` };
    }
    if (qId.length > 0) {
      writtenScores[qId] = score;
    }
  }

  if (!isPlainObject(raw.checkedRubrics)) {
    return { ok: false, error: `Mục ${prefix}.checkedRubrics bị thiếu hoặc không phải object.` };
  }
  const checkedRubrics: Record<string, string[]> = {};
  for (const [qId, stepIds] of Object.entries(raw.checkedRubrics)) {
    if (!Array.isArray(stepIds) || !stepIds.every((x) => typeof x === 'string')) {
      return { ok: false, error: `Mục ${prefix}.checkedRubrics["${qId}"] phải là mảng chuỗi.` };
    }
    if (qId.length > 0) {
      checkedRubrics[qId] = uniqueNonEmptyStrings(stepIds);
    }
  }

  return {
    ok: true,
    data: {
      id: raw.id,
      examId: raw.examId,
      subjectCode: raw.subjectCode,
      submittedAt: raw.submittedAt,
      elapsedSeconds: raw.elapsedSeconds as number,
      earnedPoints: raw.earnedPoints as number,
      totalPoints: raw.totalPoints as number,
      correctCount: raw.correctCount as number,
      totalAutoGraded: raw.totalAutoGraded as number,
      answers,
      shortAnswers,
      writtenNotes,
      writtenScores,
      checkedRubrics,
    },
  };
}

export function createDefaultStudyStore(): StudyProgressStore {
  return {
    version: 1,
    updatedAt: new Date().toISOString(),
    mastery: {},
    checklist: {},
    bookmarks: [],
    notes: {},
    knownFlashcards: [],
    mockExamAttempts: [],
    roadmapChecks: {},
  };
}

/**
 * Gracefully sanitizes potentially corrupted or partial persisted data.
 * Backward-compatible with legacy v1 payloads lacking `mockExamAttempts`.
 * Never throws; invalid entries are dropped while preserving valid progress.
 */
function sanitizeStudyStore(raw: unknown): StudyProgressStore {
  const fallback = createDefaultStudyStore();
  if (!isPlainObject(raw) || raw.version !== 1) {
    return fallback;
  }

  const updatedAt =
    typeof raw.updatedAt === 'string' &&
    raw.updatedAt.trim().length > 0 &&
    !Number.isNaN(Date.parse(raw.updatedAt))
      ? raw.updatedAt
      : fallback.updatedAt;

  const mastery: Record<string, MasteryStatus> = {};
  if (isPlainObject(raw.mastery)) {
    for (const [key, val] of Object.entries(raw.mastery)) {
      if (key.length > 0 && isMasteryStatus(val)) {
        mastery[key] = val;
      }
    }
  }

  const checklist: Record<string, boolean> = {};
  if (isPlainObject(raw.checklist)) {
    for (const [key, val] of Object.entries(raw.checklist)) {
      if (key.length > 0 && typeof val === 'boolean') {
        checklist[key] = val;
      }
    }
  }

  const bookmarks = Array.isArray(raw.bookmarks) ? uniqueNonEmptyStrings(raw.bookmarks) : [];

  const notes: Record<string, string> = {};
  if (isPlainObject(raw.notes)) {
    for (const [key, val] of Object.entries(raw.notes)) {
      if (key.length > 0 && typeof val === 'string') {
        notes[key] = val;
      }
    }
  }

  const knownFlashcards = Array.isArray(raw.knownFlashcards)
    ? uniqueNonEmptyStrings(raw.knownFlashcards)
    : [];

  const mockExamAttempts = sanitizeMockExamAttempts(raw.mockExamAttempts);

  const roadmapChecks: Record<string, boolean> = {};
  if (isPlainObject(raw.roadmapChecks)) {
    for (const [key, val] of Object.entries(raw.roadmapChecks)) {
      if (key.length > 0 && typeof val === 'boolean') {
        roadmapChecks[key] = val;
      }
    }
  }

  return {
    version: 1,
    updatedAt,
    mastery,
    checklist,
    bookmarks,
    notes,
    knownFlashcards,
    mockExamAttempts,
    roadmapChecks,
  };
}

/**
 * Safely loads the StudyProgressStore from localStorage.
 * Handles unavailable localStorage, empty storage, malformed JSON, wrong types, or missing fields
 * without ever throwing.
 */
export function loadStudyStore(): StudyProgressStore {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return createDefaultStudyStore();
    }
    const raw = window.localStorage.getItem(STUDY_STORE_STORAGE_KEY);
    if (!raw || raw.trim().length === 0) {
      return createDefaultStudyStore();
    }
    const parsed: unknown = JSON.parse(raw);
    return sanitizeStudyStore(parsed);
  } catch {
    return createDefaultStudyStore();
  }
}

/**
 * Safely persists the StudyProgressStore to localStorage.
 * Catches QuotaExceededError / SecurityError and never throws.
 */
export function saveStudyStore(store: StudyProgressStore): SaveStudyStoreResult {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return {
        ok: false,
        error: 'Trình duyệt không hỗ trợ hoặc đã tắt localStorage.',
      };
    }
    const serialized = JSON.stringify(store);
    window.localStorage.setItem(STUDY_STORE_STORAGE_KEY, serialized);
    return { ok: true };
  } catch (err) {
    const isQuota =
      err instanceof DOMException &&
      (err.name === 'QuotaExceededError' ||
        err.name === 'NS_ERROR_DOM_QUOTA_REACHED' ||
        err.code === 22);

    return {
      ok: false,
      error: isQuota
        ? 'Bộ nhớ trình duyệt (localStorage) đã đầy. Hãy xuất file JSON backup và xóa bớt ghi chú cũ.'
        : 'Không thể lưu tiến độ vào localStorage (có thể đang ở chế độ riêng tư hạn chế lưu trữ).',
    };
  }
}

/**
 * Serializes a StudyProgressStore to pretty-printed JSON for backup export.
 */
export function exportStudyStoreJson(store: StudyProgressStore): string {
  return JSON.stringify(store, null, 2);
}

/**
 * Strictly validates an imported JSON backup string.
 * Backward-compatible with valid legacy v1 backups without `mockExamAttempts` (defaults to `[]`).
 * Rejects malformed JSON, unsupported versions, missing required fields, or invalid value types.
 */
export function parseImportedStudyStore(rawText: string): ParseStudyStoreResult {
  if (typeof rawText !== 'string' || rawText.trim().length === 0) {
    return { ok: false, error: 'Nội dung backup trống. Vui lòng dán JSON hoặc chọn file.' };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return { ok: false, error: 'JSON không hợp lệ (lỗi cú pháp). Vui lòng kiểm tra lại file backup.' };
  }

  if (!isPlainObject(parsed)) {
    return { ok: false, error: 'Dữ liệu backup phải là một đối tượng JSON (object).' };
  }

  if (parsed.version !== 1) {
    return {
      ok: false,
      error: 'Phiên bản backup không hợp lệ hoặc không được hỗ trợ (yêu cầu "version": 1).',
    };
  }

  if (!isPlainObject(parsed.mastery)) {
    return { ok: false, error: 'Trường "mastery" bị thiếu hoặc không phải object.' };
  }
  const mastery: Record<string, MasteryStatus> = {};
  for (const [topicId, status] of Object.entries(parsed.mastery)) {
    if (!isMasteryStatus(status)) {
      return {
        ok: false,
        error: `Giá trị mastery không hợp lệ tại "${topicId}". Chỉ chấp nhận: not_started, reviewing, mastered.`,
      };
    }
    if (topicId.length > 0) {
      mastery[topicId] = status;
    }
  }

  if (!isPlainObject(parsed.checklist)) {
    return { ok: false, error: 'Trường "checklist" bị thiếu hoặc không phải object.' };
  }
  const checklist: Record<string, boolean> = {};
  for (const [itemKey, checked] of Object.entries(parsed.checklist)) {
    if (typeof checked !== 'boolean') {
      return {
        ok: false,
        error: `Giá trị checklist không hợp lệ tại "${itemKey}" (phải là true/false).`,
      };
    }
    if (itemKey.length > 0) {
      checklist[itemKey] = checked;
    }
  }

  if (!Array.isArray(parsed.bookmarks) || !parsed.bookmarks.every((x) => typeof x === 'string')) {
    return { ok: false, error: 'Trường "bookmarks" bị thiếu hoặc không phải mảng chuỗi.' };
  }

  if (!isPlainObject(parsed.notes)) {
    return { ok: false, error: 'Trường "notes" bị thiếu hoặc không phải object.' };
  }
  const notes: Record<string, string> = {};
  for (const [topicId, text] of Object.entries(parsed.notes)) {
    if (typeof text !== 'string') {
      return {
        ok: false,
        error: `Giá trị ghi chú không hợp lệ tại "${topicId}" (phải là chuỗi).`,
      };
    }
    if (topicId.length > 0) {
      notes[topicId] = text;
    }
  }

  if (
    !Array.isArray(parsed.knownFlashcards) ||
    !parsed.knownFlashcards.every((x) => typeof x === 'string')
  ) {
    return {
      ok: false,
      error: 'Trường "knownFlashcards" bị thiếu hoặc không phải mảng chuỗi.',
    };
  }

  let mockExamAttempts: MockExamAttempt[] = [];
  if (parsed.mockExamAttempts !== undefined) {
    if (!Array.isArray(parsed.mockExamAttempts)) {
      return {
        ok: false,
        error: 'Trường "mockExamAttempts" phải là một mảng hợp lệ.',
      };
    }
    const seenIds = new Set<string>();
    const validatedAttempts: MockExamAttempt[] = [];
    for (let i = 0; i < parsed.mockExamAttempts.length; i += 1) {
      const checked = validateImportedMockExamAttempt(parsed.mockExamAttempts[i], i);
      if (!checked.ok) {
        return checked;
      }
      if (!seenIds.has(checked.data.id)) {
        seenIds.add(checked.data.id);
        validatedAttempts.push(checked.data);
      }
    }
    mockExamAttempts = validatedAttempts.slice(0, MAX_MOCK_EXAM_ATTEMPTS);
  }

  const roadmapChecks: Record<string, boolean> = {};
  if (parsed.roadmapChecks !== undefined) {
    if (!isPlainObject(parsed.roadmapChecks)) {
      return {
        ok: false,
        error: 'Trường "roadmapChecks" không phải object hợp lệ.',
      };
    }
    for (const [taskId, checked] of Object.entries(parsed.roadmapChecks)) {
      if (typeof checked !== 'boolean') {
        return {
          ok: false,
          error: `Giá trị roadmapChecks không hợp lệ tại "${taskId}" (phải là true/false).`,
        };
      }
      if (taskId.length > 0) {
        roadmapChecks[taskId] = checked;
      }
    }
  }

  if (
    parsed.updatedAt !== undefined &&
    (typeof parsed.updatedAt !== 'string' || Number.isNaN(Date.parse(parsed.updatedAt)))
  ) {
    return { ok: false, error: 'Trường "updatedAt" không phải chuỗi thời gian ISO hợp lệ.' };
  }

  const data: StudyProgressStore = {
    version: 1,
    updatedAt:
      typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
    mastery,
    checklist,
    bookmarks: uniqueNonEmptyStrings(parsed.bookmarks),
    notes,
    knownFlashcards: uniqueNonEmptyStrings(parsed.knownFlashcards),
    mockExamAttempts,
    roadmapChecks,
  };

  return { ok: true, data };
}
