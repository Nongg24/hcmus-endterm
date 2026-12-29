import React, { useMemo, useState } from 'react';
import katex from 'katex';
import { Check, Copy, Lightbulb } from 'lucide-react';

interface MathTextProps {
  text?: string;
  className?: string;
  inline?: boolean;
}

type BlockSegment =
  | { kind: 'display-math'; value: string }
  | { kind: 'text'; value: string };

type InlineToken =
  | { kind: 'inline-math'; value: string }
  | { kind: 'code'; value: string }
  | { kind: 'bold'; value: string }
  | { kind: 'italic'; value: string }
  | { kind: 'intuition-badge' }
  | { kind: 'text'; value: string };

function renderKatexHtml(expr: string, displayMode: boolean): string {
  try {
    return katex.renderToString(expr.trim(), {
      displayMode,
      throwOnError: false,
      strict: 'warn',
      trust: false,
    });
  } catch {
    return expr;
  }
}

/**
 * Splits a string into display-math ($$...$$) segments and non-display text segments.
 */
function splitDisplayMath(input: string): BlockSegment[] {
  const segments: BlockSegment[] = [];
  const regex = /\$\$([\s\S]+?)\$\$/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ kind: 'text', value: input.slice(lastIndex, match.index) });
    }
    segments.push({ kind: 'display-math', value: match[1] });
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < input.length) {
    segments.push({ kind: 'text', value: input.slice(lastIndex) });
  }

  return segments;
}

/**
 * Tokenizes inline syntax: $...$, `...`, **...**, *...*, and [Gợi ý tư duy].
 */
