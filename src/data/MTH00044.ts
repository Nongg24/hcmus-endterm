import type { Subject } from '../types/exam';
import { EXAM_SCHEDULE } from './schedule';
import { mth00044Part1Chapters } from './mth00044/chapter1';
import { mth00044Part2Chapters } from './mth00044/chapter2';
import { mth00044Part4Chapters } from './mth00044/chapter4';
import { mth00044Part5Chapters } from './mth00044/chapter5';
import { mth00044Part7Chapters } from './mth00044/chapter7';
import { mth00044Part8Chapters } from './mth00044/chapter8';
import { mth00044ReviewChapters } from './mth00044/review';

export const MTH00044: Subject = {
  code: 'MTH00044',
  name: 'Xác suất thống kê',
  shortName: 'XSTK',
  category: 'math',
  accentColor: 'blue',
  exam: EXAM_SCHEDULE.MTH00044,
  hasTheoryUploaded: true,
  chapters: [
    ...mth00044Part1Chapters,
    ...mth00044Part2Chapters,
    ...mth00044Part4Chapters,
    ...mth00044Part5Chapters,
    ...mth00044Part7Chapters,
    ...mth00044Part8Chapters,
    ...mth00044ReviewChapters,
  ],
};
