import type { Chapter, EverforestAccent, Subject, Topic } from '../types/exam';
import { BAA00102 } from './BAA00102';
import { BAA00103 } from './BAA00103';
import { BAA00104 } from './BAA00104';
import { CSC10003 } from './CSC10003';
import { CSC10008 } from './CSC10008';
import { MTH00044 } from './MTH00044';
import { MTH00050 } from './MTH00050';
import { PHY00002 } from './PHY00002';
import { MOCK_EXAMS } from './mockExams';

export { EXAM_SCHEDULE, EXAM_TIMEZONE, DEFAULT_CLASS_CODE, DEFAULT_CAMPUS } from './schedule';
export {
  MOCK_EXAMS,
  getMockExamsBySubject,
  getMockExamById,
  getMockExamCountBySubject,
} from './mockExams';

/**
 * All 8 enrolled final-exam subjects for class 25CTT2 (ordered chronologically
 * by default; Dashboard re-sorts dynamically against current GMT+7 clock).
 */
export const SUBJECTS: Subject[] = [
  MTH00044,
  BAA00103,
  CSC10008,
  BAA00104,
  BAA00102,
  MTH00050,
  CSC10003,
  PHY00002,
];

export function getSubjectByCode(code: string): Subject | undefined {
  const normalized = code.trim().toUpperCase();
  return SUBJECTS.find((subject) => subject.code.toUpperCase() === normalized);
}

export function getTopicById(
  topicId: string
): { subject: Subject; chapter: Chapter; topic: Topic } | undefined {
  for (const subject of SUBJECTS) {
    for (const chapter of subject.chapters) {
      const topic = chapter.topics.find((t) => t.id === topicId);
      if (topic) {
        return { subject, chapter, topic };
      }
    }
  }
  return undefined;
}

export type SearchItemKind =
  | 'subject'
  | 'topic'
  | 'formula'
  | 'pattern'
  | 'example'
  | 'flashcard'
  | 'mock_exam';

export type TopicTabKey = 'theory' | 'intuition' | 'examples' | 'checklist';

export interface SearchItem {
  id: string;
  kind: SearchItemKind;
  title: string;
  subtitle: string;
  snippet?: string;
  subjectCode: string;
  subjectName: string;
  accentColor: EverforestAccent;
  topicId: string;
  examId?: string;
  tab?: TopicTabKey;
  keywords: string[];
  searchText: string;
}

/**
 * Normalizes Vietnamese text to lowercase ASCII-stripped form for forgiving
 * diacritic-insensitive Ctrl+K search while keeping original text searchable.
 */
