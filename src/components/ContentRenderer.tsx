import React from 'react';
import { AlertTriangle, Info, Lightbulb, Sparkles } from 'lucide-react';
import type { ContentBlock } from '../types/exam';
import { MathText, FormulaDisplay } from './MathText';
import { CodeBlock } from './CodeBlock';
import { DiagramBlock } from './DiagramBlock';
import { FigureBlock } from './FigureBlock';

interface ContentRendererProps {
  blocks: ContentBlock[];
  className?: string;
}

const CALLOUT_STYLES = {
  intuition: {
    container: 'border-[#83c092]/50 bg-[#83c092]/10',
    badge: 'border-[#83c092]/50 bg-[#83c092]/20 text-[#83c092]',
    titleText: 'text-[#a7c080]',
    defaultLabel: 'Gợi ý tư duy',
    Icon: Lightbulb,
  },
  tip: {
    container: 'border-[#a7c080]/45 bg-[#a7c080]/10',
    badge: 'border-[#a7c080]/45 bg-[#a7c080]/20 text-[#a7c080]',
    titleText: 'text-[#a7c080]',
    defaultLabel: 'Mẹo ghi nhớ',
    Icon: Sparkles,
  },
  warning: {
    container: 'border-[#e69875]/50 bg-[#e69875]/10',
    badge: 'border-[#e69875]/50 bg-[#e69875]/20 text-[#e69875]',
    titleText: 'text-[#e69875]',
    defaultLabel: 'Lưu ý quan trọng',
    Icon: AlertTriangle,
  },
  info: {
    container: 'border-[#7fbbb3]/45 bg-[#7fbbb3]/10',
    badge: 'border-[#7fbbb3]/45 bg-[#7fbbb3]/20 text-[#7fbbb3]',
    titleText: 'text-[#7fbbb3]',
    defaultLabel: 'Thông tin thêm',
    Icon: Info,
  },
} as const;

function stripLeadingIntuitionTag(text?: string): string | undefined {
  if (!text) return text;
  return text.replace(/^\s*\[Gợi ý tư duy\]\s*:?\s*/i, '');
}

