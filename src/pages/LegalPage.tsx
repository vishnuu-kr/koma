import { motion } from 'motion/react';
import { AppLink } from '@/components/layout/AppLink';
import { PageHeaderStage } from '@/components/layout/PageHeaderStage';
import { MotionReveal, SPRING_TACTILE } from '@/components/effects/MotionPrimitives';

export type LegalDocType = 'privacy' | 'terms' | 'refunds';

interface LegalPageProps {
  docType: LegalDocType;
  onNavigate: (to: string) => void;
}

interface LegalSection {
  heading: string;
  paragraphs: string[];
}

interface LegalDocument {
  eyebrow: string;
  title: string;
  effectiveDate: string;
  summary: string;
  sections: LegalSection[];
}

const LEGAL_DOCS: Record<LegalDocType, LegalDocument> = {
  privacy: {
    eyebrow: 'Privacy Policy',
    title: 'Your photographs stay on your drive. Your data stays minimal.',
    effectiveDate: 'Effective November 2026',
    summary:
      'Koma is built local-first: your image archives are indexed on your own Apple Silicon Mac or iOS device with zero forced cloud uploads and zero AI model training.',
    sections: [
      {
        heading: '1. On-device Koma software architecture',
        paragraphs: [
          'The Koma macOS and iOS application performs image analysis, natural-language semantic indexing, perceptual color extraction, burst grouping, and text recognition locally on your hardware.',
          'We never upload your personal or client photographs to remote servers to index them, and we never train machine-learning models on your files or metadata.',
        ],
      },
      {
        heading: '2. Information collected on this website',
        paragraphs: [
          'When you request a macOS trial download or submit a support inquiry on this website, we only collect the information you explicitly enter—such as your email address, chosen platform preference, or support message.',
          'This website stores your download request state locally in your browser (localStorage) so your preference persists across refreshes. We do not embed third-party ad networks or cross-site tracking scripts.',
        ],
      },
      {
        heading: '3. How we use your email address',
        paragraphs: [
          'Emails submitted for macOS trial downloads are used strictly to deliver your Apple Silicon installer link and optional license details. Support inquiries are used solely to answer your question.',
          'You may request deletion of your email or support record at any time via our Contact page.',
        ],
      },
      {
        heading: '4. Studio entity & contact transparency',
        paragraphs: [
          'Koma Studio maintains transparent licensing and privacy documentation. Full registered business entity and postal details are provided on every optional license receipt and upon request.',
        ],
      },
    ],
  },
  terms: {
    eyebrow: 'Terms of Service',
    title: 'Plain-language terms for Koma trials and v1 software.',
    effectiveDate: 'Effective November 2026',
    summary:
      'You retain 100% ownership of every photograph and file you index. Your 14-day local trial requires no credit card and carries zero payment obligation.',
    sections: [
      {
        heading: '1. Free 14-day local trial',
        paragraphs: [
          'Downloading Koma for macOS gives you 14 days of unrestricted local indexing, burst stacking, and visual search with no payment method required. When the trial concludes, you may choose to unlock v1 permanently or remove the app with your original photo folders completely untouched.',
        ],
      },
      {
        heading: '2. Perpetual v1 license scope',
        paragraphs: [
          'If you choose to purchase a Koma v1 license, Koma grants you a personal, non-exclusive, perpetual license to install and run Koma v1 on your personal macOS and iOS devices (according to your chosen edition), including all v1.x maintenance and feature updates with zero recurring subscription fees.',
          'Future major versions (such as a hypothetical v2.0 released years later) will always remain optional—your v1 license never expires or locks you out of your library.',
        ],
      },
      {
        heading: '3. Ownership of your files',
        paragraphs: [
          'You keep complete intellectual property rights and physical control over every photograph, RAW file, export, and metadata record on your drives. Koma never claims any license over your creative work.',
        ],
      },
      {
        heading: '4. Acceptable use and software disclaimer',
        paragraphs: [
          'You agree not to reverse-engineer, redistribute, or resell Koma license keys. While Koma is engineered to be strictly non-destructive to original files, we always recommend maintaining routine backups (such as Time Machine or external archive copies) for irreplaceable photography.',
        ],
      },
    ],
  },
  refunds: {
    eyebrow: 'Refund & Cancellation Policy',
    title: 'Free 14-day trial upfront. 30-day unconditional guarantee after purchase.',
    effectiveDate: 'Effective November 2026',
    summary:
      'Test Koma freely for 14 days with no card on file. If you later choose to purchase a v1 license, you still have 30 full days to request a complete refund.',
    sections: [
      {
        heading: '1. Cancelling a trial or download request',
        paragraphs: [
          'No card is ever billed during your 14-day trial. You can reset your download request directly from the Download page or simply quit the app—your original files stay untouched on disk.',
        ],
      },
      {
        heading: '2. 30-day unconditional guarantee after purchase',
        paragraphs: [
          'If you choose to unlock a permanent v1 license, you have 30 calendar days to continue testing Koma across your real photo drives, camera RAW files, and everyday workflow.',
          'If Koma does not fit your workflow for any reason within 30 days of purchase, contact us with your receipt email and we will issue a full 100% refund back to your original payment method—no forms or hoops required.',
        ],
      },
      {
        heading: '3. Refund processing timeline',
        paragraphs: [
          'Approved refunds are initiated within 2 business days. Depending on your card issuer or bank, funds typically appear back on your statement within 5–10 business days.',
        ],
      },
    ],
  },
};

