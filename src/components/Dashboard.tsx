import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Calendar,
  CalendarRange,
  Clock,
  Database,
  FileCheck2,
  Info,
  ListChecks,
  MapPin,
  Search,
  Sparkles,
  Timer,
} from 'lucide-react';
import type {
  EverforestAccent,
  StudyProgressStore,
  Subject,
  SubjectCategory,
} from '../types/exam';
import type { SubjectProgress } from '../hooks/useStudyStore';
import {
  formatExamDateVi,
  formatExamTimeRange,
  getExamCountdown,
  sortSubjectsByExam,
} from '../utils/countdown';
import { MathText } from './MathText';
import type { TopicTabId } from './TopicView';

interface DashboardProps {
  subjects: Subject[];
  store: StudyProgressStore;
  getSubjectProgress: (subject: Subject) => SubjectProgress;
  mockExamCountBySubject: Record<string, number>;
  totalMockExams: number;
  roadmapProgress: { completed: number; total: number };
  onSelectTopic: (
    topicId: string,
    opts?: { tab?: TopicTabId; exampleId?: string }
  ) => void;
  onGoRoadmap: () => void;
  onGoExams: (subjectCode?: string) => void;
  onOpenBackup: () => void;
  onOpenSearch: () => void;
}

const ACCENT_STYLES: Record<
  EverforestAccent,
  { badge: string; bar: string; borderHover: string }
> = {
  aqua: {
    badge: 'border-[#83c092]/45 bg-[#83c092]/15 text-[#83c092]',
    bar: 'bg-[#83c092]',
    borderHover: 'hover:border-[#83c092]/60',
  },
  green: {
    badge: 'border-[#a7c080]/45 bg-[#a7c080]/15 text-[#a7c080]',
    bar: 'bg-[#a7c080]',
    borderHover: 'hover:border-[#a7c080]/60',
  },
  yellow: {
    badge: 'border-[#dbbc7f]/45 bg-[#dbbc7f]/15 text-[#dbbc7f]',
    bar: 'bg-[#dbbc7f]',
    borderHover: 'hover:border-[#dbbc7f]/60',
  },
  orange: {
    badge: 'border-[#e69875]/45 bg-[#e69875]/15 text-[#e69875]',
    bar: 'bg-[#e69875]',
    borderHover: 'hover:border-[#e69875]/60',
  },
  purple: {
    badge: 'border-[#d699b6]/45 bg-[#d699b6]/15 text-[#d699b6]',
    bar: 'bg-[#d699b6]',
    borderHover: 'hover:border-[#d699b6]/60',
  },
  blue: {
    badge: 'border-[#7fbbb3]/45 bg-[#7fbbb3]/15 text-[#7fbbb3]',
    bar: 'bg-[#7fbbb3]',
    borderHover: 'hover:border-[#7fbbb3]/60',
  },
  red: {
    badge: 'border-[#e67e80]/45 bg-[#e67e80]/15 text-[#e67e80]',
    bar: 'bg-[#e67e80]',
    borderHover: 'hover:border-[#e67e80]/60',
  },
};

const CATEGORY_LABEL: Record<SubjectCategory, string> = {
  cs: 'KHMT',
  math: 'Toán',
  physics: 'Vật lý',
  politics: 'Lý luận CT',
};

interface ResolvedBookmark {
  exampleId: string;
  exampleTitle: string;
  topicId: string;
  topicTitle: string;
  subjectCode: string;
  subjectAccent: EverforestAccent;
}

