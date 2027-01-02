import React, { useMemo, useState } from 'react';
import hljs from 'highlight.js/lib/core';
import cpp from 'highlight.js/lib/languages/cpp';
import c from 'highlight.js/lib/languages/c';
import python from 'highlight.js/lib/languages/python';
import bash from 'highlight.js/lib/languages/bash';
import typescript from 'highlight.js/lib/languages/typescript';
import javascript from 'highlight.js/lib/languages/javascript';
import plaintext from 'highlight.js/lib/languages/plaintext';
import { Check, Code2, Copy } from 'lucide-react';
import { MathText } from './MathText';

hljs.registerLanguage('cpp', cpp);
hljs.registerLanguage('c', c);
hljs.registerLanguage('python', python);
hljs.registerLanguage('bash', bash);
hljs.registerLanguage('typescript', typescript);
hljs.registerLanguage('javascript', javascript);
hljs.registerLanguage('plaintext', plaintext);

const LANG_ALIASES: Record<string, { id: string; label: string }> = {
  cpp: { id: 'cpp', label: 'C++' },
  'c++': { id: 'cpp', label: 'C++' },
  cc: { id: 'cpp', label: 'C++' },
  cxx: { id: 'cpp', label: 'C++' },
  c: { id: 'c', label: 'C' },
  python: { id: 'python', label: 'Python' },
  py: { id: 'python', label: 'Python' },
  bash: { id: 'bash', label: 'Bash' },
  sh: { id: 'bash', label: 'Shell' },
  shell: { id: 'bash', label: 'Shell' },
  typescript: { id: 'typescript', label: 'TypeScript' },
  ts: { id: 'typescript', label: 'TypeScript' },
  javascript: { id: 'javascript', label: 'JavaScript' },
  js: { id: 'javascript', label: 'JavaScript' },
  plaintext: { id: 'plaintext', label: 'Text' },
  text: { id: 'plaintext', label: 'Text' },
  txt: { id: 'plaintext', label: 'Text' },
};

interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
  className?: string;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({
  code,
  language = 'plaintext',
  title,
  className = '',
}) => {
  const [copied, setCopied] = useState(false);

  const normalized = useMemo(() => {
    const key = (language || 'plaintext').trim().toLowerCase();
    return LANG_ALIASES[key] ?? { id: 'plaintext', label: language || 'Code' };
  }, [language]);

  const highlightedHtml = useMemo(() => {
    const clean = code.replace(/^\n+|\n+$/g, '');
    try {
      if (hljs.getLanguage(normalized.id)) {
        return hljs.highlight(clean, {
          language: normalized.id,
          ignoreIllegals: true,
        }).value;
      }
      return hljs.highlight(clean, {
        language: 'plaintext',
        ignoreIllegals: true,
      }).value;
    } catch {
      return clean
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
    }
  }, [code, normalized.id]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code.trim());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div
      className={`w-full max-w-full overflow-hidden rounded-xl border border-[#4f5b58] bg-[#1e2326] ${className}`}
    >
      <div className="flex items-center justify-between gap-2 border-b border-[#495156] bg-[#272e33] px-3.5 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#7fbbb3]/40 bg-[#7fbbb3]/15 px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#7fbbb3]">
            <Code2 className="h-3 w-3" aria-hidden="true" />
            {normalized.label}
          </span>
          {title && (
            <span className="min-w-0 truncate font-mono text-xs text-[#9da9a0]">
              <MathText text={title} inline />
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Sao chép mã nguồn"
          className="inline-flex min-h-[44px] sm:min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border border-[#495156] bg-[#2e383c] px-2.5 py-1.5 font-mono text-xs text-[#9da9a0] transition-colors hover:border-[#a7c080]/60 hover:text-[#d3c6aa] active:bg-[#374145]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#a7c080]" aria-hidden="true" />
              <span className="text-[#a7c080]">Đã chép</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <div className="w-full max-w-full overflow-x-auto">
        <pre className="m-0 bg-[#1e2326] p-3.5 sm:p-4 font-mono text-xs sm:text-sm leading-relaxed text-[#d3c6aa]">
          <code
            className={`hljs language-${normalized.id}`}
            style={{ background: 'transparent', padding: 0 }}
            dangerouslySetInnerHTML={{ __html: highlightedHtml }}
          />
        </pre>
      </div>
    </div>
  );
};

export default CodeBlock;
