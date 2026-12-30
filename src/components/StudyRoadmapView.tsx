import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  CalendarCheck2,
  CalendarRange,
  CheckCircle2,
  CheckSquare,
  Compass,
  FileCheck2,
  Filter,
  Info,
  Moon,
  Play,
  RotateCcw,
  Sparkles,
  Square,
} from 'lucide-react';
import type {
  EverforestAccent,
  RoadmapDay,
  RoadmapLink,
  RoadmapPhase,
  RoadmapPhaseId,
  RoadmapTask,
  Subject,
} from '../types/exam';
import { MathText } from './MathText';

export interface StudyRoadmapViewProps {
  subjects: Subject[];
  phases: RoadmapPhase[];
  days: RoadmapDay[];
  studySubjectCodes: string[];
  excludedPoliticsCodes: string[];
  roadmapChecks: Record<string, boolean>;
  todayIso: string;
  onToggleTask: (taskId: string) => void;
  onSetTasks: (taskIds: string[], checked: boolean) => void;
  onOpenLink: (link: RoadmapLink) => void;
  onGoDashboard: () => void;
}

const ACCENT_STYLES: Record<
  EverforestAccent,
  {
    badge: string;
    pillActive: string;
    dot: string;
    bar: string;
    headerBorder: string;
    text: string;
  }
> = {
  aqua: {
    badge: 'border-[#83c092]/45 bg-[#83c092]/15 text-[#83c092]',
    pillActive: 'border-[#83c092]/65 bg-[#83c092]/20 text-[#83c092]',
    dot: 'bg-[#83c092]',
    bar: 'bg-[#83c092]',
    headerBorder: 'border-l-[#83c092]',
    text: 'text-[#83c092]',
  },
  green: {
    badge: 'border-[#a7c080]/45 bg-[#a7c080]/15 text-[#a7c080]',
    pillActive: 'border-[#a7c080]/65 bg-[#a7c080]/20 text-[#a7c080]',
    dot: 'bg-[#a7c080]',
    bar: 'bg-[#a7c080]',
    headerBorder: 'border-l-[#a7c080]',
    text: 'text-[#a7c080]',
  },
  yellow: {
    badge: 'border-[#dbbc7f]/45 bg-[#dbbc7f]/15 text-[#dbbc7f]',
    pillActive: 'border-[#dbbc7f]/65 bg-[#dbbc7f]/20 text-[#dbbc7f]',
    dot: 'bg-[#dbbc7f]',
    bar: 'bg-[#dbbc7f]',
    headerBorder: 'border-l-[#dbbc7f]',
    text: 'text-[#dbbc7f]',
  },
  orange: {
    badge: 'border-[#e69875]/45 bg-[#e69875]/15 text-[#e69875]',
    pillActive: 'border-[#e69875]/65 bg-[#e69875]/20 text-[#e69875]',
    dot: 'bg-[#e69875]',
    bar: 'bg-[#e69875]',
    headerBorder: 'border-l-[#e69875]',
    text: 'text-[#e69875]',
  },
  purple: {
    badge: 'border-[#d699b6]/45 bg-[#d699b6]/15 text-[#d699b6]',
    pillActive: 'border-[#d699b6]/65 bg-[#d699b6]/20 text-[#d699b6]',
    dot: 'bg-[#d699b6]',
    bar: 'bg-[#d699b6]',
    headerBorder: 'border-l-[#d699b6]',
    text: 'text-[#d699b6]',
  },
  blue: {
    badge: 'border-[#7fbbb3]/45 bg-[#7fbbb3]/15 text-[#7fbbb3]',
    pillActive: 'border-[#7fbbb3]/65 bg-[#7fbbb3]/20 text-[#7fbbb3]',
    dot: 'bg-[#7fbbb3]',
    bar: 'bg-[#7fbbb3]',
    headerBorder: 'border-l-[#7fbbb3]',
    text: 'text-[#7fbbb3]',
  },
  red: {
    badge: 'border-[#e67e80]/45 bg-[#e67e80]/15 text-[#e67e80]',
    pillActive: 'border-[#e67e80]/65 bg-[#e67e80]/20 text-[#e67e80]',
    dot: 'bg-[#e67e80]',
    bar: 'bg-[#e67e80]',
    headerBorder: 'border-l-[#e67e80]',
    text: 'text-[#e67e80]',
  },
};

