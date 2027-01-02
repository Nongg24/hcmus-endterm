import type { ExamPrepGuide } from '../../types/exam';
import { mth00044ExamPrepPart1 } from './mth00044/part1';
import { mth00044ExamPrepPart2 } from './mth00044/part2';

export const mth00044ExamPrepGuides: ExamPrepGuide[] = [
  ...mth00044ExamPrepPart1,
  ...mth00044ExamPrepPart2,
];
