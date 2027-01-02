import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Brain,
  CheckCircle2,
  CheckSquare,
  ChevronDown,
  ChevronUp,
  Clock,
  Eye,
  FileText,
  Flag,
  Grid2X2,
  Info,
  ListChecks,
  Pause,
  PenTool,
  Play,
  RotateCcw,
  Send,
  Square,
  X,
  XCircle,
} from 'lucide-react';
import type {
  EverforestAccent,
  ExamPrepGuide,
  MockExam,
  MockExamAttempt,
  MockExamQuestion,
  MockRubricStep,
  Subject,
} from '../types/exam';
import { MathText } from './MathText';
import { CodeBlock } from './CodeBlock';
import { DiagramBlock } from './DiagramBlock';
import { FigureBlock } from './FigureBlock';
import { ContentRenderer } from './ContentRenderer';
import { ExamPrepPanel } from './ExamPrepPanel';
import { isShortAnswerCorrect } from '../utils/examGrading';

interface MockExamRunnerProps {
  exam: MockExam;
  subject: Subject;
  initialAttempt?: MockExamAttempt | null;
  prepGuide?: ExamPrepGuide;
  initialPrepMode?: boolean;
  onExitPrepMode?: () => void;
  onRecordAttempt: (attempt: MockExamAttempt) => void;
  onUpdateAttempt: (attempt: MockExamAttempt) => void;
  onStartFreshAttempt?: () => void;
  onBackToHub: () => void;
  onSelectTopic: (topicId: string) => void;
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

const KIND_BADGE: Record<
  MockExamQuestion['kind'],
  { label: string; cls: string }
> = {
  mcq_single: {
    label: '1 lựa chọn',
    cls: 'border-[#7fbbb3]/45 bg-[#7fbbb3]/15 text-[#7fbbb3]',
  },
  mcq_multi: {
    label: 'Nhiều lựa chọn',
    cls: 'border-[#d699b6]/45 bg-[#d699b6]/15 text-[#d699b6]',
  },
  short_answer: {
    label: 'Trả lời ngắn',
    cls: 'border-[#83c092]/45 bg-[#83c092]/15 text-[#83c092]',
  },
  written: {
    label: 'Tự luận',
    cls: 'border-[#dbbc7f]/45 bg-[#dbbc7f]/15 text-[#dbbc7f]',
  },
};

function roundPoints(val: number): number {
  return Math.round(val * 1000) / 1000;
}

function formatPoints(val: number): string {
  const rounded = roundPoints(val);
  const hasThousandths = Math.abs(rounded * 100 - Math.round(rounded * 100)) > 1e-6;
  return hasThousandths ? rounded.toFixed(3) : rounded.toFixed(2);
}

function formatTimerMmSs(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

const INSTANT_FEEDBACK_STORAGE_KEY = 'hcmus_endterm_mcq_instant_feedback';

function loadInstantFeedbackPreference(): boolean {
  try {
    return window.localStorage.getItem(INSTANT_FEEDBACK_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function isAutoQuestionCorrect(
  q: MockExamQuestion,
  pickedLabels: string[],
  shortAnswer?: string
): boolean {
  if (q.kind === 'short_answer') {
    return isShortAnswerCorrect(shortAnswer, q.acceptedAnswers);
  }
  if (q.kind === 'written' || !q.options || q.options.length === 0) return false;
  const expected = q.options
    .filter((o) => o.isCorrect)
    .map((o) => o.label)
    .sort();
  const picked = Array.from(new Set(pickedLabels)).sort();
  if (expected.length === 0 || expected.length !== picked.length) return false;
  return expected.every((label, i) => label === picked[i]);
}

function computeScores(
  exam: MockExam,
  answers: Record<string, string[]>,
  shortAnswers: Record<string, string>,
  writtenScores: Record<string, number>
): {
  earnedPoints: number;
  autoEarnedPoints: number;
  writtenEarnedPoints: number;
  correctCount: number;
  totalAutoGraded: number;
  totalWritten: number;
  hasShortAnswer: boolean;
  hasMcq: boolean;
} {
  let autoEarnedPoints = 0;
  let writtenEarnedPoints = 0;
  let correctCount = 0;
  let totalAutoGraded = 0;
  let totalWritten = 0;
  let hasShortAnswer = false;
  let hasMcq = false;

  for (const q of exam.questions) {
    if (q.kind === 'written') {
      totalWritten += 1;
      const rawScore = writtenScores[q.id] ?? 0;
      writtenEarnedPoints += Math.max(0, Math.min(q.points, rawScore));
    } else {
      totalAutoGraded += 1;
      if (q.kind === 'short_answer') hasShortAnswer = true;
      else hasMcq = true;
      if (isAutoQuestionCorrect(q, answers[q.id] ?? [], shortAnswers[q.id])) {
        correctCount += 1;
        autoEarnedPoints += q.points;
      }
    }
  }

  return {
    earnedPoints: roundPoints(
      Math.min(exam.totalPoints, autoEarnedPoints + writtenEarnedPoints)
    ),
    autoEarnedPoints: roundPoints(autoEarnedPoints),
    writtenEarnedPoints: roundPoints(writtenEarnedPoints),
    correctCount,
    totalAutoGraded,
    totalWritten,
    hasShortAnswer,
    hasMcq,
  };
}

export const MockExamRunner: React.FC<MockExamRunnerProps> = ({
  exam,
  subject,
  initialAttempt = null,
  prepGuide,
  initialPrepMode = false,
  onExitPrepMode,
  onRecordAttempt,
  onUpdateAttempt,
  onStartFreshAttempt,
  onBackToHub,
  onSelectTopic,
}) => {
  const totalDurationSec = Math.max(60, exam.durationMinutes * 60);

  const [mode, setMode] = useState<'prep' | 'taking' | 'review'>(() =>
    initialAttempt
      ? 'review'
      : initialPrepMode && prepGuide
      ? 'prep'
      : 'taking'
  );
  const [showEmbeddedPrep, setShowEmbeddedPrep] = useState(false);
  const [activeAttempt, setActiveAttempt] = useState<MockExamAttempt | null>(
    initialAttempt
  );
  const [remainingSeconds, setRemainingSeconds] = useState<number>(
    initialAttempt
      ? Math.max(0, totalDurationSec - initialAttempt.elapsedSeconds)
      : totalDurationSec
  );
  const [isPaused, setIsPaused] = useState(false);
  const [isTimeUp, setIsTimeUp] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string[]>>(
    initialAttempt?.answers ?? {}
  );
  const [shortAnswers, setShortAnswers] = useState<Record<string, string>>(
    initialAttempt?.shortAnswers ?? {}
  );
  const [writtenNotes, setWrittenNotes] = useState<Record<string, string>>(
    initialAttempt?.writtenNotes ?? {}
  );
  const [writtenScores, setWrittenScores] = useState<Record<string, number>>(
    initialAttempt?.writtenScores ?? {}
  );
  const [checkedRubrics, setCheckedRubrics] = useState<Record<string, string[]>>(
    initialAttempt?.checkedRubrics ?? {}
  );
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [showInstructions, setShowInstructions] = useState<boolean>(
    !initialAttempt
  );
  const [isMobilePaletteOpen, setIsMobilePaletteOpen] = useState(false);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [instantFeedback, setInstantFeedback] = useState<boolean>(() =>
    loadInstantFeedbackPreference()
  );
  const [revealedQuestions, setRevealedQuestions] = useState<
    Record<string, boolean>
  >({});
  const [expandedSolutions, setExpandedSolutions] = useState<
    Record<string, boolean>
  >(() => {
    if (!initialAttempt) return {};
    const allOpen: Record<string, boolean> = {};
    for (const q of exam.questions) allOpen[q.id] = true;
    return allOpen;
  });

  const prevExamIdRef = useRef<string>(exam.id);
  const activeAttemptRef = useRef<MockExamAttempt | null>(initialAttempt);
  const answersRef = useRef<Record<string, string[]>>(
    initialAttempt?.answers ?? {}
  );
  const shortAnswersRef = useRef<Record<string, string>>(
    initialAttempt?.shortAnswers ?? {}
  );
  const writtenScoresRef = useRef<Record<string, number>>(
    initialAttempt?.writtenScores ?? {}
  );
  const checkedRubricsRef = useRef<Record<string, string[]>>(
    initialAttempt?.checkedRubrics ?? {}
  );
  const revealedQuestionsRef = useRef<Record<string, boolean>>({});

  const hasMcqQuestions = useMemo(
    () =>
      exam.questions.some(
        (q) => q.kind === 'mcq_single' || q.kind === 'mcq_multi'
      ),
    [exam.questions]
  );

  // Sync state when switching exam, toggling prep route, or opening a saved attempt
  useEffect(() => {
    const examChanged = prevExamIdRef.current !== exam.id;
    prevExamIdRef.current = exam.id;
    const shouldStartPrep = !initialAttempt && initialPrepMode && Boolean(prepGuide);

    if (initialAttempt && initialAttempt.examId === exam.id) {
      if (!examChanged && activeAttemptRef.current?.id === initialAttempt.id && mode === 'review') {
        return;
      }
      const nextAnswers = initialAttempt.answers ?? {};
      const nextShortAnswers = initialAttempt.shortAnswers ?? {};
      const nextWrittenScores = initialAttempt.writtenScores ?? {};
      const nextCheckedRubrics = initialAttempt.checkedRubrics ?? {};
      activeAttemptRef.current = initialAttempt;
      answersRef.current = nextAnswers;
      shortAnswersRef.current = nextShortAnswers;
      writtenScoresRef.current = nextWrittenScores;
      checkedRubricsRef.current = nextCheckedRubrics;
      revealedQuestionsRef.current = {};
      setMode('review');
      setActiveAttempt(initialAttempt);
      setRemainingSeconds(
        Math.max(0, totalDurationSec - initialAttempt.elapsedSeconds)
      );
      setIsPaused(false);
      setIsTimeUp(false);
      setAnswers(nextAnswers);
      setShortAnswers(nextShortAnswers);
      setWrittenNotes(initialAttempt.writtenNotes ?? {});
      setWrittenScores(nextWrittenScores);
      setCheckedRubrics(nextCheckedRubrics);
      setFlagged({});
      setRevealedQuestions({});
      setShowInstructions(false);
      setShowEmbeddedPrep(false);
      setIsSubmitModalOpen(false);
      const allOpen: Record<string, boolean> = {};
      for (const q of exam.questions) allOpen[q.id] = true;
      setExpandedSolutions(allOpen);
    } else if (shouldStartPrep) {
      if (!examChanged && mode === 'prep') {
        return;
      }
      activeAttemptRef.current = null;
      answersRef.current = {};
      shortAnswersRef.current = {};
      writtenScoresRef.current = {};
      checkedRubricsRef.current = {};
      revealedQuestionsRef.current = {};
      setMode('prep');
      setActiveAttempt(null);
      setRemainingSeconds(totalDurationSec);
      setIsPaused(false);
      setIsTimeUp(false);
      setAnswers({});
      setShortAnswers({});
      setWrittenNotes({});
      setWrittenScores({});
      setCheckedRubrics({});
      setFlagged({});
      setRevealedQuestions({});
      setShowInstructions(true);
      setShowEmbeddedPrep(false);
      setIsSubmitModalOpen(false);
      setExpandedSolutions({});
    } else if (examChanged || mode !== 'taking') {
      activeAttemptRef.current = null;
      answersRef.current = {};
      shortAnswersRef.current = {};
      writtenScoresRef.current = {};
      checkedRubricsRef.current = {};
      revealedQuestionsRef.current = {};
      setMode('taking');
      setActiveAttempt(null);
      setRemainingSeconds(totalDurationSec);
      setIsPaused(false);
      setIsTimeUp(false);
      setAnswers({});
      setShortAnswers({});
      setWrittenNotes({});
      setWrittenScores({});
      setCheckedRubrics({});
      setFlagged({});
      setRevealedQuestions({});
      setShowInstructions(true);
      setShowEmbeddedPrep(false);
      setIsSubmitModalOpen(false);
      setExpandedSolutions({});
    }
  }, [exam.id, initialAttempt?.id, initialPrepMode, Boolean(prepGuide), totalDurationSec]);

  // Countdown timer tick while taking exam
  useEffect(() => {
    if (mode !== 'taking' || isPaused) return;
    if (remainingSeconds <= 0) {
      setIsTimeUp(true);
      setIsSubmitModalOpen(true);
      return;
    }

    const id = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          setIsTimeUp(true);
          setIsSubmitModalOpen(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(id);
  }, [mode, isPaused, remainingSeconds]);

  // Close mobile palette / submit modal on Escape (locked when timer hits 00:00)
  useEffect(() => {
    if (!isMobilePaletteOpen && !isSubmitModalOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobilePaletteOpen(false);
        if (!isTimeUp) {
          setIsSubmitModalOpen(false);
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isMobilePaletteOpen, isSubmitModalOpen, isTimeUp]);

  const isQuestionAnswered = (q: MockExamQuestion): boolean => {
    if (q.kind === 'written') {
      return (writtenNotes[q.id] ?? '').trim().length > 0;
    }
    if (q.kind === 'short_answer') {
      return (shortAnswers[q.id] ?? '').trim().length > 0;
    }
    return (answers[q.id]?.length ?? 0) > 0;
  };

  const progressSummary = useMemo(() => {
    let answered = 0;
    let flaggedCount = 0;
    let revealedCount = 0;
    let revealedCorrect = 0;
    for (const q of exam.questions) {
      if (isQuestionAnswered(q)) answered += 1;
      if (flagged[q.id]) flaggedCount += 1;
      if (q.kind !== 'written' && revealedQuestions[q.id]) {
        revealedCount += 1;
        if (isAutoQuestionCorrect(q, answers[q.id] ?? [], shortAnswers[q.id])) {
          revealedCorrect += 1;
        }
      }
    }
    return {
      total: exam.questions.length,
      answered,
      unanswered: exam.questions.length - answered,
      flaggedCount,
      revealedCount,
      revealedCorrect,
      revealedWrong: revealedCount - revealedCorrect,
    };
  }, [exam.questions, answers, shortAnswers, writtenNotes, flagged, revealedQuestions]);

  const liveScoreSummary = useMemo(
    () => computeScores(exam, answers, shortAnswers, writtenScores),
    [exam, answers, shortAnswers, writtenScores]
  );

  const expandedSolutionsCount = useMemo(
    () =>
      exam.questions.reduce(
        (count, q) => count + (expandedSolutions[q.id] ? 1 : 0),
        0
      ),
    [exam.questions, expandedSolutions]
  );

  const areAllSolutionsExpanded =
    exam.questions.length > 0 && expandedSolutionsCount === exam.questions.length;

  const handleToggleAllSolutions = () => {
    if (areAllSolutionsExpanded) {
      setExpandedSolutions({});
    } else {
      const allOpen: Record<string, boolean> = {};
      for (const q of exam.questions) allOpen[q.id] = true;
      setExpandedSolutions(allOpen);
    }
  };

  const handleToggleInstantFeedback = () => {
    setInstantFeedback((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(
          INSTANT_FEEDBACK_STORAGE_KEY,
          next ? '1' : '0'
        );
      } catch {
        // Ignore storage restrictions
      }
      return next;
    });
  };

  const revealQuestion = (questionId: string) => {
    if (mode !== 'taking' || revealedQuestionsRef.current[questionId]) return;
    const nextRevealed = { ...revealedQuestionsRef.current, [questionId]: true };
    revealedQuestionsRef.current = nextRevealed;
    setRevealedQuestions(nextRevealed);
    setExpandedSolutions((prev) => ({ ...prev, [questionId]: true }));
  };

  const handleSelectSingle = (questionId: string, label: string) => {
    if (mode !== 'taking' || revealedQuestionsRef.current[questionId]) return;
    const next = { ...answersRef.current, [questionId]: [label] };
    answersRef.current = next;
    setAnswers(next);
    if (instantFeedback) {
      revealQuestion(questionId);
    }
  };

  const handleToggleMulti = (questionId: string, label: string) => {
    if (mode !== 'taking' || revealedQuestionsRef.current[questionId]) return;
    const current = answersRef.current[questionId] ?? [];
    const exists = current.includes(label);
    const updatedChoice = exists
      ? current.filter((l) => l !== label)
      : [...current, label];
    const next = { ...answersRef.current, [questionId]: updatedChoice };
    answersRef.current = next;
    setAnswers(next);
  };

  const handleChangeShortAnswer = (questionId: string, value: string) => {
    if (mode !== 'taking' || revealedQuestionsRef.current[questionId]) return;
    const next = { ...shortAnswersRef.current, [questionId]: value };
    shortAnswersRef.current = next;
    setShortAnswers(next);
  };

  const handleToggleFlag = (questionId: string) => {
    setFlagged((prev) => ({ ...prev, [questionId]: !prev[questionId] }));
  };

  const handleSubmitExam = () => {
    const elapsedSeconds = Math.max(1, totalDurationSec - remainingSeconds);
    const currentAnswers = answersRef.current;
    const currentShortAnswers = shortAnswersRef.current;
    const currentWrittenScores = writtenScoresRef.current;
    const currentCheckedRubrics = checkedRubricsRef.current;
    const summary = computeScores(
      exam,
      currentAnswers,
      currentShortAnswers,
      currentWrittenScores
    );
    const newAttempt: MockExamAttempt = {
      id: `att-${exam.id}-${Date.now()}`,
      examId: exam.id,
      subjectCode: exam.subjectCode,
      submittedAt: new Date().toISOString(),
      elapsedSeconds,
      earnedPoints: summary.earnedPoints,
      totalPoints: exam.totalPoints,
      correctCount: summary.correctCount,
      totalAutoGraded: summary.totalAutoGraded,
      answers: currentAnswers,
      shortAnswers: currentShortAnswers,
      writtenNotes,
      writtenScores: currentWrittenScores,
      checkedRubrics: currentCheckedRubrics,
    };

    activeAttemptRef.current = newAttempt;
    revealedQuestionsRef.current = {};
    onRecordAttempt(newAttempt);
    setActiveAttempt(newAttempt);
    setMode('review');
    setRevealedQuestions({});
    setIsSubmitModalOpen(false);
    setIsPaused(false);
    const allOpen: Record<string, boolean> = {};
    for (const q of exam.questions) allOpen[q.id] = true;
    setExpandedSolutions(allOpen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartFromPrep = () => {
    activeAttemptRef.current = null;
    answersRef.current = {};
    shortAnswersRef.current = {};
    writtenScoresRef.current = {};
    checkedRubricsRef.current = {};
    revealedQuestionsRef.current = {};
    setRemainingSeconds(totalDurationSec);
    setIsPaused(false);
    setIsTimeUp(false);
    setAnswers({});
    setShortAnswers({});
    setWrittenNotes({});
    setWrittenScores({});
    setCheckedRubrics({});
    setFlagged({});
    setRevealedQuestions({});
    setExpandedSolutions({});
    setShowEmbeddedPrep(false);
    setShowInstructions(true);
    setIsSubmitModalOpen(false);
    setMode('taking');
    onExitPrepMode?.();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetakeExam = () => {
    activeAttemptRef.current = null;
    answersRef.current = {};
    shortAnswersRef.current = {};
    writtenScoresRef.current = {};
    checkedRubricsRef.current = {};
    revealedQuestionsRef.current = {};
    setMode('taking');
    setActiveAttempt(null);
    setRemainingSeconds(totalDurationSec);
    setIsPaused(false);
    setIsTimeUp(false);
    setAnswers({});
    setShortAnswers({});
    setWrittenNotes({});
    setWrittenScores({});
    setCheckedRubrics({});
    setFlagged({});
    setRevealedQuestions({});
    setShowEmbeddedPrep(false);
    setExpandedSolutions({});
    setIsSubmitModalOpen(false);
    onStartFreshAttempt?.();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleRubricStep = (
    question: MockExamQuestion,
    step: MockRubricStep
  ) => {
    const currentAttempt = activeAttemptRef.current;
    if (mode !== 'review' || !currentAttempt) return;
    const prevChecked = checkedRubricsRef.current[question.id] ?? [];
    const exists = prevChecked.includes(step.id);
    const nextChecked = exists
      ? prevChecked.filter((id) => id !== step.id)
      : [...prevChecked, step.id];

    const nextCheckedMap = {
      ...checkedRubricsRef.current,
      [question.id]: nextChecked,
    };

    const qPoints = roundPoints(
      Math.min(
        question.points,
        (question.rubricSteps ?? [])
          .filter((s) => nextChecked.includes(s.id))
          .reduce((acc, s) => acc + s.points, 0)
      )
    );

    const nextWrittenScores = {
      ...writtenScoresRef.current,
      [question.id]: qPoints,
    };

    const updatedSummary = computeScores(
      exam,
      answersRef.current,
      shortAnswersRef.current,
      nextWrittenScores
    );
    const updatedAttempt: MockExamAttempt = {
      ...currentAttempt,
      earnedPoints: updatedSummary.earnedPoints,
      correctCount: updatedSummary.correctCount,
      shortAnswers: shortAnswersRef.current,
      writtenScores: nextWrittenScores,
      checkedRubrics: nextCheckedMap,
    };

    checkedRubricsRef.current = nextCheckedMap;
    writtenScoresRef.current = nextWrittenScores;
    activeAttemptRef.current = updatedAttempt;

    setCheckedRubrics(nextCheckedMap);
    setWrittenScores(nextWrittenScores);
    setActiveAttempt(updatedAttempt);
    onUpdateAttempt(updatedAttempt);
  };

  const scrollToQuestion = (qNum: number) => {
    setIsMobilePaletteOpen(false);
    const el = document.getElementById(`q-${qNum}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const timerColorClass =
    remainingSeconds < 300
      ? 'border-[#e67e80]/60 bg-[#e67e80]/15 text-[#e67e80]'
      : remainingSeconds < 600
      ? 'border-[#e69875]/60 bg-[#e69875]/15 text-[#e69875]'
      : 'border-[#83c092]/50 bg-[#83c092]/15 text-[#83c092]';

  const renderPaletteGrid = () => (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[11px] text-[#9da9a0]">
        {mode === 'taking' ? (
          <>
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-sm border border-[#83c092]/60 bg-[#83c092]/20" />
              Đã làm ({progressSummary.answered})
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-sm border border-[#4f5b58] bg-[#272e33]" />
              Chưa làm ({progressSummary.unanswered})
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#dbbc7f]" />
              Gắn cờ ({progressSummary.flaggedCount})
            </span>
            {progressSummary.revealedCount > 0 && (
              <>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-sm bg-[#a7c080]" />
                  Đúng ({progressSummary.revealedCorrect})
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-sm bg-[#e67e80]" />
                  Sai ({progressSummary.revealedWrong})
                </span>
              </>
            )}
          </>
        ) : (
          <>
            {liveScoreSummary.totalAutoGraded > 0 && (
              <>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-sm bg-[#a7c080]" />
                  Đúng ({liveScoreSummary.correctCount})
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-sm bg-[#e67e80]" />
                  Sai ({liveScoreSummary.totalAutoGraded - liveScoreSummary.correctCount})
                </span>
              </>
            )}
            {liveScoreSummary.totalWritten > 0 && (
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-sm bg-[#7fbbb3]" />
                Tự luận ({liveScoreSummary.totalWritten})
              </span>
            )}
          </>
        )}
      </div>

      <div className="grid grid-cols-5 gap-1.5">
        {exam.questions.map((q) => {
          const answered = isQuestionAnswered(q);
          const isFlagged = !!flagged[q.id];
          let cls =
            'border-[#495156] bg-[#272e33] text-[#9da9a0] hover:border-[#83c092]/60 hover:text-[#e5dcc5]';

          if (mode === 'taking') {
            if (q.kind !== 'written' && revealedQuestions[q.id]) {
              if (
                isAutoQuestionCorrect(q, answers[q.id] ?? [], shortAnswers[q.id])
              ) {
                cls =
                  'border-[#a7c080] bg-[#a7c080] text-[#1e2326] font-bold';
              } else {
                cls =
                  'border-[#e67e80] bg-[#e67e80] text-[#1e2326] font-bold';
              }
            } else if (isFlagged) {
              cls =
                'border-[#dbbc7f] bg-[#dbbc7f]/20 text-[#dbbc7f] font-semibold';
            } else if (answered) {
              cls =
                'border-[#83c092]/60 bg-[#83c092]/20 text-[#83c092] font-semibold';
            }
          } else {
            if (q.kind === 'written') {
              const hasSelfGraded = (checkedRubrics[q.id]?.length ?? 0) > 0;
              cls = hasSelfGraded
                ? 'border-[#7fbbb3] bg-[#7fbbb3]/20 text-[#7fbbb3] font-semibold'
                : 'border-[#dbbc7f]/60 bg-[#dbbc7f]/15 text-[#dbbc7f] font-semibold';
            } else if (
              isAutoQuestionCorrect(q, answers[q.id] ?? [], shortAnswers[q.id])
            ) {
              cls =
                'border-[#a7c080] bg-[#a7c080]/20 text-[#a7c080] font-semibold';
            } else {
              cls =
                'border-[#e67e80] bg-[#e67e80]/20 text-[#e67e80] font-semibold';
            }
          }

          return (
            <button
              key={q.id}
              type="button"
              onClick={() => scrollToQuestion(q.number)}
              aria-label={`Đi tới câu ${q.number}`}
              className={`relative inline-flex min-h-[44px] min-w-[44px] xl:min-h-[40px] xl:min-w-0 items-center justify-center rounded-lg border font-mono text-xs transition-colors ${cls}`}
            >
              {q.number}
              {mode === 'taking' && isFlagged && (
                <span
                  className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-[#dbbc7f] ring-1 ring-[#1e2326]"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="min-w-0 max-w-full pb-16">
      {/* Sticky Exam Control Bar */}
      <div className="sticky top-14 z-20 border-b border-[#495156] bg-[#1e2326]/95 backdrop-blur-sm">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-2 px-3 py-2 sm:px-6">
          <div className="flex min-w-0 items-center gap-2">
            <button
              type="button"
              onClick={onBackToHub}
              aria-label="Quay về kho đề thi mẫu"
              className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[#495156] bg-[#272e33] px-2.5 text-xs font-mono text-[#d3c6aa] transition-colors hover:border-[#83c092]/60 hover:bg-[#374145]"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Kho đề</span>
            </button>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-bold ${ACCENT_BADGE[subject.accentColor]}`}
                >
                  {exam.subjectCode}
                </span>
                {exam.isDemo && (
                  <span className="rounded border border-[#dbbc7f]/45 bg-[#dbbc7f]/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#dbbc7f]">
                    [Đề Demo]
                  </span>
                )}
              </div>
              <p className="truncate text-xs sm:text-sm font-semibold text-[#e5dcc5] max-w-[160px] sm:max-w-xs md:max-w-md">
                {exam.title}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {mode === 'prep' ? (
              <>
                <span className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#7fbbb3]/50 bg-[#7fbbb3]/15 px-2.5 sm:px-3 font-mono text-xs font-semibold text-[#7fbbb3]">
                  <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    <span className="hidden sm:inline">Chưa bấm giờ · </span>
                    {exam.durationMinutes}:00
                  </span>
                </span>

                <button
                  type="button"
                  onClick={handleStartFromPrep}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#a7c080] bg-[#a7c080] px-3 sm:px-4 font-mono text-xs sm:text-sm font-bold text-[#1e2326] transition-opacity hover:opacity-90"
                >
                  <Play className="h-4 w-4 fill-current shrink-0" aria-hidden="true" />
                  <span>Bắt đầu làm bài</span>
                </button>
              </>
            ) : mode === 'taking' ? (
              <>
                {/* Live Timer */}
                <div
                  aria-label="Đồng hồ đếm ngược"
                  className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border px-2.5 sm:px-3 font-mono text-xs sm:text-sm font-bold ${timerColorClass}`}
                >
                  <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{formatTimerMmSs(remainingSeconds)}</span>
                </div>

                {/* Pause / Resume */}
                <button
                  type="button"
                  onClick={() => setIsPaused((prev) => !prev)}
                  aria-label={isPaused ? 'Tiếp tục bấm giờ' : 'Tạm dừng đồng hồ'}
                  title={isPaused ? 'Tiếp tục' : 'Tạm dừng'}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#495156] bg-[#272e33] text-[#d3c6aa] transition-colors hover:border-[#83c092]/60 hover:bg-[#374145]"
                >
                  {isPaused ? (
                    <Play className="h-4 w-4 text-[#a7c080]" aria-hidden="true" />
                  ) : (
                    <Pause className="h-4 w-4 text-[#dbbc7f]" aria-hidden="true" />
                  )}
                </button>

                {/* Answered counter on md+ */}
                <span className="hidden md:inline-flex min-h-[44px] items-center rounded-lg border border-[#495156] bg-[#272e33] px-3 font-mono text-xs text-[#9da9a0]">
                  {progressSummary.answered}/{progressSummary.total} câu
                </span>

                {/* Mobile/Tablet Palette Toggle */}
                <button
                  type="button"
                  onClick={() => setIsMobilePaletteOpen(true)}
                  aria-label="Mở bảng điều hướng câu hỏi"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#495156] bg-[#272e33] px-2.5 text-xs font-mono text-[#d3c6aa] transition-colors hover:border-[#83c092]/60 hover:bg-[#374145] xl:hidden"
                >
                  <Grid2X2 className="h-4 w-4 text-[#83c092]" aria-hidden="true" />
                  <span className="hidden sm:inline">
                    {progressSummary.answered}/{progressSummary.total}
                  </span>
                </button>

                {/* Submit CTA */}
                <button
                  type="button"
                  onClick={() => setIsSubmitModalOpen(true)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#a7c080] bg-[#a7c080] px-3 sm:px-4 font-mono text-xs sm:text-sm font-bold text-[#1e2326] transition-opacity hover:opacity-90"
                >
                  <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Nộp bài</span>
                </button>
              </>
            ) : (
              <>
                <span className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#a7c080]/55 bg-[#a7c080]/15 px-3 font-mono text-xs sm:text-sm font-bold text-[#a7c080]">
                  <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {formatPoints(liveScoreSummary.earnedPoints)}/{exam.totalPoints}đ
                  </span>
                </span>

                <button
                  type="button"
                  onClick={() => setIsMobilePaletteOpen(true)}
                  aria-label="Mở bảng câu hỏi"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#495156] bg-[#272e33] text-[#d3c6aa] hover:border-[#83c092]/60 xl:hidden"
                >
                  <Grid2X2 className="h-4 w-4 text-[#83c092]" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={handleRetakeExam}
                  aria-label="Làm lại đề này"
                  title="Làm lại đề này"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#83c092]/60 bg-[#83c092]/15 px-3 font-mono text-xs font-semibold text-[#83c092] transition-colors hover:bg-[#83c092]/25"
                >
                  <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="hidden sm:inline">Làm lại đề này</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Standalone Pre-Exam Theory Mode OR Main Content + Desktop Right Navigator */}
      {mode === 'prep' && prepGuide ? (
        <div className="mx-auto w-full max-w-4xl min-w-0 px-3.5 py-5 sm:px-6">
          <ExamPrepPanel
            guide={prepGuide}
            exam={exam}
            variant="standalone"
            onSelectTopic={onSelectTopic}
            onStartTimedExam={handleStartFromPrep}
          />
        </div>
      ) : (
      <div className="mx-auto flex w-full max-w-7xl min-w-0 items-start gap-6 px-3.5 py-5 sm:px-6">
        {/* Left/Main Exam Column */}
        <div className="min-w-0 max-w-full flex-1 space-y-5">
          {/* Paused Notice */}
          {mode === 'taking' && isPaused && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#dbbc7f]/50 bg-[#dbbc7f]/15 p-3.5 text-sm text-[#dbbc7f]">
              <span>Đồng hồ đang tạm dừng. Nhấn Tiếp tục khi bạn sẵn sàng làm bài tiếp.</span>
              <button
                type="button"
                onClick={() => setIsPaused(false)}
                className="inline-flex min-h-[44px] sm:min-h-[36px] items-center gap-1.5 rounded-lg border border-[#dbbc7f] bg-[#dbbc7f] px-3.5 py-1.5 font-mono text-xs font-bold text-[#1e2326]"
              >
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>Tiếp tục</span>
              </button>
            </div>
          )}

          {/* Review Mode Result Summary Banner */}
          {mode === 'review' && (
            <section
              aria-label="Kết quả bài thi thử"
              className="rounded-2xl border border-[#a7c080]/55 bg-[#2e383c] p-4 sm:p-6 space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-[#a7c080]/45 bg-[#a7c080]/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#a7c080]">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    {liveScoreSummary.totalWritten > 0
                      ? 'Chế độ xem bài & Tự chấm'
                      : 'Chế độ xem bài & Đáp án chi tiết'}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#e5dcc5]">
                    Tổng điểm:{' '}
                    <span className="font-mono text-[#a7c080]">
                      {formatPoints(liveScoreSummary.earnedPoints)} /{' '}
                      {exam.totalPoints.toFixed(1)} điểm
                    </span>
                  </h2>
                  {activeAttempt && (
                    <p className="font-mono text-xs text-[#9da9a0]">
                      Thời gian làm bài:{' '}
                      {formatTimerMmSs(activeAttempt.elapsedSeconds)} /{' '}
                      {exam.durationMinutes}:00
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleToggleAllSolutions}
                    aria-pressed={areAllSolutionsExpanded}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#83c092]/55 bg-[#83c092]/15 px-4 py-2 text-sm font-semibold text-[#83c092] transition-colors hover:bg-[#83c092]/25"
                  >
                    {areAllSolutionsExpanded ? (
                      <>
                        <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Thu gọn tất cả lời giải</span>
                      </>
                    ) : (
                      <>
                        <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Mở tất cả lời giải</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleRetakeExam}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#a7c080]/60 bg-[#a7c080]/20 px-4 py-2 text-sm font-semibold text-[#a7c080] transition-colors hover:bg-[#a7c080]/30"
                  >
                    <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Làm lại đề này</span>
                  </button>
                  <button
                    type="button"
                    onClick={onBackToHub}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#495156] bg-[#272e33] px-4 py-2 text-sm font-medium text-[#d3c6aa] transition-colors hover:border-[#83c092]/60 hover:bg-[#374145]"
                  >
                    <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Về kho đề thi</span>
                  </button>
                </div>
              </div>

              <div
                className={`grid grid-cols-1 gap-2.5 ${
                  liveScoreSummary.totalWritten > 0 && liveScoreSummary.totalAutoGraded > 0
                    ? 'sm:grid-cols-3'
                    : 'sm:grid-cols-2'
                }`}
              >
                {liveScoreSummary.totalAutoGraded > 0 && (
                  <div className="rounded-xl border border-[#495156] bg-[#272e33] p-3">
                    <div className="font-mono text-[11px] uppercase text-[#859289]">
                      {liveScoreSummary.hasMcq && liveScoreSummary.hasShortAnswer
                        ? 'Tự động chấm (TN & TLN)'
                        : liveScoreSummary.hasShortAnswer
                        ? 'Trả lời ngắn tự chấm'
                        : 'Trắc nghiệm tự chấm'}
                    </div>
                    <div className="mt-1 font-mono text-base font-bold text-[#a7c080]">
                      {liveScoreSummary.correctCount}/
                      {liveScoreSummary.totalAutoGraded} câu đúng
                    </div>
                    <div className="font-mono text-xs text-[#9da9a0]">
                      +{formatPoints(liveScoreSummary.autoEarnedPoints)} điểm
                    </div>
                  </div>
                )}

                {liveScoreSummary.totalWritten > 0 && (
                  <div className="rounded-xl border border-[#495156] bg-[#272e33] p-3">
                    <div className="font-mono text-[11px] uppercase text-[#859289]">
                      Tự luận (tự chấm rubric)
                    </div>
                    <div className="mt-1 font-mono text-base font-bold text-[#7fbbb3]">
                      +{formatPoints(liveScoreSummary.writtenEarnedPoints)} điểm
                    </div>
                    <div className="text-xs text-[#9da9a0]">
                      Tick từng ý trong thang điểm bên dưới để cập nhật điểm
                    </div>
                  </div>
                )}

                <div className="rounded-xl border border-[#495156] bg-[#272e33] p-3">
                  <div className="font-mono text-[11px] uppercase text-[#859289]">
                    Trạng thái lưu
                  </div>
                  <div className="mt-1 font-mono text-sm font-semibold text-[#83c092]">
                    Đã lưu cục bộ ✓
                  </div>
                  <div className="text-xs text-[#9da9a0]">
                    {liveScoreSummary.totalWritten > 0
                      ? 'Tự động đồng bộ khi thay đổi rubric tự chấm'
                      : 'Kết quả & lựa chọn đã được lưu tự động trong trình duyệt'}
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Instant Feedback Mode Toggle Banner (MCQ exams only, taking mode) */}
          {mode === 'taking' && hasMcqQuestions && (
            <section
              aria-label="Tùy chọn xem đáp án ngay"
              className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3 transition-colors ${
                instantFeedback
                  ? 'border-[#83c092]/55 bg-[#83c092]/10'
                  : 'border-[#4f5b58] bg-[#2e383c]/85'
              }`}
            >
              <div className="min-w-0 flex-1 space-y-0.5">
                <div className="flex flex-wrap items-center gap-2">
                  <Eye
                    className={`h-4 w-4 shrink-0 ${
                      instantFeedback ? 'text-[#83c092]' : 'text-[#9da9a0]'
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    id="mock-instant-feedback-label"
                    className="text-sm font-semibold text-[#e5dcc5]"
                  >
                    Xem đáp án ngay sau khi chọn
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[#9da9a0] break-words [overflow-wrap:anywhere]">
                  {instantFeedback
                    ? 'Câu 1 chọn hiện đáp án & lời giải ngay khi bấm; câu nhiều chọn bấm «Kiểm tra đáp án» sau khi chọn đủ ý.'
                    : 'Chế độ phòng thi thật — ẩn đáp án cho đến khi nộp bài.'}
                </p>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={instantFeedback}
                aria-labelledby="mock-instant-feedback-label"
                onClick={handleToggleInstantFeedback}
                className={`inline-flex min-h-[44px] shrink-0 items-center gap-2.5 rounded-xl border px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                  instantFeedback
                    ? 'border-[#83c092]/65 bg-[#83c092]/20 text-[#83c092]'
                    : 'border-[#495156] bg-[#272e33] text-[#9da9a0] hover:border-[#83c092]/50 hover:text-[#d3c6aa]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border transition-colors ${
                    instantFeedback
                      ? 'border-[#a7c080] bg-[#a7c080]/30'
                      : 'border-[#4f5b58] bg-[#1e2326]'
                  }`}
                >
                  <span
                    className={`inline-block h-3.5 w-3.5 rounded-full transition-transform ${
                      instantFeedback
                        ? 'translate-x-4 bg-[#a7c080]'
                        : 'translate-x-0.5 bg-[#859289]'
                    }`}
                  />
                </span>
                <span>{instantFeedback ? 'Đang bật' : 'Đang tắt'}</span>
              </button>
            </section>
          )}

          {/* Exam Instructions Collapsible Card */}
          {exam.instructions.length > 0 && (
            <section className="rounded-xl border border-[#495156] bg-[#2e383c]/80 overflow-hidden">
              <button
                type="button"
                onClick={() => setShowInstructions((prev) => !prev)}
                aria-expanded={showInstructions}
                className="flex min-h-[44px] w-full items-center justify-between gap-2 px-4 py-2.5 text-left text-sm font-semibold text-[#e5dcc5] hover:bg-[#374145]/50"
              >
                <span className="inline-flex items-center gap-2">
                  <Info className="h-4 w-4 text-[#83c092]" aria-hidden="true" />
                  <span>Hướng dẫn & Quy tắc làm bài ({exam.durationMinutes} phút · {exam.totalPoints} điểm)</span>
                </span>
                {showInstructions ? (
                  <ChevronUp className="h-4 w-4 shrink-0 text-[#9da9a0]" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-4 w-4 shrink-0 text-[#9da9a0]" aria-hidden="true" />
                )}
              </button>

              {showInstructions && (
                <ul className="space-y-1.5 border-t border-[#495156]/70 px-4 py-3 text-xs sm:text-sm text-[#d3c6aa]">
                  {exam.instructions.map((line, i) => (
                    <li key={i} className="flex items-start gap-2 leading-relaxed">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#83c092]"
                        aria-hidden="true"
                      />
                      <span className="min-w-0 flex-1 break-words [overflow-wrap:anywhere]">
                        <MathText text={line} inline />
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          )}

          {/* Embedded Pre-Exam Theory Reference Accordion (collapsed by default) */}
          {prepGuide && (
            <section className="rounded-xl border border-[#7fbbb3]/45 bg-[#2e383c]/85 overflow-hidden">
              <button
                type="button"
                onClick={() => setShowEmbeddedPrep((prev) => !prev)}
                aria-expanded={showEmbeddedPrep}
                className="flex min-h-[44px] w-full items-center justify-between gap-2 px-4 py-2.5 text-left text-sm font-semibold text-[#e5dcc5] transition-colors hover:bg-[#374145]/50"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <BookOpen
                    className="h-4 w-4 shrink-0 text-[#7fbbb3]"
                    aria-hidden="true"
                  />
                  <span className="min-w-0 break-words [overflow-wrap:anywhere]">
                    Lý thuyết ôn nhanh gắn với đề này ({prepGuide.items.length}{' '}
                    trọng tâm · ~{prepGuide.estimatedMinutes}p)
                  </span>
                </span>
                {showEmbeddedPrep ? (
                  <ChevronUp
                    className="h-4 w-4 shrink-0 text-[#9da9a0]"
                    aria-hidden="true"
                  />
                ) : (
                  <ChevronDown
                    className="h-4 w-4 shrink-0 text-[#9da9a0]"
                    aria-hidden="true"
                  />
                )}
              </button>

              {showEmbeddedPrep && (
                <div className="border-t border-[#495156]/70 p-3.5 sm:p-4">
                  <ExamPrepPanel
                    guide={prepGuide}
                    exam={exam}
                    variant="embedded"
                    onSelectTopic={onSelectTopic}
                  />
                </div>
              )}
            </section>
          )}

          {/* Question Cards */}
          <div className="space-y-5">
            {exam.questions.map((q, qIdx) => {
              const prevSection =
                qIdx > 0 ? exam.questions[qIdx - 1].section : undefined;
              const showSectionHeading = q.section && q.section !== prevSection;
              const pickedLabels = answers[q.id] ?? [];
              const isFlagged = !!flagged[q.id];
              const isRevealed =
                mode === 'review' ||
                (mode === 'taking' &&
                  q.kind !== 'written' &&
                  !!revealedQuestions[q.id]);
              const isSolutionOpen = !!expandedSolutions[q.id];
              const kindMeta = KIND_BADGE[q.kind];
              const isAutoRight =
                isRevealed &&
                q.kind !== 'written' &&
                isAutoQuestionCorrect(q, pickedLabels, shortAnswers[q.id]);
              const qWrittenScore = writtenScores[q.id] ?? 0;

              return (
                <React.Fragment key={q.id}>
                  {showSectionHeading && (
                    <div className="flex items-center gap-2.5 pt-2">
                      <div className="h-px flex-1 bg-[#495156]" />
                      <span className="rounded-lg border border-[#4f5b58] bg-[#1e2326] px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wide text-[#83c092] break-words [overflow-wrap:anywhere]">
                        {q.section}
                      </span>
                      <div className="h-px flex-1 bg-[#495156]" />
                    </div>
                  )}

                  <article
                    id={`q-${q.number}`}
                    className={`scroll-mt-32 min-w-0 max-w-full overflow-hidden rounded-2xl border bg-[#2e383c] ${
                      isRevealed
                        ? q.kind === 'written'
                          ? 'border-[#7fbbb3]/55'
                          : isAutoRight
                          ? 'border-[#a7c080]/60'
                          : 'border-[#e67e80]/60'
                        : isFlagged
                        ? 'border-[#dbbc7f]/70'
                        : 'border-[#4f5b58]'
                    }`}
                  >
                    {/* Question Header */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#495156] bg-[#272e33]/85 px-4 py-3 sm:px-5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded-md border border-[#83c092]/50 bg-[#83c092]/15 px-2.5 py-0.5 font-mono text-xs font-bold text-[#83c092]">
                          {q.kind === 'written' ? `Bài ${q.number}` : `Câu ${q.number}`}
                        </span>
                        <span className="whitespace-nowrap rounded-md border border-[#495156] bg-[#1e2326] px-2 py-0.5 font-mono text-xs font-semibold text-[#dbbc7f]">
                          {q.points}đ
                        </span>
                        <span
                          className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium ${kindMeta.cls}`}
                        >
                          {kindMeta.label}
                        </span>
                        {q.sourceTag && (
                          <span className="hidden sm:inline-block rounded-md border border-[#495156] bg-[#1e2326]/70 px-2 py-0.5 font-mono text-[10px] text-[#859289]">
                            {q.sourceTag}
                          </span>
                        )}
                      </div>

                      {mode === 'taking' ? (
                        <div className="flex flex-wrap items-center gap-1.5">
                          {isRevealed && q.kind !== 'written' && (
                            <span
                              className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border px-2.5 py-1 font-mono text-xs font-bold ${
                                isAutoRight
                                  ? 'border-[#a7c080]/60 bg-[#a7c080]/20 text-[#a7c080]'
                                  : 'border-[#e67e80]/60 bg-[#e67e80]/20 text-[#e67e80]'
                              }`}
                            >
                              {isAutoRight
                                ? `+${q.points}đ · Đúng`
                                : `0 / ${q.points}đ · Sai`}
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => handleToggleFlag(q.id)}
                            aria-pressed={isFlagged}
                            className={`inline-flex min-h-[44px] sm:min-h-[36px] items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                              isFlagged
                                ? 'border-[#dbbc7f] bg-[#dbbc7f]/20 text-[#dbbc7f]'
                                : 'border-[#495156] bg-[#2e383c] text-[#9da9a0] hover:border-[#dbbc7f]/60 hover:text-[#dbbc7f]'
                            }`}
                          >
                            <Flag
                              className={`h-3.5 w-3.5 ${isFlagged ? 'fill-current' : ''}`}
                              aria-hidden="true"
                            />
                            <span>{isFlagged ? 'Đã gắn cờ' : 'Xem lại'}</span>
                          </button>
                        </div>
                      ) : (
                        <span
                          className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border px-2.5 py-1 font-mono text-xs font-bold ${
                            q.kind === 'written'
                              ? 'border-[#7fbbb3]/55 bg-[#7fbbb3]/15 text-[#7fbbb3]'
                              : isAutoRight
                              ? 'border-[#a7c080]/60 bg-[#a7c080]/20 text-[#a7c080]'
                              : 'border-[#e67e80]/60 bg-[#e67e80]/20 text-[#e67e80]'
                          }`}
                        >
                          {q.kind === 'written'
                            ? `${formatPoints(qWrittenScore)} / ${q.points}đ`
                            : isAutoRight
                            ? `+${q.points}đ · Đúng`
                            : `0 / ${q.points}đ · Sai`}
                        </span>
                      )}
                    </div>

                    {/* Question Body */}
                    <div className="min-w-0 max-w-full space-y-4 p-4 sm:p-5">
                      <MathText
                        text={q.prompt}
                        className="text-[15px] sm:text-base text-[#e5dcc5]"
                      />

                      {q.promptFigure && (
                        <FigureBlock
                          {...q.promptFigure}
                          title={q.promptFigure.title ?? 'Hình vẽ minh họa đề bài'}
                        />
                      )}

                      {q.promptCode && (
                        <CodeBlock
                          code={q.promptCode.code}
                          language={q.promptCode.language}
                          title="Đoạn mã đề bài"
                        />
                      )}

                      {q.promptDiagram && (
                        <DiagramBlock chart={q.promptDiagram} title="Sơ đồ đề bài" />
                      )}

                      {q.promptTable && (
                        <div className="w-full max-w-full overflow-x-auto rounded-xl border border-[#4f5b58] bg-[#1e2326]/70">
                          <table className="w-full min-w-[360px] border-collapse text-left text-sm">
                            <thead>
                              <tr className="border-b border-[#4f5b58] bg-[#272e33]">
                                {q.promptTable.headers.map((h, hIdx) => (
                                  <th
                                    key={hIdx}
                                    className="px-3.5 py-2 font-mono text-xs font-semibold text-[#a7c080]"
                                  >
                                    <MathText text={h} inline />
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#495156]/60">
                              {q.promptTable.rows.map((row, rIdx) => (
                                <tr key={rIdx}>
                                  {row.map((cell, cIdx) => (
                                    <td
                                      key={cIdx}
                                      className="px-3.5 py-2 text-sm text-[#d3c6aa]"
                                    >
                                      <MathText text={cell} inline />
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}

                      {/* MCQ Single / Multi Options */}
                      {(q.kind === 'mcq_single' || q.kind === 'mcq_multi') &&
                        q.options &&
                        q.options.length > 0 && (
                        <div className="min-w-0 max-w-full space-y-2">
                          {mode === 'taking' && !isRevealed && q.kind === 'mcq_multi' && (
                            <p className="font-mono text-xs text-[#d699b6]">
                              Chọn tất cả phương án đúng (nhấn nhiều lựa chọn)
                            </p>
                          )}

                          <div
                            role="group"
                            aria-label={`Các phương án cho câu ${q.number}`}
                            className="space-y-2"
                          >
                            {q.options.map((opt) => {
                              const isPicked = pickedLabels.includes(opt.label);
                              let cardCls =
                                'border-[#495156] bg-[#272e33] text-[#d3c6aa] hover:border-[#83c092]/60 hover:bg-[#374145]';
                              let badgeCls =
                                'border-[#4f5b58] bg-[#1e2326] text-[#9da9a0]';
                              let statusPill: { label: string; cls: string } | null =
                                null;

                              if (!isRevealed) {
                                if (isPicked) {
                                  cardCls =
                                    'border-[#83c092] bg-[#83c092]/20 text-[#e5dcc5]';
                                  badgeCls =
                                    'border-[#83c092] bg-[#83c092] text-[#1e2326]';
                                }
                              } else {
                                if (isPicked && opt.isCorrect) {
                                  cardCls =
                                    'border-[#a7c080] bg-[#a7c080]/20 text-[#e5dcc5]';
                                  badgeCls =
                                    'border-[#a7c080] bg-[#a7c080] text-[#1e2326]';
                                  statusPill = {
                                    label: 'Đúng',
                                    cls: 'border-[#a7c080]/60 bg-[#a7c080]/20 text-[#a7c080]',
                                  };
                                } else if (isPicked && !opt.isCorrect) {
                                  cardCls =
                                    'border-[#e67e80] bg-[#e67e80]/20 text-[#e5dcc5]';
                                  badgeCls =
                                    'border-[#e67e80] bg-[#e67e80] text-[#1e2326]';
                                  statusPill = {
                                    label: 'Chọn nhầm',
                                    cls: 'border-[#e67e80]/60 bg-[#e67e80]/20 text-[#e67e80]',
                                  };
                                } else if (!isPicked && opt.isCorrect) {
                                  if (q.kind === 'mcq_multi') {
                                    cardCls =
                                      'border-dashed border-[#dbbc7f] bg-[#dbbc7f]/10 text-[#e5dcc5]';
                                    badgeCls =
                                      'border-[#dbbc7f] bg-[#dbbc7f]/20 text-[#dbbc7f]';
                                    statusPill = {
                                      label: 'Thiếu',
                                      cls: 'border-[#dbbc7f]/60 bg-[#dbbc7f]/20 text-[#dbbc7f]',
                                    };
                                  } else {
                                    cardCls =
                                      'border-[#a7c080]/70 bg-[#a7c080]/10 text-[#e5dcc5]';
                                    badgeCls =
                                      'border-[#a7c080]/70 bg-[#a7c080]/20 text-[#a7c080]';
                                    statusPill = {
                                      label: 'Đáp án đúng',
                                      cls: 'border-[#a7c080]/55 bg-[#a7c080]/15 text-[#a7c080]',
                                    };
                                  }
                                } else {
                                  cardCls =
                                    'border-[#495156]/60 bg-[#272e33]/50 text-[#9da9a0] opacity-75';
                                }
                              }

                              return (
                                <button
                                  key={opt.label}
                                  type="button"
                                  disabled={isRevealed}
                                  onClick={() =>
                                    q.kind === 'mcq_multi'
                                      ? handleToggleMulti(q.id, opt.label)
                                      : handleSelectSingle(q.id, opt.label)
                                  }
                                  aria-pressed={isPicked}
                                  className={`flex min-h-[44px] w-full min-w-0 max-w-full items-start gap-3 rounded-xl border p-3 sm:p-3.5 text-left transition-colors disabled:cursor-default ${cardCls}`}
                                >
                                  <div className="mt-0.5 flex shrink-0 items-center gap-2">
                                    {q.kind === 'mcq_multi' && (
                                      isPicked ? (
                                        <CheckSquare
                                          className="h-4 w-4 text-current"
                                          aria-hidden="true"
                                        />
                                      ) : (
                                        <Square
                                          className="h-4 w-4 text-[#859289]"
                                          aria-hidden="true"
                                        />
                                      )
                                    )}
                                    <span
                                      className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border font-mono text-xs font-bold ${badgeCls}`}
                                    >
                                      {opt.label}
                                    </span>
                                  </div>

                                  <div className="min-w-0 flex-1 pt-0.5 text-[14px] sm:text-[15px] leading-relaxed break-words [overflow-wrap:anywhere]">
                                    <MathText text={opt.text} inline />
                                  </div>

                                  {statusPill && (
                                    <span
                                      className={`mt-0.5 shrink-0 rounded-md border px-2 py-0.5 font-mono text-[11px] font-semibold ${statusPill.cls}`}
                                    >
                                      {statusPill.label}
                                    </span>
                                  )}
                                </button>
                              );
                            })}
                          </div>

                          {/* Instant Feedback Check Answer button (mcq_multi always when ON; mcq_single if pre-selected before turning ON) */}
                          {mode === 'taking' &&
                            instantFeedback &&
                            !isRevealed &&
                            (q.kind === 'mcq_multi' ||
                              (q.kind === 'mcq_single' &&
                                pickedLabels.length > 0)) && (
                              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                                <span className="font-mono text-xs text-[#9da9a0]">
                                  {q.kind === 'mcq_multi'
                                    ? pickedLabels.length > 0
                                      ? `Đã chọn ${pickedLabels.length} phương án (${[...pickedLabels].sort().join(', ')})`
                                      : 'Chọn ít nhất 1 phương án để kiểm tra đáp án'
                                    : `Đã chọn phương án ${pickedLabels[0]} — bấm để xem đáp án`}
                                </span>
                                <button
                                  type="button"
                                  disabled={pickedLabels.length === 0}
                                  onClick={() => revealQuestion(q.id)}
                                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#a7c080]/65 bg-[#a7c080]/20 px-4 py-2 font-mono text-xs font-semibold text-[#a7c080] transition-colors hover:bg-[#a7c080]/30 disabled:cursor-not-allowed disabled:border-[#495156] disabled:bg-[#272e33] disabled:text-[#859289] disabled:opacity-70"
                                >
                                  <CheckCircle2
                                    className="h-4 w-4 shrink-0"
                                    aria-hidden="true"
                                  />
                                  <span>Kiểm tra đáp án</span>
                                </button>
                              </div>
                            )}
                        </div>
                      )}

                      {/* Short Answer Input (Taking & Unrevealed) or Comparison Box (Revealed / Review) */}
                      {q.kind === 'short_answer' && (
                        <div className="min-w-0 max-w-full space-y-2.5">
                          {!isRevealed ? (
                            <div className="space-y-2">
                              <div className="space-y-1.5">
                                <label
                                  htmlFor={`short-${q.id}`}
                                  className="flex items-center gap-1.5 font-mono text-xs text-[#83c092]"
                                >
                                  <PenTool className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                  <span>Nhập đáp số ngắn gọn</span>
                                </label>
                                <input
                                  id={`short-${q.id}`}
                                  type="text"
                                  autoComplete="off"
                                  spellCheck={false}
                                  value={shortAnswers[q.id] ?? ''}
                                  onChange={(e) =>
                                    handleChangeShortAnswer(q.id, e.target.value)
                                  }
                                  onKeyDown={(e) => {
                                    if (
                                      e.key === 'Enter' &&
                                      instantFeedback &&
                                      (shortAnswers[q.id] ?? '').trim().length > 0
                                    ) {
                                      e.preventDefault();
                                      revealQuestion(q.id);
                                    }
                                  }}
                                  placeholder={
                                    q.answerPlaceholder ?? 'Nhập đáp số ngắn gọn...'
                                  }
                                  className="min-h-[44px] w-full rounded-xl border border-[#495156] bg-[#1e2326] px-3.5 py-2.5 font-mono text-sm text-[#e5dcc5] placeholder:text-[#859289] focus:border-[#83c092] focus:outline-none"
                                />
                              </div>

                              {mode === 'taking' && instantFeedback && (
                                <div className="flex flex-wrap items-center justify-end gap-2">
                                  <button
                                    type="button"
                                    disabled={
                                      (shortAnswers[q.id] ?? '').trim().length === 0
                                    }
                                    onClick={() => revealQuestion(q.id)}
                                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#a7c080]/65 bg-[#a7c080]/20 px-4 py-2 font-mono text-xs font-semibold text-[#a7c080] transition-colors hover:bg-[#a7c080]/30 disabled:cursor-not-allowed disabled:border-[#495156] disabled:bg-[#272e33] disabled:text-[#859289] disabled:opacity-70"
                                  >
                                    <CheckCircle2
                                      className="h-4 w-4 shrink-0"
                                      aria-hidden="true"
                                    />
                                    <span>Kiểm tra đáp án</span>
                                  </button>
                                </div>
                              )}
                            </div>
                          ) : (
                            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                              <div
                                className={`min-w-0 rounded-xl border p-3.5 ${
                                  isAutoRight
                                    ? 'border-[#a7c080]/60 bg-[#a7c080]/15'
                                    : 'border-[#e67e80]/60 bg-[#e67e80]/15'
                                }`}
                              >
                                <div className="mb-1.5 flex items-center justify-between gap-2">
                                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#9da9a0]">
                                    Câu trả lời của bạn
                                  </span>
                                  <span
                                    className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-[11px] font-semibold ${
                                      isAutoRight
                                        ? 'border-[#a7c080]/60 bg-[#a7c080]/20 text-[#a7c080]'
                                        : 'border-[#e67e80]/60 bg-[#e67e80]/20 text-[#e67e80]'
                                    }`}
                                  >
                                    {isAutoRight ? (
                                      <>
                                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                        <span>Đúng</span>
                                      </>
                                    ) : (
                                      <>
                                        <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                        <span>Sai</span>
                                      </>
                                    )}
                                  </span>
                                </div>
                                <div className="font-mono text-sm font-semibold text-[#e5dcc5] break-words [overflow-wrap:anywhere]">
                                  {(shortAnswers[q.id] ?? '').trim().length > 0 ? (
                                    shortAnswers[q.id]
                                  ) : (
                                    <span className="italic font-normal text-[#9da9a0]">
                                      (Bỏ trống)
                                    </span>
                                  )}
                                </div>
                              </div>

                              <div className="min-w-0 rounded-xl border border-[#83c092]/50 bg-[#1e2326]/90 p-3.5">
                                <div className="mb-1.5 font-mono text-[11px] uppercase tracking-wider text-[#83c092]">
                                  Đáp án chuẩn
                                </div>
                                <div className="text-sm sm:text-[15px] font-semibold text-[#a7c080] break-words [overflow-wrap:anywhere]">
                                  <MathText
                                    text={
                                      q.answerDisplay ??
                                      q.acceptedAnswers?.[0] ??
                                      ''
                                    }
                                    inline
                                  />
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Written Question Scratchpad (Taking) or Self-Grading Rubric (Review) */}
                      {q.kind === 'written' && (
                        <div className="min-w-0 max-w-full space-y-3">
                          {mode === 'taking' ? (
                            <div className="space-y-1.5">
                              <label
                                htmlFor={`written-${q.id}`}
                                className="flex items-center gap-1.5 font-mono text-xs text-[#9da9a0]"
                              >
                                <PenTool className="h-3.5 w-3.5 text-[#dbbc7f]" aria-hidden="true" />
                                <span>Nháp lời giải / Kết quả tự làm</span>
                              </label>
                              <textarea
                                id={`written-${q.id}`}
                                rows={4}
                                value={writtenNotes[q.id] ?? ''}
                                onChange={(e) =>
                                  setWrittenNotes((prev) => ({
                                    ...prev,
                                    [q.id]: e.target.value,
                                  }))
                                }
                                placeholder="Ghi nháp hướng giải / kết quả tự làm của bạn trước khi nộp bài..."
                                className="w-full rounded-xl border border-[#495156] bg-[#1e2326] p-3.5 text-[15px] leading-relaxed text-[#d3c6aa] placeholder:text-[#859289] focus:border-[#83c092] focus:outline-none"
                              />
                            </div>
                          ) : (
                            <>
                              {(writtenNotes[q.id] ?? '').trim().length > 0 && (
                                <div className="rounded-xl border border-[#495156] bg-[#1e2326]/80 p-3.5 space-y-1.5">
                                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#859289]">
                                    Bài nháp bạn đã ghi
                                  </div>
                                  <p className="whitespace-pre-wrap text-sm leading-relaxed text-[#d3c6aa] break-words [overflow-wrap:anywhere]">
                                    {writtenNotes[q.id]}
                                  </p>
                                </div>
                              )}

                              {q.rubricSteps && q.rubricSteps.length > 0 && (
                                <div className="rounded-xl border border-[#7fbbb3]/50 bg-[#7fbbb3]/10 p-3.5 sm:p-4 space-y-2.5">
                                  <div className="flex flex-wrap items-center justify-between gap-2">
                                    <h4 className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wide text-[#7fbbb3]">
                                      <ListChecks className="h-4 w-4 shrink-0" aria-hidden="true" />
                                      <span>Thang điểm tự chấm (Rubric)</span>
                                    </h4>
                                    <span className="rounded-md border border-[#7fbbb3]/50 bg-[#1e2326] px-2 py-0.5 font-mono text-xs font-bold text-[#7fbbb3]">
                                      {qWrittenScore.toFixed(2)} / {q.points}đ
                                    </span>
                                  </div>

                                  <ul className="space-y-2">
                                    {q.rubricSteps.map((step) => {
                                      const isChecked = (
                                        checkedRubrics[q.id] ?? []
                                      ).includes(step.id);
                                      return (
                                        <li key={step.id}>
                                          <button
                                            type="button"
                                            onClick={() =>
                                              handleToggleRubricStep(q, step)
                                            }
                                            aria-pressed={isChecked}
                                            className={`flex min-h-[44px] w-full items-start justify-between gap-3 rounded-xl border p-3 text-left transition-colors ${
                                              isChecked
                                                ? 'border-[#a7c080]/60 bg-[#a7c080]/15 text-[#e5dcc5]'
                                                : 'border-[#495156] bg-[#272e33] text-[#d3c6aa] hover:border-[#7fbbb3]/60 hover:bg-[#374145]'
                                            }`}
                                          >
                                            <span className="flex min-w-0 flex-1 items-start gap-2.5">
                                              {isChecked ? (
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
                                              <span className="min-w-0 flex-1 text-sm leading-relaxed break-words [overflow-wrap:anywhere]">
                                                <MathText text={step.label} inline />
                                              </span>
                                            </span>
                                            <span
                                              className={`shrink-0 rounded-md border px-2 py-0.5 font-mono text-xs font-bold ${
                                                isChecked
                                                  ? 'border-[#a7c080]/60 bg-[#a7c080]/20 text-[#a7c080]'
                                                  : 'border-[#495156] bg-[#1e2326] text-[#dbbc7f]'
                                              }`}
                                            >
                                              +{step.points}đ
                                            </span>
                                          </button>
                                        </li>
                                      );
                                    })}
                                  </ul>
                                </div>
                              )}
                            </>
                          )}
                        </div>
                      )}

                      {/* Revealed / Review Mode: 2-Step Detailed Solution + Deep Link */}
                      {isRevealed && (
                        <div className="min-w-0 max-w-full space-y-3 border-t border-[#495156]/70 pt-3.5">
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedSolutions((prev) => ({
                                ...prev,
                                [q.id]: !prev[q.id],
                              }))
                            }
                            aria-expanded={isSolutionOpen}
                            className="flex min-h-[44px] w-full items-center justify-between gap-2 rounded-xl border border-[#83c092]/50 bg-[#272e33] px-3.5 py-2.5 text-left text-sm font-semibold text-[#83c092] transition-colors hover:bg-[#374145]"
                          >
                            <span>
                              {isSolutionOpen
                                ? 'Ẩn hướng tư duy & Lời giải chi tiết'
                                : 'Xem hướng tư duy & Lời giải chi tiết'}
                            </span>
                            {isSolutionOpen ? (
                              <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
                            ) : (
                              <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                            )}
                          </button>

                          {isSolutionOpen && (
                            <div className="min-w-0 max-w-full space-y-3.5">
                              {/* Bước 1: Hướng tư duy */}
                              {q.thinkingSteps.length > 0 && (
                                <div className="min-w-0 max-w-full rounded-xl border border-[#83c092]/45 bg-[#83c092]/10 p-3.5 sm:p-4">
                                  <h4 className="mb-2 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wide text-[#83c092]">
                                    <Brain className="h-4 w-4 shrink-0" aria-hidden="true" />
                                    <span>Bước 1: Hướng tư duy</span>
                                  </h4>
                                  <ol className="space-y-2">
                                    {q.thinkingSteps.map((step, sIdx) => (
                                      <li
                                        key={sIdx}
                                        className="flex min-w-0 items-start gap-2.5 text-sm sm:text-[15px] leading-relaxed text-[#d3c6aa]"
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
                              )}

                              {/* Bước 2: Lời giải chi tiết */}
                              <div className="min-w-0 max-w-full rounded-xl border border-[#a7c080]/40 bg-[#272e33] p-3.5 sm:p-4">
                                <h4 className="mb-2.5 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wide text-[#a7c080]">
                                  <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                                  <span>Bước 2: Trình bày lời giải chi tiết</span>
                                </h4>
                                <ContentRenderer blocks={q.solutionSteps} />
                              </div>

                              {/* Pitfalls */}
                              {q.pitfalls && q.pitfalls.length > 0 && (
                                <div className="min-w-0 max-w-full rounded-xl border border-[#e67e80]/50 bg-[#e67e80]/10 p-3.5 sm:p-4">
                                  <h4 className="mb-2 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wide text-[#e67e80]">
                                    <AlertOctagon
                                      className="h-4 w-4 shrink-0"
                                      aria-hidden="true"
                                    />
                                    <span>Bẫy đề thi thường gặp</span>
                                  </h4>
                                  <ul className="space-y-1.5">
                                    {q.pitfalls.map((p, pIdx) => (
                                      <li
                                        key={pIdx}
                                        className="flex min-w-0 items-start gap-2 text-sm sm:text-[15px] leading-relaxed text-[#e5dcc5]"
                                      >
                                        <span
                                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e67e80]"
                                          aria-hidden="true"
                                        />
                                        <div className="min-w-0 flex-1">
                                          <MathText text={p} />
                                        </div>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}

                              {/* Deep-link to related theory topic */}
                              {q.relatedTopicId && (
                                <div className="flex justify-end">
                                  <button
                                    type="button"
                                    onClick={() => onSelectTopic(q.relatedTopicId!)}
                                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#7fbbb3]/55 bg-[#7fbbb3]/15 px-4 py-2 text-xs sm:text-sm font-semibold text-[#7fbbb3] transition-colors hover:bg-[#7fbbb3]/25"
                                  >
                                    <span>Ôn lại lý thuyết liên quan</span>
                                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                  </button>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </article>
                </React.Fragment>
              );
            })}
          </div>

          {/* Bottom Submit CTA in Exam Mode */}
          {mode === 'taking' && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#4f5b58] bg-[#2e383c] p-4 sm:p-5">
              <div className="text-sm text-[#9da9a0]">
                Đã hoàn thành{' '}
                <strong className="font-mono text-[#a7c080]">
                  {progressSummary.answered}/{progressSummary.total}
                </strong>{' '}
                câu hỏi
                {progressSummary.flaggedCount > 0 && (
                  <>
                    {' '}
                    ·{' '}
                    <strong className="font-mono text-[#dbbc7f]">
                      {progressSummary.flaggedCount} câu gắn cờ
                    </strong>
                  </>
                )}
              </div>
              <button
                type="button"
                onClick={() => setIsSubmitModalOpen(true)}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-[#a7c080] bg-[#a7c080] px-5 py-2.5 text-sm font-bold text-[#1e2326] transition-opacity hover:opacity-90"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Nộp bài & Chấm điểm</span>
              </button>
            </div>
          )}
        </div>

        {/* Desktop Sticky Right Question Navigator (xl:) */}
        <aside
          aria-label="Bảng điều hướng câu hỏi"
          className="hidden xl:block w-72 shrink-0 self-stretch"
        >
          <div className="sticky top-32 flex max-h-[calc(100dvh-9rem)] flex-col rounded-2xl border border-[#4f5b58] bg-[#1e2326]">
            <div className="flex shrink-0 items-center justify-between border-b border-[#495156] px-4 py-3">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#d3c6aa]">
                Danh sách câu hỏi
              </span>
              <span className="font-mono text-xs text-[#83c092]">
                {exam.questions.length} câu
              </span>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto p-3.5">
              {renderPaletteGrid()}
            </div>
          </div>
        </aside>
      </div>
      )}

      {/* Mobile / Tablet Question Palette Slide-Over Sheet */}
      {mode !== 'prep' && isMobilePaletteOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end xl:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Bảng câu hỏi đề thi"
        >
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-[2px]"
            onClick={() => setIsMobilePaletteOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 flex h-[100dvh] w-[min(90vw,340px)] max-w-full flex-col border-l border-[#4f5b58] bg-[#1e2326] shadow-2xl">
            <div className="flex shrink-0 items-center justify-between border-b border-[#495156] px-4 py-3">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#e5dcc5]">
                Bảng câu hỏi ({exam.questions.length})
              </span>
              <button
                type="button"
                onClick={() => setIsMobilePaletteOpen(false)}
                aria-label="Đóng bảng câu hỏi"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#495156] bg-[#272e33] text-[#d3c6aa]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">{renderPaletteGrid()}</div>
          </div>
        </div>
      )}

      {/* Submit Confirmation Modal */}
      {isSubmitModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="submit-exam-modal-title"
        >
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-[2px]"
            onClick={() => {
              if (!isTimeUp) setIsSubmitModalOpen(false);
            }}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl border border-[#4f5b58] bg-[#272e33] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#495156] bg-[#1e2326] px-4 py-3.5">
              <h2
                id="submit-exam-modal-title"
                className="flex items-center gap-2 text-base font-semibold text-[#e5dcc5]"
              >
                {isTimeUp ? (
                  <>
                    <AlertTriangle
                      className="h-5 w-5 text-[#e67e80]"
                      aria-hidden="true"
                    />
                    <span>Hết giờ làm bài!</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2
                      className="h-5 w-5 text-[#a7c080]"
                      aria-hidden="true"
                    />
                    <span>Xác nhận nộp bài thi thử</span>
                  </>
                )}
              </h2>
              {!isTimeUp && (
                <button
                  type="button"
                  onClick={() => setIsSubmitModalOpen(false)}
                  aria-label="Đóng hộp thoại nộp bài"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#495156] bg-[#272e33] text-[#9da9a0] hover:text-[#e5dcc5]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="space-y-4 p-4 sm:p-5">
              <div className="grid grid-cols-3 gap-2 rounded-xl border border-[#495156] bg-[#1e2326] p-3 text-center">
                <div>
                  <div className="font-mono text-lg font-bold text-[#a7c080]">
                    {progressSummary.answered}
                  </div>
                  <div className="text-[11px] text-[#9da9a0]">Đã làm</div>
                </div>
                <div>
                  <div
                    className={`font-mono text-lg font-bold ${
                      progressSummary.unanswered > 0
                        ? 'text-[#e69875]'
                        : 'text-[#859289]'
                    }`}
                  >
                    {progressSummary.unanswered}
                  </div>
                  <div className="text-[11px] text-[#9da9a0]">Chưa làm</div>
                </div>
                <div>
                  <div
                    className={`font-mono text-lg font-bold ${
                      progressSummary.flaggedCount > 0
                        ? 'text-[#dbbc7f]'
                        : 'text-[#859289]'
                    }`}
                  >
                    {progressSummary.flaggedCount}
                  </div>
                  <div className="text-[11px] text-[#9da9a0]">Gắn cờ</div>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-[#d3c6aa]">
                {isTimeUp
                  ? 'Thời gian làm bài đã hết. Nhấn nút bên dưới để nộp bài, xem đáp án chi tiết và chấm điểm.'
                  : 'Sau khi nộp bài, hệ thống sẽ chấm điểm tự động các câu trắc nghiệm và mở lời giải chi tiết + thang điểm tự chấm.'}
              </p>

              <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                {!isTimeUp && (
                  <button
                    type="button"
                    onClick={() => setIsSubmitModalOpen(false)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#495156] bg-[#2e383c] px-4 py-2 text-sm font-medium text-[#d3c6aa] hover:bg-[#374145]"
                  >
                    <XCircle className="h-4 w-4 text-[#9da9a0]" aria-hidden="true" />
                    <span>Kiểm tra lại</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleSubmitExam}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#a7c080] bg-[#a7c080] px-5 py-2 text-sm font-bold text-[#1e2326] transition-opacity hover:opacity-90"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Nộp bài & Chấm điểm</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MockExamRunner;
