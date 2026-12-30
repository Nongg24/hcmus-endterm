import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Database,
  Download,
  RotateCcw,
  Upload,
  X,
} from 'lucide-react';

interface BackupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExportJson: () => string;
  onImportJson: (raw: string) => { ok: boolean; error?: string };
  onResetAll: () => void;
  stats: {
    masteredTopics: number;
    totalTopics: number;
    bookmarksCount: number;
    notesCount: number;
    roadmapCompleted: number;
    roadmapTotal: number;
  };
}

function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export const BackupModal: React.FC<BackupModalProps> = ({
  isOpen,
  onClose,
  onExportJson,
  onImportJson,
  onResetAll,
  stats,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [pasteText, setPasteText] = useState('');
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setFeedback(null);
    setConfirmReset(false);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownloadJson = () => {
    try {
      const json = onExportJson();
      const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `hcmus-endterm-backup-${getTodayDateString()}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setFeedback({
        type: 'success',
        message: 'Đã tải xuống tệp sao lưu JSON thành công.',
      });
    } catch {
      setFeedback({
        type: 'error',
        message: 'Không thể tạo tệp tải xuống. Bạn có thể dùng nút Sao chép JSON.',
      });
    }
  };

  const handleCopyJson = async () => {
    try {
      const json = onExportJson();
      await navigator.clipboard.writeText(json);
      setCopied(true);
      setFeedback({
        type: 'success',
        message: 'Đã sao chép dữ liệu sao lưu JSON vào clipboard.',
      });
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setFeedback({
        type: 'error',
        message: 'Trình duyệt không cho phép sao chép tự động. Hãy dùng Tải file JSON.',
      });
    }
  };

  const handleImportText = () => {
    const trimmed = pasteText.trim();
    if (!trimmed) {
      setFeedback({
        type: 'error',
        message: 'Vui lòng dán nội dung JSON trước khi khôi phục.',
      });
      return;
    }
    const result = onImportJson(trimmed);
    if (result.ok) {
      setPasteText('');
      setFeedback({
        type: 'success',
        message: 'Khôi phục tiến độ ôn thi thành công!',
      });
    } else {
      setFeedback({
        type: 'error',
        message: result.error || 'Dữ liệu JSON không hợp lệ.',
      });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const raw = typeof reader.result === 'string' ? reader.result : '';
      const result = onImportJson(raw);
      if (result.ok) {
        setFeedback({
          type: 'success',
          message: `Đã khôi phục thành công từ tệp "${file.name}".`,
        });
      } else {
        setFeedback({
          type: 'error',
          message: result.error || 'Tệp JSON không đúng định dạng.',
        });
      }
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    };
    reader.onerror = () => {
      setFeedback({
        type: 'error',
        message: 'Không thể đọc tệp đã chọn.',
      });
    };
    reader.readAsText(file);
  };

  const handleConfirmReset = () => {
    onResetAll();
    setConfirmReset(false);
    setFeedback({
      type: 'success',
      message: 'Đã đặt lại toàn bộ tiến độ ôn tập về trạng thái ban đầu.',
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="backup-modal-title"
    >
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 flex max-h-[90dvh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-[#4f5b58] bg-[#272e33] shadow-2xl">
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#495156] bg-[#1e2326] px-4 py-3.5 sm:px-5">
          <div className="flex items-center gap-2.5">
            <Database className="h-5 w-5 text-[#83c092]" aria-hidden="true" />
            <h2
              id="backup-modal-title"
              className="text-base sm:text-lg font-semibold text-[#e5dcc5]"
            >
              Sao lưu & Khôi phục dữ liệu (Local)
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại sao lưu"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#495156] bg-[#272e33] text-[#9da9a0] transition-colors hover:border-[#83c092] hover:text-[#e5dcc5]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 space-y-5 overflow-y-auto p-4 sm:p-5">
          {/* Stats Summary */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 rounded-xl border border-[#495156] bg-[#1e2326]/75 p-3 text-center">
            <div>
              <div className="font-mono text-base sm:text-lg font-bold text-[#a7c080]">
                {stats.masteredTopics}/{stats.totalTopics}
              </div>
              <div className="text-[11px] sm:text-xs text-[#9da9a0]">Chủ đề vững</div>
            </div>
            <div>
              <div className="font-mono text-base sm:text-lg font-bold text-[#83c092]">
                {stats.roadmapCompleted}/{stats.roadmapTotal}
              </div>
              <div className="text-[11px] sm:text-xs text-[#9da9a0]">Lộ trình ôn</div>
            </div>
            <div>
              <div className="font-mono text-base sm:text-lg font-bold text-[#dbbc7f]">
                {stats.bookmarksCount}
              </div>
              <div className="text-[11px] sm:text-xs text-[#9da9a0]">Câu hay sai</div>
            </div>
            <div>
              <div className="font-mono text-base sm:text-lg font-bold text-[#7fbbb3]">
                {stats.notesCount}
              </div>
              <div className="text-[11px] sm:text-xs text-[#9da9a0]">Ghi chú</div>
            </div>
          </div>

          {/* Feedback Banner */}
          {feedback && (
            <div
              role="status"
              className={`flex items-start gap-2.5 rounded-xl border p-3 text-sm ${
                feedback.type === 'success'
                  ? 'border-[#a7c080]/50 bg-[#a7c080]/15 text-[#a7c080]'
                  : 'border-[#e67e80]/50 bg-[#e67e80]/15 text-[#e67e80]'
              }`}
            >
              {feedback.type === 'success' ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span className="min-w-0 flex-1 break-words">{feedback.message}</span>
            </div>
          )}

          {/* Export Section */}
          <section className="space-y-2.5 rounded-xl border border-[#495156] bg-[#2e383c] p-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#83c092]">
              1. Xuất sao lưu (Export JSON)
            </h3>
            <p className="text-sm text-[#9da9a0]">
              Toàn bộ trạng thái nắm vững, lộ trình ôn theo ngày, checklist, câu hay sai, flashcard, lịch sử đề thi thử và ghi chú cá nhân được lưu trực tiếp trong trình duyệt. Hãy xuất tệp định kỳ để chuyển giữa máy tính và điện thoại.
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 pt-1">
              <button
                type="button"
                onClick={handleDownloadJson}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#a7c080]/55 bg-[#a7c080]/20 px-4 py-2.5 text-sm font-semibold text-[#a7c080] transition-colors hover:bg-[#a7c080]/30"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Tải file JSON</span>
              </button>
              <button
                type="button"
                onClick={handleCopyJson}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#495156] bg-[#272e33] px-4 py-2.5 text-sm font-medium text-[#d3c6aa] transition-colors hover:border-[#83c092]/60 hover:bg-[#374145]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#a7c080]" aria-hidden="true" />
                    <span className="text-[#a7c080]">Đã sao chép</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Sao chép JSON</span>
                  </>
                )}
              </button>
            </div>
          </section>

          {/* Import Section */}
          <section className="space-y-3 rounded-xl border border-[#495156] bg-[#2e383c] p-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7fbbb3]">
              2. Khôi phục từ sao lưu (Import JSON)
            </h3>

            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json,application/json"
                onChange={handleFileChange}
                className="hidden"
                id="backup-file-upload"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#7fbbb3]/50 bg-[#7fbbb3]/15 px-4 py-2.5 text-sm font-semibold text-[#7fbbb3] transition-colors hover:bg-[#7fbbb3]/25"
              >
                <Upload className="h-4 w-4" aria-hidden="true" />
                <span>Chọn tệp .json từ thiết bị</span>
              </button>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="backup-paste-json"
                className="block font-mono text-xs text-[#9da9a0]"
              >
                Hoặc dán chuỗi JSON vào đây:
              </label>
              <textarea
                id="backup-paste-json"
                value={pasteText}
                onChange={(e) => setPasteText(e.target.value)}
                rows={4}
                placeholder='{"version": 1, "mastery": {...}, ...}'
                className="w-full rounded-lg border border-[#495156] bg-[#1e2326] p-3 font-mono text-xs text-[#d3c6aa] placeholder:text-[#859289] focus:border-[#7fbbb3] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleImportText}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#495156] bg-[#272e33] px-4 py-2.5 text-sm font-medium text-[#d3c6aa] transition-colors hover:border-[#7fbbb3] hover:bg-[#374145]"
              >
                <span>Khôi phục từ JSON đã dán</span>
              </button>
            </div>
          </section>

          {/* Reset Section */}
          <section className="rounded-xl border border-[#e67e80]/40 bg-[#e67e80]/10 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0 flex-1">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#e67e80]">
                  3. Đặt lại tiến độ
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#d3c6aa]/90">
                  Xóa toàn bộ tiến độ, lộ trình ôn tập, checklist, bookmark và ghi chú trên trình duyệt này.
                </p>
              </div>
              {!confirmReset && (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-lg border border-[#e67e80]/55 bg-[#272e33] px-3.5 py-2 text-sm font-medium text-[#e67e80] transition-colors hover:bg-[#e67e80]/20"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Đặt lại</span>
                </button>
              )}
            </div>

            {confirmReset && (
              <div className="mt-3 flex flex-wrap items-center justify-end gap-2 border-t border-[#e67e80]/30 pt-3">
                <span className="mr-auto text-xs font-medium text-[#e67e80]">
                  Hành động này không thể hoàn tác. Bạn chắc chắn chứ?
                </span>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="inline-flex min-h-[44px] items-center rounded-lg border border-[#495156] bg-[#272e33] px-3.5 py-2 text-sm text-[#d3c6aa] hover:bg-[#374145]"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  onClick={handleConfirmReset}
                  className="inline-flex min-h-[44px] items-center rounded-lg border border-[#e67e80] bg-[#e67e80] px-4 py-2 text-sm font-semibold text-[#1e2326] transition-opacity hover:opacity-90"
                >
                  Xác nhận xóa
                </button>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};

export default BackupModal;
