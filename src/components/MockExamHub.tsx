import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Award,
  BookOpen,
  Calendar,
  ChevronDown,
  ChevronUp,
  Clock,
  Eye,
  FileCheck2,
  FolderOpen,
  History,
  Info,
  ListChecks,
  PenTool,
  Play,
  Sparkles,
  Trash2,
} from 'lucide-react';
import type {
  EverforestAccent,
  MockExam,
  MockExamAttempt,
  MockExamFormat,
  Subject,
} from '../types/exam';
import { formatExamDateVi, getExamCountdown } from '../utils/countdown';

interface MockExamHubProps {
  subjects: Subject[];
  exams: MockExam[];
  attempts: MockExamAttempt[];
  initialSubjectFilter?: string | null;
  hasExamPrepGuide?: (examId: string) => boolean;
  onOpenExamPrep?: (examId: string) => void;
  onStartExam: (examId: string) => void;
  onReviewAttempt: (examId: string, attemptId: string) => void;
  onDeleteAttempt: (attemptId: string) => void;
  onGoDashboard: () => void;
}

const ACCENT_BADGE: Record<EverforestAccent, string> = {
  aqua: 'border-[#83c092]/45 bg-[#83c092]/15 text-[#83c092]',
  green: 'border-[#a7c080]/45 bg-[#a7c080]/15 text-[#a7c080]',
  yellow: 'border-[#dbbc7f]/45 bg-[#dbbc7f]/15 text-[#dbbc7f]',
  orange: 'border-[#e69875]/45 bg-[#e69875]/15 text-[#e69875]',
  purple: 'border-[#d699b6]/45 bg-[#d699b6]/15 text-[#d699b6]',
  blue: 'border-[#7fbbb3]/45 bg-[#7fbbb3]/15 text-[#7fbbb3]',
  red: 'border-[#e67e80]/45 bg-[#e67e80]/15 text-[#e67e80]',
};

const FORMAT_META: Record<
  MockExamFormat,
  {
    label: string;
    cls: string;
    Icon: React.ComponentType<{ className?: string }>;
  }
> = {
  mcq: {
    label: 'Trắc nghiệm',
    cls: 'border-[#d699b6]/45 bg-[#d699b6]/15 text-[#d699b6]',
    Icon: ListChecks,
  },
  written: {
    label: 'Tự luận',
    cls: 'border-[#7fbbb3]/45 bg-[#7fbbb3]/15 text-[#7fbbb3]',
    Icon: PenTool,
  },
  mixed: {
    label: 'Hỗn hợp',
    cls: 'border-[#83c092]/45 bg-[#83c092]/15 text-[#83c092]',
    Icon: FileCheck2,
  },
};

function formatAttemptDateVi(isoStr: string): string {
  const dt = new Date(isoStr);
  if (Number.isNaN(dt.getTime())) return isoStr;
  const hh = String(dt.getHours()).padStart(2, '0');
  const mm = String(dt.getMinutes()).padStart(2, '0');
  const dd = String(dt.getDate()).padStart(2, '0');
  const mo = String(dt.getMonth() + 1).padStart(2, '0');
  const yyyy = dt.getFullYear();
  return `${hh}:${mm} · ${dd}/${mo}/${yyyy}`;
}

function formatElapsedShort(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  if (mins === 0) return `${secs}s`;
  return `${mins}p ${String(secs).padStart(2, '0')}s`;
}

function formatPoints(val: number): string {
  const rounded = Math.round(val * 1000) / 1000;
  const hasThousandths = Math.abs(rounded * 100 - Math.round(rounded * 100)) > 1e-6;
  return hasThousandths ? rounded.toFixed(3) : rounded.toFixed(2);
}