function formatShortDateVn(isoDate: string): string {
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}/${parts[1]}`;
}

function getDayTaskIds(day: RoadmapDay): string[] {
  return [...day.primaryTasks, ...day.parallelTasks].map((t) => t.id);
}

export const StudyRoadmapView: React.FC<StudyRoadmapViewProps> = ({
  subjects,
  phases,
  days,
  studySubjectCodes,
  excludedPoliticsCodes,
  roadmapChecks,
  todayIso,
  onToggleTask,
  onSetTasks,
  onOpenLink,
  onGoDashboard,
}) => {
  const [selectedPhase, setSelectedPhase] = useState<'ALL' | RoadmapPhaseId>('ALL');
  const [selectedSubject, setSelectedSubject] = useState<string>('ALL');
  const [onlyIncomplete, setOnlyIncomplete] = useState<boolean>(false);
  const [highlightedDate, setHighlightedDate] = useState<string | null>(null);

  const subjectByCode = useMemo(() => {
    const map = new Map<string, Subject>();
    for (const s of subjects) {
      map.set(s.code, s);
    }
    return map;
  }, [subjects]);

  const overallStats = useMemo(() => {
    let totalTasks = 0;
    let completedTasks = 0;
    let completedDays = 0;
    const subjectTotals: Record<string, { done: number; total: number }> = {};

    for (const code of studySubjectCodes) {
      subjectTotals[code] = { done: 0, total: 0 };
    }

    for (const day of days) {
      const tasks = [...day.primaryTasks, ...day.parallelTasks];
      totalTasks += tasks.length;

      let dayDone = 0;
      for (const task of tasks) {
        const isDone = Boolean(roadmapChecks[task.id]);
        if (isDone) {
          completedTasks += 1;
          dayDone += 1;
        }
        if (subjectTotals[task.subjectCode]) {
          subjectTotals[task.subjectCode].total += 1;
          if (isDone) subjectTotals[task.subjectCode].done += 1;
        }
      }

      if (tasks.length > 0 && dayDone === tasks.length) {
        completedDays += 1;
      }
    }

    const percent =
      totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

    return {
      totalTasks,
      completedTasks,
      percent,
      totalDays: days.length,
      completedDays,
      subjectTotals,
    };
  }, [days, roadmapChecks, studySubjectCodes]);

  const jumpTarget = useMemo(() => {
    if (days.length === 0) return null;
    const exact = days.find((d) => d.date === todayIso);
    if (exact) {
      return {
        date: exact.date,
        label: `Nhảy tới hôm nay (${formatShortDateVn(exact.date)})`,
      };
    }
    const nextUpcoming = days.find((d) => d.date > todayIso);
    if (nextUpcoming) {
      return {
        date: nextUpcoming.date,
        label: `Nhảy tới ngày kế tiếp (${formatShortDateVn(nextUpcoming.date)})`,
      };
    }
    const lastDay = days[days.length - 1];
    return {
      date: lastDay.date,
      label: `Nhảy tới ngày cuối (${formatShortDateVn(lastDay.date)})`,
    };
  }, [days, todayIso]);

  const filteredDays = useMemo(() => {
    return days.filter((day) => {
      if (selectedPhase !== 'ALL' && day.phaseId !== selectedPhase) {
        return false;
      }

      if (selectedSubject !== 'ALL') {
        const matchesSubject =
          day.primarySubjectCode === selectedSubject ||
          day.primaryTasks.some((t) => t.subjectCode === selectedSubject) ||
          day.parallelTasks.some((t) => t.subjectCode === selectedSubject) ||
          Boolean(day.examEvents?.some((ev) => ev.subjectCode === selectedSubject));
        if (!matchesSubject) return false;
      }

      if (onlyIncomplete) {
        const ids = getDayTaskIds(day);
        const hasPending = ids.some((id) => !roadmapChecks[id]);
        if (!hasPending) return false;
      }

      return true;
    });
  }, [days, selectedPhase, selectedSubject, onlyIncomplete, roadmapChecks]);

  const groupedByPhase = useMemo(() => {
    return phases
      .map((phase) => {
        const phaseDays = filteredDays.filter((d) => d.phaseId === phase.id);
        const allPhaseDays = days.filter((d) => d.phaseId === phase.id);
        let phaseTotal = 0;
        let phaseDone = 0;
        for (const d of allPhaseDays) {
          for (const id of getDayTaskIds(d)) {
            phaseTotal += 1;
            if (roadmapChecks[id]) phaseDone += 1;
          }
        }
        return {
          phase,
          days: phaseDays,
          phaseTotal,
          phaseDone,
        };
      })
      .filter((group) => group.days.length > 0);
  }, [phases, filteredDays, days, roadmapChecks]);

  const hasActiveFilters =
    selectedPhase !== 'ALL' || selectedSubject !== 'ALL' || onlyIncomplete;

  const handleResetFilters = () => {
    setSelectedPhase('ALL');
    setSelectedSubject('ALL');
    setOnlyIncomplete(false);
  };

  const handleJumpToTargetDay = () => {
    if (!jumpTarget) return;
    const isTargetVisible = filteredDays.some((d) => d.date === jumpTarget.date);

    const scrollNow = () => {
      const el = document.getElementById(`roadmap-day-${jumpTarget.date}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setHighlightedDate(jumpTarget.date);
        window.setTimeout(() => {
          setHighlightedDate((prev) => (prev === jumpTarget.date ? null : prev));
        }, 2000);
      }
    };

    if (!isTargetVisible) {
      handleResetFilters();
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(scrollNow);
      });
    } else {
      scrollNow();
    }
  };

  const renderLinkChip = (link: RoadmapLink, idx: number) => {
    const isExam = link.kind === 'exam';
    const isExamsFilter = link.kind === 'exams_filter';
    const cls = isExam
      ? 'border-[#a7c080]/45 bg-[#a7c080]/12 text-[#a7c080] hover:bg-[#a7c080]/22'
      : isExamsFilter
      ? 'border-[#7fbbb3]/45 bg-[#7fbbb3]/12 text-[#7fbbb3] hover:bg-[#7fbbb3]/22'
      : 'border-[#83c092]/45 bg-[#83c092]/12 text-[#83c092] hover:bg-[#83c092]/22';

    return (
      <button
        key={`${link.kind}-${link.targetId}-${idx}`}
        type="button"
        onClick={() => onOpenLink(link)}
        className={`inline-flex min-h-[44px] sm:min-h-[34px] max-w-full items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-medium transition-colors ${cls}`}
      >
        {isExam ? (
          <Play className="h-3 w-3 shrink-0 fill-current" aria-hidden="true" />
        ) : isExamsFilter ? (
          <FileCheck2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        ) : (
          <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        )}
        <span className="truncate">{link.label}</span>
        <ArrowUpRight className="h-3 w-3 shrink-0 opacity-80" aria-hidden="true" />
      </button>
    );
  };

  const renderTaskCard = (task: RoadmapTask) => {
    const isChecked = Boolean(roadmapChecks[task.id]);
    const subject = subjectByCode.get(task.subjectCode);
    const accent = subject ? ACCENT_STYLES[subject.accentColor] : ACCENT_STYLES.aqua;

    return (
      <div
        key={task.id}
        className={`min-w-0 max-w-full rounded-xl border transition-colors ${
          isChecked
            ? 'border-[#a7c080]/45 bg-[#272e33]/65'
            : task.track === 'primary'
            ? 'border-[#4f5b58] bg-[#272e33] hover:border-[#83c092]/55'
            : 'border-[#495156] bg-[#272e33]/80 hover:border-[#7fbbb3]/55'
        }`}
      >
        <button
          type="button"
          onClick={() => onToggleTask(task.id)}
          aria-pressed={isChecked}
          className="flex min-h-[44px] w-full items-start gap-3 p-3 text-left transition-colors"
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

          <span className="block min-w-0 flex-1 space-y-1.5">
            <span className="flex flex-wrap items-center gap-1.5">
              <span
                className={`inline-flex items-center rounded border px-1.5 py-0.5 font-mono text-[10px] font-bold ${accent.badge}`}
              >
                {task.subjectCode}
              </span>
              {subject && (
                <span className="font-mono text-[11px] text-[#859289]">
                  {subject.shortName}
                </span>
              )}
              {task.weightHint && (
                <span className="rounded border border-[#495156] bg-[#1e2326] px-1.5 py-0.5 font-mono text-[10px] text-[#dbbc7f]">
                  {task.weightHint}
                </span>
              )}
            </span>

            <span
              className={`block text-sm sm:text-[15px] font-semibold leading-snug break-words [overflow-wrap:anywhere] ${
                isChecked ? 'line-through text-[#859289]' : 'text-[#e5dcc5]'
              }`}
            >
              <MathText text={task.title} inline />
            </span>

            <span
              className={`block text-xs sm:text-sm leading-relaxed break-words [overflow-wrap:anywhere] ${
                isChecked ? 'text-[#859289]/90' : 'text-[#9da9a0]'
              }`}
            >
              <MathText text={task.detail} inline />
            </span>
          </span>
        </button>

        {task.links && task.links.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 border-t border-[#495156]/60 px-3 py-2">
            {task.links.map((link, idx) => renderLinkChip(link, idx))}
          </div>
        )}
      </div>
    );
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
        <span className="font-semibold text-[#d3c6aa]">Lộ trình ôn thi</span>
      </nav>

      {/* Hero Overview Card */}
      <section className="rounded-2xl border border-[#4f5b58] bg-[#2e383c] p-4 sm:p-6 space-y-5">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-[#dbbc7f]/45 bg-[#dbbc7f]/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#dbbc7f]">
              <CalendarRange className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Kế hoạch theo ngày · HCMUS 25CTT2
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-[#83c092]/40 bg-[#83c092]/12 px-2.5 py-0.5 font-mono text-[11px] text-[#83c092] break-words [overflow-wrap:anywhere]">
              Song song có trọng tâm · Tối đa 2 môn/ngày · Bỏ qua ôn 3 môn chính trị
            </span>
          </div>

          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-[#e5dcc5]">
            Lộ trình Ôn thi Cuối kỳ (31/12/2026 – 26/01/2027)
          </h1>

          <p className="max-w-3xl text-sm sm:text-[15px] leading-relaxed text-[#9da9a0]">
            Mỗi ngày tập trung tối đa 2 môn học (
            <strong className="text-[#d3c6aa]">Trục chính ~65–80%</strong> +{' '}
            <strong className="text-[#d3c6aa]">Trục song song ~20–35%</strong>) cho 5 môn
            nòng cốt. 3 môn Lý luận chính trị ({excludedPoliticsCodes.join(', ')}) không
            xếp lịch ôn nhưng vẫn hiển thị rõ khung giờ thi chính thức để không bỏ sót ca
            thi.
          </p>
        </div>

        {/* Overall Progress + Jump CTA */}
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8 rounded-xl border border-[#495156] bg-[#272e33] p-3.5 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-semibold uppercase tracking-wide text-[#9da9a0]">
                  Tiến độ lộ trình
                </span>
                <span className="rounded-md border border-[#a7c080]/40 bg-[#a7c080]/15 px-2 py-0.5 font-mono text-xs font-bold text-[#a7c080]">
                  {overallStats.completedTasks}/{overallStats.totalTasks} nhiệm vụ (
                  {overallStats.percent}%)
                </span>
              </div>
              <span className="font-mono text-xs text-[#83c092]">
                {overallStats.completedDays}/{overallStats.totalDays} ngày hoàn tất
              </span>
            </div>

            <div
              className="h-2.5 w-full overflow-hidden rounded-full bg-[#1e2326]"
              role="progressbar"
              aria-valuenow={overallStats.percent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Tiến độ hoàn thành lộ trình ôn thi"
            >
              <div
                className="h-full rounded-full bg-[#a7c080] transition-all duration-300"
                style={{ width: `${overallStats.percent}%` }}
              />
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-wrap items-center gap-2 lg:justify-end">
            {jumpTarget && (
              <button
                type="button"
                onClick={handleJumpToTargetDay}
                className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-[#a7c080]/65 bg-[#a7c080]/20 px-4 py-2.5 text-sm font-semibold text-[#a7c080] transition-colors hover:bg-[#a7c080]/30"
              >
                <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{jumpTarget.label}</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Filter Controls */}
      <section
        aria-label="Bộ lọc lộ trình ôn thi"
        className="space-y-2.5 rounded-2xl border border-[#495156] bg-[#2e383c]/70 p-3.5 sm:p-4"
      >
        {/* Phase Filter Pills */}
        <div className="w-full max-w-full overflow-x-auto pb-1 sm:overflow-visible sm:pb-0">
          <div className="inline-flex min-w-full items-center gap-1.5 sm:flex sm:min-w-0 sm:flex-wrap">
            <button
              type="button"
              onClick={() => setSelectedPhase('ALL')}
              aria-pressed={selectedPhase === 'ALL'}
              className={`inline-flex min-h-[44px] sm:min-h-[36px] shrink-0 items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                selectedPhase === 'ALL'
                  ? 'border-[#83c092]/60 bg-[#83c092]/20 text-[#83c092]'
                  : 'border-[#495156] bg-[#272e33] text-[#9da9a0] hover:border-[#4f5b58] hover:text-[#d3c6aa]'
              }`}
            >
              <span>Tất cả 4 GĐ</span>
              <span className="rounded-full bg-[#1e2326] px-1.5 py-0.5 text-[10px]">
                {days.length} ngày
              </span>
            </button>

            {phases.map((phase) => {
              const isSelected = selectedPhase === phase.id;
              const style = ACCENT_STYLES[phase.accent];
              return (
                <button
                  key={phase.id}
                  type="button"
                  onClick={() => setSelectedPhase(phase.id)}
                  aria-pressed={isSelected}
                  title={`${phase.title} (${phase.dateRange})`}
                  className={`inline-flex min-h-[44px] sm:min-h-[36px] shrink-0 items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                    isSelected
                      ? style.pillActive
                      : 'border-[#495156] bg-[#272e33] text-[#9da9a0] hover:border-[#4f5b58] hover:text-[#d3c6aa]'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${style.dot}`}
                    aria-hidden="true"
                  />
                  <span>{phase.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Subject Filter Pills + Incomplete Toggle */}
        <div className="flex flex-col gap-2 pt-1 border-t border-[#495156]/60 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div className="w-full max-w-full overflow-x-auto pb-1 sm:w-auto sm:flex-1 sm:overflow-visible sm:pb-0">
            <div className="inline-flex min-w-full items-center gap-1.5 sm:flex sm:min-w-0 sm:flex-wrap">
              <button
                type="button"
                onClick={() => setSelectedSubject('ALL')}
                aria-pressed={selectedSubject === 'ALL'}
                className={`inline-flex min-h-[44px] sm:min-h-[36px] shrink-0 items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                  selectedSubject === 'ALL'
                    ? 'border-[#a7c080]/60 bg-[#a7c080]/20 text-[#a7c080]'
                    : 'border-[#495156] bg-[#272e33] text-[#9da9a0] hover:border-[#4f5b58] hover:text-[#d3c6aa]'
                }`}
              >
                <span>Tất cả 5 môn</span>
              </button>

              {studySubjectCodes.map((code) => {
                const subject = subjectByCode.get(code);
                const style = subject
                  ? ACCENT_STYLES[subject.accentColor]
                  : ACCENT_STYLES.aqua;
                const isSelected = selectedSubject === code;
                const subStat = overallStats.subjectTotals[code];

                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setSelectedSubject(code)}
                    aria-pressed={isSelected}
                    title={subject ? `${code} — ${subject.name}` : code}
                    className={`inline-flex min-h-[44px] sm:min-h-[36px] shrink-0 items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                      isSelected
                        ? style.pillActive
                        : 'border-[#495156] bg-[#272e33] text-[#9da9a0] hover:border-[#4f5b58] hover:text-[#d3c6aa]'
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${style.dot}`}
                      aria-hidden="true"
                    />
                    <span>{code}</span>
                    {subStat && subStat.total > 0 && (
                      <span className="rounded-full bg-[#1e2326] px-1.5 py-0.5 text-[10px] text-[#9da9a0]">
                        {subStat.done}/{subStat.total}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setOnlyIncomplete((prev) => !prev)}
              aria-pressed={onlyIncomplete}
              className={`inline-flex min-h-[44px] sm:min-h-[36px] items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                onlyIncomplete
                  ? 'border-[#dbbc7f]/65 bg-[#dbbc7f]/20 text-[#dbbc7f]'
                  : 'border-[#495156] bg-[#272e33] text-[#9da9a0] hover:border-[#dbbc7f]/50 hover:text-[#d3c6aa]'
              }`}
            >
              <Filter className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Chỉ hiện ngày chưa xong</span>
            </button>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex min-h-[44px] sm:min-h-[36px] items-center gap-1 rounded-xl border border-[#495156] bg-[#1e2326] px-3 py-1.5 font-mono text-xs text-[#9da9a0] transition-colors hover:border-[#83c092]/60 hover:text-[#d3c6aa]"
              >
                <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Xóa lọc</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Empty Filter Result */}
      {groupedByPhase.length === 0 ? (
        <section className="rounded-2xl border border-dashed border-[#4f5b58] bg-[#2e383c]/60 p-8 text-center space-y-3">
          <CheckCircle2
            className="mx-auto h-10 w-10 text-[#a7c080]"
            aria-hidden="true"
          />
          <h2 className="text-base sm:text-lg font-semibold text-[#e5dcc5]">
            {onlyIncomplete
              ? 'Không còn ngày nào chưa hoàn tất theo bộ lọc hiện tại!'
              : 'Không tìm thấy ngày ôn tập phù hợp với bộ lọc.'}
          </h2>
          <p className="text-sm text-[#9da9a0]">
            Bạn có thể tắt bộ lọc để xem toàn bộ lộ trình 27 ngày.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#83c092]/55 bg-[#83c092]/15 px-4 py-2 text-sm font-semibold text-[#83c092] transition-colors hover:bg-[#83c092]/25"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Hiện toàn bộ lộ trình</span>
          </button>
        </section>
      ) : (
        /* Phase Sections */
        <div className="space-y-8">
          {groupedByPhase.map(({ phase, days: phaseDays, phaseDone, phaseTotal }) => {
            const phaseStyle = ACCENT_STYLES[phase.accent];
            return (
              <section
                key={phase.id}
                aria-label={phase.title}
                className="space-y-4"
              >
                {/* Phase Header */}
                <div
                  className={`rounded-xl border border-[#4f5b58] border-l-4 ${phaseStyle.headerBorder} bg-[#1e2326]/90 px-4 py-3.5 space-y-1.5`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-bold ${phaseStyle.badge}`}
                      >
                        {phase.shortLabel}
                      </span>
                      <span className="rounded-md border border-[#495156] bg-[#272e33] px-2 py-0.5 font-mono text-[11px] text-[#d3c6aa]">
                        {phase.dateRange}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-[#9da9a0]">
                      Hoàn thành:{' '}
                      <strong className={phaseStyle.text}>
                        {phaseDone}/{phaseTotal}
                      </strong>
                    </span>
                  </div>

                  <h2 className="text-base sm:text-lg font-bold text-[#e5dcc5]">
                    {phase.title}
                  </h2>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#9da9a0]">
                    <MathText text={phase.focusSummary} inline />
                  </p>
                </div>

                {/* Day Cards */}
                <div className="space-y-4">
                  {phaseDays.map((day) => {
                    const dayTaskIds = getDayTaskIds(day);
                    const doneCount = dayTaskIds.filter((id) =>
                      Boolean(roadmapChecks[id])
                    ).length;
                    const allDone =
                      dayTaskIds.length > 0 && doneCount === dayTaskIds.length;
                    const isToday = day.date === todayIso;
                    const isHighlighted = highlightedDate === day.date;
                    const primarySubject = subjectByCode.get(day.primarySubjectCode);
                    const primaryAccent = primarySubject
                      ? ACCENT_STYLES[primarySubject.accentColor]
                      : ACCENT_STYLES.aqua;

                    return (
                      <article
                        key={day.date}
                        id={`roadmap-day-${day.date}`}
                        className={`scroll-mt-20 min-w-0 max-w-full overflow-hidden rounded-2xl border transition-all ${
                          isHighlighted
                            ? 'border-[#83c092] bg-[#2e383c] ring-2 ring-[#83c092]/50'
                            : isToday
                            ? 'border-[#83c092]/80 bg-[#2e383c] ring-1 ring-[#83c092]/35'
                            : allDone
                            ? 'border-[#a7c080]/55 bg-[#2e383c]/85'
                            : 'border-[#4f5b58] bg-[#2e383c]'
                        }`}
                      >
                        {/* Day Card Header */}
                        <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[#495156] bg-[#272e33]/85 px-4 py-3 sm:px-5">
                          <div className="flex flex-wrap items-center gap-2 min-w-0">
                            <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#4f5b58] bg-[#1e2326] px-2.5 py-1 font-mono text-xs sm:text-sm font-bold text-[#e5dcc5]">
                              <span>{formatShortDateVn(day.date)}</span>
                              <span className="text-[#859289]">·</span>
                              <span className="text-[#dbbc7f]">{day.weekdayLabel}</span>
                            </span>

                            <span
                              className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[11px] font-bold ${primaryAccent.badge}`}
                            >
                              Trọng tâm: {day.primarySubjectCode}
                            </span>

                            {isToday && (
                              <span className="inline-flex items-center gap-1 rounded-md border border-[#83c092]/60 bg-[#83c092]/20 px-2 py-0.5 font-mono text-[11px] font-bold text-[#83c092]">
                                <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
                                <span>Hôm nay</span>
                              </span>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`rounded-md border px-2 py-0.5 font-mono text-xs font-semibold ${
                                allDone
                                  ? 'border-[#a7c080]/50 bg-[#a7c080]/15 text-[#a7c080]'
                                  : 'border-[#495156] bg-[#1e2326] text-[#9da9a0]'
                              }`}
                            >
                              {doneCount}/{dayTaskIds.length}
                            </span>

                            {dayTaskIds.length > 0 && (
                              <button
                                type="button"
                                onClick={() => onSetTasks(dayTaskIds, !allDone)}
                                aria-pressed={allDone}
                                className={`inline-flex min-h-[44px] sm:min-h-[36px] items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                                  allDone
                                    ? 'border-[#a7c080]/60 bg-[#a7c080]/20 text-[#a7c080] hover:bg-[#a7c080]/30'
                                    : 'border-[#495156] bg-[#2e383c] text-[#d3c6aa] hover:border-[#a7c080]/55 hover:text-[#a7c080]'
                                }`}
                              >
                                <CheckCircle2
                                  className="h-3.5 w-3.5 shrink-0"
                                  aria-hidden="true"
                                />
                                <span>{allDone ? 'Đã xong' : 'Xong cả ngày'}</span>
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Day Body */}
                        <div className="p-3.5 sm:p-5 space-y-3.5">
                          {/* Exam Event Banners */}
                          {day.examEvents && day.examEvents.length > 0 && (
                            <div className="space-y-2">
                              {day.examEvents.map((ev, evIdx) =>
                                ev.isPoliticsExcluded ? (
                                  <div
                                    key={`${ev.subjectCode}-${evIdx}`}
                                    className="flex flex-wrap items-center gap-2 rounded-xl border border-[#4f5b58] bg-[#1e2326]/85 px-3.5 py-2.5 text-xs sm:text-sm text-[#9da9a0]"
                                  >
                                    <Info
                                      className="h-4 w-4 shrink-0 text-[#859289]"
                                      aria-hidden="true"
                                    />
                                    <span className="rounded border border-[#4f5b58] bg-[#272e33] px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-[#9da9a0]">
                                      Chỉ đi thi (không ôn)
                                    </span>
                                    <span className="font-mono text-xs font-semibold text-[#d3c6aa]">
                                      {ev.timeLabel}
                                    </span>
                                    <span className="text-[#859289]" aria-hidden="true">
                                      ·
                                    </span>
                                    <span className="min-w-0 break-words [overflow-wrap:anywhere] text-[#d3c6aa]">
                                      <strong className="font-mono text-[#9da9a0]">
                                        {ev.subjectCode}
                                      </strong>{' '}
                                      — {ev.title}
                                    </span>
                                  </div>
                                ) : (
                                  <div
                                    key={`${ev.subjectCode}-${evIdx}`}
                                    className="flex flex-wrap items-center gap-2 rounded-xl border border-[#e69875]/55 bg-[#e69875]/12 px-3.5 py-2.5 text-xs sm:text-sm text-[#e5dcc5]"
                                  >
                                    <CalendarCheck2
                                      className="h-4 w-4 shrink-0 text-[#e69875]"
                                      aria-hidden="true"
                                    />
                                    <span className="rounded border border-[#e69875]/55 bg-[#e69875]/20 px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide text-[#e69875]">
                                      Thi chính thức
                                    </span>
                                    <span className="font-mono text-xs font-bold text-[#dbbc7f]">
                                      {ev.timeLabel}
                                    </span>
                                    <span className="text-[#859289]" aria-hidden="true">
                                      ·
                                    </span>
                                    <span className="min-w-0 break-words [overflow-wrap:anywhere] font-semibold text-[#e5dcc5]">
                                      <span className="font-mono text-[#e69875]">
                                        {ev.subjectCode}
                                      </span>{' '}
                                      — {ev.title}
                                    </span>
                                  </div>
                                )
                              )}
                            </div>
                          )}

                          {/* 2-Column Track Grid */}
                          <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-2">
                            {/* Left: Primary Track */}
                            <div className="min-w-0 space-y-2">
                              <div className="flex items-center justify-between gap-2 px-0.5">
                                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#a7c080]">
                                  Trục chính
                                </span>
                                <span className="font-mono text-[10px] text-[#859289]">
                                  Ưu tiên trọng tâm
                                </span>
                              </div>
                              <div className="space-y-2.5">
                                {day.primaryTasks.map((task) => renderTaskCard(task))}
                              </div>
                            </div>

                            {/* Right: Parallel Track (or Recovery Note) */}
                            <div className="min-w-0 space-y-2">
                              <div className="flex items-center justify-between gap-2 px-0.5">
                                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#7fbbb3]">
                                  Trục song song
                                </span>
                                <span className="font-mono text-[10px] text-[#859289]">
                                  {day.parallelTasks.length > 0
                                    ? 'Rải nền · Chống học dồn'
                                    : 'Nghỉ trục phụ'}
                                </span>
                              </div>

                              {day.parallelTasks.length > 0 ? (
                                <div className="space-y-2.5">
                                  {day.parallelTasks.map((task) => renderTaskCard(task))}
                                </div>
                              ) : (
                                <div className="flex items-start gap-2.5 rounded-xl border border-dashed border-[#495156] bg-[#1e2326]/55 p-3.5 text-xs sm:text-sm text-[#9da9a0]">
                                  <Moon
                                    className="mt-0.5 h-4 w-4 shrink-0 text-[#7fbbb3]"
                                    aria-hidden="true"
                                  />
                                  <div className="min-w-0 flex-1 space-y-1 leading-relaxed break-words [overflow-wrap:anywhere]">
                                    <div className="font-mono text-xs font-semibold text-[#d3c6aa]">
                                      Không xếp trục song song
                                    </div>
                                    <div>
                                      {day.note ? (
                                        <MathText text={day.note} inline />
                                      ) : (
                                        'Dành trọn thời lượng cho trục chính và giữ thể lực trước giờ thi.'
                                      )}
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Day Note (when parallel tasks also exist so note is never lost or duplicated) */}
                          {day.note && day.parallelTasks.length > 0 && (
                            <div className="flex items-start gap-2 rounded-xl border border-[#495156]/80 bg-[#1e2326]/60 px-3.5 py-2.5 text-xs sm:text-sm text-[#9da9a0]">
                              <Info
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#dbbc7f]"
                                aria-hidden="true"
                              />
                              <div className="min-w-0 flex-1 leading-relaxed break-words [overflow-wrap:anywhere]">
                                <MathText text={day.note} inline />
                              </div>
                            </div>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default StudyRoadmapView;
