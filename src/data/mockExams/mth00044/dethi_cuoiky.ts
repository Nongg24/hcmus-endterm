import type { MockExam } from '../../../types/exam';
import { mth00044DeThiCuoiKy20202023Exams } from './dethi_cuoiky_2020_2023';
import { mth00044DeThiCuoiKy20232026Exams } from './dethi_cuoiky_2023_2026';

// 10 đề thi thật không trùng lặp được trích xuất nguyên văn từ:
// past-exams/MTH00044/dethi_cuoiky.pdf (tuyển tập 15 đề trong nội dung PDF:
// 5 đề trùng 100% với recent2025_2026 / archive2023_2024 / ctta_clc đã bỏ qua;
// mục #8 trong Mục lục PDF không có thân bài trong file PDF gốc).
export const mth00044DeThiCuoiKyExams: MockExam[] = [
  ...mth00044DeThiCuoiKy20232026Exams,
  ...mth00044DeThiCuoiKy20202023Exams,
];
