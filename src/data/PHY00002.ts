import type { Subject } from '../types/exam';
import { EXAM_SCHEDULE } from './schedule';
import { phy00002Chapter3 } from './phy00002/chapter3';
import { phy00002Chapter4 } from './phy00002/chapter4';
import { phy00002Chapter56 } from './phy00002/chapter5_6';
import { phy00002PracticeChapters } from './phy00002/practice';
import { phy00002CheatsheetChapters } from './phy00002/cheatsheetA4';

export const PHY00002: Subject = {
  code: 'PHY00002',
  name: 'Vật lý đại cương 2 (Điện từ - Quang)',
  shortName: 'VLĐC 2',
  category: 'physics',
  accentColor: 'orange',
  exam: EXAM_SCHEDULE.PHY00002,
  hasTheoryUploaded: true,
  chapters: [
    ...phy00002Chapter3,
    ...phy00002Chapter4,
    ...phy00002Chapter56,
    ...phy00002PracticeChapters,
    ...phy00002CheatsheetChapters,
  ],
};
