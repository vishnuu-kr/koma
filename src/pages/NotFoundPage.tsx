import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AppLink } from '@/components/layout/AppLink';
import { PageHeaderStage } from '@/components/layout/PageHeaderStage';
import { MagneticWrap } from '@/components/effects/MotionPrimitives';

interface NotFoundPageProps {
  requestedPath: string;
  onNavigate: (to: string) => void;
}

export function NotFoundPage({ requestedPath, onNavigate }: NotFoundPageProps) {
  return (
    <div className="pb-20">
      <PageHeaderStage>
        <div className="mx-auto max-w-[640px] py-8 sm:py-12 text-center">
          <p className="type-mono text-[#666666] dark:text-[#8E8E93] darkroom:text-[#C99E9A]">
            404 · Frame out of range
          </p>
          <h1 className="mt-3 type-page-title text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8]">
            We couldn’t find that page.
          </h1>
          <p className="mt-4 type-lead text-[#525252] dark:text-[#A1A1AA] darkroom:text-[#D5B2AE]">
            The path{' '}
            <code className="rounded-md bg-black/[0.06] dark:bg-white/10 darkroom:bg-white/10 px-2 py-0.5 font-mono text-[13.5px] text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8]">
              {requestedPath}
            </code>{' '}
            does not exist on Koma.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <MagneticWrap strength={0.12}>
              <AppLink
                to="/"
                onNavigate={onNavigate}
                className="inline-flex items-center gap-2 rounded-full bg-[#141414] dark:bg-[#F4F4F5] darkroom:bg-[#EF4444] px-6 py-2.5 type-body-sm font-semibold text-white dark:text-[#141414] hover:bg-[#272A30] dark:hover:bg-white transition-colors"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to homepage</span>
              </AppLink>
            </MagneticWrap>
            <AppLink
              to="/help"
              onNavigate={onNavigate}
              className="inline-flex items-center gap-1.5 type-body-sm font-semibold text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8] hover:opacity-75 transition-opacity"
            >
              <span>Help Center</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </AppLink>
          </div>
        </div>
      </PageHeaderStage>
    </div>
  );
}
