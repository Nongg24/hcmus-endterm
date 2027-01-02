import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AlertCircle, Compass, Maximize2, X } from 'lucide-react';
import { MathText } from './MathText';

export interface FigureBlockProps {
  src: string;
  alt: string;
  title?: string;
  caption?: string;
  maxWidth?: number;
  className?: string;
}

export const FigureBlock: React.FC<FigureBlockProps> = ({
  src,
  alt,
  title,
  caption,
  maxWidth,
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  useEffect(() => {
    setHasError(false);
    setIsLightboxOpen(false);
  }, [src]);

  // Lock body scroll and listen for Escape while Lightbox is open
  useEffect(() => {
    if (!isLightboxOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsLightboxOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isLightboxOpen]);

  const resolvedMaxWidth = maxWidth ?? 740;

  const lightboxModal =
    isLightboxOpen && !hasError && typeof document !== 'undefined'
      ? createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={title ? `Xem phóng to: ${title}` : alt}
            onClick={() => setIsLightboxOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-6 backdrop-blur-xs"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#4f5b58] bg-[#1e2326] shadow-2xl"
            >
              {/* Lightbox Header */}
              <div className="flex shrink-0 items-start justify-between gap-3 border-b border-[#495156] bg-[#272e33] px-4 py-3 sm:items-center">
                <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#7fbbb3]/45 bg-[#7fbbb3]/15 px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#7fbbb3]">
                    <Compass className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>Hình minh họa</span>
                  </span>
                  {title && (
                    <span className="min-w-0 flex-1 basis-[200px] text-sm sm:text-base font-semibold leading-snug text-[#e5dcc5] break-words [overflow-wrap:anywhere]">
                      <MathText text={title} inline />
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setIsLightboxOpen(false)}
                  aria-label="Đóng hộp thoại phóng to hình"
                  className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg border border-[#495156] bg-[#2e383c] text-[#d3c6aa] transition-colors hover:border-[#7fbbb3]/60 hover:bg-[#374145] hover:text-[#e5dcc5]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Scrollable High-Res Image */}
              <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto bg-[#1e2326] p-3 sm:p-6">
                <img
                  src={src}
                  alt={alt}
                  className="block max-h-[78vh] w-auto max-w-full rounded-lg object-contain"
                />
              </div>

              {/* Lightbox Caption */}
              {caption && (
                <div className="shrink-0 border-t border-[#495156]/80 bg-[#272e33]/75 px-4 py-3 text-xs sm:text-sm leading-relaxed text-[#d3c6aa]">
                  <MathText text={caption} />
                </div>
              )}
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <figure
        className={`m-0 min-w-0 max-w-full overflow-hidden rounded-xl border border-[#4f5b58] bg-[#1e2326]/90 ${className}`}
      >
        {/* Header Bar */}
        <div className="flex flex-col gap-2 border-b border-[#495156] bg-[#272e33]/90 px-3.5 py-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
            <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#7fbbb3]/45 bg-[#7fbbb3]/15 px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#7fbbb3]">
              <Compass className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>Hình minh họa</span>
            </span>
            {title && (
              <span className="min-w-0 flex-1 basis-[180px] text-xs sm:text-sm font-medium leading-snug text-[#e5dcc5] break-words [overflow-wrap:anywhere]">
                <MathText text={title} inline />
              </span>
            )}
          </div>

          {!hasError && (
            <button
              type="button"
              onClick={() => setIsLightboxOpen(true)}
              aria-label={
                title ? `Phóng to hình: ${title}` : 'Phóng to hình minh họa'
              }
              className="inline-flex min-h-[44px] sm:min-h-[32px] shrink-0 self-start sm:self-center items-center gap-1.5 rounded-lg border border-[#495156] bg-[#2e383c] px-2.5 py-1.5 font-mono text-xs text-[#9da9a0] transition-colors hover:border-[#7fbbb3]/60 hover:text-[#e5dcc5]"
            >
              <Maximize2
                className="h-3.5 w-3.5 shrink-0 text-[#7fbbb3]"
                aria-hidden="true"
              />
              <span>Phóng to</span>
            </button>
          )}
        </div>

        {/* Main Figure Body */}
        <div className="flex justify-center bg-[#1e2326] p-2.5 sm:p-4">
          {hasError ? (
            <div
              role="alert"
              className="flex w-full items-start gap-2.5 rounded-lg border border-[#e67e80]/45 bg-[#e67e80]/10 p-3 text-xs sm:text-sm text-[#e67e80]"
            >
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              <div className="min-w-0 flex-1 space-y-1">
                <p className="font-semibold">Không thể tải hình minh họa</p>
                <p className="text-[#d3c6aa]/85 break-words [overflow-wrap:anywhere]">
                  {alt}
                </p>
                <p className="font-mono text-[11px] text-[#9da9a0] break-all">
                  {src}
                </p>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setIsLightboxOpen(true)}
              aria-label={
                title
                  ? `Nhấn để phóng to hình: ${title}`
                  : 'Nhấn để phóng to hình minh họa'
              }
              className="group flex w-full cursor-zoom-in justify-center rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7fbbb3]"
            >
              <img
                src={src}
                alt={alt}
                loading="lazy"
                decoding="async"
                onError={() => setHasError(true)}
                className="block h-auto w-full rounded-lg object-contain transition-opacity group-hover:opacity-95"
                style={{ maxWidth: resolvedMaxWidth }}
              />
            </button>
          )}
        </div>

        {/* Optional Caption */}
        {caption && (
          <figcaption className="border-t border-[#495156]/70 bg-[#272e33]/55 px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed text-[#9da9a0]">
            <MathText text={caption} />
          </figcaption>
        )}
      </figure>

      {lightboxModal}
    </>
  );
};

export default FigureBlock;