const SingleContentBlock: React.FC<{ block: ContentBlock }> = ({ block }) => {
  switch (block.type) {
    case 'text':
      return (
        <div className="min-w-0 max-w-full space-y-1.5">
          {block.title && (
            <h4 className="text-base font-semibold text-[#e5dcc5]">
              <MathText text={block.title} inline />
            </h4>
          )}
          {block.content && (
            <MathText
              text={block.content}
              className="text-[15px] sm:text-base text-[#d3c6aa]"
            />
          )}
        </div>
      );

    case 'bullets':
      return (
        <div className="min-w-0 max-w-full rounded-xl border border-[#495156]/80 bg-[#2e383c]/55 p-4">
          {block.title && (
            <h4 className="mb-2.5 text-[15px] sm:text-base font-semibold text-[#a7c080]">
              <MathText text={block.title} inline />
            </h4>
          )}
          {block.content && (
            <MathText
              text={block.content}
              className="mb-2.5 text-[15px] text-[#9da9a0]"
            />
          )}
          {block.items && block.items.length > 0 && (
            <ul className="space-y-2.5">
              {block.items.map((item, idx) => (
                <li
                  key={idx}
                  className="flex min-w-0 items-start gap-2.5 text-[15px] sm:text-base leading-relaxed text-[#d3c6aa]"
                >
                  <span
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#83c092]"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <MathText text={item} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      );

    case 'formula':
      return (
        <div className="min-w-0 max-w-full space-y-2">
          {block.formula && (
            <FormulaDisplay
              formula={block.formula}
              title={block.title}
              condition={block.condition}
            />
          )}
          {block.content && (
            <MathText
              text={block.content}
              className="px-1 text-sm sm:text-[15px] text-[#9da9a0]"
            />
          )}
        </div>
      );

    case 'code':
      return (
        <div className="min-w-0 max-w-full space-y-2">
          {block.code && (
            <CodeBlock
              code={block.code}
              language={block.language}
              title={block.title}
            />
          )}
          {block.content && (
            <MathText
              text={block.content}
              className="px-1 text-sm sm:text-[15px] text-[#9da9a0]"
            />
          )}
        </div>
      );

    case 'diagram':
      return (
        <div className="min-w-0 max-w-full space-y-2">
          {block.mermaid && (
            <DiagramBlock chart={block.mermaid} title={block.title} />
          )}
          {block.content && (
            <MathText
              text={block.content}
              className="px-1 text-sm sm:text-[15px] text-[#9da9a0]"
            />
          )}
        </div>
      );

    case 'figure':
      return (
        <div className="min-w-0 max-w-full space-y-2">
          {block.src && (
            <FigureBlock
              src={block.src}
              alt={block.alt ?? block.title ?? 'Hình minh họa vật lý'}
              title={block.title}
              caption={block.caption}
              maxWidth={block.maxWidth}
            />
          )}
          {block.content && (
            <MathText
              text={block.content}
              className="px-1 text-sm sm:text-[15px] text-[#9da9a0]"
            />
          )}
        </div>
      );

    case 'table':
      return (
        <div className="min-w-0 max-w-full space-y-2">
          {block.title && (
            <h4 className="text-sm sm:text-[15px] font-semibold text-[#d3c6aa]">
              <MathText text={block.title} inline />
            </h4>
          )}
          <div className="w-full max-w-full overflow-x-auto rounded-xl border border-[#4f5b58] bg-[#1e2326]/70">
            <table className="w-full min-w-[420px] border-collapse text-left text-sm">
              {block.headers && block.headers.length > 0 && (
                <thead>
                  <tr className="border-b border-[#4f5b58] bg-[#2e383c]">
                    {block.headers.map((header, hIdx) => (
                      <th
                        key={hIdx}
                        className="px-3.5 py-2.5 font-mono text-xs font-semibold text-[#a7c080]"
                      >
                        <MathText text={header} inline />
                      </th>
                    ))}
                  </tr>
                </thead>
              )}
              {block.rows && block.rows.length > 0 && (
                <tbody className="divide-y divide-[#495156]/60">
                  {block.rows.map((row, rIdx) => (
                    <tr
                      key={rIdx}
                      className="transition-colors hover:bg-[#374145]/45"
                    >
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className="px-3.5 py-2.5 align-top text-[14px] sm:text-[15px] leading-relaxed text-[#d3c6aa]"
                        >
                          <MathText text={cell} inline />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              )}
            </table>
          </div>
          {block.content && (
            <MathText
              text={block.content}
              className="px-1 text-xs sm:text-sm text-[#9da9a0]"
            />
          )}
        </div>
      );

    case 'callout': {
      const variant = block.variant ?? 'info';
      const style = CALLOUT_STYLES[variant];
      const Icon = style.Icon;
      const bodyContent =
        variant === 'intuition'
          ? stripLeadingIntuitionTag(block.content)
          : block.content;
      const cleanTitle =
        variant === 'intuition'
          ? stripLeadingIntuitionTag(block.title)
          : block.title;

      return (
        <div
          className={`min-w-0 max-w-full rounded-xl border p-4 ${style.container}`}
        >
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono text-xs font-semibold ${style.badge}`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>
                {variant === 'intuition' ? '[Gợi ý tư duy]' : style.defaultLabel}
              </span>
            </span>
            {cleanTitle && (
              <h4
                className={`text-sm sm:text-[15px] font-semibold ${style.titleText}`}
              >
                <MathText text={cleanTitle} inline />
              </h4>
            )}
          </div>
          {bodyContent && (
            <MathText
              text={bodyContent}
              className="text-[15px] sm:text-base text-[#d3c6aa]"
            />
          )}
          {block.items && block.items.length > 0 && (
            <ul className="mt-2.5 space-y-1.5">
              {block.items.map((item, idx) => (
                <li
                  key={idx}
                  className="flex min-w-0 items-start gap-2 text-[15px] leading-relaxed text-[#d3c6aa]"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#83c092]"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <MathText text={item} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      );
    }

    default:
      return null;
  }
};

export const ContentRenderer: React.FC<ContentRendererProps> = ({
  blocks,
  className = '',
}) => {
  if (!blocks || blocks.length === 0) return null;

  return (
    <div className={`min-w-0 max-w-full space-y-4 ${className}`}>
      {blocks.map((block, index) => (
        <SingleContentBlock key={`${block.type}-${index}`} block={block} />
      ))}
    </div>
  );
};

export default ContentRenderer;
