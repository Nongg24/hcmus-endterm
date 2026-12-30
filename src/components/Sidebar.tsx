import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  CalendarRange,
  ChevronDown,
  ChevronRight,
  FileCheck2,
  LayoutDashboard,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from 'lucide-react';
import type { EverforestAccent, MasteryStatus, Subject } from '../types/exam';

interface SidebarProps {
  subjects: Subject[];
  activeTopicId: string | null;
  isExamsActive: boolean;
  isRoadmapActive: boolean;
  mockExamCount: number;
  roadmapProgress: { completed: number; total: number };
  mastery: Record<string, MasteryStatus>;
  onSelectTopic: (topicId: string) => void;
  onGoDashboard: () => void;
  onGoRoadmap: () => void;
  onGoExams: () => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
  isCollapsedDesktop: boolean;
  onToggleCollapseDesktop: () => void;
}

const ACCENT_BADGE_MAP: Record<EverforestAccent, string> = {
  aqua: 'border-[#83c092]/45 bg-[#83c092]/15 text-[#83c092]',
  green: 'border-[#a7c080]/45 bg-[#a7c080]/15 text-[#a7c080]',
  yellow: 'border-[#dbbc7f]/45 bg-[#dbbc7f]/15 text-[#dbbc7f]',
  orange: 'border-[#e69875]/45 bg-[#e69875]/15 text-[#e69875]',
  purple: 'border-[#d699b6]/45 bg-[#d699b6]/15 text-[#d699b6]',
  blue: 'border-[#7fbbb3]/45 bg-[#7fbbb3]/15 text-[#7fbbb3]',
  red: 'border-[#e67e80]/45 bg-[#e67e80]/15 text-[#e67e80]',
};

const ACCENT_DOT_MAP: Record<EverforestAccent, string> = {
  aqua: 'bg-[#83c092]',
  green: 'bg-[#a7c080]',
  yellow: 'bg-[#dbbc7f]',
  orange: 'bg-[#e69875]',
  purple: 'bg-[#d699b6]',
  blue: 'bg-[#7fbbb3]',
  red: 'bg-[#e67e80]',
};

const MASTERY_DOT_MAP: Record<MasteryStatus, { dot: string; label: string }> = {
  not_started: { dot: 'bg-[#859289]', label: 'Chưa học' },
  reviewing: { dot: 'bg-[#dbbc7f]', label: 'Đang ôn' },
  mastered: { dot: 'bg-[#a7c080]', label: 'Vững' },
};

