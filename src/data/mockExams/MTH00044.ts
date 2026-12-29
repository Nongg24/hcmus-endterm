import type { MockExam } from '../../types/exam';
import { mth00044Archive20232024Exams } from './mth00044/archive2023_2024';
import { mth00044CttaClcExams } from './mth00044/ctta_clc';
import { mth00044DeThiCuoiKyExams } from './mth00044/dethi_cuoiky';
import { mth00044RecentPastExams } from './mth00044/recent2025_2026';
import { mth00044SynthesizedExams } from './mth00044/synthesized';

export const mth00044MockExams: MockExam[] = [
  ...mth00044SynthesizedExams,
  ...mth00044RecentPastExams,
  ...mth00044Archive20232024Exams,
  ...mth00044CttaClcExams,
  ...mth00044DeThiCuoiKyExams,
];
