import type { Subject } from '../types/exam';
import { EXAM_SCHEDULE } from './schedule';
import { csc10003Chapter1 } from './csc10003/chapter1';
import { csc10003Chapter2 } from './csc10003/chapter2';
import { csc10003Chapter3 } from './csc10003/chapter3';
import { csc10003Chapter4 } from './csc10003/chapter4';
import { csc10003Chapter5 } from './csc10003/chapter5';
import { csc10003Chapter6 } from './csc10003/chapter6';

export const CSC10003: Subject = {
  code: 'CSC10003',
  name: 'Phương pháp lập trình hướng đối tượng (OOP)',
  shortName: 'OOP',
  category: 'cs',
  accentColor: 'aqua',
  exam: EXAM_SCHEDULE.CSC10003,
  hasTheoryUploaded: true,
  chapters: [
    csc10003Chapter1,
    csc10003Chapter2,
    csc10003Chapter3,
    csc10003Chapter4,
    csc10003Chapter5,
    csc10003Chapter6,
  ],
};
