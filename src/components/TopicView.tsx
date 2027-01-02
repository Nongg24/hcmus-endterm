import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertOctagon,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  Brain,
  CheckCircle2,
  CheckSquare,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Circle,
  Clock,
  Eye,
  EyeOff,
  FileText,
  FlaskConical,
  Layers,
  ListChecks,
  Maximize2,
  Minimize2,
  RotateCcw,
  Shuffle,
  Square,
  XCircle,
} from 'lucide-react';
import type {
  Chapter,
  EverforestAccent,
  Flashcard,
  MasteryStatus,
  StudyProgressStore,
  Subject,
  Topic,
  WorkedExample,
} from '../types/exam';
import { ContentRenderer } from './ContentRenderer';
import { MathText } from './MathText';
import { CodeBlock } from './CodeBlock';
import { FigureBlock } from './FigureBlock';
import { getChecklistKey } from '../hooks/useStudyStore';

export type TopicTabId = 'theory' | 'intuition' | 'examples' | 'review';

interface TopicNavItem {
  topicId: string;
  title: string;
  subjectCode: string;
}

interface TopicViewProps {
  subject: Subject;
  chapter: Chapter;
  topic: Topic;
  store: StudyProgressStore;
  onSetMastery: (topicId: string, status: MasteryStatus) => void;
  onToggleChecklist: (topicId: string, itemIndex: number) => void;
  onToggleBookmark: (exampleId: string) => void;
  onSetNote: (topicId: string, text: string) => void;
  onToggleKnownFlashcard: (cardId: string) => void;
  onGoDashboard: () => void;
  onSelectTopic: (topicId: string) => void;
  prevTopic?: TopicNavItem | null;
  nextTopic?: TopicNavItem | null;
  focusMode: boolean;
  onToggleFocusMode: () => void;
  initialTab?: TopicTabId;
  highlightExampleId?: string | null;
}

const ACCENT_PILL: Record<EverforestAccent, string> = {
  aqua: 'border-[#83c092]/45 bg-[#83c092]/15 text-[#83c092]',
  green: 'border-[#a7c080]/45 bg-[#a7c080]/15 text-[#a7c080]',
  yellow: 'border-[#dbbc7f]/45 bg-[#dbbc7f]/15 text-[#dbbc7f]',
  orange: 'border-[#e69875]/45 bg-[#e69875]/15 text-[#e69875]',
  purple: 'border-[#d699b6]/45 bg-[#d699b6]/15 text-[#d699b6]',
  blue: 'border-[#7fbbb3]/45 bg-[#7fbbb3]/15 text-[#7fbbb3]',
  red: 'border-[#e67e80]/45 bg-[#e67e80]/15 text-[#e67e80]',
};

const MASTERY_OPTIONS: {
  value: MasteryStatus;
  label: string;
  shortLabel: string;
  activeClass: string;
  Icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    value: 'not_started',
    label: 'Chưa học',
    shortLabel: 'Chưa học',
    activeClass: 'border-[#859289] bg-[#374145] text-[#d3c6aa]',
    Icon: Circle,
  },
  {
    value: 'reviewing',
    label: 'Đang ôn',
    shortLabel: 'Đang ôn',
    activeClass: 'border-[#dbbc7f]/70 bg-[#dbbc7f]/20 text-[#dbbc7f]',
    Icon: Clock,
  },
  {
    value: 'mastered',
    label: 'Vững',
    shortLabel: 'Vững',
    activeClass: 'border-[#a7c080]/70 bg-[#a7c080]/20 text-[#a7c080]',
    Icon: CheckCircle2,
  },
];

const DIFFICULTY_BADGE: Record<
  NonNullable<WorkedExample['difficulty']>,
  { label: string; cls: string }
> = {
  basic: {
    label: 'Cơ bản',
    cls: 'border-[#a7c080]/45 bg-[#a7c080]/15 text-[#a7c080]',
  },
  medium: {
    label: 'Trung bình',
    cls: 'border-[#dbbc7f]/45 bg-[#dbbc7f]/15 text-[#dbbc7f]',
  },
  hard: {
    label: 'Nâng cao',
    cls: 'border-[#e69875]/45 bg-[#e69875]/15 text-[#e69875]',
  },
};

