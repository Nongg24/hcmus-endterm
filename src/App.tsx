import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CalendarRange,
  Database,
  FileCheck2,
  LayoutDashboard,
  Maximize2,
  Menu,
  Minimize2,
  Search,
} from 'lucide-react';
import {
  SUBJECTS,
  buildSearchIndex,
  getSubjectByCode,
  getTopicById,
  type SearchItem,
  type TopicTabKey,
} from './data';
import {
  MOCK_EXAMS,
  getMockExamById,
  getMockExamCountBySubject,
} from './data/mockExams';
import { getExamPrepGuide, hasExamPrepGuide } from './data/examPrep';
import {
  ROADMAP_EXCLUDED_POLITICS_CODES,
  ROADMAP_PHASES,
  ROADMAP_STUDY_SUBJECT_CODES,
  STUDY_ROADMAP_DAYS,
  getAllRoadmapTaskIds,
  getTodayIsoVn,
} from './data/studyRoadmap';
import type { MockExamAttempt, RoadmapLink } from './types/exam';
import { useStudyStore } from './hooks/useStudyStore';
import { sortSubjectsByExam } from './utils/countdown';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { TopicView, type TopicTabId } from './components/TopicView';
import { MockExamHub } from './components/MockExamHub';
import { MockExamRunner } from './components/MockExamRunner';
import { StudyRoadmapView } from './components/StudyRoadmapView';
import { SearchModal } from './components/SearchModal';
import { BackupModal } from './components/BackupModal';

type AppRoute =
  | { view: 'dashboard' }
  | { view: 'roadmap' }
  | { view: 'topic'; topicId: string }
  | { view: 'exams'; subjectCode: string | null }
  | {
      view: 'exam';
      examId: string;
      attemptId: string | null;
      startInPrep?: boolean;
    };

function parseRouteFromHash(): AppRoute {
  const hash = window.location.hash || '';

  if (/^#roadmap(?:$|\?)/.test(hash)) {
    return { view: 'roadmap' };
  }

  const topicMatch = /^#topic\/([^?]+)/.exec(hash);
  if (topicMatch) {
    const decoded = decodeURIComponent(topicMatch[1]);
    if (getTopicById(decoded)) {
      return { view: 'topic', topicId: decoded };
    }
  }

  const examMatch = /^#exam\/([^?]+)(?:\?(.*))?$/.exec(hash);
  if (examMatch) {
    const examId = decodeURIComponent(examMatch[1]);
    if (getMockExamById(examId)) {
      const params = new URLSearchParams(examMatch[2] ?? '');
      const attemptId = params.get('attempt');
      const startInPrep = !attemptId && params.get('prep') === '1';
      return {
        view: 'exam',
        examId,
        attemptId: attemptId || null,
        startInPrep,
      };
    }
  }

  const examsMatch = /^#exams(?:\?(.*))?$/.exec(hash);
  if (examsMatch) {
    const params = new URLSearchParams(examsMatch[1] ?? '');
    const subjectParam = params.get('subject');
    const validSubject =
      subjectParam && getSubjectByCode(subjectParam)
        ? getSubjectByCode(subjectParam)!.code
        : null;
    return { view: 'exams', subjectCode: validSubject };
  }

  return { view: 'dashboard' };
}

function mapSearchTabToTopicTab(tab?: TopicTabKey): TopicTabId {
  if (tab === 'intuition') return 'intuition';
  if (tab === 'examples') return 'examples';
  if (tab === 'checklist') return 'review';
  return 'theory';
}

