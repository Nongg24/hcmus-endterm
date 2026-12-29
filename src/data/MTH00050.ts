import type { Subject } from '../types/exam';
import { EXAM_SCHEDULE } from './schedule';
import { mth00050Week7Chapters } from './mth00050/week7';
import { mth00050Week8Chapters } from './mth00050/week8';
import { mth00050Week9Chapters } from './mth00050/week9';

export const MTH00050: Subject = {
  code: 'MTH00050',
  name: 'Toán học tổ hợp',
  shortName: 'THTH',
  category: 'math',
  accentColor: 'green',
  exam: EXAM_SCHEDULE.MTH00050,
  hasTheoryUploaded: true,
  chapters: [
    ...mth00050Week7Chapters,
    ...mth00050Week8Chapters,
    ...mth00050Week9Chapters,
  ],
};