function tokenizeInline(input: string): InlineToken[] {
  const tokens: InlineToken[] = [];
  // Order matters: inline code, inline math, bold, italic (non-space bounded), [Gợi ý tư duy]
  const regex =
    /`([^`\n]+)`|\$([^$\n]+?)\$|\*\*([\s\S]+?)\*\*|\*(?!\s)([^*\n]+?)(?<!\s)\*|(\[Gợi ý tư duy\])/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ kind: 'text', value: input.slice(lastIndex, match.index) });
    }

    if (match[1] !== undefined) {
      tokens.push({ kind: 'code', value: match[1] });
    } else if (match[2] !== undefined) {
      tokens.push({ kind: 'inline-math', value: match[2] });
    } else if (match[3] !== undefined) {
      tokens.push({ kind: 'bold', value: match[3] });
    } else if (match[4] !== undefined) {
      tokens.push({ kind: 'italic', value: match[4] });
    } else if (match[5] !== undefined) {
      tokens.push({ kind: 'intuition-badge' });
    }

    lastIndex = regex.lastIndex;
  }

  if (lastIndex < input.length) {
    tokens.push({ kind: 'text', value: input.slice(lastIndex) });
  }

  return tokens;
}

function renderInlineTokens(text: string, keyPrefix: string, depth = 0): React.ReactNode[] {
  const tokens = tokenizeInline(text);
  return tokens.map((token, idx) => {
    const key = `${keyPrefix}-${idx}`;
    switch (token.kind) {
      case 'inline-math': {
        const html = renderKatexHtml(token.value, false);
        const needsScrollGuard =
          token.value.length > 10 ||
          /\\(?:frac|dfrac|tfrac|binom|int|iint|oint|sum|prod|sqrt|implies|Rightarrow|Leftarrow|longrightarrow|vec|overline)/.test(
            token.value
          );
        return (
          <span
            key={key}
            className={
              needsScrollGuard
                ? 'normal-case tracking-normal inline-block max-w-full overflow-x-auto overflow-y-hidden align-middle py-0.5'
                : 'normal-case tracking-normal align-baseline'
            }
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      }
      case 'code':
        return (
          <code
            key={key}
            className="mx-0.5 rounded border border-[#495156] bg-[#1e2326] px-1.5 py-0.5 font-mono text-[0.86em] normal-case tracking-normal text-[#83c092] break-words [overflow-wrap:anywhere]"
          >
            {token.value}
          </code>
        );
      case 'bold':
        return (
          <strong key={key} className="font-semibold text-[#e5dcc5]">
            {depth < 2 ? renderInlineTokens(token.value, `${key}-b`, depth + 1) : token.value}
          </strong>
        );
      case 'italic':
        return (
          <em key={key} className="italic text-[#dfd5be]">
            {depth < 2 ? renderInlineTokens(token.value, `${key}-i`, depth + 1) : token.value}
          </em>
        );
      case 'intuition-badge':
        return (
          <span
            key={key}
            className="mr-1.5 inline-flex items-center gap-1 rounded-md border border-[#83c092]/45 bg-[#83c092]/15 px-2 py-0.5 align-middle font-mono text-xs font-semibold text-[#83c092]"
          >
            <Lightbulb className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Gợi ý tư duy</span>
          </span>
        );
      case 'text':
      default:
        return <React.Fragment key={key}>{token.value}</React.Fragment>;
    }
  });
}

export const MathText: React.FC<MathTextProps> = ({
  text,
  className = '',
  inline = false,
}) => {
  const rendered = useMemo(() => {
    if (!text) return null;
    const segments = splitDisplayMath(text);

    return segments.map((seg, segIdx) => {
      if (seg.kind === 'display-math') {
        const html = renderKatexHtml(seg.value, true);
        if (inline) {
          return (
            <span
              key={`dm-${segIdx}`}
              className="my-1 block max-w-full overflow-x-auto py-1 normal-case tracking-normal"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        }
        return (
          <div
            key={`dm-${segIdx}`}
            className="my-3 w-full max-w-full overflow-x-auto rounded-lg border border-[#495156]/80 bg-[#1e2326]/75 px-3 py-2.5 sm:px-4"
          >
            <div
              className="min-w-0 normal-case tracking-normal text-[#d3c6aa]"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          </div>
        );
      }

      if (inline) {
        return (
          <React.Fragment key={`tx-${segIdx}`}>
            {renderInlineTokens(seg.value, `in-${segIdx}`)}
          </React.Fragment>
        );
      }

      // Preserve paragraph breaks cleanly when not inline
      const paragraphs = seg.value.split(/\n{2,}/);
      return (
        <React.Fragment key={`tx-${segIdx}`}>
          {paragraphs.map((para, pIdx) => {
            const trimmed = para.trim();
            if (!trimmed) return null;
            const lines = trimmed.split('\n');
            return (
              <p
                key={`p-${segIdx}-${pIdx}`}
                className="mb-2.5 last:mb-0 min-w-0 max-w-full leading-relaxed break-words [overflow-wrap:anywhere]"
              >
                {lines.map((line, lIdx) => (
                  <React.Fragment key={`l-${lIdx}`}>
                    {lIdx > 0 && <br />}
                    {renderInlineTokens(line, `p-${segIdx}-${pIdx}-${lIdx}`)}
                  </React.Fragment>
                ))}
              </p>
            );
          })}
        </React.Fragment>
      );
    });
  }, [text, inline]);

  if (!text) return null;

  if (inline) {
    return (
      <span className={`break-words [overflow-wrap:anywhere] ${className}`}>
        {rendered}
      </span>
    );
  }

  return (
    <div className={`min-w-0 max-w-full break-words [overflow-wrap:anywhere] ${className}`}>
      {rendered}
    </div>
  );
};

interface FormulaDisplayProps {
  formula: string;
  title?: string;
  condition?: string;
  className?: string;
}

export const FormulaDisplay: React.FC<FormulaDisplayProps> = ({
  formula,
  title,
  condition,
  className = '',
}) => {
  const [copied, setCopied] = useState(false);

  const cleanFormula = useMemo(() => {
    const trimmed = formula.trim();
    if (trimmed.startsWith('$$') && trimmed.endsWith('$$') && trimmed.length > 4) {
      return trimmed.slice(2, -2).trim();
    }
    return trimmed;
  }, [formula]);

  const html = useMemo(() => renderKatexHtml(cleanFormula, true), [cleanFormula]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(cleanFormula);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <div
      className={`w-full max-w-full overflow-hidden rounded-xl border border-[#4f5b58] bg-[#1e2326]/90 ${className}`}
    >
      <div className="flex items-center justify-between gap-2 border-b border-[#495156]/80 bg-[#272e33]/90 px-3.5 py-2">
        <div className="min-w-0 flex-1">
          {title ? (
            <div className="font-mono text-xs font-medium text-[#83c092] break-words">
              <MathText text={title} inline />
            </div>
          ) : (
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#859289]">
              Công thức
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Sao chép mã LaTeX"
          className="inline-flex min-h-[44px] sm:min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border border-[#495156] bg-[#2e383c] px-2.5 py-1.5 font-mono text-xs text-[#9da9a0] transition-colors hover:border-[#83c092]/60 hover:text-[#d3c6aa] active:bg-[#374145]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#a7c080]" aria-hidden="true" />
              <span className="text-[#a7c080]">Đã chép</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>LaTeX</span>
            </>
          )}
        </button>
      </div>

      <div className="w-full max-w-full overflow-x-auto px-3.5 py-3.5 sm:px-5 sm:py-4">
        <div
          className="min-w-0 normal-case tracking-normal text-[#d3c6aa]"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>

      {condition && (
        <div className="border-t border-[#495156]/60 bg-[#2e383c]/40 px-3.5 py-2.5 text-xs sm:text-sm text-[#dbbc7f]">
          <span className="mr-1.5 inline-flex items-center rounded bg-[#dbbc7f]/15 px-1.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wide text-[#dbbc7f]">
            Điều kiện
          </span>
          <MathText text={condition} inline className="text-[#d3c6aa]" />
        </div>
      )}
    </div>
  );
};

export default MathText;