export function normalizeVietnamese(input: string): string {
  return input
    .toLowerCase()
    .replace(/đ/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function buildSearchText(parts: Array<string | undefined>): string {
  const joined = parts.filter(Boolean).join(' ');
  const lower = joined.toLowerCase();
  const ascii = normalizeVietnamese(joined);
  return `${lower} ${ascii}`.trim();
}

/**
 * Extracts a compact single-line LaTeX string suitable for inline $...$ preview
 * in SearchModal (taking the first line of aligned blocks and removing & tabs).
 */
function extractInlineMathPreview(latex: string): string {
  let body = latex.trim();
  const alignedMatch = body.match(/\\begin\{aligned\}([\s\S]*?)\\end\{aligned\}/);
  if (alignedMatch) {
    const firstLine = alignedMatch[1].split('\\\\')[0] ?? '';
    body = firstLine.replace(/&/g, ' ').trim();
  }
  const casesMatch = body.match(/^(.*?)\\begin\{cases\}([\s\S]*?)\\end\{cases\}(.*)$/);
  if (casesMatch) {
    const prefix = casesMatch[1].trim();
    const firstBranch = (casesMatch[2].split('\\\\')[0] ?? '').replace(/&/g, ' ').trim();
    const suffix = casesMatch[3].trim();
    body = `${prefix} ${firstBranch}, \\dots ${suffix}`.trim();
  }
  return body.replace(/\s+/g, ' ').trim();
}

function estimateVisibleLength(token: string): number {
  if (token.startsWith('$') && token.endsWith('$')) {
    const inner = token.slice(1, -1);
    const approx = inner
      .replace(/\\text\{([^}]*)\}/g, '$1')
      .replace(/\\[a-zA-Z]+/g, 'x')
      .replace(/[{}\\^_]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    return Math.max(2, Math.min(approx.length, 32));
  }
  if (token.startsWith('**') && token.endsWith('**')) {
    return Math.max(1, token.length - 4);
  }
  if (token.startsWith('*') && token.endsWith('*')) {
    return Math.max(1, token.length - 2);
  }
  if (token.startsWith('`') && token.endsWith('`')) {
    return Math.max(1, token.length - 2);
  }
  return token.length;
}

function tokenizeSnippetText(text: string, maxSpanVisibleLen: number): string[] {
  const spanRegex =
    /`[^`\n]+`|\$[^$\n]+?\$|\*\*[\s\S]+?\*\*|\*(?!\s)[^*\n]+?(?<!\s)\*/g;
  const tokens: string[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = spanRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      const plain = text.slice(lastIndex, match.index);
      const pieces = plain.match(/\S+|\s+/g);
      if (pieces) tokens.push(...pieces);
    }
    const span = match[0];
    const isLongBold =
      span.startsWith('**') &&
      span.endsWith('**') &&
      estimateVisibleLength(span) > maxSpanVisibleLen;
    const isLongItalic =
      !span.startsWith('**') &&
      span.startsWith('*') &&
      span.endsWith('*') &&
      estimateVisibleLength(span) > maxSpanVisibleLen;

    if (isLongBold) {
      tokens.push(...tokenizeSnippetText(span.slice(2, -2), maxSpanVisibleLen));
    } else if (isLongItalic) {
      tokens.push(...tokenizeSnippetText(span.slice(1, -1), maxSpanVisibleLen));
    } else {
      tokens.push(span);
    }
    lastIndex = spanRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    const tail = text.slice(lastIndex);
    const pieces = tail.match(/\S+|\s+/g);
    if (pieces) tokens.push(...pieces);
  }

  return tokens;
}

/**
 * Creates a single-line preview snippet that NEVER cuts inside $...$, $$...$$,
 * **...**, *...*, or `...` spans, ensuring SearchModal can safely render every
 * snippet through <MathText inline /> without raw or unbalanced delimiters.
 */
function createSafeSnippet(raw: string, maxVisibleLen = 135): string {
  // Convert $$...$$ blocks to single-line inline $...$ previews first
  const withInlineMath = raw.replace(/\$\$([\s\S]+?)\$\$/g, (_match, inner: string) => {
    const cleaned = extractInlineMathPreview(inner);
    return cleaned ? `$${cleaned}$` : '';
  });
  const collapsed = withInlineMath.replace(/\s+/g, ' ').trim();
  if (!collapsed) return '';

  const tokens = tokenizeSnippetText(collapsed, Math.floor(maxVisibleLen * 0.65));

  let out = '';
  let visLen = 0;
  let truncated = false;

  for (const token of tokens) {
    const tokVis = estimateVisibleLength(token);
    if (visLen > 0 && visLen + tokVis > maxVisibleLen) {
      truncated = true;
      break;
    }
    out += token;
    visLen += tokVis;
  }

  if (!truncated) {
    return out.trim();
  }

  const trimmed = out.trimEnd().replace(/[,;:\-–—(]+$/, '').trimEnd();
  return `${trimmed}…`;
}

function createFormulaSnippet(formula?: string, condition?: string): string | undefined {
  if (condition && condition.trim()) {
    return createSafeSnippet(condition, 135);
  }
  if (!formula || !formula.trim()) return undefined;
  const preview = extractInlineMathPreview(formula);
  return preview ? `$${preview}$` : undefined;
}

export function buildSearchIndex(subjects: Subject[]): SearchItem[] {
  const items: SearchItem[] = [];

  for (const subject of subjects) {
    const firstTopicId = subject.chapters[0]?.topics[0]?.id ?? '';

    if (firstTopicId) {
      items.push({
        id: `subject:${subject.code}`,
        kind: 'subject',
        title: `${subject.code} — ${subject.name}`,
        subtitle: `${subject.shortName} · ${subject.exam.date} · ${subject.exam.startTime}${subject.exam.examFormat ? ` · ${subject.exam.examFormat}` : ''}`,
        snippet: subject.exam.campus,
        subjectCode: subject.code,
        subjectName: subject.name,
        accentColor: subject.accentColor,
        topicId: firstTopicId,
        tab: 'theory',
        keywords: subject.exam.examFormat
          ? [subject.code, subject.shortName, subject.name, subject.category, subject.exam.examFormat]
          : [subject.code, subject.shortName, subject.name, subject.category],
        searchText: buildSearchText([
          subject.code,
          subject.name,
          subject.shortName,
          subject.category,
          subject.exam.date,
          subject.exam.campus,
          subject.exam.examFormat,
        ]),
      });
    }

    for (const chapter of subject.chapters) {
      const chapterLabel =
        chapter.number > 0
          ? `Chương ${chapter.number}: ${chapter.title}`
          : chapter.title;
      for (const topic of chapter.topics) {
        items.push({
          id: `topic:${topic.id}`,
          kind: 'topic',
          title: topic.title,
          subtitle: `${subject.code} · ${chapterLabel}`,
          snippet: createSafeSnippet(topic.summary, 145),
          subjectCode: subject.code,
          subjectName: subject.name,
          accentColor: subject.accentColor,
          topicId: topic.id,
          tab: 'theory',
          keywords: topic.keywords,
          searchText: buildSearchText([
            subject.code,
            subject.name,
            subject.shortName,
            chapter.title,
            topic.title,
            topic.summary,
            ...topic.keywords,
          ]),
        });

        // Index formula blocks in coreTheory and derivations
        const formulaSources = [
          ...topic.coreTheory.map((b, idx) => ({ block: b, tab: 'theory' as TopicTabKey, key: `ct-${idx}` })),
          ...topic.intuitionAndThinking.derivations.map((b, idx) => ({
            block: b,
            tab: 'intuition' as TopicTabKey,
            key: `dv-${idx}`,
          })),
        ];

        for (const { block, tab, key } of formulaSources) {
          if (block.type === 'formula' && block.title) {
            items.push({
              id: `formula:${topic.id}:${key}`,
              kind: 'formula',
              title: block.title,
              subtitle: `${subject.code} · Công thức · ${topic.title}`,
              snippet: createFormulaSnippet(block.formula, block.condition),
              subjectCode: subject.code,
              subjectName: subject.name,
              accentColor: subject.accentColor,
              topicId: topic.id,
              tab,
              keywords: topic.keywords,
              searchText: buildSearchText([
                subject.code,
                subject.shortName,
                topic.title,
                block.title,
                block.condition,
                block.formula,
              ]),
            });
          }
        }

        // Index pattern recognition rules
        topic.intuitionAndThinking.patterns.forEach((pattern, idx) => {
          items.push({
            id: `pattern:${topic.id}:${idx}`,
            kind: 'pattern',
            title: pattern.signal,
            subtitle: `${subject.code} · Dạng bài → Phương pháp`,
            snippet: createSafeSnippet(pattern.method, 145),
            subjectCode: subject.code,
            subjectName: subject.name,
            accentColor: subject.accentColor,
            topicId: topic.id,
            tab: 'intuition',
            keywords: topic.keywords,
            searchText: buildSearchText([
              subject.code,
              subject.shortName,
              topic.title,
              pattern.signal,
              pattern.method,
              pattern.note,
            ]),
          });
        });

        // Index worked examples
        for (const example of topic.workedExamples) {
          items.push({
            id: `example:${example.id}`,
            kind: 'example',
            title: example.title,
            subtitle: `${subject.code} · Bài tập ví dụ · ${topic.title}`,
            snippet: createSafeSnippet(example.problem, 135),
            subjectCode: subject.code,
            subjectName: subject.name,
            accentColor: subject.accentColor,
            topicId: topic.id,
            tab: 'examples',
            keywords: topic.keywords,
            searchText: buildSearchText([
              subject.code,
              subject.shortName,
              topic.title,
              example.title,
              example.problem,
              ...example.pitfalls,
            ]),
          });
        }

        // Index flashcards if present
        if (topic.flashcards) {
          for (const card of topic.flashcards) {
            items.push({
              id: `flashcard:${card.id}`,
              kind: 'flashcard',
              title: card.question,
              subtitle: `${subject.code} · Flashcard${card.tag ? ` (${card.tag})` : ''}`,
              snippet: createSafeSnippet(card.answer, 135),
              subjectCode: subject.code,
              subjectName: subject.name,
              accentColor: subject.accentColor,
              topicId: topic.id,
              tab: 'checklist',
              keywords: card.tag ? [...topic.keywords, card.tag] : topic.keywords,
              searchText: buildSearchText([
                subject.code,
                subject.shortName,
                card.tag,
                card.question,
                card.answer,
              ]),
            });
          }
        }
      }
    }
  }

  const subjectMap = new Map(subjects.map((s) => [s.code.toUpperCase(), s]));
  const formatLabelMap: Record<string, string> = {
    mcq: 'Trắc nghiệm',
    written: 'Tự luận',
    mixed: 'Hỗn hợp',
  };

  for (const exam of MOCK_EXAMS) {
    const subject = subjectMap.get(exam.subjectCode.toUpperCase());
    if (!subject) continue;
    const formatLabel = formatLabelMap[exam.format] ?? exam.format;
    items.push({
      id: `mock_exam:${exam.id}`,
      kind: 'mock_exam',
      title: exam.title,
      subtitle: `${subject.code} · Đề thi mẫu (${formatLabel} · ${exam.durationMinutes}p · ${exam.questions.length} câu)`,
      snippet: createSafeSnippet(
        exam.subtitle ??
          `${formatLabel} ${exam.durationMinutes} phút · ${exam.questions.length} câu · ${exam.totalPoints} điểm`,
        140
      ),
      subjectCode: subject.code,
      subjectName: subject.name,
      accentColor: subject.accentColor,
      topicId: subject.chapters[0]?.topics[0]?.id ?? '',
      examId: exam.id,
      keywords: [
        'đề thi mẫu',
        'thi thử',
        'mock exam',
        formatLabel,
        subject.code,
        subject.shortName,
        ...(exam.yearLabel ? [exam.yearLabel] : []),
      ],
      searchText: buildSearchText([
        'đề thi mẫu thi thử mock exam',
        exam.id,
        exam.title,
        exam.subtitle,
        exam.yearLabel,
        formatLabel,
        subject.code,
        subject.name,
        subject.shortName,
        ...exam.questions.map((q) => q.section),
      ]),
    });
  }

  return items;
}