const FlashcardDeck: React.FC<{
  topicId: string;
  cards: Flashcard[];
  knownIds: string[];
  onToggleKnown: (cardId: string) => void;
}> = ({ topicId, cards, knownIds, onToggleKnown }) => {
  const [order, setOrder] = useState<number[]>(() => cards.map((_, i) => i));
  const [currentPos, setCurrentPos] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    setOrder(cards.map((_, i) => i));
    setCurrentPos(0);
    setIsFlipped(false);
  }, [topicId, cards]);

  const knownSet = useMemo(() => new Set(knownIds), [knownIds]);
  const knownCount = useMemo(
    () => cards.filter((c) => knownSet.has(c.id)).length,
    [cards, knownSet]
  );

  if (cards.length === 0) return null;

  const safePos = Math.min(currentPos, order.length - 1);
  const currentCard = cards[order[safePos]] ?? cards[0];
  const isKnown = knownSet.has(currentCard.id);

  const goPrev = () => {
    setIsFlipped(false);
    setCurrentPos((prev) => (prev - 1 + order.length) % order.length);
  };

  const goNext = () => {
    setIsFlipped(false);
    setCurrentPos((prev) => (prev + 1) % order.length);
  };

  const handleShuffle = () => {
    const next = [...order];
    for (let i = next.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [next[i], next[j]] = [next[j], next[i]];
    }
    setOrder(next);
    setCurrentPos(0);
    setIsFlipped(false);
  };

  const handleResetOrder = () => {
    setOrder(cards.map((_, i) => i));
    setCurrentPos(0);
    setIsFlipped(false);
  };

  return (
    <section className="rounded-xl border border-[#4f5b58] bg-[#2e383c] p-4 sm:p-5">
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="flex items-center gap-2 text-base font-semibold text-[#e5dcc5]">
            <Layers className="h-4 w-4 text-[#83c092]" aria-hidden="true" />
            <span>Flashcards ôn nhanh</span>
          </h3>
          <p className="mt-0.5 font-mono text-xs text-[#9da9a0]">
            Thẻ {safePos + 1}/{cards.length} · Đã thuộc {knownCount}/{cards.length}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleShuffle}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#495156] bg-[#272e33] px-3 py-2 font-mono text-xs text-[#d3c6aa] transition-colors hover:border-[#83c092]/60 hover:bg-[#374145]"
          >
            <Shuffle className="h-3.5 w-3.5 text-[#83c092]" aria-hidden="true" />
            <span>Trộn thẻ</span>
          </button>
          <button
            type="button"
            onClick={handleResetOrder}
            aria-label="Khôi phục thứ tự thẻ"
            title="Khôi phục thứ tự ban đầu"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#495156] bg-[#272e33] text-[#9da9a0] transition-colors hover:border-[#4f5b58] hover:bg-[#374145] hover:text-[#d3c6aa]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Interactive Flip Card */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => setIsFlipped((prev) => !prev)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsFlipped((prev) => !prev);
          }
        }}
        aria-label={isFlipped ? 'Lật về mặt câu hỏi' : 'Lật xem đáp án'}
        className={`group relative flex min-h-[210px] w-full cursor-pointer flex-col justify-between rounded-xl border p-4 sm:p-6 transition-all duration-200 select-none ${
          isFlipped
            ? 'border-[#a7c080]/60 bg-[#1e2326]'
            : 'border-[#7fbbb3]/50 bg-[#272e33] hover:border-[#83c092]'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider ${
              isFlipped
                ? 'border-[#a7c080]/45 bg-[#a7c080]/15 text-[#a7c080]'
                : 'border-[#7fbbb3]/45 bg-[#7fbbb3]/15 text-[#7fbbb3]'
            }`}
          >
            {isFlipped ? 'Đáp án / Gợi nhớ' : 'Câu hỏi'}
          </span>

          <div className="flex items-center gap-1.5">
            {currentCard.tag && (
              <span className="rounded border border-[#495156] bg-[#2e383c] px-2 py-0.5 font-mono text-[11px] text-[#9da9a0]">
                {currentCard.tag}
              </span>
            )}
            {isKnown && (
              <span className="rounded border border-[#a7c080]/45 bg-[#a7c080]/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#a7c080]">
                Đã thuộc
              </span>
            )}
          </div>
        </div>

        <div className="my-4 min-w-0 max-w-full text-[15px] sm:text-base leading-relaxed text-[#e5dcc5]">
          {isFlipped ? (
            <MathText text={currentCard.answer} />
          ) : (
            <MathText
              text={currentCard.question}
              className="font-medium text-[#e5dcc5]"
            />
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#495156]/60 pt-2.5 font-mono text-xs text-[#859289]">
          <span>Nhấn vào thẻ để lật {isFlipped ? 'về câu hỏi' : 'xem đáp án'}</span>
          <span className="text-[#83c092]">{isFlipped ? 'Mặt sau' : 'Mặt trước'}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
        <button
          type="button"
          onClick={goPrev}
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#495156] bg-[#272e33] px-3 py-2 text-sm font-medium text-[#d3c6aa] transition-colors hover:border-[#83c092]/60 hover:bg-[#374145]"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          <span>Thẻ trước</span>
        </button>

        <button
          type="button"
          onClick={() => onToggleKnown(currentCard.id)}
          className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-semibold transition-colors ${
            isKnown
              ? 'border-[#a7c080]/60 bg-[#a7c080]/20 text-[#a7c080]'
              : 'border-[#495156] bg-[#272e33] text-[#d3c6aa] hover:border-[#a7c080]/50 hover:text-[#a7c080]'
          }`}
        >
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          <span>{isKnown ? 'Đã thuộc ✓' : 'Đánh dấu đã thuộc'}</span>
        </button>

        <button
          type="button"
          onClick={goNext}
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#495156] bg-[#272e33] px-3 py-2 text-sm font-medium text-[#d3c6aa] transition-colors hover:border-[#83c092]/60 hover:bg-[#374145]"
        >
          <span>Thẻ tiếp</span>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
};

const TOPIC_MCQ_INSTANT_STORAGE_KEY = 'hcmus_endterm_topic_mcq_instant';

function loadTopicMcqInstantPreference(): boolean {
  try {
    return window.localStorage.getItem(TOPIC_MCQ_INSTANT_STORAGE_KEY) !== '0';
  } catch {
    return true;
  }
}

export const TopicView: React.FC<TopicViewProps> = ({
  subject,
  chapter,
  topic,
  store,
  onSetMastery,
  onToggleChecklist,
  onToggleBookmark,
  onSetNote,
  onToggleKnownFlashcard,
  onGoDashboard,
  onSelectTopic,
  prevTopic,
  nextTopic,
  focusMode,
  onToggleFocusMode,
  initialTab = 'theory',
  highlightExampleId = null,
}) => {
  const [activeTab, setActiveTab] = useState<TopicTabId>(initialTab);
  // Worked example solutions MUST start hidden by default!
  const [expandedSolutions, setExpandedSolutions] = useState<Record<string, boolean>>({});
  // Interactive MCQ selections per worked example (session-local, resets on topic switch)
  const [selectedMcq, setSelectedMcq] = useState<Record<string, string>>({});
  const [checkedMcq, setCheckedMcq] = useState<Record<string, boolean>>({});
  const [instantMcqFeedback, setInstantMcqFeedback] = useState<boolean>(() =>
    loadTopicMcqInstantPreference()
  );

  // Reset tab, collapse all solutions, and clear MCQ picks when switching topics
  useEffect(() => {
    setActiveTab(initialTab);
    setExpandedSolutions({});
    setSelectedMcq({});
    setCheckedMcq({});
  }, [topic.id, initialTab]);

  // If jumped to a specific bookmarked example, open examples tab & scroll gently to card
  useEffect(() => {
    if (!highlightExampleId) return;
    setActiveTab('examples');
    const timer = window.setTimeout(() => {
      const el = document.getElementById(`example-${highlightExampleId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 80);
    return () => window.clearTimeout(timer);
  }, [highlightExampleId, topic.id]);

  // Keyboard shortcuts 1–4 for tabs when not typing
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === '1') setActiveTab('theory');
      else if (e.key === '2') setActiveTab('intuition');
      else if (e.key === '3') setActiveTab('examples');
      else if (e.key === '4') setActiveTab('review');
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const currentMastery: MasteryStatus = store.mastery[topic.id] ?? 'not_started';
  const currentNote = store.notes[topic.id] ?? '';
  const bookmarkSet = useMemo(() => new Set(store.bookmarks), [store.bookmarks]);

  const checklistCompletedCount = useMemo(() => {
    return topic.quickChecklist.filter(
      (_, idx) => !!store.checklist[getChecklistKey(topic.id, idx)]
    ).length;
  }, [topic.id, topic.quickChecklist, store.checklist]);

  const mcqSessionStats = useMemo(() => {
    let total = 0;
    let answered = 0;
    let correct = 0;
    let pickedCount = 0;
    for (const ex of topic.workedExamples) {
      if (ex.mcqOptions && ex.mcqOptions.length > 0) {
        total += 1;
        const picked = selectedMcq[ex.id];
        if (picked !== undefined) {
          pickedCount += 1;
          const isRevealed =
            Boolean(checkedMcq[ex.id]) || Boolean(expandedSolutions[ex.id]);
          if (isRevealed) {
            answered += 1;
            const match = ex.mcqOptions.find((o) => o.label === picked);
            if (match?.isCorrect) {
              correct += 1;
            }
          }
        }
      }
    }
    return { total, answered, correct, pickedCount };
  }, [topic.workedExamples, selectedMcq, checkedMcq, expandedSolutions]);

  const handleToggleTopicInstantMcq = () => {
    setInstantMcqFeedback((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(
          TOPIC_MCQ_INSTANT_STORAGE_KEY,
          next ? '1' : '0'
        );
      } catch {
        // Ignore storage restrictions
      }
      return next;
    });
  };

  const handleSelectMcqOption = (exampleId: string, label: string) => {
    const alreadyRevealed =
      selectedMcq[exampleId] !== undefined &&
      (Boolean(checkedMcq[exampleId]) || Boolean(expandedSolutions[exampleId]));
    if (alreadyRevealed) return;

    setSelectedMcq((prev) => ({ ...prev, [exampleId]: label }));
    if (instantMcqFeedback) {
      setCheckedMcq((prev) => ({ ...prev, [exampleId]: true }));
    }
  };

  const handleCheckMcqOption = (exampleId: string) => {
    if (selectedMcq[exampleId] === undefined) return;
    setCheckedMcq((prev) => ({ ...prev, [exampleId]: true }));
  };

  const handleResetMcqOption = (exampleId: string) => {
    setSelectedMcq((prev) => {
      const next = { ...prev };
      delete next[exampleId];
      return next;
    });
    setCheckedMcq((prev) => {
      const next = { ...prev };
      delete next[exampleId];
      return next;
    });
  };

  const handleResetAllMcq = () => {
    setSelectedMcq({});
    setCheckedMcq({});
  };

  const toggleSolution = (exampleId: string) => {
    const willOpen = !expandedSolutions[exampleId];
    setExpandedSolutions((prev) => ({
      ...prev,
      [exampleId]: !prev[exampleId],
    }));
    if (willOpen && selectedMcq[exampleId] !== undefined) {
      setCheckedMcq((prev) => ({ ...prev, [exampleId]: true }));
    }
  };

  const tabs: {
    id: TopicTabId;
    shortcut: string;
    label: string;
    shortLabel: string;
    Icon: React.ComponentType<{ className?: string }>;
    badge?: string;
  }[] = [
    {
      id: 'theory',
      shortcut: '1',
      label: 'Lý thuyết cốt lõi',
      shortLabel: 'Lý thuyết',
      Icon: BookOpen,
    },
    {
      id: 'intuition',
      shortcut: '2',
      label: 'Bản chất & Hướng tư duy',
      shortLabel: 'Tư duy',
      Icon: Brain,
    },
    {
      id: 'examples',
      shortcut: '3',
      label: 'Bài tập ví dụ',
      shortLabel: 'Ví dụ',
      Icon: FlaskConical,
      badge: String(topic.workedExamples.length),
    },
    {
      id: 'review',
      shortcut: '4',
      label: 'Ôn nhanh & Checklist',
      shortLabel: 'Ôn nhanh',
      Icon: CheckSquare,
      badge: `${checklistCompletedCount}/${topic.quickChecklist.length}`,
    },
  ];

  return (
    <article className="mx-auto w-full max-w-4xl min-w-0 px-3.5 py-4 sm:px-6 sm:py-6 pb-16">
      {/* Breadcrumb */}
      <nav
        aria-label="Điều hướng phân cấp"
        className="mb-3 flex flex-wrap items-center gap-1.5 font-mono text-xs text-[#859289]"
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
        <span className="font-semibold text-[#d3c6aa]">{subject.code}</span>
        <span aria-hidden="true">/</span>
        <span className="truncate max-w-[220px] sm:max-w-none text-[#9da9a0]">
          {chapter.number > 0
            ? `Ch.${chapter.number}: ${chapter.title}`
            : chapter.title}
        </span>
      </nav>

      {/* Topic Header Card */}
      <header className="mb-5 rounded-2xl border border-[#4f5b58] bg-[#2e383c] p-4 sm:p-6">
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <span
              className={`inline-flex max-w-full items-center rounded-md border px-2.5 py-1 font-mono text-xs font-semibold break-words ${ACCENT_PILL[subject.accentColor]}`}
            >
              {subject.code} · {subject.shortName}
            </span>
            {subject.exam.examFormat && (
              <span className="inline-flex max-w-full items-center gap-1.5 rounded-md border border-[#d699b6]/45 bg-[#d699b6]/15 px-2.5 py-1 font-mono text-xs font-semibold text-[#d699b6] break-words [overflow-wrap:anywhere]">
                <ListChecks className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{subject.exam.examFormat}</span>
              </span>
            )}
            {topic.isSample && (
              <span className="inline-flex items-center gap-1 rounded-md border border-[#dbbc7f]/50 bg-[#dbbc7f]/15 px-2.5 py-1 font-mono text-xs font-semibold text-[#dbbc7f]">
                [Dữ liệu mẫu]
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onToggleFocusMode}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#495156] bg-[#272e33] px-3 py-2 font-mono text-xs font-medium text-[#d3c6aa] transition-colors hover:border-[#83c092]/60 hover:bg-[#374145]"
          >
            {focusMode ? (
              <>
                <Minimize2 className="h-3.5 w-3.5 text-[#a7c080]" aria-hidden="true" />
                <span>Thoát Tập trung</span>
              </>
            ) : (
              <>
                <Maximize2 className="h-3.5 w-3.5 text-[#83c092]" aria-hidden="true" />
                <span>Chế độ tập trung</span>
              </>
            )}
          </button>
        </div>

        <h1 className="mt-3 text-xl sm:text-2xl font-bold leading-snug text-[#e5dcc5] break-words [overflow-wrap:anywhere]">
          <MathText text={topic.title} inline />
        </h1>

        <p className="mt-2 text-[15px] sm:text-base leading-relaxed text-[#9da9a0] break-words [overflow-wrap:anywhere]">
          <MathText text={topic.summary} inline />
        </p>

        {topic.keywords.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {topic.keywords.map((kw, idx) => (
              <span
                key={idx}
                className="rounded-md border border-[#495156] bg-[#272e33] px-2 py-0.5 font-mono text-[11px] text-[#9da9a0]"
              >
                #{kw}
              </span>
            ))}
          </div>
        )}

        {/* Quick Mastery Switcher */}
        <div className="mt-4 flex flex-col gap-2 border-t border-[#495156]/70 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-mono text-xs uppercase tracking-wider text-[#859289]">
            Trạng thái ôn tập:
          </span>
          <div
            role="group"
            aria-label="Chọn trạng thái nắm vững chủ đề"
            className="grid grid-cols-3 gap-2 sm:flex"
          >
            {MASTERY_OPTIONS.map((opt) => {
              const isSelected = currentMastery === opt.value;
              const Icon = opt.Icon;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onSetMastery(topic.id, opt.value)}
                  aria-pressed={isSelected}
                  className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs sm:text-sm font-medium transition-colors ${
                    isSelected
                      ? opt.activeClass
                      : 'border-[#495156] bg-[#272e33] text-[#9da9a0] hover:bg-[#374145] hover:text-[#d3c6aa]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* 4-Tab Bar (horizontally scrollable on mobile, >=44px tap targets) */}
      <div className="mb-5 w-full max-w-full overflow-x-auto pb-1">
        <div
          role="tablist"
          aria-label="Các phần học của chủ đề"
          className="inline-flex min-w-full gap-1 rounded-xl border border-[#495156] bg-[#1e2326] p-1"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            const Icon = tab.Icon;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 2xl:px-3.5 py-2 text-xs lg:text-[13px] 2xl:text-sm font-medium transition-colors ${
                  isActive
                    ? 'border border-[#83c092]/50 bg-[#2e383c] text-[#e5dcc5] shadow-sm'
                    : 'border border-transparent text-[#9da9a0] hover:bg-[#272e33] hover:text-[#d3c6aa]'
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? 'text-[#83c092]' : 'text-[#859289]'
                  }`}
                  aria-hidden="true"
                />
                <span className="sm:hidden">{tab.shortLabel}</span>
                <span className="hidden sm:inline">{tab.label}</span>
                {tab.badge && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 font-mono text-[11px] ${
                      isActive
                        ? 'bg-[#83c092]/20 text-[#83c092]'
                        : 'bg-[#272e33] text-[#859289]'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
                <kbd className="hidden 2xl:inline-block rounded border border-[#495156] bg-[#272e33] px-1.5 py-0.5 font-mono text-[10px] text-[#859289]">
                  {tab.shortcut}
                </kbd>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: Lý thuyết cốt lõi */}
      {activeTab === 'theory' && (
        <section
          role="tabpanel"
          aria-label="Lý thuyết cốt lõi"
          className="min-w-0 max-w-full space-y-5"
        >
          <ContentRenderer blocks={topic.coreTheory} />

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={() => setActiveTab('intuition')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#83c092]/50 bg-[#2e383c] px-4 py-2.5 text-sm font-medium text-[#83c092] transition-colors hover:bg-[#374145]"
            >
              <span>Tiếp: Bản chất & Hướng tư duy</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      )}

      {/* TAB 2: Bản chất & Hướng tư duy */}
      {activeTab === 'intuition' && (
        <section
          role="tabpanel"
          aria-label="Bản chất và Hướng tư duy"
          className="min-w-0 max-w-full space-y-6"
        >
          {topic.intuitionAndThinking.conceptIntuition.length > 0 && (
            <div className="space-y-3">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#83c092]">
                01 · Bản chất khái niệm
              </h2>
              <ContentRenderer
                blocks={topic.intuitionAndThinking.conceptIntuition}
              />
            </div>
          )}

          {topic.intuitionAndThinking.derivations.length > 0 && (
            <div className="space-y-3">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7fbbb3]">
                02 · Biến đổi & Chứng minh từng bước
              </h2>
              <ContentRenderer blocks={topic.intuitionAndThinking.derivations} />
            </div>
          )}

          {topic.intuitionAndThinking.patterns.length > 0 && (
            <div className="space-y-3">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#dbbc7f]">
                03 · Nhận diện dạng bài (Dấu hiệu → Phương pháp)
              </h2>
              <div className="grid grid-cols-1 gap-3">
                {topic.intuitionAndThinking.patterns.map((item, idx) => (
                  <div
                    key={idx}
                    className="min-w-0 max-w-full rounded-xl border border-[#4f5b58] bg-[#2e383c] p-3.5 sm:p-4"
                  >
                    <div className="grid min-w-0 max-w-full grid-cols-1 gap-3 md:grid-cols-[1fr_auto_1fr] md:items-center">
                      <div className="min-w-0 max-w-full rounded-lg border border-[#dbbc7f]/35 bg-[#1e2326]/70 p-3">
                        <div className="mb-1 font-mono text-[11px] font-semibold uppercase tracking-wide text-[#dbbc7f]">
                          Nhìn đề thấy dấu hiệu
                        </div>
                        <MathText
                          text={item.signal}
                          className="text-[15px] text-[#e5dcc5]"
                        />
                      </div>

                      <div className="flex items-center justify-center text-[#a7c080]">
                        <ArrowRight
                          className="h-5 w-5 rotate-90 md:rotate-0"
                          aria-hidden="true"
                        />
                      </div>

                      <div className="min-w-0 max-w-full rounded-lg border border-[#a7c080]/40 bg-[#a7c080]/10 p-3">
                        <div className="mb-1 font-mono text-[11px] font-semibold uppercase tracking-wide text-[#a7c080]">
                          Nghĩ ngay phương pháp
                        </div>
                        <MathText
                          text={item.method}
                          className="text-[15px] text-[#e5dcc5]"
                        />
                      </div>
                    </div>

                    {item.note && (
                      <div className="mt-2.5 border-t border-[#495156]/60 pt-2 text-xs sm:text-sm text-[#9da9a0]">
                        <span className="font-mono text-[#83c092]">Ghi chú: </span>
                        <MathText text={item.note} inline />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={() => setActiveTab('examples')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#83c092]/50 bg-[#2e383c] px-4 py-2.5 text-sm font-medium text-[#83c092] transition-colors hover:bg-[#374145]"
            >
              <span>Tiếp: Luyện bài tập ví dụ</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      )}

      {/* TAB 3: Bài tập ví dụ */}
      {activeTab === 'examples' && (
        <section
          role="tabpanel"
          aria-label="Bài tập ví dụ"
          className="min-w-0 max-w-full space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-[#495156] bg-[#1e2326]/70 px-4 py-3 text-xs sm:text-sm text-[#9da9a0]">
            <p className="min-w-0 flex-1">
              Lời giải được <strong className="text-[#e5dcc5]">ẩn mặc định</strong> để bạn tự phác thảo hướng tư duy trước khi đối chiếu đáp án (Active Recall).
            </p>
            {mcqSessionStats.total > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#d699b6]/45 bg-[#d699b6]/15 px-2.5 py-1 font-mono text-xs font-semibold text-[#d699b6]">
                  <ListChecks className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    Trắc nghiệm: {mcqSessionStats.correct}/{mcqSessionStats.answered} đúng ({mcqSessionStats.total} câu)
                  </span>
                </span>
                {mcqSessionStats.pickedCount > 0 && (
                  <button
                    type="button"
                    onClick={handleResetAllMcq}
                    className="inline-flex min-h-[44px] sm:min-h-[32px] items-center gap-1 rounded-lg border border-[#495156] bg-[#272e33] px-2.5 py-1 font-mono text-xs text-[#9da9a0] transition-colors hover:border-[#83c092]/60 hover:text-[#d3c6aa]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Làm lại hết</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {mcqSessionStats.total > 0 && (
            <div
              className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3 transition-colors ${
                instantMcqFeedback
                  ? 'border-[#83c092]/50 bg-[#83c092]/10'
                  : 'border-[#4f5b58] bg-[#2e383c]/85'
              }`}
            >
              <div className="min-w-0 flex-1 space-y-0.5">
                <div className="flex flex-wrap items-center gap-2">
                  <Eye
                    className={`h-4 w-4 shrink-0 ${
                      instantMcqFeedback ? 'text-[#83c092]' : 'text-[#9da9a0]'
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    id="topic-mcq-instant-label"
                    className="text-sm font-semibold text-[#e5dcc5]"
                  >
                    Xem đáp án ngay sau khi chọn
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[#9da9a0] break-words [overflow-wrap:anywhere]">
                  {instantMcqFeedback
                    ? 'Đang bật — bấm phương án để xem ngay đúng/sai và mở lời giải nhanh.'
                    : 'Đang tắt — chọn nháp chưa lộ đáp án; bấm «Kiểm tra đáp án» khi sẵn sàng đối chiếu.'}
                </p>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={instantMcqFeedback}
                aria-labelledby="topic-mcq-instant-label"
                onClick={handleToggleTopicInstantMcq}
                className={`inline-flex min-h-[44px] shrink-0 items-center gap-2.5 rounded-xl border px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                  instantMcqFeedback
                    ? 'border-[#83c092]/65 bg-[#83c092]/20 text-[#83c092]'
                    : 'border-[#495156] bg-[#272e33] text-[#9da9a0] hover:border-[#83c092]/50 hover:text-[#d3c6aa]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border transition-colors ${
                    instantMcqFeedback
                      ? 'border-[#a7c080] bg-[#a7c080]/30'
                      : 'border-[#4f5b58] bg-[#1e2326]'
                  }`}
                >
                  <span
                    className={`inline-block h-3.5 w-3.5 rounded-full transition-transform ${
                      instantMcqFeedback
                        ? 'translate-x-4 bg-[#a7c080]'
                        : 'translate-x-0.5 bg-[#859289]'
                    }`}
                  />
                </span>
                <span>{instantMcqFeedback ? 'Đang bật' : 'Đang tắt'}</span>
              </button>
            </div>
          )}

          {topic.workedExamples.map((example, exIdx) => {
            const isExpanded = !!expandedSolutions[example.id];
            const isBookmarked = bookmarkSet.has(example.id);
            const diffBadge = example.difficulty
              ? DIFFICULTY_BADGE[example.difficulty]
              : null;
            const hasMcq = Boolean(example.mcqOptions && example.mcqOptions.length > 0);
            const pickedLabel = selectedMcq[example.id];
            const hasPicked = pickedLabel !== undefined;
            const isMcqRevealed =
              hasPicked && (Boolean(checkedMcq[example.id]) || isExpanded);
            const pickedOption = hasMcq && hasPicked
              ? example.mcqOptions!.find((o) => o.label === pickedLabel)
              : undefined;
            const correctOption = hasMcq
              ? example.mcqOptions!.find((o) => o.isCorrect)
              : undefined;

            return (
              <div
                key={example.id}
                id={`example-${example.id}`}
                className={`min-w-0 max-w-full overflow-hidden rounded-2xl border bg-[#2e383c] transition-colors ${
                  highlightExampleId === example.id
                    ? 'border-[#dbbc7f]'
                    : 'border-[#4f5b58]'
                }`}
              >
                {/* Example Header */}
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#495156] bg-[#272e33]/80 p-4 sm:px-5">
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md border border-[#7fbbb3]/45 bg-[#7fbbb3]/15 px-2 py-0.5 font-mono text-xs font-semibold text-[#7fbbb3]">
                        Ví dụ #{exIdx + 1}
                      </span>
                      {hasMcq && (
                        <span className="inline-flex items-center gap-1 rounded-md border border-[#d699b6]/45 bg-[#d699b6]/15 px-2 py-0.5 font-mono text-xs font-medium text-[#d699b6]">
                          <ListChecks className="h-3 w-3 shrink-0" aria-hidden="true" />
                          <span>Trắc nghiệm</span>
                        </span>
                      )}
                      {diffBadge && (
                        <span
                          className={`rounded-md border px-2 py-0.5 font-mono text-xs font-medium ${diffBadge.cls}`}
                        >
                          {diffBadge.label}
                        </span>
                      )}
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold text-[#e5dcc5] break-words">
                      <MathText text={example.title} inline />
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleBookmark(example.id)}
                    aria-pressed={isBookmarked}
                    className={`inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-lg border px-3 py-2 text-xs sm:text-sm font-medium transition-colors ${
                      isBookmarked
                        ? 'border-[#dbbc7f]/70 bg-[#dbbc7f]/20 text-[#dbbc7f]'
                        : 'border-[#495156] bg-[#2e383c] text-[#9da9a0] hover:border-[#dbbc7f]/50 hover:text-[#dbbc7f]'
                    }`}
                  >
                    <Bookmark
                      className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`}
                      aria-hidden="true"
                    />
                    <span>{isBookmarked ? 'Đã lưu hay sai' : 'Lưu câu hay sai'}</span>
                  </button>
                </div>

                {/* Problem Statement (Always visible first) */}
                <div className="space-y-4 p-4 sm:p-5">
                  <div className="min-w-0 max-w-full">
                    <div className="mb-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#859289]">
                      Đề bài
                    </div>
                    <MathText
                      text={example.problem}
                      className="text-[15px] sm:text-base text-[#e5dcc5]"
                    />
                  </div>

                  {example.problemFigure && (
                    <FigureBlock {...example.problemFigure} />
                  )}

                  {example.problemCode && (
                    <CodeBlock
                      code={example.problemCode.code}
                      language={example.problemCode.language}
                      title="Đoạn mã đề bài"
                    />
                  )}

                  {/* Interactive MCQ Practice Options (before hidden solution toggle) */}
                  {hasMcq && example.mcqOptions && (
                    <div className="min-w-0 max-w-full space-y-2.5">
                      <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#859289]">
                        Chọn đáp án của bạn
                      </div>

                      <div
                        role="group"
                        aria-label={`Các phương án trắc nghiệm cho ${example.title}`}
                        className="space-y-2"
                      >
                        {example.mcqOptions.map((opt) => {
                          const isPicked = pickedLabel === opt.label;

                          let buttonStyle =
                            'border-[#495156] bg-[#272e33] text-[#d3c6aa] hover:border-[#83c092]/60 hover:bg-[#374145] cursor-pointer';
                          let badgeStyle =
                            'border-[#4f5b58] bg-[#1e2326] text-[#9da9a0]';

                          if (isMcqRevealed) {
                            if (isPicked && opt.isCorrect) {
                              buttonStyle =
                                'border-[#a7c080] bg-[#a7c080]/20 text-[#e5dcc5] cursor-default';
                              badgeStyle =
                                'border-[#a7c080] bg-[#a7c080] text-[#1e2326]';
                            } else if (isPicked && !opt.isCorrect) {
                              buttonStyle =
                                'border-[#e67e80] bg-[#e67e80]/20 text-[#e5dcc5] cursor-default';
                              badgeStyle =
                                'border-[#e67e80] bg-[#e67e80] text-[#1e2326]';
                            } else if (!isPicked && opt.isCorrect) {
                              buttonStyle =
                                'border-[#a7c080]/65 bg-[#a7c080]/10 text-[#e5dcc5] cursor-default';
                              badgeStyle =
                                'border-[#a7c080]/70 bg-[#a7c080]/20 text-[#a7c080]';
                            } else {
                              buttonStyle =
                                'border-[#495156]/60 bg-[#272e33]/50 text-[#9da9a0] opacity-75 cursor-default';
                              badgeStyle =
                                'border-[#495156] bg-[#1e2326]/70 text-[#859289]';
                            }
                          } else if (isPicked) {
                            buttonStyle =
                              'border-[#83c092] bg-[#83c092]/20 text-[#e5dcc5] cursor-pointer';
                            badgeStyle =
                              'border-[#83c092] bg-[#83c092] text-[#1e2326]';
                          }

                          return (
                            <button
                              key={opt.label}
                              type="button"
                              onClick={() =>
                                handleSelectMcqOption(example.id, opt.label)
                              }
                              aria-pressed={isPicked}
                              className={`flex min-h-[44px] w-full min-w-0 max-w-full items-start gap-3 rounded-xl border p-3 sm:p-3.5 text-left transition-colors ${buttonStyle}`}
                            >
                              <span
                                className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-bold ${badgeStyle}`}
                              >
                                {opt.label}
                              </span>
                              <div className="min-w-0 flex-1 pt-0.5 text-[14px] sm:text-[15px] leading-relaxed break-words [overflow-wrap:anywhere]">
                                <MathText text={opt.text} inline />
                              </div>
                              {isMcqRevealed && opt.isCorrect && (
                                <CheckCircle2
                                  className="mt-1 h-5 w-5 shrink-0 text-[#a7c080]"
                                  aria-label="Đáp án đúng"
                                />
                              )}
                              {isMcqRevealed && isPicked && !opt.isCorrect && (
                                <XCircle
                                  className="mt-1 h-5 w-5 shrink-0 text-[#e67e80]"
                                  aria-label="Đáp án bạn chọn chưa đúng"
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {hasPicked && !isMcqRevealed && (
                        <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-[#83c092]/45 bg-[#83c092]/10 px-3.5 py-2.5 text-xs sm:text-sm text-[#d3c6aa]">
                          <span className="min-w-0 flex-1 leading-relaxed">
                            Đã chọn phương án{' '}
                            <strong className="font-mono text-[#83c092]">
                              {pickedLabel}
                            </strong>
                            . Bấm kiểm tra khi bạn sẵn sàng đối chiếu đáp án.
                          </span>
                          <div className="flex flex-wrap items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleCheckMcqOption(example.id)}
                              className="inline-flex min-h-[44px] sm:min-h-[36px] items-center gap-1.5 rounded-lg border border-[#a7c080]/65 bg-[#a7c080]/20 px-3 py-1.5 font-mono text-xs font-semibold text-[#a7c080] transition-colors hover:bg-[#a7c080]/30"
                            >
                              <CheckCircle2
                                className="h-3.5 w-3.5 shrink-0"
                                aria-hidden="true"
                              />
                              <span>Kiểm tra đáp án</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleResetMcqOption(example.id)}
                              className="inline-flex min-h-[44px] sm:min-h-[36px] items-center gap-1.5 rounded-lg border border-[#495156] bg-[#272e33] px-3 py-1.5 font-mono text-xs font-medium text-[#d3c6aa] transition-colors hover:border-[#83c092]/60 hover:bg-[#374145]"
                            >
                              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Chọn lại</span>
                            </button>
                          </div>
                        </div>
                      )}

                      {isMcqRevealed && (
                        <div
                          role="status"
                          className={`flex flex-wrap items-center justify-between gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm ${
                            pickedOption?.isCorrect
                              ? 'border-[#a7c080]/50 bg-[#a7c080]/15 text-[#a7c080]'
                              : 'border-[#e67e80]/50 bg-[#e67e80]/15 text-[#e67e80]'
                          }`}
                        >
                          <span className="min-w-0 flex-1 font-medium leading-relaxed">
                            {pickedOption?.isCorrect
                              ? `Chính xác! Đáp án đúng là ${correctOption?.label ?? pickedLabel}.`
                              : `Chưa chính xác (bạn chọn ${pickedLabel}). Đáp án đúng là ${correctOption?.label ?? '?'}. Mở lời giải bên dưới để xem cách loại trừ.`}
                          </span>
                          <div className="flex flex-wrap items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => toggleSolution(example.id)}
                              className="inline-flex min-h-[44px] sm:min-h-[36px] items-center gap-1.5 rounded-lg border border-[#83c092]/55 bg-[#272e33] px-3 py-1.5 font-mono text-xs font-semibold text-[#83c092] transition-colors hover:bg-[#374145]"
                            >
                              {isExpanded ? (
                                <>
                                  <EyeOff
                                    className="h-3.5 w-3.5 shrink-0"
                                    aria-hidden="true"
                                  />
                                  <span>Ẩn lời giải</span>
                                </>
                              ) : (
                                <>
                                  <Eye
                                    className="h-3.5 w-3.5 shrink-0"
                                    aria-hidden="true"
                                  />
                                  <span>Xem lời giải chi tiết</span>
                                </>
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleResetMcqOption(example.id)}
                              className="inline-flex min-h-[44px] sm:min-h-[36px] items-center gap-1.5 rounded-lg border border-[#495156] bg-[#272e33] px-3 py-1.5 font-mono text-xs font-medium text-[#d3c6aa] transition-colors hover:border-[#83c092]/60 hover:bg-[#374145]"
                            >
                              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Chọn lại</span>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Toggle Solution Accordion Button (>= 44px height) */}
                  <button
                    type="button"
                    onClick={() => toggleSolution(example.id)}
                    aria-expanded={isExpanded}
                    className={`flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm sm:text-[15px] font-semibold transition-colors ${
                      isExpanded
                        ? 'border-[#83c092]/60 bg-[#374145] text-[#83c092]'
                        : 'border-[#a7c080]/55 bg-[#a7c080]/15 text-[#a7c080] hover:bg-[#a7c080]/25'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      {isExpanded ? (
                        <EyeOff className="h-4 w-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
                      )}
                      <span>
                        {isExpanded
                          ? 'Ẩn hướng tư duy & Lời giải chi tiết'
                          : 'Xem hướng tư duy & Lời giải chi tiết'}
                      </span>
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="h-5 w-5 shrink-0" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-5 w-5 shrink-0" aria-hidden="true" />
                    )}
                  </button>

                  {/* Expanded Solution Area */}
                  {isExpanded && (
                    <div className="min-w-0 max-w-full space-y-4 pt-1">
                      {/* Bước 1: Hướng tư duy */}
                      <div className="min-w-0 max-w-full rounded-xl border border-[#83c092]/45 bg-[#83c092]/10 p-3.5 sm:p-4">
                        <h4 className="mb-2.5 flex items-center gap-2 font-mono text-xs sm:text-sm font-semibold uppercase tracking-wide text-[#83c092]">
                          <Brain className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Bước 1: Hướng tư duy</span>
                        </h4>
                        <ol className="space-y-2.5">
                          {example.thinkingSteps.map((step, sIdx) => (
                            <li
                              key={sIdx}
                              className="flex min-w-0 items-start gap-2.5 text-[15px] sm:text-base leading-relaxed text-[#d3c6aa]"
                            >
                              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#83c092]/50 bg-[#1e2326] font-mono text-xs font-semibold text-[#83c092]">
                                {sIdx + 1}
                              </span>
                              <div className="min-w-0 flex-1">
                                <MathText text={step} />
                              </div>
                            </li>
                          ))}
                        </ol>
                      </div>

                      {/* Bước 2: Trình bày lời giải */}
                      <div className="min-w-0 max-w-full rounded-xl border border-[#a7c080]/40 bg-[#272e33] p-3.5 sm:p-4">
                        <h4 className="mb-3 flex items-center gap-2 font-mono text-xs sm:text-sm font-semibold uppercase tracking-wide text-[#a7c080]">
                          <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Bước 2: Trình bày lời giải</span>
                        </h4>
                        <ContentRenderer blocks={example.solutionSteps} />
                      </div>

                      {/* Common Pitfalls */}
                      {example.pitfalls.length > 0 && (
                        <div className="min-w-0 max-w-full rounded-xl border border-[#e67e80]/50 bg-[#e67e80]/10 p-3.5 sm:p-4">
                          <h4 className="mb-2.5 flex items-center gap-2 font-mono text-xs sm:text-sm font-semibold uppercase tracking-wide text-[#e67e80]">
                            <AlertOctagon
                              className="h-4 w-4 shrink-0"
                              aria-hidden="true"
                            />
                            <span>Bẫy thường gặp (Common Pitfalls)</span>
                          </h4>
                          <ul className="space-y-2">
                            {example.pitfalls.map((pitfall, pIdx) => (
                              <li
                                key={pIdx}
                                className="flex min-w-0 items-start gap-2.5 text-[15px] leading-relaxed text-[#e5dcc5]"
                              >
                                <span
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e67e80]"
                                  aria-hidden="true"
                                />
                                <div className="min-w-0 flex-1">
                                  <MathText text={pitfall} />
                                </div>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={() => setActiveTab('review')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#83c092]/50 bg-[#2e383c] px-4 py-2.5 text-sm font-medium text-[#83c092] transition-colors hover:bg-[#374145]"
            >
              <span>Tiếp: Ôn nhanh & Checklist</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      )}

      {/* TAB 4: Ôn nhanh & Checklist */}
      {activeTab === 'review' && (
        <section
          role="tabpanel"
          aria-label="Ôn nhanh và Checklist"
          className="min-w-0 max-w-full space-y-5"
        >
          {/* Mastery Selector */}
          <div className="rounded-xl border border-[#4f5b58] bg-[#2e383c] p-4 sm:p-5">
            <h3 className="text-base font-semibold text-[#e5dcc5]">
              Đánh giá mức độ làm chủ chủ đề
            </h3>
            <p className="mt-1 text-sm text-[#9da9a0]">
              Cập nhật tiến độ để Dashboard tự động tính % sẵn sàng trước ngày thi.
            </p>
            <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {MASTERY_OPTIONS.map((opt) => {
                const isSelected = currentMastery === opt.value;
                const Icon = opt.Icon;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => onSetMastery(topic.id, opt.value)}
                    aria-pressed={isSelected}
                    className={`flex min-h-[48px] items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition-colors ${
                      isSelected
                        ? opt.activeClass
                        : 'border-[#495156] bg-[#272e33] text-[#9da9a0] hover:bg-[#374145] hover:text-[#d3c6aa]'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Checklist */}
          <div className="rounded-xl border border-[#4f5b58] bg-[#2e383c] p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 text-base font-semibold text-[#e5dcc5]">
                <CheckSquare className="h-4 w-4 text-[#a7c080]" aria-hidden="true" />
                <span>Checklist kiểm tra nhanh</span>
              </h3>
              <span className="rounded-full border border-[#495156] bg-[#272e33] px-2.5 py-0.5 font-mono text-xs text-[#a7c080]">
                {checklistCompletedCount}/{topic.quickChecklist.length}
              </span>
            </div>

            <ul className="space-y-2">
              {topic.quickChecklist.map((item, idx) => {
                const key = getChecklistKey(topic.id, idx);
                const checked = !!store.checklist[key];
                return (
                  <li key={key}>
                    <button
                      type="button"
                      onClick={() => onToggleChecklist(topic.id, idx)}
                      aria-pressed={checked}
                      className={`flex min-h-[44px] w-full items-start gap-3 rounded-xl border p-3 text-left transition-colors ${
                        checked
                          ? 'border-[#a7c080]/45 bg-[#a7c080]/10 text-[#9da9a0]'
                          : 'border-[#495156] bg-[#272e33] text-[#d3c6aa] hover:border-[#4f5b58] hover:bg-[#374145]/60'
                      }`}
                    >
                      {checked ? (
                        <CheckSquare
                          className="mt-0.5 h-5 w-5 shrink-0 text-[#a7c080]"
                          aria-hidden="true"
                        />
                      ) : (
                        <Square
                          className="mt-0.5 h-5 w-5 shrink-0 text-[#859289]"
                          aria-hidden="true"
                        />
                      )}
                      <span
                        className={`min-w-0 flex-1 text-[15px] leading-relaxed break-words [overflow-wrap:anywhere] ${
                          checked ? 'line-through decoration-[#859289]' : ''
                        }`}
                      >
                        <MathText text={item} inline />
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Interactive Flashcards */}
          {topic.flashcards && topic.flashcards.length > 0 && (
            <FlashcardDeck
              topicId={topic.id}
              cards={topic.flashcards}
              knownIds={store.knownFlashcards}
              onToggleKnown={onToggleKnownFlashcard}
            />
          )}

          {/* Personal Notes */}
          <div className="rounded-xl border border-[#4f5b58] bg-[#2e383c] p-4 sm:p-5">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor={`note-${topic.id}`}
                className="text-base font-semibold text-[#e5dcc5]"
              >
                Ghi chú cá nhân
              </label>
              <span className="font-mono text-xs text-[#859289]">
                Tự động lưu vào trình duyệt ({currentNote.length} ký tự)
              </span>
            </div>
            <textarea
              id={`note-${topic.id}`}
              value={currentNote}
              onChange={(e) => onSetNote(topic.id, e.target.value)}
              placeholder="Ghi lại lỗi dễ nhầm, công thức cần nhớ riêng hoặc lưu ý của giảng viên cho chủ đề này..."
              rows={5}
              className="w-full rounded-xl border border-[#495156] bg-[#1e2326] p-3.5 text-[15px] leading-relaxed text-[#d3c6aa] placeholder:text-[#859289] focus:border-[#83c092] focus:outline-none"
            />
          </div>
        </section>
      )}

      {/* Prev / Next Topic Navigation */}
      {(prevTopic || nextTopic) && (
        <nav
          aria-label="Chuyển chủ đề trước hoặc sau"
          className="mt-8 grid grid-cols-1 gap-3 border-t border-[#495156] pt-6 sm:grid-cols-2"
        >
          {prevTopic ? (
            <button
              type="button"
              onClick={() => onSelectTopic(prevTopic.topicId)}
              className="flex min-h-[56px] flex-col items-start rounded-xl border border-[#495156] bg-[#2e383c] p-3.5 text-left transition-colors hover:border-[#83c092]/60 hover:bg-[#374145]"
            >
              <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase text-[#859289]">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Chủ đề trước ({prevTopic.subjectCode})
              </span>
              <span className="mt-1 line-clamp-1 text-sm font-medium text-[#d3c6aa]">
                {prevTopic.title}
              </span>
            </button>
          ) : (
            <div />
          )}

          {nextTopic && (
            <button
              type="button"
              onClick={() => onSelectTopic(nextTopic.topicId)}
              className="flex min-h-[56px] flex-col items-end rounded-xl border border-[#495156] bg-[#2e383c] p-3.5 text-right transition-colors hover:border-[#83c092]/60 hover:bg-[#374145]"
            >
              <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase text-[#859289]">
                Chủ đề tiếp ({nextTopic.subjectCode})
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="mt-1 line-clamp-1 text-sm font-medium text-[#d3c6aa]">
                {nextTopic.title}
              </span>
            </button>
          )}
        </nav>
      )}
    </article>
  );
};

export default TopicView;
