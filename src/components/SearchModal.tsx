import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Brain,
  CornerDownLeft,
  FileCheck2,
  FlaskConical,
  GraduationCap,
  Layers,
  Search,
  Sigma,
  X,
} from 'lucide-react';
import type { EverforestAccent } from '../types/exam';
import {
  normalizeVietnamese,
  type SearchItem,
  type SearchItemKind,
} from '../data';
import { MathText } from './MathText';

interface SearchModalProps {
  isOpen: boolean;
  items: SearchItem[];
  onClose: () => void;
  onSelectItem: (item: SearchItem) => void;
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

const KIND_META: Record<
  SearchItemKind,
  { label: string; Icon: React.ComponentType<{ className?: string }> }
> = {
  subject: { label: 'Môn học', Icon: GraduationCap },
  mock_exam: { label: 'Đề thi', Icon: FileCheck2 },
  topic: { label: 'Chủ đề', Icon: BookOpen },
  formula: { label: 'Công thức', Icon: Sigma },
  pattern: { label: 'Dạng bài', Icon: Brain },
  example: { label: 'Ví dụ', Icon: FlaskConical },
  flashcard: { label: 'Flashcard', Icon: Layers },
};

const FILTER_OPTIONS: { value: SearchItemKind | 'all'; label: string }[] = [
  { value: 'all', label: 'Tất cả' },
  { value: 'subject', label: 'Môn học' },
  { value: 'mock_exam', label: 'Đề thi' },
  { value: 'topic', label: 'Chủ đề' },
  { value: 'formula', label: 'Công thức' },
  { value: 'pattern', label: 'Dạng bài' },
  { value: 'example', label: 'Ví dụ' },
  { value: 'flashcard', label: 'Flashcard' },
];

function prepareSearchSnippet(snippet: string, kind: SearchItemKind): string {
  // Collapse multi-line blocks and convert display math $$...$$ into inline $...$
  let text = snippet.replace(/\s*\n+\s*/g, ' ').trim();
  text = text.replace(/\$\$([\s\S]+?)\$\$/g, (_m, inner: string) => `$${inner.trim()}$`);

  // Defensive fallback if a formula snippet contains raw LaTeX without $ delimiters
  if (kind === 'formula' && !text.includes('$') && text.includes('\\')) {
    const cleaned = text
      .replace(/\\begin\{(?:aligned|cases)\}/g, '')
      .replace(/\\end\{(?:aligned|cases)\}/g, '')
      .replace(/\\\\/g, '; ')
      .replace(/&/g, '')
      .trim();
    return `$${cleaned}$`;
  }

  // Defensive guard if an unclosed $ ever appears in a truncated snippet
  const dollarCount = (text.match(/\$/g) || []).length;
  if (dollarCount % 2 !== 0) {
    const lastDollar = text.lastIndexOf('$');
    if (lastDollar >= 0) {
      text = `${text.slice(0, lastDollar).trimEnd()}…`;
    }
  }

  return text;
}

function scoreItem(
  item: SearchItem,
  rawQuery: string,
  normQuery: string,
  tokens: string[]
): number {
  const hay = item.searchText;
  for (const token of tokens) {
    if (!hay.includes(token)) return -1;
  }

  let score = 10;
  const normCode = item.subjectCode.toLowerCase();
  const normTitle = normalizeVietnamese(item.title);
  const rawTitleLower = item.title.toLowerCase();

  if (normCode === normQuery || normCode.includes(normQuery)) score += 60;
  if (rawTitleLower.includes(rawQuery) || normTitle.includes(normQuery)) {
    score += 40;
  }
  if (normTitle.startsWith(normQuery)) score += 20;
  if (item.kind === 'subject') score += 12;
  else if (item.kind === 'mock_exam') score += 11;
  else if (item.kind === 'topic') score += 10;
  else if (item.kind === 'formula') score += 8;
  else if (item.kind === 'pattern') score += 6;

  return score;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  items,
  onClose,
  onSelectItem,
}) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const [query, setQuery] = useState('');
  const [kindFilter, setKindFilter] = useState<SearchItemKind | 'all'>('all');
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    setKindFilter('all');
    setActiveIndex(0);
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 20);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  const results = useMemo(() => {
    const filteredByKind =
      kindFilter === 'all'
        ? items
        : items.filter((item) => item.kind === kindFilter);

    const rawTrimmed = query.trim().toLowerCase();
    const normQuery = normalizeVietnamese(query);

    if (!normQuery) {
      if (kindFilter === 'all') {
        const mockExams = filteredByKind.filter((i) => i.kind === 'mock_exam');
        const subjects = filteredByKind.filter((i) => i.kind === 'subject');
        const topics = filteredByKind.filter((i) => i.kind === 'topic');
        return [...mockExams, ...subjects, ...topics].slice(0, 20);
      }
      return filteredByKind.slice(0, 25);
    }

    const tokens = normQuery.split(' ').filter(Boolean);
    const scored: { item: SearchItem; score: number }[] = [];

    for (const item of filteredByKind) {
      const s = scoreItem(item, rawTrimmed, normQuery, tokens);
      if (s >= 0) {
        scored.push({ item, score: s });
      }
    }

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 30).map((entry) => entry.item);
  }, [items, query, kindFilter]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, kindFilter]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) =>
          results.length === 0 ? 0 : (prev + 1) % results.length
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          results.length === 0
            ? 0
            : (prev - 1 + results.length) % results.length
        );
      } else if (e.key === 'Enter') {
        if (results[activeIndex]) {
          e.preventDefault();
          onSelectItem(results[activeIndex]);
          onClose();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, results, activeIndex, onSelectItem, onClose]);

  useEffect(() => {
    const container = listRef.current;
    if (!container) return;
    const activeEl = container.querySelector<HTMLElement>(
      `[data-search-index="${activeIndex}"]`
    );
    activeEl?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-2.5 pt-4 sm:p-4 sm:pt-14"
      role="dialog"
      aria-modal="true"
      aria-label="Tìm kiếm nhanh môn học, công thức, dạng bài và ví dụ"
    >
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 flex max-h-[85dvh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#4f5b58] bg-[#272e33] shadow-2xl">
        {/* Search Input Header */}
        <div className="flex shrink-0 items-center gap-2 border-b border-[#495156] bg-[#1e2326] px-3 py-2.5 sm:px-4">
          <Search
            className="h-5 w-5 shrink-0 text-[#83c092]"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm môn (MTH00044), đề thi thử, công thức (Bayes, Gauss), dạng bài..."
            aria-label="Nhập từ khóa tìm kiếm"
            className="min-h-[44px] min-w-0 flex-1 bg-transparent text-[15px] text-[#e5dcc5] placeholder:text-[#859289] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              aria-label="Xóa từ khóa"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-[#859289] hover:bg-[#2e383c] hover:text-[#d3c6aa]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng tìm kiếm"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#495156] bg-[#272e33] text-[#9da9a0] transition-colors hover:border-[#83c092] hover:text-[#e5dcc5]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Filter Chips */}
        <div className="flex shrink-0 items-center gap-1.5 overflow-x-auto border-b border-[#495156]/70 bg-[#272e33] px-3 py-2 sm:px-4">
          {FILTER_OPTIONS.map((opt) => {
            const isSelected = kindFilter === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => setKindFilter(opt.value)}
                className={`inline-flex min-h-[44px] sm:min-h-[36px] shrink-0 items-center rounded-lg border px-3 py-1 font-mono text-xs font-medium transition-colors ${
                  isSelected
                    ? 'border-[#83c092]/60 bg-[#83c092]/20 text-[#83c092]'
                    : 'border-[#495156] bg-[#1e2326]/70 text-[#9da9a0] hover:bg-[#2e383c] hover:text-[#d3c6aa]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {/* Results List */}
        <div
          ref={listRef}
          className="flex-1 overflow-y-auto p-2 sm:p-2.5 space-y-1"
          role="listbox"
          aria-label="Kết quả tìm kiếm"
        >
          {results.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <p className="text-sm font-medium text-[#d3c6aa]">
                Không tìm thấy kết quả cho “{query}”
              </p>
              <p className="mt-1 text-xs text-[#859289]">
                Thử gõ không dấu (ví dụ: &quot;bayes&quot;, &quot;tcp&quot;,
                &quot;gauss&quot;, &quot;virtual&quot;, &quot;to hop&quot;) hoặc
                chuyển bộ lọc sang Tất cả.
              </p>
            </div>
          ) : (
            results.map((item, idx) => {
              const isActive = idx === activeIndex;
              const meta = KIND_META[item.kind];
              const Icon = meta.Icon;
              const preparedSnippet = item.snippet
                ? prepareSearchSnippet(item.snippet, item.kind)
                : null;

              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  data-search-index={idx}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    onSelectItem(item);
                    onClose();
                  }}
                  className={`flex min-h-[56px] w-full items-start gap-3 rounded-xl border p-3 text-left transition-colors ${
                    isActive
                      ? 'border-[#83c092]/55 bg-[#374145]'
                      : 'border-transparent bg-transparent hover:bg-[#2e383c]'
                  }`}
                >
                  <div
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${ACCENT_BADGE[item.accentColor]}`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-semibold ${ACCENT_BADGE[item.accentColor]}`}
                      >
                        {item.subjectCode}
                      </span>
                      <span className="rounded border border-[#495156] bg-[#1e2326] px-1.5 py-0.5 font-mono text-[10px] text-[#9da9a0]">
                        {meta.label}
                      </span>
                      <span className="truncate font-mono text-[11px] text-[#859289]">
                        {item.subtitle}
                      </span>
                    </div>

                    <div className="mt-1 text-sm font-medium text-[#e5dcc5] break-words">
                      <MathText text={item.title} inline />
                    </div>

                    {preparedSnippet && (
                      <div className="mt-1 line-clamp-2 max-w-full text-xs leading-relaxed text-[#9da9a0]">
                        <MathText text={preparedSnippet} inline />
                      </div>
                    )}
                  </div>

                  {isActive && (
                    <CornerDownLeft
                      className="mt-2 hidden h-4 w-4 shrink-0 text-[#83c092] sm:block"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })
          )}
        </div>

        {/* Footer Hints */}
        <div className="hidden sm:flex shrink-0 items-center justify-between border-t border-[#495156] bg-[#1e2326] px-4 py-2 font-mono text-[11px] text-[#859289]">
          <div className="flex items-center gap-3">
            <span>↑↓ di chuyển</span>
            <span>Enter mở</span>
            <span>Esc đóng</span>
          </div>
          <span>{results.length} kết quả · hỗ trợ gõ không dấu</span>
        </div>
      </div>
    </div>
  );
};

export default SearchModal;
