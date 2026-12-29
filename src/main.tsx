import { Component, StrictMode, type ErrorInfo, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import 'katex/dist/katex.min.css';
import './index.css';
import App from './App';

declare global {
  interface Window {
    __HCMUS_APP_MOUNTED__?: boolean;
  }
}

interface RootErrorBoundaryProps {
  children: ReactNode;
}

interface RootErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

class RootErrorBoundary extends Component<RootErrorBoundaryProps, RootErrorBoundaryState> {
  state: RootErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  };

  static getDerivedStateFromError(error: Error): RootErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'Đã xảy ra lỗi không xác định khi hiển thị giao diện.',
    };
  }

  componentDidMount(): void {
    window.__HCMUS_APP_MOUNTED__ = true;
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    window.__HCMUS_APP_MOUNTED__ = true;
    console.error('[HCMUS EndTerm] Uncaught UI error:', error, info.componentStack);
  }

  private handleReload = (): void => {
    window.location.reload();
  };

  private handleGoDashboard = (): void => {
    window.location.hash = '#dashboard';
    window.location.reload();
  };

  render(): ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="flex min-h-[100dvh] w-full items-center justify-center bg-[#272e33] px-4 py-8 text-[#d3c6aa]">
        <div className="w-full max-w-lg rounded-2xl border border-[#4f5b58] bg-[#2e383c] p-6 shadow-xl">
          <div className="mb-3 inline-flex items-center rounded-full border border-[#e67e80]/40 bg-[#e67e80]/15 px-3 py-1 font-mono text-xs font-medium text-[#e67e80]">
            LỖI GIAO DIỆN
          </div>
          <h1 className="mb-2 text-lg font-semibold text-[#e5dcc5]">
            Ứng dụng gặp sự cố bất ngờ
          </h1>
          <p className="mb-4 text-sm leading-relaxed text-[#9da9a0]">
            Dữ liệu ôn tập trong trình duyệt của bạn vẫn được bảo toàn. Hãy tải lại trang hoặc quay về
            Dashboard để tiếp tục.
          </p>
          {this.state.errorMessage && (
            <pre className="mb-5 overflow-x-auto rounded-xl border border-[#495156] bg-[#1e2326] p-3 font-mono text-xs whitespace-pre-wrap break-words text-[#e67e80]">
              {this.state.errorMessage}
            </pre>
          )}
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={this.handleReload}
              className="min-h-[44px] cursor-pointer rounded-xl border border-[#83c092] bg-[#83c092]/15 px-4 py-2 text-sm font-semibold text-[#d3c6aa] transition-colors hover:bg-[#83c092]/25"
            >
              Tải lại trang
            </button>
            <button
              type="button"
              onClick={this.handleGoDashboard}
              className="min-h-[44px] cursor-pointer rounded-xl border border-[#4f5b58] bg-[#374145] px-4 py-2 text-sm font-medium text-[#d3c6aa] transition-colors hover:bg-[#414b50]"
            >
              Về Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }
}

const rootEl = document.getElementById('root');

if (!rootEl) {
  throw new Error('Root element #root not found in document.');
}

createRoot(rootEl).render(
  <StrictMode>
    <RootErrorBoundary>
      <App />
    </RootErrorBoundary>
  </StrictMode>
);
