import type { ExamInfo } from '../types/exam';

export const EXAM_TIMEZONE = 'Asia/Ho_Chi_Minh';
export const DEFAULT_CLASS_CODE = '25CTT2';
export const DEFAULT_CAMPUS = 'Cơ sở Linh Trung';

/**
 * Ground-truth final exam schedule verified directly from the 3 uploaded
 * Google Calendar screenshots (Class 25CTT2, Cơ sở Linh Trung, GMT+7).
 * Room numbers are intentionally left undefined until officially published.
 */
export const EXAM_SCHEDULE: Record<string, ExamInfo> = {
  MTH00044: {
    date: '2027-01-11',
    startTime: '07:45',
    endTime: '09:45',
    campus: DEFAULT_CAMPUS,
    room: undefined,
    classCode: DEFAULT_CLASS_CODE,
    examFormat: 'Tự luận',
  },
  BAA00103: {
    date: '2027-01-13',
    startTime: '13:30',
    endTime: undefined,
    estimatedDurationMin: 60,
    campus: DEFAULT_CAMPUS,
    room: undefined,
    classCode: DEFAULT_CLASS_CODE,
    note: 'Lịch Google Calendar hiển thị 13:30 (khối 60 phút, chưa ghi giờ kết thúc)',
  },
  CSC10008: {
    date: '2027-01-14',
    startTime: '09:55',
    endTime: '11:55',
    campus: DEFAULT_CAMPUS,
    room: undefined,
    classCode: DEFAULT_CLASS_CODE,
    examFormat: 'Trắc nghiệm (80 câu · 90 phút)',
  },
  BAA00104: {
    date: '2027-01-15',
    startTime: '15:40',
    endTime: undefined,
    estimatedDurationMin: 60,
    campus: DEFAULT_CAMPUS,
    room: undefined,
    classCode: DEFAULT_CLASS_CODE,
    note: 'Lịch Google Calendar hiển thị 15:40 (khối 60 phút, chưa ghi giờ kết thúc)',
  },
  BAA00102: {
    date: '2027-01-16',
    startTime: '07:45',
    endTime: undefined,
    estimatedDurationMin: 60,
    campus: DEFAULT_CAMPUS,
    room: undefined,
    classCode: DEFAULT_CLASS_CODE,
    note: 'Lịch Google Calendar hiển thị 07:45 (khối 60 phút, chưa ghi giờ kết thúc)',
  },
  MTH00050: {
    date: '2027-01-18',
    startTime: '09:55',
    endTime: '11:55',
    campus: DEFAULT_CAMPUS,
    room: undefined,
    classCode: DEFAULT_CLASS_CODE,
    examFormat: '10 TN · 10 TLN · 2 Tự luận',
  },
  CSC10003: {
    date: '2027-01-25',
    startTime: '13:30',
    endTime: '15:30',
    campus: DEFAULT_CAMPUS,
    room: undefined,
    classCode: DEFAULT_CLASS_CODE,
    examFormat: 'Tự luận (100 phút · Không tài liệu · 3 câu: UML, LT, C++)',
  },
  PHY00002: {
    date: '2027-01-26',
    startTime: '07:45',
    endTime: '09:15',
    campus: DEFAULT_CAMPUS,
    room: undefined,
    classCode: DEFAULT_CLASS_CODE,
    examFormat: 'Tự luận (02 tờ A4 viết tay)',
  },
};
