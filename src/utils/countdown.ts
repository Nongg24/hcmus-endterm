import type { ExamInfo, Subject } from '../types/exam';

export type ExamCountdownStatus = 'upcoming' | 'today' | 'in_progress' | 'completed';

export interface ExamCountdown {
  status: ExamCountdownStatus;
  daysLeft: number;
  hoursLeft: number;
  minutesLeft: number;
  totalMsLeft: number;
  startTimestamp: number;
  endTimestamp: number;
  label: string;
}

const VN_OFFSET_STR = '+07:00';
const VN_OFFSET_MS = 7 * 60 * 60 * 1000;
const MS_PER_MINUTE = 60 * 1000;
const MINUTES_PER_DAY = 24 * 60;

const VI_WEEKDAYS = [
  'Chủ nhật',
  'Thứ 2',
  'Thứ 3',
  'Thứ 4',
  'Thứ 5',
  'Thứ 6',
  'Thứ 7',
] as const;

function normalizeTimePart(timeStr: string): string {
  const trimmed = timeStr.trim();
  // Accept HH:mm or HH:mm:ss
  if (/^\d{2}:\d{2}:\d{2}$/.test(trimmed)) {
    return trimmed;
  }
  return `${trimmed}:00`;
}

/**
 * Parses a YYYY-MM-DD date and HH:mm time strictly in Asia/Ho_Chi_Minh (GMT+7),
 * independent of the browser/OS local timezone.
 */
export function parseGmt7Timestamp(dateStr: string, timeStr: string): number {
  const iso = `${dateStr.trim()}T${normalizeTimePart(timeStr)}${VN_OFFSET_STR}`;
  return Date.parse(iso);
}

/**
 * Formats a UTC millisecond timestamp into YYYY-MM-DD in Asia/Ho_Chi_Minh (GMT+7).
 */