export const Dashboard: React.FC<DashboardProps> = ({
  subjects,
  store,
  getSubjectProgress,
  mockExamCountBySubject,
  totalMockExams,
  roadmapProgress,
  onSelectTopic,
  onGoRoadmap,
  onGoExams,
  onOpenBackup,
  onOpenSearch,
}) => {
  const [now, setNow] = useState<Date>(() => new Date());
  const [showBookmarksPanel, setShowBookmarksPanel] = useState(false);

  // Live countdown tick every 60 seconds
  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setNow(new Date());
    }, 60_000);
    return () => window.clearInterval(intervalId);
  }, []);

  const sortedSubjects = useMemo(
    () => sortSubjectsByExam(subjects, now),
    [subjects, now]
  );

  const subjectCards = useMemo(() => {
    return sortedSubjects.map((subject) => ({
      subject,
      countdown: getExamCountdown(subject.exam, now),
      progress: getSubjectProgress(subject),
    }));
  }, [sortedSubjects, now, getSubjectProgress]);

  const overallStats = useMemo(() => {
    let totalTopics = 0;
    let masteredTopics = 0;
    let reviewingTopics = 0;
    let totalFlashcards = 0;
    let knownFlashcards = 0;

    for (const item of subjectCards) {
      totalTopics += item.progress.totalTopics;
      masteredTopics += item.progress.masteredTopics;
      reviewingTopics += item.progress.reviewingTopics;
      totalFlashcards += item.progress.totalFlashcards;
      knownFlashcards += item.progress.knownFlashcards;
    }

    const percent =
      totalTopics === 0 ? 0 : Math.round((masteredTopics / totalTopics) * 100);

    return {
      totalTopics,
      masteredTopics,
      reviewingTopics,
      totalFlashcards,
      knownFlashcards,
      percent,
    };
  }, [subjectCards]);

  const nextUpcoming = useMemo(() => {
    return subjectCards.find((c) => c.countdown.status !== 'completed') ?? null;
  }, [subjectCards]);

  const uploadedSubjects = useMemo(
    () => subjects.filter((s) => s.hasTheoryUploaded),
    [subjects]
  );

  const sampleSubjects = useMemo(
    () => subjects.filter((s) => !s.hasTheoryUploaded),
    [subjects]
  );

  const hasSampleSubjects = sampleSubjects.length > 0;

  const resolvedBookmarks = useMemo<ResolvedBookmark[]>(() => {
    if (store.bookmarks.length === 0) return [];
    const bookmarkSet = new Set(store.bookmarks);
    const list: ResolvedBookmark[] = [];

    for (const subject of sortedSubjects) {
      for (const chapter of subject.chapters) {
        for (const topic of chapter.topics) {
          for (const ex of topic.workedExamples) {
            if (bookmarkSet.has(ex.id)) {
              list.push({
                exampleId: ex.id,
                exampleTitle: ex.title,
                topicId: topic.id,
                topicTitle: topic.title,
                subjectCode: subject.code,
                subjectAccent: subject.accentColor,
              });
            }
          }
        }
      }
    }
    return list;
  }, [sortedSubjects, store.bookmarks]);

  const getRecommendedTopicId = (subject: Subject): string | null => {
    const allTopics = subject.chapters.flatMap((ch) => ch.topics);
    if (allTopics.length === 0) return null;
    const unmastered = allTopics.find(
      (t) => (store.mastery[t.id] ?? 'not_started') !== 'mastered'
    );
    return (unmastered ?? allTopics[0]).id;
  };

  return (
    <div className="mx-auto w-full max-w-6xl min-w-0 px-3.5 py-5 sm:px-6 sm:py-7 pb-16 space-y-6">
      {/* Hero Summary Card */}
      <section className="rounded-2xl border border-[#4f5b58] bg-[#2e383c] p-4 sm:p-6">
        <div className="flex flex-col gap-4">
          <div className="min-w-0 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-[#a7c080]/40 bg-[#a7c080]/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#a7c080]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                HCMUS · 25CTT2
              </span>
              <span className="rounded-md border border-[#495156] bg-[#272e33] px-2 py-0.5 font-mono text-[11px] text-[#9da9a0]">
                Cơ sở Linh Trung · GMT+7
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-[#e5dcc5]">
              Lộ Trình Ôn Thi Cuối Kỳ
            </h1>
            <p className="max-w-3xl text-sm sm:text-[15px] leading-relaxed text-[#9da9a0]">
              Tự động sắp xếp 8 môn theo thứ tự thi gần nhất, lưu tiến độ cục bộ trên thiết bị và tập trung vào bản chất — hướng tư duy — bẫy thường gặp.
            </p>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap items-center gap-2">
            {nextUpcoming && (
              <button
                type="button"
                onClick={() => {
                  const tid = getRecommendedTopicId(nextUpcoming.subject);
                  if (tid) onSelectTopic(tid);
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#a7c080]/60 bg-[#a7c080]/20 px-4 py-2 text-sm font-semibold text-[#a7c080] transition-colors hover:bg-[#a7c080]/30"
              >
                <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Ôn môn gần nhất ({nextUpcoming.subject.code})</span>
              </button>
            )}

            <button
              type="button"
              onClick={onGoRoadmap}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#dbbc7f]/55 bg-[#dbbc7f]/15 px-3.5 py-2 text-sm font-semibold text-[#dbbc7f] transition-colors hover:bg-[#dbbc7f]/25"
            >
              <CalendarRange className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Lộ trình ôn theo ngày</span>
              <span className="rounded-full bg-[#1e2326]/80 px-2 py-0.5 font-mono text-[11px] font-bold text-[#dbbc7f]">
                {roadmapProgress.completed}/{roadmapProgress.total}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onGoExams()}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#83c092]/55 bg-[#83c092]/15 px-3.5 py-2 text-sm font-semibold text-[#83c092] transition-colors hover:bg-[#83c092]/25"
            >
              <FileCheck2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Đề thi mẫu ({totalMockExams})</span>
            </button>

            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#495156] bg-[#272e33] px-3.5 py-2 text-sm font-medium text-[#d3c6aa] transition-colors hover:border-[#83c092]/60 hover:bg-[#374145]"
            >
              <Search className="h-4 w-4 text-[#83c092]" aria-hidden="true" />
              <span>Tìm nhanh</span>
            </button>

            <button
              type="button"
              onClick={onOpenBackup}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#495156] bg-[#272e33] px-3.5 py-2 text-sm font-medium text-[#d3c6aa] transition-colors hover:border-[#7fbbb3]/60 hover:bg-[#374145]"
            >
              <Database className="h-4 w-4 text-[#7fbbb3]" aria-hidden="true" />
              <span>Sao lưu JSON</span>
            </button>

            <button
              type="button"
              onClick={() => setShowBookmarksPanel((prev) => !prev)}
              aria-expanded={showBookmarksPanel}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-medium transition-colors ${
                showBookmarksPanel
                  ? 'border-[#dbbc7f]/65 bg-[#dbbc7f]/20 text-[#dbbc7f]'
                  : 'border-[#495156] bg-[#272e33] text-[#d3c6aa] hover:border-[#dbbc7f]/60 hover:bg-[#374145]'
              }`}
            >
              <Bookmark className="h-4 w-4 text-[#dbbc7f]" aria-hidden="true" />
              <span>Câu hay sai ({resolvedBookmarks.length})</span>
            </button>
          </div>
        </div>

        {/* Summary Metrics Grid */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {/* Next Exam */}
          <div className="rounded-xl border border-[#495156] bg-[#272e33] p-3.5">
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[#859289]">
              <span>Môn thi sắp tới</span>
              <Timer className="h-3.5 w-3.5 text-[#e69875]" aria-hidden="true" />
            </div>
            {nextUpcoming ? (
              <div className="mt-1.5">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm font-bold text-[#e5dcc5]">
                    {nextUpcoming.subject.code}
                  </span>
                  <span className="truncate text-xs text-[#9da9a0]">
                    {nextUpcoming.subject.shortName}
                  </span>
                </div>
                <div className="mt-1 font-mono text-sm font-semibold text-[#e69875]">
                  {nextUpcoming.countdown.label}
                </div>
              </div>
            ) : (
              <div className="mt-2 font-mono text-sm font-semibold text-[#a7c080]">
                Đã hoàn thành 8/8 môn
              </div>
            )}
          </div>

          {/* Overall Mastery */}
          <div className="rounded-xl border border-[#495156] bg-[#272e33] p-3.5">
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[#859289]">
              <span>Mức độ vững toàn kỳ</span>
              <span className="font-bold text-[#a7c080]">
                {overallStats.percent}%
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#1e2326]">
              <div
                className="h-full rounded-full bg-[#a7c080] transition-all duration-300"
                style={{ width: `${overallStats.percent}%` }}
              />
            </div>
            <div className="mt-1.5 font-mono text-xs text-[#9da9a0]">
              {overallStats.masteredTopics}/{overallStats.totalTopics} chủ đề vững ·{' '}
              {overallStats.reviewingTopics} đang ôn
            </div>
          </div>

          {/* Flashcards Progress */}
          <div className="rounded-xl border border-[#495156] bg-[#272e33] p-3.5">
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[#859289]">
              <span>Flashcards đã thuộc</span>
              <span className="text-[#83c092]">Active Recall</span>
            </div>
            <div className="mt-1.5 font-mono text-lg font-bold text-[#e5dcc5]">
              {overallStats.knownFlashcards}
              <span className="text-sm font-normal text-[#859289]">
                /{overallStats.totalFlashcards} thẻ
              </span>
            </div>
            <div className="mt-0.5 text-xs text-[#9da9a0]">
              Ôn tập chủ động trên tất cả các môn
            </div>
          </div>

          {/* Bookmarks */}
          <div className="rounded-xl border border-[#495156] bg-[#272e33] p-3.5">
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[#859289]">
              <span>Câu hay sai & Ghi chú</span>
              <Bookmark className="h-3.5 w-3.5 text-[#dbbc7f]" aria-hidden="true" />
            </div>
            <div className="mt-1.5 font-mono text-lg font-bold text-[#dbbc7f]">
              {resolvedBookmarks.length}{' '}
              <span className="text-xs font-normal text-[#9da9a0]">câu lưu</span>
              <span className="mx-1.5 text-[#4f5b58]">·</span>
              <span className="text-[#7fbbb3]">
                {Object.keys(store.notes).length}
              </span>{' '}
              <span className="text-xs font-normal text-[#9da9a0]">ghi chú</span>
            </div>
            <div className="mt-0.5 text-xs text-[#9da9a0]">
              Lưu cục bộ trong LocalStorage
            </div>
          </div>
        </div>
      </section>

      {/* Bookmarked Examples Drawer Panel */}
      {showBookmarksPanel && (
        <section
          aria-label="Danh sách bài tập hay sai đã lưu"
          className="rounded-2xl border border-[#dbbc7f]/45 bg-[#2e383c] p-4 sm:p-5"
        >
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-base font-semibold text-[#dbbc7f]">
              <Bookmark className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>Câu hay sai đã lưu ({resolvedBookmarks.length})</span>
            </h2>
            <button
              type="button"
              onClick={() => setShowBookmarksPanel(false)}
              className="inline-flex min-h-[44px] sm:min-h-[36px] items-center rounded-lg border border-[#495156] bg-[#272e33] px-3 text-xs font-mono text-[#9da9a0] hover:text-[#d3c6aa]"
            >
              Thu gọn
            </button>
          </div>

          {resolvedBookmarks.length === 0 ? (
            <p className="rounded-xl border border-[#495156] bg-[#1e2326]/70 p-4 text-sm text-[#9da9a0]">
              Bạn chưa lưu câu hay sai nào. Khi làm <strong className="text-[#d3c6aa]">Bài tập ví dụ</strong> (Tab 3), hãy nhấn nút <strong className="text-[#dbbc7f]">“Lưu câu hay sai”</strong> để gom lại ôn nước rút trước giờ thi.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
              {resolvedBookmarks.map((bm) => (
                <button
                  key={bm.exampleId}
                  type="button"
                  onClick={() =>
                    onSelectTopic(bm.topicId, {
                      tab: 'examples',
                      exampleId: bm.exampleId,
                    })
                  }
                  className="flex min-h-[56px] items-center justify-between gap-3 rounded-xl border border-[#495156] bg-[#272e33] p-3.5 text-left transition-colors hover:border-[#dbbc7f]/60 hover:bg-[#374145]"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-semibold ${ACCENT_STYLES[bm.subjectAccent].badge}`}
                      >
                        {bm.subjectCode}
                      </span>
                      <span className="truncate font-mono text-[11px] text-[#859289]">
                        {bm.topicTitle}
                      </span>
                    </div>
                    <div className="mt-1 truncate text-sm font-medium text-[#e5dcc5]">
                      <MathText text={bm.exampleTitle} inline />
                    </div>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[#dbbc7f]"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Theory Ingestion Status / Sample-Data Notice Banner */}
      {hasSampleSubjects && (
        <section
          aria-label="Thông báo tiến độ nạp học liệu gốc"
          className="flex items-start gap-3 rounded-xl border border-[#dbbc7f]/40 bg-[#dbbc7f]/10 p-3.5 sm:p-4 text-sm text-[#d3c6aa]"
        >
          <Info
            className="mt-0.5 h-5 w-5 shrink-0 text-[#dbbc7f]"
            aria-hidden="true"
          />
          <div className="min-w-0 flex-1 leading-relaxed">
            {uploadedSubjects.length > 0 ? (
              <>
                <span className="font-mono text-xs font-semibold uppercase tracking-wide text-[#a7c080]">
                  Tiến độ nạp học liệu gốc ({uploadedSubjects.length}/
                  {subjects.length} môn):
                </span>{' '}
                Đã nạp đầy đủ lý thuyết, công thức, bài tập và flashcards từ tài
                liệu gốc cho{' '}
                <strong className="text-[#e5dcc5]">
                  {uploadedSubjects.map((s) => s.code).join(', ')}
                </strong>
                . {sampleSubjects.length} môn còn lại đang dùng{' '}
                <span className="font-mono text-xs text-[#dbbc7f]">
                  [Dữ liệu mẫu]
                </span>{' '}
                và sẽ được thay thế khi nạp file tài liệu gốc tương ứng.
              </>
            ) : (
              <>
                <span className="font-mono text-xs font-semibold uppercase tracking-wide text-[#dbbc7f]">
                  Bước 2 · Khung ôn thi & Dữ liệu mẫu kiểm thử UI:
                </span>{' '}
                Lịch thi {subjects.length} môn lớp{' '}
                <strong className="text-[#e5dcc5]">25CTT2</strong> (
                <strong className="text-[#e5dcc5]">Cơ sở Linh Trung</strong>)
                được đồng bộ chính xác từ Google Calendar. Các bài học bên dưới
                gắn nhãn{' '}
                <span className="font-mono text-xs text-[#dbbc7f]">
                  [Dữ liệu mẫu]
                </span>{' '}
                để kiểm thử KaTeX, Code, Mermaid & Flashcards và sẵn sàng thay
                bằng file lý thuyết gốc từng môn ở Bước 3.
              </>
            )}
          </div>
        </section>
      )}

      {/* 8 Subjects Grid (Auto-sorted by exam date) */}
      <section aria-label="Danh sách 8 môn thi cuối kỳ" className="space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#9da9a0]">
            Lịch thi 8 môn ({subjects.length}) · Sắp xếp theo môn thi gần nhất
          </h2>
          <span className="font-mono text-xs text-[#859289]">
            Cập nhật đếm ngược mỗi phút
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {subjectCards.map(({ subject, countdown, progress }) => {
            const accent = ACCENT_STYLES[subject.accentColor];
            const isCompleted = countdown.status === 'completed';
            const isUrgent =
              countdown.status === 'in_progress' ||
              countdown.status === 'today' ||
              (countdown.status === 'upcoming' && countdown.daysLeft <= 3);
            const isSoon =
              countdown.status === 'upcoming' &&
              countdown.daysLeft > 3 &&
              countdown.daysLeft <= 7;

            const countdownBadgeClass = isCompleted
              ? 'border-[#495156] bg-[#1e2326] text-[#859289]'
              : isUrgent
              ? 'border-[#e69875]/60 bg-[#e69875]/20 text-[#e69875]'
              : isSoon
              ? 'border-[#dbbc7f]/55 bg-[#dbbc7f]/15 text-[#dbbc7f]'
              : 'border-[#83c092]/50 bg-[#83c092]/15 text-[#83c092]';

            const recommendedTopicId = getRecommendedTopicId(subject);
            const hasEstimatedTime = !subject.exam.endTime;

            return (
              <article
                key={subject.code}
                className={`flex min-w-0 flex-col justify-between rounded-2xl border border-[#4f5b58] bg-[#2e383c] p-4 sm:p-5 transition-colors ${
                  isCompleted ? 'opacity-75' : accent.borderHover
                }`}
              >
                <div className="space-y-3.5">
                  {/* Top Row: Code + Category + Countdown */}
                  <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
                    <div className="flex min-w-0 flex-wrap items-center gap-1.5">
                      <span
                        className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-xs font-bold tracking-wide ${accent.badge}`}
                      >
                        {subject.code}
                      </span>
                      <span className="rounded-md border border-[#495156] bg-[#272e33] px-2 py-0.5 font-mono text-[11px] text-[#9da9a0]">
                        {CATEGORY_LABEL[subject.category]}
                      </span>
                      {subject.exam.examFormat && (
                        <span className="inline-flex max-w-full items-center gap-1 rounded-md border border-[#d699b6]/45 bg-[#d699b6]/15 px-2 py-0.5 font-mono text-[10px] sm:text-[11px] font-semibold text-[#d699b6] break-words [overflow-wrap:anywhere]">
                          <ListChecks className="h-3 w-3 shrink-0" aria-hidden="true" />
                          <span>{subject.exam.examFormat}</span>
                        </span>
                      )}
                      {subject.hasTheoryUploaded ? (
                        <span className="rounded-md border border-[#a7c080]/45 bg-[#a7c080]/15 px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#a7c080]">
                          Học liệu gốc
                        </span>
                      ) : (
                        <span className="rounded-md border border-[#dbbc7f]/40 bg-[#dbbc7f]/10 px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#dbbc7f]">
                          Mẫu
                        </span>
                      )}
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-xs font-semibold ${countdownBadgeClass}`}
                    >
                      <Timer className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{countdown.label}</span>
                    </span>
                  </div>

                  {/* Subject Title */}
                  <div>
                    <h3 className="text-base sm:text-lg font-semibold leading-snug text-[#e5dcc5]">
                      {subject.name}
                    </h3>
                  </div>

                  {/* Exam Metadata */}
                  <div className="space-y-2 rounded-xl border border-[#495156]/80 bg-[#272e33]/90 p-3 text-xs sm:text-sm">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[#d3c6aa]">
                      <span className="inline-flex items-center gap-1.5 font-mono">
                        <Calendar
                          className="h-3.5 w-3.5 shrink-0 text-[#83c092]"
                          aria-hidden="true"
                        />
                        <span>{formatExamDateVi(subject.exam.date)}</span>
                      </span>

                      <span
                        className="inline-flex items-center gap-1.5 font-mono"
                        title={subject.exam.note}
                      >
                        <Clock
                          className="h-3.5 w-3.5 shrink-0 text-[#dbbc7f]"
                          aria-hidden="true"
                        />
                        <span>{formatExamTimeRange(subject.exam)}</span>
                        {hasEstimatedTime && (
                          <span
                            className="rounded border border-[#dbbc7f]/40 bg-[#dbbc7f]/10 px-1 py-0.2 text-[10px] text-[#dbbc7f]"
                            title={
                              subject.exam.note ??
                              'Lịch gốc chỉ hiển thị giờ bắt đầu, ước tính khối 60 phút'
                            }
                          >
                            Ước tính
                          </span>
                        )}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#9da9a0]">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin
                          className="h-3.5 w-3.5 shrink-0 text-[#7fbbb3]"
                          aria-hidden="true"
                        />
                        <span>{subject.exam.campus}</span>
                      </span>
                      <span className="font-mono text-[#859289]">·</span>
                      <span className="font-mono text-[#d3c6aa]">
                        Lớp {subject.exam.classCode}
                      </span>
                      <span className="font-mono text-[#859289]">·</span>
                      <span
                        className={
                          subject.exam.room
                            ? 'font-mono text-[#a7c080]'
                            : 'font-mono text-[#859289]'
                        }
                      >
                        {subject.exam.room
                          ? `Phòng: ${subject.exam.room}`
                          : 'Phòng thi: Chưa cập nhật'}
                      </span>
                    </div>

                    {hasEstimatedTime && subject.exam.note && (
                      <p className="border-t border-[#495156]/60 pt-1.5 text-[11px] leading-relaxed text-[#859289]">
                        {subject.exam.note}
                      </p>
                    )}
                  </div>
                </div>

                {/* Progress + Open Button */}
                <div className="mt-4 space-y-3 border-t border-[#495156]/60 pt-3.5">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="text-[#9da9a0]">
                        Tiến độ vững ({progress.masteredTopics}/
                        {progress.totalTopics} chủ đề)
                      </span>
                      <span className="font-semibold text-[#a7c080]">
                        {progress.percentMastered}%
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[#1e2326]">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${accent.bar}`}
                        style={{ width: `${progress.percentMastered}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={!recommendedTopicId}
                      onClick={() => {
                        if (recommendedTopicId) {
                          onSelectTopic(recommendedTopicId);
                        }
                      }}
                      className="flex min-h-[44px] min-w-0 flex-1 items-center justify-between gap-2 rounded-xl border border-[#4f5b58] bg-[#272e33] px-4 py-2.5 text-sm font-semibold text-[#e5dcc5] transition-colors hover:border-[#83c092]/70 hover:bg-[#374145] hover:text-[#a7c080] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <span className="truncate">Mở ôn tập môn {subject.shortName}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>

                    {(mockExamCountBySubject[subject.code] ?? 0) > 0 && (
                      <button
                        type="button"
                        onClick={() => onGoExams(subject.code)}
                        className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl border border-[#83c092]/50 bg-[#83c092]/15 px-3.5 py-2.5 font-mono text-xs font-semibold text-[#83c092] transition-colors hover:bg-[#83c092]/25"
                      >
                        <FileCheck2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Đề thi thử ({mockExamCountBySubject[subject.code]})</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