export const App: React.FC = () => {
  const {
    store,
    storageError,
    setTopicMastery,
    toggleChecklistItem,
    toggleBookmark,
    setTopicNote,
    toggleKnownFlashcard,
    recordMockExamAttempt,
    updateMockExamAttempt,
    deleteMockExamAttempt,
    toggleRoadmapTask,
    setRoadmapTasks,
    importJson,
    exportJson,
    resetAll,
    getSubjectProgress,
  } = useStudyStore();

  const [route, setRoute] = useState<AppRoute>(() => parseRouteFromHash());
  const [topicInitialTab, setTopicInitialTab] = useState<TopicTabId>('theory');
  const [highlightExampleId, setHighlightExampleId] = useState<string | null>(
    null
  );
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isBackupOpen, setIsBackupOpen] = useState(false);

  const sortedSubjects = useMemo(() => sortSubjectsByExam(SUBJECTS), []);
  const searchIndex = useMemo(
    () => buildSearchIndex(sortedSubjects),
    [sortedSubjects]
  );
  const mockExamCountBySubject = useMemo(() => getMockExamCountBySubject(), []);
  const allRoadmapTaskIds = useMemo(() => getAllRoadmapTaskIds(), []);
  const todayIsoVn = useMemo(() => getTodayIsoVn(), []);
  const roadmapProgress = useMemo(() => {
    const completed = allRoadmapTaskIds.filter((id) =>
      Boolean(store.roadmapChecks[id])
    ).length;
    return {
      completed,
      total: allRoadmapTaskIds.length,
    };
  }, [allRoadmapTaskIds, store.roadmapChecks]);

  // Sync with browser hash navigation (refresh & back/forward)
  useEffect(() => {
    const handleHashChange = () => {
      const parsed = parseRouteFromHash();
      setRoute(parsed);
      if (parsed.view !== 'topic') {
        setHighlightExampleId(null);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Global Ctrl+K / Cmd+K shortcut for search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navigateToDashboard = useCallback(() => {
    setRoute({ view: 'dashboard' });
    setHighlightExampleId(null);
    setTopicInitialTab('theory');
    if (window.location.hash !== '#dashboard') {
      window.location.hash = '#dashboard';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToRoadmap = useCallback(() => {
    setRoute({ view: 'roadmap' });
    setHighlightExampleId(null);
    if (window.location.hash !== '#roadmap') {
      window.location.hash = '#roadmap';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToTopic = useCallback(
    (
      topicId: string,
      opts?: { tab?: TopicTabId; exampleId?: string | null }
    ) => {
      if (!getTopicById(topicId)) return;
      setRoute({ view: 'topic', topicId });
      setTopicInitialTab(opts?.tab ?? 'theory');
      setHighlightExampleId(opts?.exampleId ?? null);
      const targetHash = `#topic/${encodeURIComponent(topicId)}`;
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }
      if (!opts?.exampleId) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    []
  );

  const navigateToExams = useCallback((subjectCode?: string) => {
    const normalized =
      subjectCode && getSubjectByCode(subjectCode)
        ? getSubjectByCode(subjectCode)!.code
        : null;
    setRoute({ view: 'exams', subjectCode: normalized });
    setHighlightExampleId(null);
    const targetHash = normalized
      ? `#exams?subject=${encodeURIComponent(normalized)}`
      : '#exams';
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToExam = useCallback(
    (
      examId: string,
      attemptId: string | null = null,
      opts?: { prep?: boolean }
    ) => {
      if (!getMockExamById(examId)) return;
      const startInPrep = !attemptId && Boolean(opts?.prep);
      setRoute({ view: 'exam', examId, attemptId, startInPrep });
      setHighlightExampleId(null);
      const targetHash = attemptId
        ? `#exam/${encodeURIComponent(examId)}?attempt=${encodeURIComponent(attemptId)}`
        : startInPrep
        ? `#exam/${encodeURIComponent(examId)}?prep=1`
        : `#exam/${encodeURIComponent(examId)}`;
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const handleRecordMockAttempt = useCallback(
    (attempt: MockExamAttempt) => {
      recordMockExamAttempt(attempt);
      setRoute({
        view: 'exam',
        examId: attempt.examId,
        attemptId: attempt.id,
        startInPrep: false,
      });
      const reviewHash = `#exam/${encodeURIComponent(attempt.examId)}?attempt=${encodeURIComponent(attempt.id)}`;
      window.history.replaceState(null, '', reviewHash);
    },
    [recordMockExamAttempt]
  );

  const handleStartFreshMockAttempt = useCallback((examId: string) => {
    setRoute({ view: 'exam', examId, attemptId: null, startInPrep: false });
    const freshHash = `#exam/${encodeURIComponent(examId)}`;
    window.history.replaceState(null, '', freshHash);
  }, []);

  const handleExitPrepMode = useCallback((examId: string) => {
    setRoute({ view: 'exam', examId, attemptId: null, startInPrep: false });
    const takingHash = `#exam/${encodeURIComponent(examId)}`;
    window.history.replaceState(null, '', takingHash);
  }, []);

  const handleSelectSearchItem = useCallback(
    (item: SearchItem) => {
      if (item.kind === 'mock_exam' && item.examId) {
        navigateToExam(item.examId);
        return;
      }
      const targetTab = mapSearchTabToTopicTab(item.tab);
      const exampleId =
        item.kind === 'example' ? item.id.replace(/^example:/, '') : null;
      navigateToTopic(item.topicId, { tab: targetTab, exampleId });
    },
    [navigateToExam, navigateToTopic]
  );

  const handleOpenRoadmapLink = useCallback(
    (link: RoadmapLink) => {
      if (link.kind === 'topic') {
        navigateToTopic(link.targetId);
      } else if (link.kind === 'exam') {
        navigateToExam(link.targetId);
      } else if (link.kind === 'exams_filter') {
        navigateToExams(link.targetId);
      }
    },
    [navigateToTopic, navigateToExam, navigateToExams]
  );

  const activeTopicId = route.view === 'topic' ? route.topicId : null;
  const isExamsView = route.view === 'exams' || route.view === 'exam';
  const isRoadmapView = route.view === 'roadmap';

  const activeBundle = useMemo(
    () => (activeTopicId ? getTopicById(activeTopicId) ?? null : null),
    [activeTopicId]
  );

  const activeMockExamBundle = useMemo(() => {
    if (route.view !== 'exam') return null;
    const exam = getMockExamById(route.examId);
    if (!exam) return null;
    const subject = getSubjectByCode(exam.subjectCode);
    if (!subject) return null;
    const initialAttempt = route.attemptId
      ? store.mockExamAttempts.find((a) => a.id === route.attemptId) ?? null
      : null;
    const prepGuide = getExamPrepGuide(exam.id);
    return {
      exam,
      subject,
      initialAttempt,
      prepGuide,
      startInPrep: Boolean(route.startInPrep),
    };
  }, [route, store.mockExamAttempts]);

  // Flat topic order for Prev / Next navigation
  const flatTopics = useMemo(() => {
    const list: { topicId: string; title: string; subjectCode: string }[] = [];
    for (const subject of sortedSubjects) {
      for (const chapter of subject.chapters) {
        for (const topic of chapter.topics) {
          list.push({
            topicId: topic.id,
            title: topic.title,
            subjectCode: subject.code,
          });
        }
      }
    }
    return list;
  }, [sortedSubjects]);

  const { prevTopic, nextTopic } = useMemo(() => {
    if (!activeTopicId) return { prevTopic: null, nextTopic: null };
    const idx = flatTopics.findIndex((t) => t.topicId === activeTopicId);
    if (idx === -1) return { prevTopic: null, nextTopic: null };
    return {
      prevTopic: idx > 0 ? flatTopics[idx - 1] : null,
      nextTopic: idx < flatTopics.length - 1 ? flatTopics[idx + 1] : null,
    };
  }, [flatTopics, activeTopicId]);

  const backupStats = useMemo(() => {
    const totalTopics = flatTopics.length;
    const masteredTopics = flatTopics.filter(
      (t) => store.mastery[t.topicId] === 'mastered'
    ).length;
    return {
      masteredTopics,
      totalTopics,
      bookmarksCount: store.bookmarks.length,
      notesCount: Object.keys(store.notes).length,
      roadmapCompleted: roadmapProgress.completed,
      roadmapTotal: roadmapProgress.total,
    };
  }, [
    flatTopics,
    store.mastery,
    store.bookmarks.length,
    store.notes,
    roadmapProgress.completed,
    roadmapProgress.total,
  ]);

  return (
    <div className="flex min-h-[100dvh] w-full max-w-[100vw] flex-col overflow-x-clip bg-[#272e33] text-[#d3c6aa]">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 flex h-14 w-full shrink-0 items-center justify-between gap-1.5 sm:gap-2 border-b border-[#495156] bg-[#1e2326]/95 px-2 sm:px-4 backdrop-blur-sm">
        {/* Left: Mobile Drawer Toggle + Brand/Home */}
        <div className="flex min-w-0 items-center gap-1 sm:gap-2">
          {!focusMode && (
            <button
              type="button"
              onClick={() => setIsMobileDrawerOpen(true)}
              aria-label="Mở mục lục 8 môn học"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#495156] bg-[#272e33] text-[#d3c6aa] transition-colors hover:border-[#83c092] hover:bg-[#374145] lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          )}

          <button
            type="button"
            onClick={navigateToDashboard}
            aria-label="HCMUS EndTerm — Về trang tổng quan"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center sm:justify-start gap-1.5 sm:gap-2 rounded-lg px-1.5 sm:px-2 py-1.5 text-left transition-colors hover:bg-[#272e33]"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#a7c080]/50 bg-[#a7c080]/15 text-[#a7c080]">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="hidden min-[420px]:block min-w-0">
              <div className="truncate font-mono text-xs sm:text-sm font-bold tracking-tight text-[#e5dcc5]">
                <span className="sm:hidden">HCMUS</span>
                <span className="hidden sm:inline">HCMUS · EndTerm</span>
              </div>
              <div className="hidden sm:block truncate font-mono text-[10px] text-[#859289]">
                Study Hub
              </div>
            </div>
          </button>

          {route.view !== 'dashboard' && (
            <button
              type="button"
              onClick={navigateToDashboard}
              title="Về trang tổng quan"
              className="hidden md:inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#495156] bg-[#272e33] px-2.5 py-1.5 font-mono text-xs text-[#9da9a0] transition-colors hover:border-[#83c092]/60 hover:text-[#e5dcc5]"
            >
              <LayoutDashboard className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Tổng quan</span>
            </button>
          )}
        </div>

        {/* Right: Roadmap + Mock Exams + Search + Focus Mode + Backup */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          {/* Study Roadmap Button */}
          <button
            type="button"
            onClick={navigateToRoadmap}
            aria-label="Lộ trình ôn thi"
            title={`Lộ trình ôn thi (${roadmapProgress.completed}/${roadmapProgress.total})`}
            className={`inline-flex h-11 min-w-[44px] items-center justify-center gap-1.5 rounded-lg border px-2 sm:px-3 font-mono text-xs font-medium transition-colors ${
              isRoadmapView
                ? 'border-[#dbbc7f]/65 bg-[#dbbc7f]/20 text-[#dbbc7f]'
                : 'border-[#495156] bg-[#272e33] text-[#d3c6aa] hover:border-[#dbbc7f]/60 hover:bg-[#374145]'
            }`}
          >
            <CalendarRange
              className="h-4 w-4 shrink-0 text-[#dbbc7f]"
              aria-hidden="true"
            />
            <span className="hidden lg:inline">Lộ trình</span>
          </button>

          {/* Mock Exams Hub Button */}
          <button
            type="button"
            onClick={() => navigateToExams()}
            aria-label="Kho đề thi mẫu"
            title={`Kho đề thi mẫu (${MOCK_EXAMS.length})`}
            className={`inline-flex h-11 min-w-[44px] items-center justify-center gap-1.5 rounded-lg border px-2 sm:px-3 font-mono text-xs font-medium transition-colors ${
              isExamsView
                ? 'border-[#83c092]/65 bg-[#83c092]/20 text-[#83c092]'
                : 'border-[#495156] bg-[#272e33] text-[#d3c6aa] hover:border-[#83c092]/60 hover:bg-[#374145]'
            }`}
          >
            <FileCheck2
              className="h-4 w-4 shrink-0 text-[#83c092]"
              aria-hidden="true"
            />
            <span className="hidden lg:inline">Đề thi mẫu</span>
          </button>

          {/* Clickable Search Button (Icon ALWAYS visible on Mobile!) */}
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            aria-label="Tìm kiếm nhanh (Ctrl+K)"
            className="inline-flex h-11 min-w-[44px] items-center justify-center gap-2 rounded-lg border border-[#495156] bg-[#272e33] px-2 sm:px-3 text-sm text-[#d3c6aa] transition-colors hover:border-[#83c092]/70 hover:bg-[#374145]"
          >
            <Search
              className="h-4 w-4 shrink-0 text-[#83c092]"
              aria-hidden="true"
            />
            <span className="hidden sm:inline text-xs sm:text-sm text-[#9da9a0]">
              Tìm kiếm...
            </span>
            <kbd className="hidden lg:inline-flex items-center rounded border border-[#495156] bg-[#1e2326] px-1.5 py-0.5 font-mono text-[10px] text-[#859289]">
              Ctrl K
            </kbd>
          </button>

          {/* Focus Mode Toggle */}
          <button
            type="button"
            onClick={() => setFocusMode((prev) => !prev)}
            aria-pressed={focusMode}
            aria-label={focusMode ? 'Thoát chế độ tập trung' : 'Bật chế độ tập trung'}
            title={focusMode ? 'Thoát chế độ tập trung' : 'Chế độ tập trung (ẩn thanh bên)'}
            className={`inline-flex h-11 min-w-[44px] items-center justify-center gap-1.5 rounded-lg border px-2 sm:px-3 text-xs font-mono font-medium transition-colors ${
              focusMode
                ? 'border-[#a7c080]/60 bg-[#a7c080]/20 text-[#a7c080]'
                : 'border-[#495156] bg-[#272e33] text-[#9da9a0] hover:border-[#83c092]/60 hover:bg-[#374145] hover:text-[#d3c6aa]'
            }`}
          >
            {focusMode ? (
              <Minimize2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <Maximize2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">
              {focusMode ? 'Thoát Focus' : 'Focus'}
            </span>
          </button>

          {/* Backup Modal Trigger */}
          <button
            type="button"
            onClick={() => setIsBackupOpen(true)}
            aria-label="Sao lưu và khôi phục tiến độ JSON"
            title="Sao lưu / Khôi phục JSON"
            className="inline-flex h-11 min-w-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#495156] bg-[#272e33] px-2 sm:px-3 text-xs font-mono font-medium text-[#9da9a0] transition-colors hover:border-[#7fbbb3]/60 hover:bg-[#374145] hover:text-[#d3c6aa]"
          >
            <Database className="h-4 w-4 shrink-0 text-[#7fbbb3]" aria-hidden="true" />
            <span className="hidden lg:inline">Sao lưu</span>
          </button>
        </div>
      </header>

      {/* Optional Storage Error Notice */}
      {storageError && (
        <div
          role="alert"
          className="flex items-center justify-center gap-2 border-b border-[#e67e80]/40 bg-[#e67e80]/15 px-4 py-2 text-xs sm:text-sm text-[#e67e80]"
        >
          <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{storageError}</span>
        </div>
      )}

      {/* Workspace Body: Sidebar + Main */}
      <div className="flex min-w-0 flex-1">
        {!focusMode && (
          <Sidebar
            subjects={sortedSubjects}
            activeTopicId={activeTopicId}
            isExamsActive={isExamsView}
            isRoadmapActive={isRoadmapView}
            mockExamCount={MOCK_EXAMS.length}
            roadmapProgress={roadmapProgress}
            mastery={store.mastery}
            onSelectTopic={(tid) => navigateToTopic(tid)}
            onGoDashboard={navigateToDashboard}
            onGoRoadmap={navigateToRoadmap}
            onGoExams={() => navigateToExams()}
            isOpenMobile={isMobileDrawerOpen}
            onCloseMobile={() => setIsMobileDrawerOpen(false)}
            isCollapsedDesktop={isSidebarCollapsed}
            onToggleCollapseDesktop={() =>
              setIsSidebarCollapsed((prev) => !prev)
            }
          />
        )}

        <main className="min-w-0 flex-1 overflow-x-clip">
          {activeMockExamBundle ? (
            <MockExamRunner
              exam={activeMockExamBundle.exam}
              subject={activeMockExamBundle.subject}
              initialAttempt={activeMockExamBundle.initialAttempt}
              prepGuide={activeMockExamBundle.prepGuide}
              initialPrepMode={activeMockExamBundle.startInPrep}
              onExitPrepMode={() =>
                handleExitPrepMode(activeMockExamBundle.exam.id)
              }
              onRecordAttempt={handleRecordMockAttempt}
              onUpdateAttempt={updateMockExamAttempt}
              onStartFreshAttempt={() =>
                handleStartFreshMockAttempt(activeMockExamBundle.exam.id)
              }
              onBackToHub={() => navigateToExams()}
              onSelectTopic={(tid) => navigateToTopic(tid)}
            />
          ) : route.view === 'roadmap' ? (
            <StudyRoadmapView
              subjects={sortedSubjects}
              phases={ROADMAP_PHASES}
              days={STUDY_ROADMAP_DAYS}
              studySubjectCodes={ROADMAP_STUDY_SUBJECT_CODES}
              excludedPoliticsCodes={ROADMAP_EXCLUDED_POLITICS_CODES}
              roadmapChecks={store.roadmapChecks}
              todayIso={todayIsoVn}
              onToggleTask={toggleRoadmapTask}
              onSetTasks={setRoadmapTasks}
              onOpenLink={handleOpenRoadmapLink}
              onGoDashboard={navigateToDashboard}
            />
          ) : route.view === 'exams' ? (
            <MockExamHub
              subjects={sortedSubjects}
              exams={MOCK_EXAMS}
              attempts={store.mockExamAttempts}
              initialSubjectFilter={route.subjectCode}
              hasExamPrepGuide={hasExamPrepGuide}
              onOpenExamPrep={(examId) =>
                navigateToExam(examId, null, { prep: true })
              }
              onStartExam={(examId) => navigateToExam(examId)}
              onReviewAttempt={(examId, attemptId) =>
                navigateToExam(examId, attemptId)
              }
              onDeleteAttempt={deleteMockExamAttempt}
              onGoDashboard={navigateToDashboard}
            />
          ) : activeBundle ? (
            <TopicView
              subject={activeBundle.subject}
              chapter={activeBundle.chapter}
              topic={activeBundle.topic}
              store={store}
              onSetMastery={setTopicMastery}
              onToggleChecklist={toggleChecklistItem}
              onToggleBookmark={toggleBookmark}
              onSetNote={setTopicNote}
              onToggleKnownFlashcard={toggleKnownFlashcard}
              onGoDashboard={navigateToDashboard}
              onSelectTopic={(tid) => navigateToTopic(tid)}
              prevTopic={prevTopic}
              nextTopic={nextTopic}
              focusMode={focusMode}
              onToggleFocusMode={() => setFocusMode((prev) => !prev)}
              initialTab={topicInitialTab}
              highlightExampleId={highlightExampleId}
            />
          ) : (
            <Dashboard
              subjects={SUBJECTS}
              store={store}
              getSubjectProgress={getSubjectProgress}
              mockExamCountBySubject={mockExamCountBySubject}
              totalMockExams={MOCK_EXAMS.length}
              roadmapProgress={roadmapProgress}
              onSelectTopic={(tid, opts) => navigateToTopic(tid, opts)}
              onGoRoadmap={navigateToRoadmap}
              onGoExams={(code) => navigateToExams(code)}
              onOpenBackup={() => setIsBackupOpen(true)}
              onOpenSearch={() => setIsSearchOpen(true)}
            />
          )}
        </main>
      </div>

      {/* Modals */}
      <SearchModal
        isOpen={isSearchOpen}
        items={searchIndex}
        onClose={() => setIsSearchOpen(false)}
        onSelectItem={handleSelectSearchItem}
      />

      <BackupModal
        isOpen={isBackupOpen}
        onClose={() => setIsBackupOpen(false)}
        onExportJson={exportJson}
        onImportJson={importJson}
        onResetAll={resetAll}
        stats={backupStats}
      />
    </div>
  );
};

export default App;