export function getGmt7DateString(timestampMs: number): string {
  const shifted = new Date(timestampMs + VN_OFFSET_MS);
  const year = shifted.getUTCFullYear();
  const month = String(shifted.getUTCMonth() + 1).padStart(2, '0');
  const day = String(shifted.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Computes timezone-safe exam countdown and status in GMT+7.
 * When `exam.endTime` is absent, uses `exam.estimatedDurationMin ?? 60` minutes.
 */
export function getExamCountdown(exam: ExamInfo, now: Date = new Date()): ExamCountdown {
  const startTimestamp = parseGmt7Timestamp(exam.date, exam.startTime);
  const fallbackDurationMin = exam.estimatedDurationMin ?? 60;

  let endTimestamp: number;
  if (exam.endTime && exam.endTime.trim().length > 0) {
    const parsedEnd = parseGmt7Timestamp(exam.date, exam.endTime);
    endTimestamp =
      Number.isFinite(parsedEnd) && parsedEnd > startTimestamp
        ? parsedEnd
        : startTimestamp + fallbackDurationMin * MS_PER_MINUTE;
  } else {
    endTimestamp = startTimestamp + fallbackDurationMin * MS_PER_MINUTE;
  }

  if (!Number.isFinite(startTimestamp) || !Number.isFinite(endTimestamp)) {
    return {
      status: 'upcoming',
      daysLeft: 0,
      hoursLeft: 0,
      minutesLeft: 0,
      totalMsLeft: 0,
      startTimestamp: 0,
      endTimestamp: 0,
      label: 'Chưa rõ lịch thi',
    };
  }

  const nowMs = now.getTime();

  if (nowMs >= endTimestamp) {
    return {
      status: 'completed',
      daysLeft: 0,
      hoursLeft: 0,
      minutesLeft: 0,
      totalMsLeft: 0,
      startTimestamp,
      endTimestamp,
      label: 'Đã thi',
    };
  }

  if (nowMs >= startTimestamp) {
    return {
      status: 'in_progress',
      daysLeft: 0,
      hoursLeft: 0,
      minutesLeft: 0,
      totalMsLeft: 0,
      startTimestamp,
      endTimestamp,
      label: 'Đang thi',
    };
  }

  const totalMsLeft = startTimestamp - nowMs;
  const totalMinutes = Math.max(1, Math.ceil(totalMsLeft / MS_PER_MINUTE));
  const daysLeft = Math.floor(totalMinutes / MINUTES_PER_DAY);
  const hoursLeft = Math.floor((totalMinutes % MINUTES_PER_DAY) / 60);
  const minutesLeft = totalMinutes % 60;

  const isTodayGmt7 = getGmt7DateString(nowMs) === exam.date.trim();

  if (isTodayGmt7) {
    let label: string;
    if (hoursLeft > 0 && minutesLeft > 0) {
      label = `Hôm nay • Còn ${hoursLeft}g ${minutesLeft}p`;
    } else if (hoursLeft > 0) {
      label = `Hôm nay • Còn ${hoursLeft}g`;
    } else {
      label = `Hôm nay • Còn ${minutesLeft}p`;
    }

    return {
      status: 'today',
      daysLeft,
      hoursLeft,
      minutesLeft,
      totalMsLeft,
      startTimestamp,
      endTimestamp,
      label,
    };
  }

  let label: string;
  if (daysLeft > 0) {
    label =
      hoursLeft > 0
        ? `Còn ${daysLeft} ngày ${hoursLeft}g`
        : `Còn ${daysLeft} ngày`;
  } else if (hoursLeft > 0 && minutesLeft > 0) {
    label = `Còn ${hoursLeft}g ${minutesLeft}p`;
  } else if (hoursLeft > 0) {
    label = `Còn ${hoursLeft}g`;
  } else {
    label = `Còn ${minutesLeft}p`;
  }

  return {
    status: 'upcoming',
    daysLeft,
    hoursLeft,
    minutesLeft,
    totalMsLeft,
    startTimestamp,
    endTimestamp,
    label,
  };
}

/**
 * Sorts subjects for Dashboard display:
 * - Active (`in_progress`, `today`, `upcoming`) placed first, sorted ascending by `startTimestamp`.
 * - Completed (`completed`) placed at the bottom, sorted descending by `startTimestamp`.
 * Never mutates the input array.
 */
export function sortSubjectsByExam(subjects: Subject[], now: Date = new Date()): Subject[] {
  const withMeta = subjects.map((subject) => ({
    subject,
    countdown: getExamCountdown(subject.exam, now),
  }));

  withMeta.sort((a, b) => {
    const aDone = a.countdown.status === 'completed';
    const bDone = b.countdown.status === 'completed';

    if (aDone !== bDone) {
      return aDone ? 1 : -1;
    }

    if (!aDone) {
      // Active/upcoming: earliest startTimestamp first (puts in_progress & soonest exam at the top)
      if (a.countdown.startTimestamp !== b.countdown.startTimestamp) {
        return a.countdown.startTimestamp - b.countdown.startTimestamp;
      }
    } else {
      // Completed: most recently finished first
      if (a.countdown.startTimestamp !== b.countdown.startTimestamp) {
        return b.countdown.startTimestamp - a.countdown.startTimestamp;
      }
    }

    return a.subject.code.localeCompare(b.subject.code);
  });

  return withMeta.map((item) => item.subject);
}

/**
 * Formats a YYYY-MM-DD exam date into Vietnamese weekday + DD/MM/YYYY safely in GMT+7.
 * Example: "2027-01-11" -> "Thứ 2, 11/01/2027"
 */
export function formatExamDateVi(dateStr: string): string {
  const trimmed = dateStr.trim();
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (!match) {
    return dateStr;
  }

  const ts = parseGmt7Timestamp(trimmed, '00:00');
  if (!Number.isFinite(ts)) {
    return dateStr;
  }

  const shifted = new Date(ts + VN_OFFSET_MS);
  const weekday = VI_WEEKDAYS[shifted.getUTCDay()];
  const day = String(shifted.getUTCDate()).padStart(2, '0');
  const month = String(shifted.getUTCMonth() + 1).padStart(2, '0');
  const year = shifted.getUTCFullYear();

  return `${weekday}, ${day}/${month}/${year}`;
}

/**
 * Formats exam time range cleanly, indicating estimated duration if endTime is not printed.
 */
export function formatExamTimeRange(exam: ExamInfo): string {
  if (exam.endTime && exam.endTime.trim().length > 0) {
    return `${exam.startTime} – ${exam.endTime}`;
  }
  const duration = exam.estimatedDurationMin ?? 60;
  return `${exam.startTime} (~${duration}p)`;
}
