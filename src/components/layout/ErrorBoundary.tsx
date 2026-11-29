import React from 'react';
import { RotateCcw } from 'lucide-react';
import { BrandMark } from '@/components/layout/BrandMark';

interface ErrorBoundaryState {
  hasError: boolean;
}

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error): void {
    console.error('Koma UI error boundary caught:', error);

    const msg = error?.message ?? '';
    const isStaleChunkError =
      msg.includes('Failed to fetch dynamically imported module') ||
      msg.includes('Importing a module script failed') ||
      msg.includes('error loading dynamically imported module') ||
      msg.includes('Loading chunk');

    if (isStaleChunkError) {
      try {
        const key = 'koma_chunk_reload_attempted';
        if (!window.sessionStorage.getItem(key)) {
          window.sessionStorage.setItem(key, '1');
          window.location.reload();
        }
      } catch {
        // Ignore sessionStorage errors
      }
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAFAF7] dark:bg-[#0B0C0E] text-[#141414] dark:text-[#F4F4F5] flex items-center justify-center px-6 py-16">
          <div className="max-w-[460px] w-full text-center">
            <div className="inline-flex items-center gap-2.5">
              <BrandMark size="md" />
              <span className="font-[var(--font-display)] text-[17px] font-bold tracking-[-0.02em]">
                Koma
              </span>
            </div>

            <p className="mt-8 font-mono text-[11.5px] uppercase tracking-[0.08em] text-[#737373] dark:text-[#8E8E93]">
              500 · Unexpected error
            </p>
            <h1 className="mt-2.5 text-[30px] sm:text-[36px] font-extrabold tracking-[-0.04em] leading-[1.06] text-[#141414] dark:text-[#F4F4F5]">
              Something went out of frame.
            </h1>
            <p className="mt-3 text-[15px] leading-[1.6] text-[#525252] dark:text-[#A1A1AA]">
              An unexpected error interrupted this page. Your saved reservation preferences are safe—reload or return to the homepage to continue.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex items-center gap-2 rounded-full bg-[#141414] dark:bg-[#F4F4F5] px-5.5 py-3 text-[14px] font-semibold text-white dark:text-[#141414] hover:bg-[#262626] dark:hover:bg-white transition-colors cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Reload page</span>
              </button>
              <a
                href="/"
                className="inline-flex items-center rounded-full bg-white dark:bg-[#15171C] border border-black/[0.1] dark:border-white/[0.12] px-5.5 py-3 text-[14px] font-semibold text-[#141414] dark:text-[#F4F4F5] hover:border-black/25 dark:hover:border-white/25 transition-colors"
              >
                Back to homepage
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
