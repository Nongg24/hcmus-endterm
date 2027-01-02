export type MasteryStatus = 'not_started' | 'reviewing' | 'mastered';
export type SubjectCategory = 'cs' | 'math' | 'physics' | 'politics';
export type EverforestAccent = 'aqua' | 'green' | 'yellow' | 'orange' | 'purple' | 'blue' | 'red';

export interface ExamInfo {
  date: string;                 // YYYY-MM-DD in Asia/Ho_Chi_Minh (GMT+7)
  startTime: string;            // HH:mm in GMT+7
  endTime?: string;             // HH:mm if explicitly printed in calendar; undefined if only startTime shown
  estimatedDurationMin?: number;// e.g. 60 for 1h calendar blocks without printed endTime
  campus: string;               // e.g. "Cơ sở Linh Trung"
  room?: string;                // undefined when not provided
  classCode: string;            // "25CTT2"
  examFormat?: string;          // e.g. "Trắc nghiệm"
  note?: string;
}

export interface FigureAsset {
  src: string;        // e.g. '/figures/phy00002/c3-biot-savart-straight.svg'
  alt: string;        // accessible description
  title?: string;     // header title (supports inline MathText)
  caption?: string;   // footer explanation (supports MathText)
  maxWidth?: number;  // optional max-width in px (default 720)
}

export interface ContentBlock {
  type: 'text' | 'bullets' | 'formula' | 'code' | 'diagram' | 'figure' | 'table' | 'callout';
  title?: string;
  content?: string;
  items?: string[];
  formula?: string;
  condition?: string;
  language?: string;
  code?: string;
  mermaid?: string;
  src?: string;
  alt?: string;
  caption?: string;
  maxWidth?: number;
  headers?: string[];
  rows?: string[][];
  variant?: 'info' | 'tip' | 'warning' | 'intuition';
}

export interface PatternRecognitionItem {
  signal: string;
  method: string;
  note?: string;
}

export interface McqOption {
  label: string;      // 'A' | 'B' | 'C' | 'D'
  text: string;       // supports MathText inline ($...$, `code`, **bold**)
  isCorrect: boolean;
}

export interface WorkedExample {
  id: string;
  title: string;
  difficulty?: 'basic' | 'medium' | 'hard';
  problem: string;
  problemCode?: { language: string; code: string };
  problemFigure?: FigureAsset;
  mcqOptions?: McqOption[];
  thinkingSteps: string[];
  solutionSteps: ContentBlock[];
  pitfalls: string[];
}

export interface Flashcard {
  id: string;
  question: string;
  answer: string;
  tag?: string;
}

export interface Topic {
  id: string;
  title: string;
  summary: string;
  keywords: string[];
  isSample?: boolean;
  coreTheory: ContentBlock[];
  intuitionAndThinking: {
    conceptIntuition: ContentBlock[];
    derivations: ContentBlock[];
    patterns: PatternRecognitionItem[];
  };
  workedExamples: WorkedExample[];
  quickChecklist: string[];
  flashcards?: Flashcard[];
}

export interface Chapter {
  id: string;
  number: number;
  title: string;
  topics: Topic[];
}

export interface Subject {
  code: string;
  name: string;
  shortName: string;
  category: SubjectCategory;
  accentColor: EverforestAccent;
  exam: ExamInfo;
  hasTheoryUploaded: boolean;
  chapters: Chapter[];
}

export type MockExamFormat = 'mcq' | 'written' | 'mixed';
export type MockQuestionKind = 'mcq_single' | 'mcq_multi' | 'short_answer' | 'written';

export interface MockRubricStep {
  id: string;
  label: string;
  points: number;
}

