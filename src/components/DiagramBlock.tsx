import React, { useEffect, useId, useRef, useState } from 'react';
import { AlertCircle, Code, GitBranch, RefreshCw, RotateCw } from 'lucide-react';
import { MathText } from './MathText';

type MermaidApi = typeof import('mermaid')['default'];

let mermaidPromise: Promise<MermaidApi> | null = null;
let renderQueue: Promise<void> = Promise.resolve();

function isDynamicImportError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err ?? '');
  return /dynamically imported module|outdated optimize dep|importing a module script failed|loading chunk/i.test(
    msg
  );
}

function loadMermaidOnce(): Promise<MermaidApi> {
  if (!mermaidPromise) {
    mermaidPromise = import('mermaid')
      .then(({ default: mermaid }) => {
        mermaid.initialize({
          startOnLoad: false,
          theme: 'base',
          securityLevel: 'strict',
          fontFamily: '"JetBrains Mono", "Be Vietnam Pro", ui-monospace, monospace',
          themeVariables: {
            darkMode: true,
            background: '#1e2326',
            primaryColor: '#2e383c',
            primaryTextColor: '#d3c6aa',
            primaryBorderColor: '#83c092',
            secondaryColor: '#374145',
            secondaryTextColor: '#d3c6aa',
            secondaryBorderColor: '#7fbbb3',
            tertiaryColor: '#272e33',
            tertiaryTextColor: '#d3c6aa',
            tertiaryBorderColor: '#a7c080',
            lineColor: '#9da9a0',
            textColor: '#d3c6aa',
            mainBkg: '#2e383c',
            nodeBorder: '#83c092',
            clusterBkg: '#272e33',
            clusterBorder: '#4f5b58',
            actorBkg: '#2e383c',
            actorBorder: '#83c092',
            actorTextColor: '#d3c6aa',
            actorLineColor: '#7fbbb3',
            signalColor: '#d3c6aa',
            signalTextColor: '#d3c6aa',
            labelBoxBkgColor: '#2e383c',
            labelBoxBorderColor: '#4f5b58',
            labelTextColor: '#d3c6aa',
            noteBkgColor: '#374145',
            noteBorderColor: '#dbbc7f',
            noteTextColor: '#d3c6aa',
            classText: '#d3c6aa',
            edgeLabelBackground: '#272e33',
            activationBkgColor: '#374145',
            activationBorderColor: '#a7c080',
            sequenceNumberColor: '#1e2326',
          },
        });
        return mermaid;
      })
      .catch((err) => {
        mermaidPromise = null;
        throw err;
      });
  }
  return mermaidPromise;
}

async function getInitializedMermaid(): Promise<MermaidApi> {
  try {
    return await loadMermaidOnce();
  } catch (err) {
    if (!isDynamicImportError(err)) {
      throw err;
    }
    mermaidPromise = null;
    await new Promise<void>((resolve) => window.setTimeout(resolve, 300));
    return await loadMermaidOnce();
  }
}

function enqueueMermaidRender<T>(task: () => Promise<T>): Promise<T> {
  const run = renderQueue.then(task, task);
  renderQueue = run.then(
    () => undefined,
    () => undefined
  );
  return run;
}

function cleanupStrayMermaidDom(renderId: string) {
  if (typeof document === 'undefined') return;
  const stray =
    document.getElementById(`d${renderId}`) || document.getElementById(renderId);
  if (stray && stray.parentNode === document.body) {
    stray.parentNode.removeChild(stray);
  }
}

interface DiagramBlockProps {
  chart: string;
  title?: string;
  className?: string;
}