export function LegalPage({ docType, onNavigate }: LegalPageProps) {
  const doc = LEGAL_DOCS[docType];

  const siblingLinks: Array<{ id: LegalDocType; to: string; label: string }> = [
    { id: 'privacy', to: '/privacy', label: 'Privacy Policy' },
    { id: 'terms', to: '/terms', label: 'Terms of Service' },
    { id: 'refunds', to: '/refunds', label: 'Refund Policy' },
  ];

  return (
    <div className="pb-20">
      <PageHeaderStage>
        <div className="max-w-[760px]">
          <p className="type-eyebrow text-[#525252] darkroom:text-[#D5B2AE]">
            {doc.eyebrow} · {doc.effectiveDate}
          </p>
          <h1 className="mt-2.5 type-page-title text-[#141414] darkroom:text-[#F8EAE8]">
            {doc.title}
          </h1>
          <p className="mt-4 type-lead text-[#404040] darkroom:text-[#DFBEBA]">{doc.summary}</p>

          <nav
            aria-label="Legal documents"
            className="mt-7 inline-flex flex-wrap items-center gap-1.5 rounded-full bg-white/85 darkroom:bg-[#191011] border border-black/[0.08] darkroom:border-red-500/25 p-1"
          >
            {siblingLinks.map((link) => {
              const active = link.id === docType;
              return (
                <AppLink
                  key={link.id}
                  to={link.to}
                  onNavigate={onNavigate}
                  aria-current={active ? 'page' : undefined}
                  className={`relative rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors ${
                    active
                      ? 'text-white'
                      : 'text-[#525252] darkroom:text-[#D5B2AE] hover:text-[#141414] darkroom:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="legal-doc-pill"
                      transition={SPRING_TACTILE}
                      className="absolute inset-0 rounded-full bg-[#141414] darkroom:bg-[#EF4444]"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </AppLink>
              );
            })}
          </nav>
        </div>
      </PageHeaderStage>

      <article className="mx-auto max-w-[1160px] px-5 sm:px-8 pt-12 sm:pt-16">
        <div className="max-w-[68ch] space-y-6">
          {doc.sections.map((section, idx) => (
            <MotionReveal
              key={section.heading}
              delay={idx * 0.04}
              className="rounded-[22px] bg-white darkroom:bg-[#170F10] border border-black/[0.08] darkroom:border-red-500/20 p-6 sm:p-7"
            >
              <h2 className="type-subsection text-[#141414] darkroom:text-[#F8EAE8]">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-3.5 type-body text-[#525252] darkroom:text-[#D5B2AE]">
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </MotionReveal>
          ))}

          <MotionReveal className="pt-4 flex flex-wrap items-center justify-between gap-4 type-body-sm text-[#525252] darkroom:text-[#D5B2AE]">
            <p>Questions about this policy?</p>
            <AppLink
              to="/contact"
              onNavigate={onNavigate}
              className="font-semibold text-[#141414] darkroom:text-[#F8EAE8] underline underline-offset-4"
            >
              Contact Koma Support
            </AppLink>
          </MotionReveal>
        </div>
      </article>
    </div>
  );
}
