import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertOctagon,
  ArrowUpRight,
  BookOpen,
  CheckSquare,
  Clock,
  Lightbulb,
  ListChecks,
  Play,
  ShieldCheck,
  Square,
} from 'lucide-react';
import type { ContentBlock, ExamPrepGuide, MockExam } from '../types/exam';
import { MathText } from './MathText';
import { ContentRenderer } from './ContentRenderer';

export interface ExamPrepPanelProps {
  guide: ExamPrepGuide;
  exam: MockExam;
  variant: 'standalone' | 'embedded';
  onSelectTopic: (topicId: string) => void;
  onStartTimedExam?: () => void;
}

export const ExamPrepPanel: React.FC<ExamPrepPanelProps> = ({
  guide,
  exam,
  variant,
  onSelectTopic,
  onStartTimedExam,
}) => {
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});

  // Reset session-local pre-flight checklist when switching exams
  useEffect(() => {
    setCheckedItems({});
  }, [guide.examId]);

  const checkedCount = useMemo(
    () =>
      guide.examChecklist.reduce(
        (acc, _, idx) => acc + (checkedItems[idx] ? 1 : 0),
        0
      ),
    [guide.examChecklist, checkedItems]
  );

  const toggleChecklistItem = (index: number) => {
    setCheckedItems((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const isStandalone = variant === 'standalone';
  const unitLabel = exam.format === 'written' ? 'bài' : 'câu';

  return (
    <div className="min-w-0 max-w-full space-y-5">
      {/* Header / Overview Strip */}
      <section
        aria-label="Tổng quan lý thuyết trước khi làm đề"
        className={`min-w-0 max-w-full rounded-2xl border ${
          isStandalone
            ? 'border-[#7fbbb3]/50 bg-[#2e383c] p-4 sm:p-6'
            : 'border-[#495156] bg-[#272e33]/90 p-3.5 sm:p-4'
        } space-y-3`}
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-[#7fbbb3]/45 bg-[#7fbbb3]/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wide text-[#7fbbb3]">
            <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Lý thuyết gắn với đề này</span>
          </span>
          <span className="inline-flex items-center gap-1 rounded-md border border-[#dbbc7f]/45 bg-[#dbbc7f]/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#dbbc7f]">
            <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>~{guide.estimatedMinutes} phút ôn nhanh</span>
          </span>
          <span className="inline-flex items-center gap-1 rounded-md border border-[#a7c080]/45 bg-[#a7c080]/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#a7c080]">
            <ShieldCheck className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>Không lộ đáp số đề thi</span>
          </span>
        </div>

        {isStandalone && (
          <div className="space-y-1">
            <h1 className="text-lg sm:text-2xl font-bold tracking-tight text-[#e5dcc5] break-words [overflow-wrap:anywhere]">
              Ôn nhanh lý thuyết trước khi bấm giờ
            </h1>
            <p className="font-mono text-xs text-[#9da9a0] break-words [overflow-wrap:anywhere]">
              {exam.title} · {exam.questions.length} {unitLabel} ·{' '}
              {exam.durationMinutes} phút · {exam.totalPoints} điểm
            </p>
          </div>
        )}

        <p className="text-sm sm:text-[15px] leading-relaxed text-[#d3c6aa] break-words [overflow-wrap:anywhere]">
          <MathText text={guide.summary} inline />
        </p>
      </section>

      {/* Question-Mapped Theory Cards */}
      <div className="min-w-0 max-w-full space-y-4">
        {guide.items.map((item, idx) => {
          const formulaBlocks: ContentBlock[] = item.coreFormulas.map((f) => ({
            type: 'formula',
            title: f.label,
            formula: f.formula,
            condition: f.condition,
          }));

          return (
            <article
              key={item.id}
              className={`min-w-0 max-w-full overflow-hidden rounded-2xl border ${
                isStandalone
                  ? 'border-[#4f5b58] bg-[#2e383c]'
                  : 'border-[#495156] bg-[#272e33]/90'
              }`}
            >
              {/* Item Header */}
              <div className="flex flex-col gap-2.5 border-b border-[#495156] bg-[#272e33]/85 px-4 py-3 sm:flex-row sm:items-start sm:justify-between sm:px-5">
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded-md border border-[#7fbbb3]/50 bg-[#7fbbb3]/15 px-2 py-0.5 font-mono text-xs font-bold text-[#7fbbb3]">
                      {item.questionRefs}
                    </span>
                    <span className="font-mono text-[11px] text-[#859289]">
                      Trọng tâm #{idx + 1}
                    </span>
                  </div>
                  <h2 className="text-sm sm:text-base font-semibold leading-snug text-[#e5dcc5] break-words [overflow-wrap:anywhere]">
                    <MathText text={item.topicTitle} inline />
                  </h2>
                </div>

                {item.relatedTopicId && (
                  <button
                    type="button"
                    onClick={() => onSelectTopic(item.relatedTopicId!)}
                    className="inline-flex min-h-[44px] sm:min-h-[36px] shrink-0 self-start items-center gap-1.5 rounded-lg border border-[#7fbbb3]/50 bg-[#7fbbb3]/15 px-3 py-1.5 font-mono text-xs font-semibold text-[#7fbbb3] transition-colors hover:bg-[#7fbbb3]/25"
                  >
                    <span>Mở chương lý thuyết</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </button>
                )}
              </div>

              {/* Item Body */}
              <div className="min-w-0 max-w-full space-y-3.5 p-4 sm:p-5">
                {formulaBlocks.length > 0 && (
                  <ContentRenderer blocks={formulaBlocks} />
                )}

                {/* Quick Method */}
                <div className="min-w-0 max-w-full rounded-xl border border-[#83c092]/45 bg-[#83c092]/10 p-3.5 sm:p-4">
                  <h3 className="mb-1.5 flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wide text-[#83c092]">
                    <Lightbulb className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Hướng nhận diện & Cách giải</span>
                  </h3>
                  <MathText
                    text={item.quickMethod}
                    className="text-sm sm:text-[15px] text-[#d3c6aa]"
                  />
                </div>

                {/* Pitfall */}
                {item.pitfall && (
                  <div className="min-w-0 max-w-full rounded-xl border border-[#e67e80]/45 bg-[#e67e80]/10 p-3.5 sm:p-4">
                    <h3 className="mb-1.5 flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wide text-[#e67e80]">
                      <AlertOctagon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Bẫy hay mất điểm</span>
                    </h3>
                    <MathText
                      text={item.pitfall}
                      className="text-sm sm:text-[15px] text-[#e5dcc5]"
                    />
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Pre-Flight Checklist */}
      {guide.examChecklist.length > 0 && (
        <section
          aria-label="Checklist trước khi bấm giờ làm đề"
          className={`min-w-0 max-w-full rounded-2xl border p-4 sm:p-5 space-y-3 ${
            isStandalone
              ? 'border-[#dbbc7f]/45 bg-[#2e383c]'
              : 'border-[#495156] bg-[#272e33]/90'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#dbbc7f]">
              <ListChecks className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Checklist nhanh trước khi bấm giờ</span>
            </h2>
            <span className="rounded-md border border-[#dbbc7f]/40 bg-[#1e2326] px-2 py-0.5 font-mono text-xs font-semibold text-[#dbbc7f]">
              {checkedCount}/{guide.examChecklist.length}
            </span>
          </div>

          <ul className="space-y-2">
            {guide.examChecklist.map((line, idx) => {
              const isChecked = Boolean(checkedItems[idx]);
              return (
                <li key={idx}>
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={isChecked}
                    onClick={() => toggleChecklistItem(idx)}
                    className={`flex min-h-[44px] w-full items-start gap-2.5 rounded-xl border p-3 text-left transition-colors ${
                      isChecked
                        ? 'border-[#a7c080]/55 bg-[#a7c080]/12 text-[#859289]'
                        : 'border-[#495156] bg-[#1e2326]/70 text-[#d3c6aa] hover:border-[#dbbc7f]/55 hover:bg-[#374145]/60'
                    }`}
                  >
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
                    <span
                      className={`min-w-0 flex-1 text-sm leading-relaxed break-words [overflow-wrap:anywhere] ${
                        isChecked ? 'line-through' : ''
                      }`}
                    >
                      <MathText text={line} inline />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {/* Standalone Bottom Primary CTA */}
      {isStandalone && onStartTimedExam && (
        <div className="flex flex-col items-stretch sm:items-end pt-1">
          <button
            type="button"
            onClick={onStartTimedExam}
            className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-[#a7c080] bg-[#a7c080] px-5 py-3 text-sm sm:text-base font-bold text-[#1e2326] transition-opacity hover:opacity-90"
          >
            <Play className="h-4 w-4 fill-current shrink-0" aria-hidden="true" />
            <span>
              Đã ôn xong — Bắt đầu bấm giờ làm đề ({exam.durationMinutes} phút)
            </span>
          </button>
        </div>
      )}
    </div>
  );
};

export default ExamPrepPanel;
