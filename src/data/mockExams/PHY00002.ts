import type { MockExam } from '../../types/exam';
import { phy00002Archive20162019Exams } from './phy00002/archive2016_2019';
import { phy00002Early20182021Exams } from './phy00002/early2018_2021';
import { phy00002Mid20212024Exams } from './phy00002/mid2021_2024';
import { phy00002Recent20242026Exams } from './phy00002/recent2024_2026';
import { phy00002SynthesizedExams } from './phy00002/synthesized';

export const phy00002MockExams: MockExam[] = [
  ...phy00002SynthesizedExams,
  ...phy00002Recent20242026Exams,
  ...phy00002Mid20212024Exams,
  ...phy00002Early20182021Exams,
  ...phy00002Archive20162019Exams,
];