export const MockExamHub: React.FC<MockExamHubProps> = ({
  subjects,
  exams,
  attempts,
  initialSubjectFilter = null,
  hasExamPrepGuide,
  onOpenExamPrep,
  onStartExam,
  onReviewAttempt,
  onDeleteAttempt,
  onGoDashboard,
}) => {
  const [selectedSubject, setSelectedSubject] = useState<string>(
    initialSubjectFilter ?? 'ALL'
  );
  const [expandedHistory, setExpandedHistory] = useState<Record<string, boolean>>({});
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  useEffect(() => {
    setSelectedSubject(initialSubjectFilter ?? 'ALL');
  }, [initialSubjectFilter]);

  const subjectByCode = useMemo(() => {
    const map = new Map<string, Subject>();
    for (const s of subjects) {
      map.set(s.code, s);
    }
    return map;
  }, [subjects]);

  const examCountBySubject = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const ex of exams) {
      counts[ex.subjectCode] = (counts[ex.subjectCode] ?? 0) + 1;
    }
    return counts;
  }, [exams]);

  const attemptsByExam = useMemo(() => {
    const map: Record<string, MockExamAttempt[]> = {};
    for (const att of attempts) {
      if (!map[att.examId]) map[att.examId] = [];
      map[att.examId].push(att);
    }
    return map;
  }, [attempts]);

  const filteredExams = useMemo(() => {
    if (selectedSubject === 'ALL') return exams;
    return exams.filter((e) => e.subjectCode === selectedSubject);
  }, [exams, selectedSubject]);

  const pendingSubjects = useMemo(() => {
    const list = subjects.filter((s) => (examCountBySubject[s.code] ?? 0) === 0);
    if (selectedSubject === 'ALL') return list;
    return list.filter((s) => s.code === selectedSubject);
  }, [subjects, examCountBySubject, selectedSubject]);

  const subjectsWithExamsCount = useMemo(
    () => subjects.filter((s) => (examCountBySubject[s.code] ?? 0) > 0).length,
    [subjects, examCountBySubject]
  );

  const pastBasedExams = useMemo(
    () => exams.filter((e) => e.basedOnPastExams),
    [exams]
  );

  const theoryBasedExams = useMemo(
    () => exams.filter((e) => !e.basedOnPastExams && !e.isDemo),
    [exams]
  );

  const demoExams = useMemo(
    () => exams.filter((e) => !e.basedOnPastExams && !!e.isDemo),
    [exams]
  );

  const statusClauses = useMemo(() => {
    const clauses: React.ReactNode[] = [];
    if (pastBasedExams.length > 0) {
      const codes = Array.from(new Set(pastBasedExams.map((e) => e.subjectCode))).join(', ');
      clauses.push(
        <React.Fragment key="past">
          <strong className="text-[#a7c080]">
            {pastBasedExams.length} đề tổng hợp từ đề năm trước
          </strong>{' '}
          ({codes})
        </React.Fragment>
      );
    }
    if (theoryBasedExams.length > 0) {
      const codes = Array.from(new Set(theoryBasedExams.map((e) => e.subjectCode))).join(', ');
      clauses.push(
        <React.Fragment key="theory">
          <strong className="text-[#7fbbb3]">
            {theoryBasedExams.length} đề biên soạn từ lý thuyết
          </strong>{' '}
          ({codes})
        </React.Fragment>
      );
    }
    if (demoExams.length > 0) {
      const codes = Array.from(new Set(demoExams.map((e) => e.subjectCode))).join(', ');
      clauses.push(
        <React.Fragment key="demo">
          <strong className="text-[#dbbc7f]">
            {demoExams.length} Đề Demo
          </strong>{' '}
          ({codes})
        </React.Fragment>
      );
    }
    return clauses;
  }, [pastBasedExams, theoryBasedExams, demoExams]);

  const toggleHistory = (examId: string) => {
    setExpandedHistory((prev) => ({ ...prev, [examId]: !prev[examId] }));
    setConfirmDeleteId(null);
  };

  return (
    <div className="mx-auto w-full max-w-6xl min-w-0 px-3.5 py-5 sm:px-6 sm:py-7 pb-16 space-y-6">
      {/* Breadcrumb */}
      <nav
        aria-label="Điều hướng phân cấp"
        className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-[#859289]"
      >
        <button
          type="button"
          onClick={onGoDashboard}
          className="inline-flex min-h-[44px] sm:min-h-[32px] items-center gap-1 rounded-md px-1.5 text-[#9da9a0] transition-colors hover:bg-[#2e383c] hover:text-[#a7c080]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Dashboard</span>
        </button>
        <span aria-hidden="true">/</span>
        <span className="font-semibold text-[#d3c6aa]">Đề thi mẫu</span>
      </nav>

      {/* Hero Header Card */}
      <section className="rounded-2xl border border-[#4f5b58] bg-[#2e383c] p-4 sm:p-6 space-y-4">
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-[#83c092]/45 bg-[#83c092]/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#83c092]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Phòng Thi Thử · HCMUS 25CTT2
            </span>
            <span className="rounded-md border border-[#495156] bg-[#272e33] px-2 py-0.5 font-mono text-[11px] text-[#9da9a0]">
              {exams.length} đề hiện có · {subjectsWithExamsCount}/{subjects.length}{' '}
              môn
            </span>
            <span className="rounded-md border border-[#495156] bg-[#272e33] px-2 py-0.5 font-mono text-[11px] text-[#a7c080]">
              {attempts.length} lượt đã làm
            </span>
          </div>

          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-[#e5dcc5]">
            Kho Đề Thi Mẫu & Luyện Thi Có Bấm Giờ
          </h1>
          <p className="max-w-3xl text-sm sm:text-[15px] leading-relaxed text-[#9da9a0]">
            Luyện đề trong điều kiện giống phòng thi thật với đồng hồ đếm ngược,
            chấm điểm tự động cho Trắc nghiệm (1 chọn & nhiều chọn) và Trả lời
            ngắn, thang điểm tự chấm chi tiết cho Tự luận và lưu lịch sử điểm cục
            bộ.
          </p>
        </div>

        {/* Workflow Banner */}
        <div className="flex items-start gap-3 rounded-xl border border-[#dbbc7f]/40 bg-[#dbbc7f]/10 p-3.5 text-xs sm:text-sm text-[#d3c6aa]">
          <Info
            className="mt-0.5 h-5 w-5 shrink-0 text-[#dbbc7f]"
            aria-hidden="true"
          />
          <div className="min-w-0 flex-1 leading-relaxed break-words [overflow-wrap:anywhere]">
            <span className="font-mono text-xs font-semibold uppercase tracking-wide text-[#dbbc7f]">
              Trạng thái đề thi thử:
            </span>{' '}
            {statusClauses.length > 0 && (
              <>
                Hiện có{' '}
                {statusClauses.map((clause, idx) => (
                  <React.Fragment key={idx}>
                    {idx > 0 && (idx === statusClauses.length - 1 ? ' và ' : ', ')}
                    {clause}
                  </React.Fragment>
                ))}
                .{' '}
              </>
            )}
            Để tạo bộ đề bám sát cấu trúc đề thật các năm trước, hãy thả file đề
            cũ vào thư mục{' '}
            <code className="rounded border border-[#495156] bg-[#1e2326] px-1.5 py-0.5 font-mono text-[11px] text-[#83c092]">
              past-exams/&lt;MA_MON&gt;/
            </code>{' '}
            (và tài liệu lý thuyết các môn còn lại vào{' '}
            <code className="rounded border border-[#495156] bg-[#1e2326] px-1.5 py-0.5 font-mono text-[11px] text-[#7fbbb3]">
              materials/&lt;MA_MON&gt;/
            </code>
            ).
          </div>
        </div>
      </section>

      {/* Subject Filter Strip */}
      <section
        aria-label="Lọc đề thi theo môn học"
        className="w-full max-w-full overflow-x-auto pb-1 sm:overflow-visible"
      >
        <div className="inline-flex min-w-full items-center gap-1.5 sm:flex sm:min-w-0 sm:flex-wrap">
          <button
            type="button"
            onClick={() => setSelectedSubject('ALL')}
            aria-pressed={selectedSubject === 'ALL'}
            className={`inline-flex min-h-[44px] sm:min-h-[36px] shrink-0 items-center gap-1.5 rounded-xl border px-3.5 py-1.5 font-mono text-xs font-semibold transition-colors ${
              selectedSubject === 'ALL'
                ? 'border-[#83c092]/60 bg-[#83c092]/20 text-[#83c092]'
                : 'border-[#495156] bg-[#2e383c] text-[#9da9a0] hover:border-[#4f5b58] hover:text-[#d3c6aa]'
            }`}
          >
            <span>Tất cả</span>
            <span className="rounded-full bg-[#1e2326] px-1.5 py-0.5 text-[10px]">
              {exams.length}
            </span>
          </button>

          {subjects.map((subject) => {
            const count = examCountBySubject[subject.code] ?? 0;
            const isSelected = selectedSubject === subject.code;
            return (
              <button
                key={subject.code}
                type="button"
                onClick={() => setSelectedSubject(subject.code)}
                aria-pressed={isSelected}
                className={`inline-flex min-h-[44px] sm:min-h-[36px] shrink-0 items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                  isSelected
                    ? 'border-[#a7c080]/60 bg-[#a7c080]/20 text-[#a7c080]'
                    : 'border-[#495156] bg-[#2e383c] text-[#9da9a0] hover:border-[#4f5b58] hover:text-[#d3c6aa]'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    count > 0 ? 'bg-[#a7c080]' : 'bg-[#4f5b58]'
                  }`}
                  aria-hidden="true"
                />
                <span>{subject.code}</span>
                {count > 0 && (
                  <span className="rounded-full bg-[#1e2326] px-1.5 py-0.5 text-[10px] text-[#a7c080]">
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Available Mock Exams */}
      {filteredExams.length > 0 && (
        <section aria-label="Danh sách đề thi thử hiện có" className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#a7c080]">
              Đề thi thử sẵn sàng ({filteredExams.length})
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {filteredExams.map((exam) => {
              const subject = subjectByCode.get(exam.subjectCode);
              const accentClass = subject
                ? ACCENT_BADGE[subject.accentColor]
                : ACCENT_BADGE.aqua;
              const fmt = FORMAT_META[exam.format];
              const FormatIcon = fmt.Icon;
              const examAttempts = attemptsByExam[exam.id] ?? [];
              const bestScore =
                examAttempts.length > 0
                  ? Math.max(...examAttempts.map((a) => a.earnedPoints))
                  : null;
              const latestAttempt = examAttempts[0] ?? null;
              const isHistoryOpen = !!expandedHistory[exam.id];

              return (
                <article
                  key={exam.id}
                  className="flex min-w-0 max-w-full flex-col justify-between rounded-2xl border border-[#4f5b58] bg-[#2e383c] p-4 sm:p-5 transition-colors hover:border-[#83c092]/60"
                >
                  <div className="space-y-3.5">
                    {/* Badges */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-xs font-bold ${accentClass}`}
                      >
                        {exam.subjectCode}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-[11px] font-semibold ${fmt.cls}`}
                      >
                        <FormatIcon className="h-3 w-3 shrink-0" aria-hidden="true" />
                        <span>{fmt.label}</span>
                      </span>
                      {exam.basedOnPastExams ? (
                        <span className="rounded-md border border-[#a7c080]/45 bg-[#a7c080]/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#a7c080]">
                          Tổng hợp đề năm trước
                        </span>
                      ) : exam.isDemo ? (
                        <span className="rounded-md border border-[#dbbc7f]/45 bg-[#dbbc7f]/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#dbbc7f]">
                          Đề Demo
                        </span>
                      ) : (
                        <span className="rounded-md border border-[#7fbbb3]/45 bg-[#7fbbb3]/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#7fbbb3]">
                          Biên soạn từ lý thuyết
                        </span>
                      )}
                    </div>

                    {/* Title & Subtitle */}
                    <div className="min-w-0 space-y-1">
                      <h3 className="text-base sm:text-lg font-semibold leading-snug text-[#e5dcc5] break-words [overflow-wrap:anywhere]">
                        {exam.title}
                      </h3>
                      {exam.subtitle && (
                        <p className="text-xs sm:text-sm leading-relaxed text-[#9da9a0] break-words [overflow-wrap:anywhere]">
                          {exam.subtitle}
                        </p>
                      )}
                      {exam.yearLabel && (
                        <p className="font-mono text-[11px] text-[#859289]">
                          {exam.yearLabel}
                        </p>
                      )}
                    </div>

                    {/* Exam Specs Grid */}
                    <div className="grid grid-cols-3 gap-2 rounded-xl border border-[#495156] bg-[#272e33] p-3 text-center">
                      <div>
                        <div className="font-mono text-sm sm:text-base font-bold text-[#e5dcc5]">
                          {exam.durationMinutes}p
                        </div>
                        <div className="text-[11px] text-[#859289]">Thời gian</div>
                      </div>
                      <div>
                        <div className="font-mono text-sm sm:text-base font-bold text-[#83c092]">
                          {exam.questions.length}{' '}
                          {exam.format === 'written' ? 'bài' : 'câu'}
                        </div>
                        <div className="text-[11px] text-[#859289]">Số lượng</div>
                      </div>
                      <div>
                        <div className="font-mono text-sm sm:text-base font-bold text-[#dbbc7f]">
                          {exam.totalPoints}đ
                        </div>
                        <div className="text-[11px] text-[#859289]">Thang điểm</div>
                      </div>
                    </div>

                    {/* Attempt Stats Strip */}
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#495156]/70 bg-[#1e2326]/70 px-3 py-2.5 text-xs">
                      {examAttempts.length > 0 ? (
                        <>
                          <span className="inline-flex items-center gap-1.5 font-mono text-[#a7c080]">
                            <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>
                              Cao nhất:{' '}
                              <strong>
                                {bestScore !== null ? formatPoints(bestScore) : '0.00'}/
                                {exam.totalPoints}
                              </strong>
                            </span>
                          </span>
                          <span className="font-mono text-[#9da9a0]">
                            {examAttempts.length} lượt · Gần nhất:{' '}
                            {latestAttempt
                              ? formatAttemptDateVi(latestAttempt.submittedAt)
                              : ''}
                          </span>
                        </>
                      ) : (
                        <span className="font-mono text-[#859289]">
                          Chưa có lượt làm bài nào · Bấm bắt đầu để bấm giờ thi thử
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Action Footer */}
                  <div className="mt-4 space-y-3 border-t border-[#495156]/60 pt-3.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onStartExam(exam.id)}
                        className="inline-flex min-h-[44px] flex-1 min-w-[140px] items-center justify-center gap-2 rounded-xl border border-[#a7c080]/65 bg-[#a7c080]/20 px-4 py-2.5 text-sm font-semibold text-[#a7c080] transition-colors hover:bg-[#a7c080]/30"
                      >
                        <Play className="h-4 w-4 fill-current shrink-0" aria-hidden="true" />
                        <span>Bắt đầu thi thử</span>
                      </button>

                      {hasExamPrepGuide?.(exam.id) && onOpenExamPrep && (
                        <button
                          type="button"
                          onClick={() => onOpenExamPrep(exam.id)}
                          className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-xl border border-[#7fbbb3]/55 bg-[#7fbbb3]/15 px-3.5 py-2.5 text-sm font-semibold text-[#7fbbb3] transition-colors hover:bg-[#7fbbb3]/25"
                        >
                          <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Ôn lý thuyết</span>
                        </button>
                      )}

                      {examAttempts.length > 0 && (
                        <button
                          type="button"
                          onClick={() => toggleHistory(exam.id)}
                          aria-expanded={isHistoryOpen}
                          className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl border border-[#495156] bg-[#272e33] px-3.5 py-2.5 font-mono text-xs font-medium text-[#d3c6aa] transition-colors hover:border-[#83c092]/60 hover:bg-[#374145]"
                        >
                          <History className="h-4 w-4 text-[#83c092]" aria-hidden="true" />
                          <span>Lịch sử ({examAttempts.length})</span>
                          {isHistoryOpen ? (
                            <ChevronUp className="h-4 w-4" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="h-4 w-4" aria-hidden="true" />
                          )}
                        </button>
                      )}
                    </div>

                    {/* Attempt History List */}
                    {isHistoryOpen && examAttempts.length > 0 && (
                      <div className="space-y-2 rounded-xl border border-[#495156] bg-[#1e2326]/90 p-2.5">
                        <div className="px-1 font-mono text-[11px] uppercase tracking-wider text-[#859289]">
                          Lịch sử nộp bài ({examAttempts.length})
                        </div>
                        <ul className="space-y-1.5 max-h-64 overflow-y-auto">
                          {examAttempts.map((att) => {
                            const isConfirming = confirmDeleteId === att.id;
                            return (
                              <li
                                key={att.id}
                                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#495156]/70 bg-[#272e33] px-3 py-2 text-xs"
                              >
                                <div className="min-w-0 flex-1 space-y-0.5">
                                  <div className="flex flex-wrap items-center gap-2 font-mono">
                                    <span className="font-bold text-[#a7c080]">
                                      {formatPoints(att.earnedPoints)}/{att.totalPoints}đ
                                    </span>
                                    {att.totalAutoGraded > 0 && (
                                      <span className="text-[#83c092]">
                                        ({att.correctCount}/{att.totalAutoGraded} câu đúng)
                                      </span>
                                    )}
                                    <span className="inline-flex items-center gap-1 text-[#859289]">
                                      <Clock className="h-3 w-3" aria-hidden="true" />
                                      {formatElapsedShort(att.elapsedSeconds)}
                                    </span>
                                  </div>
                                  <div className="font-mono text-[11px] text-[#9da9a0]">
                                    {formatAttemptDateVi(att.submittedAt)}
                                  </div>
                                </div>

                                <div className="flex shrink-0 items-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => onReviewAttempt(exam.id, att.id)}
                                    className="inline-flex min-h-[44px] sm:min-h-[36px] items-center gap-1 rounded-lg border border-[#83c092]/50 bg-[#83c092]/15 px-2.5 py-1.5 font-mono text-xs font-medium text-[#83c092] transition-colors hover:bg-[#83c092]/25"
                                  >
                                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                                    <span>Xem lại</span>
                                  </button>

                                  {isConfirming ? (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        onDeleteAttempt(att.id);
                                        setConfirmDeleteId(null);
                                      }}
                                      className="inline-flex min-h-[44px] sm:min-h-[36px] items-center rounded-lg border border-[#e67e80] bg-[#e67e80] px-2.5 py-1.5 font-mono text-xs font-semibold text-[#1e2326]"
                                    >
                                      Xóa?
                                    </button>
                                  ) : (
                                    <button
                                      type="button"
                                      onClick={() => setConfirmDeleteId(att.id)}
                                      aria-label="Xóa lượt làm bài này"
                                      title="Xóa lượt làm bài"
                                      className="inline-flex min-h-[44px] min-w-[44px] sm:min-h-[36px] sm:min-w-[36px] items-center justify-center rounded-lg border border-[#495156] bg-[#1e2326] text-[#859289] transition-colors hover:border-[#e67e80]/60 hover:text-[#e67e80]"
                                    >
                                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                    </button>
                                  )}
                                </div>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Pending Subjects (No Mock Exams Yet) */}
      {pendingSubjects.length > 0 && (
        <section
          aria-label="Các môn chưa có đề thi mẫu"
          className="space-y-3.5 pt-2"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#9da9a0]">
              Các môn đang chờ nạp đề thi năm trước & tài liệu (
              {pendingSubjects.length})
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
            {pendingSubjects.map((subject) => {
              const countdown = getExamCountdown(subject.exam);
              return (
                <div
                  key={subject.code}
                  className="flex min-w-0 flex-col justify-between rounded-xl border border-dashed border-[#4f5b58] bg-[#272e33]/80 p-4 space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-xs font-bold ${ACCENT_BADGE[subject.accentColor]}`}
                      >
                        {subject.code}
                      </span>
                      <span className="font-mono text-[11px] text-[#859289]">
                        {countdown.label}
                      </span>
                    </div>

                    <h3 className="text-sm sm:text-[15px] font-semibold text-[#d3c6aa]">
                      {subject.name}
                    </h3>

                    <div className="flex items-center gap-1.5 font-mono text-xs text-[#9da9a0]">
                      <Calendar
                        className="h-3.5 w-3.5 shrink-0 text-[#83c092]"
                        aria-hidden="true"
                      />
                      <span>{formatExamDateVi(subject.exam.date)}</span>
                    </div>
                  </div>

                  <div className="space-y-1.5 border-t border-[#495156]/60 pt-2.5 text-xs text-[#9da9a0]">
                    <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#83c092] break-all">
                      <FolderOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>past-exams/{subject.code}/</span>
                    </div>
                    {!subject.hasTheoryUploaded && (
                      <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#7fbbb3] break-all">
                        <FolderOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>materials/{subject.code}/</span>
                      </div>
                    )}
                    <p className="text-[11px] leading-relaxed text-[#859289]">
                      Thả file đề cũ (PDF/ảnh) vào thư mục trên để tạo bộ đề thi
                      thử sát đề thi thật.
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};

export default MockExamHub;
