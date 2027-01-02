import type { ExamPrepGuide } from '../../types/exam';
import { phy00002ExamPrepPart1 } from './phy00002/part1';
import { phy00002ExamPrepPart2 } from './phy00002/part2';

export const phy00002ExamPrepGuides: ExamPrepGuide[] = [
  ...phy00002ExamPrepPart1,
  ...phy00002ExamPrepPart2,
];
