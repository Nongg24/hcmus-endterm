import type { MockExam } from '../../types/exam';
import { csc10003MockExams } from './CSC10003';
import { csc10008MockExams } from './CSC10008';
import { mth00044MockExams } from './MTH00044';
import { mth00050MockExams } from './MTH00050';
import { phy00002MockExams } from './PHY00002';

export const MOCK_EXAMS: MockExam[] = [
  ...mth00044MockExams,
  ...csc10008MockExams,
  ...mth00050MockExams,
  ...csc10003MockExams,
  ...phy00002MockExams,
];

export function getMockExamsBySubject(subjectCode: string): MockExam[] {
  const normalized = subjectCode.trim().toUpperCase();
  return MOCK_EXAMS.filter((exam) => exam.subjectCode.toUpperCase() === normalized);
}

export function getMockExamById(examId: string): MockExam | undefined {
  return MOCK_EXAMS.find((exam) => exam.id === examId);
}

export function getMockExamCountBySubject(): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const exam of MOCK_EXAMS) {
    counts[exam.subjectCode] = (counts[exam.subjectCode] ?? 0) + 1;
  }
  return counts;
}
