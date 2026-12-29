import type { Subject } from '../types/exam';
import { EXAM_SCHEDULE } from './schedule';
import { csc10008Part1Chapters } from './csc10008/chapter1';
import { csc10008Part2Chapters } from './csc10008/chapter2';
import { csc10008Part3Chapters } from './csc10008/chapter3';
import { csc10008Part4Chapters } from './csc10008/chapter4';
import { csc10008Part5Chapters } from './csc10008/chapter5';
import { csc10008ReviewChapters } from './csc10008/review';

export const CSC10008: Subject = {
  code: 'CSC10008',
  name: 'Mạng máy tính',
  shortName: 'MMT',
  category: 'cs',
  accentColor: 'aqua',
  exam: EXAM_SCHEDULE.CSC10008,
  hasTheoryUploaded: true,
  chapters: [
    ...csc10008Part1Chapters,
    ...csc10008Part2Chapters,
    ...csc10008Part3Chapters,
    ...csc10008Part4Chapters,
    ...csc10008Part5Chapters,
    ...csc10008ReviewChapters,
  ],
};