export const DiagramBlock: React.FC<DiagramBlockProps> = ({
  chart,
  title,
  className = '',
}) => {
  const reactId = useId();
  const renderCountRef = useRef(0);
  const [svg, setSvg] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [showSource, setShowSource] = useState(false);
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const trimmed = chart.trim();
    if (!trimmed) {
      setSvg('');
      setError('Không có nội dung sơ đồ Mermaid.');
      return;
    }

    const safePrefix = reactId.replace(/[^a-zA-Z0-9_-]/g, '');
    const nextRenderId = () => {
      renderCountRef.current += 1;
      return `mmd_${safePrefix}_${renderCountRef.current}`;
    };

    setError(null);

    const waitForFonts =
      typeof document !== 'undefined' && document.fonts?.ready
        ? Promise.race([
            document.fonts.ready.then(() => undefined),
            new Promise<void>((resolve) => window.setTimeout(resolve, 400)),
          ])
        : Promise.resolve();

    let lastRenderId = '';

    enqueueMermaidRender(async () => {
      if (cancelled) return null;
      const [, mermaid] = await Promise.all([
        waitForFonts,
        getInitializedMermaid(),
      ]);
      if (cancelled) return null;

      lastRenderId = nextRenderId();
      try {
        return await mermaid.render(lastRenderId, trimmed);
      } catch (err) {
        cleanupStrayMermaidDom(lastRenderId);
        if (!isDynamicImportError(err) || cancelled) {
          throw err;
        }
        // Retry once after 300ms for transient Vite dev dynamic sub-chunk reloads
        mermaidPromise = null;
        await new Promise<void>((resolve) => window.setTimeout(resolve, 300));
        if (cancelled) return null;
        const freshMermaid = await loadMermaidOnce();
        lastRenderId = nextRenderId();
        return await freshMermaid.render(lastRenderId, trimmed);
      }
    })
      .then((result) => {
        if (!cancelled && result) {
          setSvg(result.svg);
        }
      })
      .catch((err) => {
        if (lastRenderId) {
          cleanupStrayMermaidDom(lastRenderId);
        }
        if (!cancelled) {
          setSvg('');
          setError(
            err instanceof Error
              ? err.message
              : 'Không thể kết xuất sơ đồ Mermaid.'
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, [chart, reactId, retryKey]);

  const isImportFailure = error ? isDynamicImportError(error) : false;

  const handleRetry = () => {
    if (isImportFailure) {
      mermaidPromise = null;
    }
    setSvg('');
    setError(null);
    setRetryKey((prev) => prev + 1);
  };

  return (
    <div
      className={`w-full max-w-full overflow-hidden rounded-xl border border-[#4f5b58] bg-[#1e2326] ${className}`}
    >
      <div className="flex items-center justify-between gap-2 border-b border-[#495156] bg-[#272e33] px-3.5 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#a7c080]/40 bg-[#a7c080]/15 px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#a7c080]">
            <GitBranch className="h-3 w-3" aria-hidden="true" />
            Mermaid
          </span>
          {title && (
            <span className="min-w-0 truncate text-xs sm:text-sm font-medium text-[#d3c6aa]">
              <MathText text={title} inline />
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={() => setShowSource((prev) => !prev)}
          className="inline-flex min-h-[44px] sm:min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border border-[#495156] bg-[#2e383c] px-2.5 py-1.5 font-mono text-xs text-[#9da9a0] transition-colors hover:border-[#83c092]/60 hover:text-[#d3c6aa]"
        >
          <Code className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{showSource ? 'Xem hình' : 'Mã nguồn'}</span>
        </button>
      </div>

      {showSource ? (
        <div className="w-full max-w-full overflow-x-auto p-3.5 sm:p-4">
          <pre className="m-0 font-mono text-xs sm:text-sm leading-relaxed text-[#9da9a0]">
            {chart.trim()}
          </pre>
        </div>
      ) : error ? (
        <div className="space-y-3 p-4">
          <div className="flex items-start gap-2 rounded-lg border border-[#e67e80]/40 bg-[#e67e80]/10 p-3 text-xs sm:text-sm text-[#e67e80]">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <div className="min-w-0 flex-1 space-y-1">
              <p className="font-semibold">Lỗi hiển thị sơ đồ Mermaid</p>
              <p className="break-words [overflow-wrap:anywhere] font-mono text-xs text-[#d3c6aa]/80">
                {error}
              </p>
              {isImportFailure && (
                <p className="pt-1 text-xs leading-relaxed text-[#dbbc7f]">
                  Tab trình duyệt có thể đang giữ cache module cũ sau khi máy chủ
                  dev khởi động lại. Hãy nhấn <strong>Thử lại</strong> hoặc{' '}
                  <strong>Tải lại trang</strong>.
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex min-h-[44px] sm:min-h-[36px] items-center gap-1.5 rounded-lg border border-[#83c092]/55 bg-[#83c092]/15 px-3 py-1.5 font-mono text-xs font-semibold text-[#83c092] transition-colors hover:bg-[#83c092]/25"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Thử lại</span>
            </button>

            {isImportFailure && (
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex min-h-[44px] sm:min-h-[36px] items-center gap-1.5 rounded-lg border border-[#dbbc7f]/55 bg-[#dbbc7f]/15 px-3 py-1.5 font-mono text-xs font-semibold text-[#dbbc7f] transition-colors hover:bg-[#dbbc7f]/25"
              >
                <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Tải lại trang</span>
              </button>
            )}
          </div>

          <div className="w-full max-w-full overflow-x-auto rounded-lg border border-[#495156] bg-[#272e33] p-3">
            <pre className="m-0 font-mono text-xs text-[#9da9a0]">{chart.trim()}</pre>
          </div>
        </div>
      ) : svg ? (
        <div className="w-full max-w-full overflow-x-auto p-3.5 sm:p-5">
          <div
            className="mermaid-diagram mermaid-svg-host flex min-w-fit justify-center"
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        </div>
      ) : (
        <div className="flex items-center justify-center p-6 font-mono text-xs text-[#859289]">
          Đang dựng sơ đồ...
        </div>
      )}
    </div>
  );
};

export default DiagramBlock;
