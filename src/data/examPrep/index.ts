import type { ExamPrepGuide } from '../../types/exam';
import { mth00050ExamPrepGuides } from './MTH00050';
import { mth00044ExamPrepGuides } from './MTH00044';
import { phy00002ExamPrepGuides } from './PHY00002';
import { csc10008ExamPrepGuides } from './CSC10008';
import { csc10003ExamPrepGuides } from './CSC10003';

const ALL_EXAM_PREP_GUIDES: ExamPrepGuide[] = [
  ...mth00050ExamPrepGuides,
  ...mth00044ExamPrepGuides,
  ...phy00002ExamPrepGuides,
  ...csc10008ExamPrepGuides,
  ...csc10003ExamPrepGuides,
];

export const EXAM_PREP_GUIDES: Record<string, ExamPrepGuide> = Object.fromEntries(
  ALL_EXAM_PREP_GUIDES.map((guide) => [guide.examId, guide])
);

export function getExamPrepGuide(examId: string): ExamPrepGuide | undefined {
  return EXAM_PREP_GUIDES[examId];
}

export function hasExamPrepGuide(examId: string): boolean {
  return Object.prototype.hasOwnProperty.call(EXAM_PREP_GUIDES, examId);
}