export interface MockExamQuestion {
  id: string;
  number: number;
  section?: string;
  kind: MockQuestionKind;
  points: number;
  prompt: string;
  promptCode?: { language: string; code: string };
  promptDiagram?: string;
  promptFigure?: FigureAsset;
  promptTable?: { headers: string[]; rows: string[][] };
  options?: McqOption[];
  acceptedAnswers?: string[];   // Normalized accepted short answers, e.g. ['120', '5!']
  answerDisplay?: string;       // Canonical formatted answer shown in review (supports MathText inline, e.g. '$120$')
  answerPlaceholder?: string;   // Input hint, e.g. 'Nhập một số nguyên (vd: 120)'
  rubricSteps?: MockRubricStep[];
  thinkingSteps: string[];
  solutionSteps: ContentBlock[];
  pitfalls?: string[];
  relatedTopicId?: string;
  sourceTag?: string;
}

export interface MockExam {
  id: string;
  subjectCode: string;
  title: string;
  subtitle?: string;
  yearLabel?: string;
  format: MockExamFormat;
  durationMinutes: number;
  totalPoints: number;
  isDemo?: boolean;
  basedOnPastExams: boolean;
  instructions: string[];
  questions: MockExamQuestion[];
}

export interface MockExamAttempt {
  id: string;
  examId: string;
  subjectCode: string;
  submittedAt: string;
  elapsedSeconds: number;
  earnedPoints: number;
  totalPoints: number;
  correctCount: number;
  totalAutoGraded: number;
  answers: Record<string, string[]>;
  shortAnswers: Record<string, string>;
  writtenNotes: Record<string, string>;
  writtenScores: Record<string, number>;
  checkedRubrics: Record<string, string[]>; // questionId -> rubricStep.id[]
}

export type RoadmapPhaseId = 'phase-1' | 'phase-2' | 'phase-3' | 'phase-4';

export interface RoadmapLink {
  label: string;
  kind: 'topic' | 'exam' | 'exams_filter';
  targetId: string;
}

export interface RoadmapTask {
  id: string;
  track: 'primary' | 'parallel';
  subjectCode: string;
  title: string;
  detail: string;
  weightHint?: string;
  links?: RoadmapLink[];
}

export interface RoadmapExamEvent {
  subjectCode: string;
  title: string;
  timeLabel: string;
  isPoliticsExcluded?: boolean;
}

export interface RoadmapPhase {
  id: RoadmapPhaseId;
  title: string;
  shortLabel: string;
  dateRange: string;
  focusSummary: string;
  accent: EverforestAccent;
}

export interface RoadmapDay {
  date: string;
  weekdayLabel: string;
  phaseId: RoadmapPhaseId;
  primarySubjectCode: string;
  examEvents?: RoadmapExamEvent[];
  primaryTasks: RoadmapTask[];
  parallelTasks: RoadmapTask[];
  note?: string;
}

export interface ExamPrepFormula {
  label: string;
  formula: string;     // Pure LaTeX (String.raw, 0 non-ASCII, 0 Vietnamese in \text{})
  condition?: string;  // Applicability / unit note (supports MathText inline)
}

export interface ExamPrepItem {
  id: string;
  questionRefs: string;          // e.g. 'Bài 1', 'Câu 1–4 & Bài 21'
  topicTitle: string;
  relatedTopicId?: string;       // Deep-link into #topic/<id>
  coreFormulas: ExamPrepFormula[];
  quickMethod: string;           // Recognition cue & step-by-step method (MathText inline)
  pitfall?: string;              // #1 trap/edge-case (MathText inline)
}

export interface ExamPrepGuide {
  examId: string;                // Exact MockExam.id
  subjectCode: string;           // 'MTH00050' | 'MTH00044' | 'PHY00002'
  estimatedMinutes: number;      // e.g. 6..12
  summary: string;               // 1–2 sentences summarizing THIS exam's exact scope (MathText inline)
  items: ExamPrepItem[];         // 3–6 focused theory cards aligned with THIS exam's questions
  examChecklist: string[];       // 3–5 rapid pre-flight checks before starting timer (MathText inline)
}

export interface StudyProgressStore {
  version: 1;
  updatedAt: string;
  mastery: Record<string, MasteryStatus>;
  checklist: Record<string, boolean>;
  bookmarks: string[];
  notes: Record<string, string>;
  knownFlashcards: string[];
  mockExamAttempts: MockExamAttempt[];
  roadmapChecks: Record<string, boolean>;
}