export const Sidebar: React.FC<SidebarProps> = ({
  subjects,
  activeTopicId,
  isExamsActive,
  isRoadmapActive,
  mockExamCount,
  roadmapProgress,
  mastery,
  onSelectTopic,
  onGoDashboard,
  onGoRoadmap,
  onGoExams,
  isOpenMobile,
  onCloseMobile,
  isCollapsedDesktop,
  onToggleCollapseDesktop,
}) => {
  const activeSubjectCode = useMemo(() => {
    if (!activeTopicId) return null;
    for (const s of subjects) {
      for (const ch of s.chapters) {
        if (ch.topics.some((t) => t.id === activeTopicId)) {
          return s.code;
        }
      }
    }
    return null;
  }, [subjects, activeTopicId]);

  const [expandedSubjects, setExpandedSubjects] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    if (subjects.length > 0) {
      initial[subjects[0].code] = true;
    }
    return initial;
  });

  // Auto-expand subject containing activeTopicId
  useEffect(() => {
    if (activeSubjectCode) {
      setExpandedSubjects((prev) =>
        prev[activeSubjectCode] ? prev : { ...prev, [activeSubjectCode]: true }
      );
    }
  }, [activeSubjectCode]);

  // Close mobile drawer on Escape
  useEffect(() => {
    if (!isOpenMobile) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseMobile();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpenMobile, onCloseMobile]);

  const toggleSubject = (code: string) => {
    setExpandedSubjects((prev) => ({ ...prev, [code]: !prev[code] }));
  };

  const handleSelectTopicAndClose = (topicId: string) => {
    onSelectTopic(topicId);
    onCloseMobile();
  };

  const handleGoDashboardAndClose = () => {
    onGoDashboard();
    onCloseMobile();
  };

  const handleGoRoadmapAndClose = () => {
    onGoRoadmap();
    onCloseMobile();
  };

  const handleGoExamsAndClose = () => {
    onGoExams();
    onCloseMobile();
  };

  const renderTreeContent = (isMobile: boolean) => (
    <div className="flex h-full min-h-0 flex-col bg-[#1e2326] text-[#d3c6aa]">
      {/* Sidebar Header */}
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[#495156] px-3.5 py-3">
        <div className="flex min-w-0 items-center gap-2">
          <BookOpen className="h-4 w-4 shrink-0 text-[#a7c080]" aria-hidden="true" />
          <span className="truncate font-mono text-xs font-semibold uppercase tracking-wider text-[#d3c6aa]">
            Mục lục 8 môn
          </span>
        </div>

        {isMobile ? (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Đóng thanh điều hướng"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#495156] bg-[#272e33] text-[#d3c6aa] transition-colors hover:border-[#83c092] hover:bg-[#374145]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onToggleCollapseDesktop}
            aria-label="Thu gọn thanh bên"
            title="Thu gọn thanh bên"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-transparent text-[#9da9a0] transition-colors hover:border-[#495156] hover:bg-[#2e383c] hover:text-[#d3c6aa]"
          >
            <PanelLeftClose className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Dashboard, Roadmap & Mock Exams Shortcuts */}
      <div className="shrink-0 space-y-1.5 border-b border-[#495156]/60 p-2.5">
        <button
          type="button"
          onClick={handleGoDashboardAndClose}
          className={`flex min-h-[44px] w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
            activeTopicId === null && !isExamsActive && !isRoadmapActive
              ? 'border border-[#a7c080]/40 bg-[#2e383c] text-[#a7c080]'
              : 'border border-transparent text-[#d3c6aa] hover:bg-[#272e33]'
          }`}
        >
          <LayoutDashboard className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="truncate">Tổng quan & Lịch thi</span>
        </button>

        <button
          type="button"
          onClick={handleGoRoadmapAndClose}
          className={`flex min-h-[44px] w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
            isRoadmapActive
              ? 'border border-[#dbbc7f]/50 bg-[#2e383c] text-[#dbbc7f]'
              : 'border border-transparent text-[#d3c6aa] hover:bg-[#272e33]'
          }`}
        >
          <span className="inline-flex min-w-0 items-center gap-2.5">
            <CalendarRange className="h-4 w-4 shrink-0 text-[#dbbc7f]" aria-hidden="true" />
            <span className="truncate">Lộ trình ôn thi</span>
          </span>
          <span className="shrink-0 rounded-full border border-[#dbbc7f]/40 bg-[#dbbc7f]/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#dbbc7f]">
            {roadmapProgress.completed}/{roadmapProgress.total}
          </span>
        </button>

        <button
          type="button"
          onClick={handleGoExamsAndClose}
          className={`flex min-h-[44px] w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
            isExamsActive
              ? 'border border-[#83c092]/50 bg-[#2e383c] text-[#83c092]'
              : 'border border-transparent text-[#d3c6aa] hover:bg-[#272e33]'
          }`}
        >
          <span className="inline-flex min-w-0 items-center gap-2.5">
            <FileCheck2 className="h-4 w-4 shrink-0 text-[#83c092]" aria-hidden="true" />
            <span className="truncate">Đề thi mẫu</span>
          </span>
          <span className="shrink-0 rounded-full border border-[#83c092]/40 bg-[#83c092]/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#83c092]">
            {mockExamCount}
          </span>
        </button>
      </div>

      {/* Legend */}
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[#495156]/50 px-3.5 py-2 font-mono text-[11px] text-[#859289]">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#859289]" />
          Chưa học
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#dbbc7f]" />
          Đang ôn
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#a7c080]" />
          Vững
        </span>
      </div>

      {/* Subject -> Chapter -> Topic Tree */}
      <nav
        aria-label="Danh sách môn học và chủ đề"
        className="flex-1 overflow-y-auto px-2 py-2.5 space-y-1.5"
      >
        {subjects.map((subject) => {
          const isExpanded = !!expandedSubjects[subject.code];
          const allTopics = subject.chapters.flatMap((c) => c.topics);
          const masteredCount = allTopics.filter(
            (t) => mastery[t.id] === 'mastered'
          ).length;
          const isCurrentSubject = activeSubjectCode === subject.code;

          return (
            <div
              key={subject.code}
              className={`rounded-xl border transition-colors ${
                isCurrentSubject
                  ? 'border-[#4f5b58] bg-[#272e33]/70'
                  : 'border-transparent bg-transparent'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleSubject(subject.code)}
                aria-expanded={isExpanded}
                className="flex min-h-[44px] w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left transition-colors hover:bg-[#2e383c]/80"
              >
                {isExpanded ? (
                  <ChevronDown
                    className="h-4 w-4 shrink-0 text-[#859289]"
                    aria-hidden="true"
                  />
                ) : (
                  <ChevronRight
                    className="h-4 w-4 shrink-0 text-[#859289]"
                    aria-hidden="true"
                  />
                )}

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`inline-flex items-center rounded border px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wide ${ACCENT_BADGE_MAP[subject.accentColor]}`}
                    >
                      {subject.code}
                    </span>
                    {!subject.hasTheoryUploaded && (
                      <span className="rounded border border-[#dbbc7f]/35 bg-[#dbbc7f]/10 px-1 py-0.5 font-mono text-[9px] uppercase text-[#dbbc7f]">
                        Mẫu
                      </span>
                    )}
                    <span className="ml-auto font-mono text-[11px] text-[#859289]">
                      {masteredCount}/{allTopics.length}
                    </span>
                  </div>
                  <p className="mt-1 truncate text-xs sm:text-[13px] font-medium text-[#d3c6aa]">
                    {subject.shortName}
                  </p>
                </div>
              </button>

              {isExpanded && (
                <div className="space-y-2 pb-2.5 pl-4 pr-2">
                  {subject.chapters.map((chapter) => (
                    <div key={chapter.id} className="space-y-1">
                      <div className="px-2 pt-1 font-mono text-[11px] font-medium text-[#859289]">
                        {chapter.number > 0
                          ? `Ch.${chapter.number}: ${chapter.title}`
                          : chapter.title}
                      </div>
                      <ul className="space-y-1 border-l border-[#495156]/70 pl-2">
                        {chapter.topics.map((topic) => {
                          const status: MasteryStatus =
                            mastery[topic.id] ?? 'not_started';
                          const statusMeta = MASTERY_DOT_MAP[status];
                          const isActive = activeTopicId === topic.id;

                          return (
                            <li key={topic.id}>
                              <button
                                type="button"
                                onClick={() => handleSelectTopicAndClose(topic.id)}
                                className={`group flex min-h-[44px] w-full items-start gap-2 rounded-lg px-2.5 py-2 text-left text-[13px] leading-snug transition-colors ${
                                  isActive
                                    ? 'border border-[#83c092]/45 bg-[#374145] font-medium text-[#e5dcc5]'
                                    : 'border border-transparent text-[#9da9a0] hover:bg-[#2e383c] hover:text-[#d3c6aa]'
                                }`}
                              >
                                <span
                                  className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${statusMeta.dot}`}
                                  title={statusMeta.label}
                                  aria-label={`Trạng thái: ${statusMeta.label}`}
                                />
                                <span className="min-w-0 flex-1 break-words">
                                  {topic.title}
                                </span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      {isCollapsedDesktop ? (
        <aside
          aria-label="Thanh bên thu gọn"
          className="hidden lg:flex w-14 shrink-0 flex-col items-center border-r border-[#495156] bg-[#1e2326] py-3 gap-2"
        >
          <button
            type="button"
            onClick={onToggleCollapseDesktop}
            aria-label="Mở rộng thanh bên"
            title="Mở rộng thanh bên"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#495156] bg-[#272e33] text-[#d3c6aa] transition-colors hover:border-[#83c092] hover:text-[#83c092]"
          >
            <PanelLeftOpen className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onGoDashboard}
            aria-label="Tổng quan"
            title="Tổng quan & Lịch thi"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors ${
              activeTopicId === null && !isExamsActive && !isRoadmapActive
                ? 'border-[#a7c080]/50 bg-[#2e383c] text-[#a7c080]'
                : 'border-transparent text-[#9da9a0] hover:bg-[#272e33] hover:text-[#d3c6aa]'
            }`}
          >
            <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onGoRoadmap}
            aria-label="Lộ trình ôn thi"
            title={`Lộ trình ôn thi (${roadmapProgress.completed}/${roadmapProgress.total})`}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors ${
              isRoadmapActive
                ? 'border-[#dbbc7f]/50 bg-[#2e383c] text-[#dbbc7f]'
                : 'border-transparent text-[#9da9a0] hover:bg-[#272e33] hover:text-[#dbbc7f]'
            }`}
          >
            <CalendarRange className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onGoExams}
            aria-label="Đề thi mẫu"
            title={`Đề thi mẫu (${mockExamCount})`}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors ${
              isExamsActive
                ? 'border-[#83c092]/50 bg-[#2e383c] text-[#83c092]'
                : 'border-transparent text-[#9da9a0] hover:bg-[#272e33] hover:text-[#83c092]'
            }`}
          >
            <FileCheck2 className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="my-1 h-px w-8 bg-[#495156]" />

          <div className="flex flex-1 flex-col items-center gap-1.5 overflow-y-auto">
            {subjects.map((subject) => {
              const firstTopic = subject.chapters[0]?.topics[0];
              const isCurrent = activeSubjectCode === subject.code;
              return (
                <button
                  key={subject.code}
                  type="button"
                  onClick={() => {
                    setExpandedSubjects((prev) => ({
                      ...prev,
                      [subject.code]: true,
                    }));
                    onToggleCollapseDesktop();
                    if (firstTopic) onSelectTopic(firstTopic.id);
                  }}
                  title={`${subject.code} — ${subject.shortName}`}
                  aria-label={`${subject.code} — ${subject.shortName}`}
                  className={`relative flex h-9 w-10 items-center justify-center rounded-lg border font-mono text-[10px] font-semibold transition-colors ${
                    isCurrent
                      ? 'border-[#83c092]/60 bg-[#374145] text-[#e5dcc5]'
                      : 'border-transparent bg-[#272e33]/60 text-[#9da9a0] hover:border-[#4f5b58] hover:text-[#d3c6aa]'
                  }`}
                >
                  <span
                    className={`absolute top-1 right-1 h-1.5 w-1.5 rounded-full ${ACCENT_DOT_MAP[subject.accentColor]}`}
                  />
                  {subject.code.slice(-3)}
                </button>
              );
            })}
          </div>
        </aside>
      ) : (
        <aside
          aria-label="Thanh điều hướng môn học"
          className="hidden lg:block w-72 xl:w-80 shrink-0 border-r border-[#495156] bg-[#1e2326]"
        >
          <div className="sticky top-14 h-[calc(100dvh-3.5rem)]">
            {renderTreeContent(false)}
          </div>
        </aside>
      )}

      {/* Mobile Slide-Over Drawer */}
      {isOpenMobile && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mục lục môn học"
        >
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-[2px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 h-[100dvh] w-[min(86vw,340px)] max-w-full border-r border-[#4f5b58] bg-[#1e2326] shadow-2xl">
            {renderTreeContent(true)}
          </div>
        </div>
      )}
    </>
  );
};

export default Sidebar;
