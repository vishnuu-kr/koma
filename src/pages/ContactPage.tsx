import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, RotateCcw } from 'lucide-react';
import { AppLink } from '@/components/layout/AppLink';
import { PageHeaderStage } from '@/components/layout/PageHeaderStage';
import {
  EASE_EDITORIAL,
  MagneticWrap,
  MotionReveal,
} from '@/components/effects/MotionPrimitives';
import {
  generateSupportTicketId,
  hasValidationErrors,
  validateContactForm,
  type ContactValidationErrors,
} from '@/lib/validation';
import { submitContactInquiry } from '@/lib/submissions';

interface ContactPageProps {
  onNavigate: (to: string) => void;
}

const TOPICS = [
  'Camera RAW or format question',
  'Desktop / Mobile compatibility',
  'Trial or license support',
  'Bug report or feedback',
  'Press or general inquiry',
] as const;

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<string>(TOPICS[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [submittedTicket, setSubmittedTicket] = useState<{
    ticketId: string;
    name: string;
    email: string;
    topic: string;
  } | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validateContactForm({ name, email, topic, message });
    setErrors(nextErrors);
    if (hasValidationErrors(nextErrors)) return;

    const ticketId = generateSupportTicketId(email, topic);
    setSubmittedTicket({
      ticketId,
      name: name.trim(),
      email: email.trim(),
      topic,
    });
    void submitContactInquiry({
      ticketId,
      name: name.trim(),
      email: email.trim(),
      topic,
      message: message.trim(),
    });
  };

  return (
    <div className="pb-20">
      <PageHeaderStage>
        <div className="max-w-[700px]">
          <p className="type-eyebrow text-[#525252] dark:text-[#A1A1AA] darkroom:text-[#D5B2AE]">
            Contact Support
          </p>
          <h1 className="mt-2.5 type-page-title text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8]">
            Write to the team directly.
          </h1>
          <p className="mt-4 type-lead text-[#404040] dark:text-[#A1A1AA] darkroom:text-[#DFBEBA]">
            Questions about a camera RAW format, external SSD indexing, or licensing? Send a note
            and a human engineer will reply within one business day.
          </p>
        </div>
      </PageHeaderStage>

      <section className="mx-auto max-w-[1160px] px-5 sm:px-8 pt-12 sm:pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <MotionReveal className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {submittedTicket ? (
                <motion.div
                  key="ticket-confirmed"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                  className="rounded-[26px] bg-white dark:bg-[#0D0E12] darkroom:bg-[#130A0B] border border-black/[0.08] dark:border-white/[0.11] darkroom:border-red-500/25 p-6 sm:p-8 space-y-5 premium-bevel"
                >
                  <div className="rounded-xl bg-[#040507] border border-white/[0.08] px-4 py-2.5 font-mono text-[11px] flex items-center justify-between gap-2 shadow-[inset_0_2px_6px_rgba(0,0,0,0.85)]">
                    <span className="inline-flex items-center gap-2 text-zinc-200">
                      <span className="h-2 w-2 rounded-full bg-[#30D158] shadow-[0_0_8px_#30D158]" aria-hidden="true" />
                      <span>TICKET LOGGED · 1 BUSINESS DAY SLA</span>
                    </span>
                    <span className="text-[#30D158] font-semibold">{submittedTicket.ticketId}</span>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#16A34A]/15 text-[#15803D] dark:bg-[#30D158]/20 dark:text-[#30D158] shrink-0">
                      <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                    </span>
                    <div>
                      <h2 className="type-subsection text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8]">
                        Message received
                      </h2>
                      <p className="mt-1 type-body-sm text-[#525252] dark:text-[#A1A1AA] darkroom:text-[#D5B2AE]">
                        Thanks, {submittedTicket.name}. We’ll reply to{' '}
                        <span className="font-semibold text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8]">
                          {submittedTicket.email}
                        </span>{' '}
                        soon.
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-2 gap-4 rounded-2xl bg-[#F5F4EF] dark:bg-[#060608] darkroom:bg-[#0A0506] border border-black/[0.06] dark:border-white/[0.07] darkroom:border-red-500/20 p-4 text-[13.5px] shadow-[inset_0_1px_4px_rgba(0,0,0,0.04)] dark:shadow-[inset_0_2px_8px_rgba(0,0,0,0.5)]">
                    <div>
                      <dt className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#666666] dark:text-[#8E8E93] darkroom:text-[#C99E9A]">Reference</dt>
                      <dd className="mt-1 font-mono font-semibold text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8]">
                        {submittedTicket.ticketId}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#666666] dark:text-[#8E8E93] darkroom:text-[#C99E9A]">Topic</dt>
                      <dd className="mt-1 font-semibold text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8]">
                        {submittedTicket.topic}
                      </dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedTicket(null);
                      setMessage('');
                    }}
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#525252] dark:text-[#A1A1AA] darkroom:text-[#D5B2AE] hover:text-[#141414] dark:hover:text-white cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Send another message</span>
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="ticket-form"
                  onSubmit={handleSubmit}
                  noValidate
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                  className="rounded-[24px] bg-white dark:bg-[#15171C] darkroom:bg-[#170F10] border border-black/[0.08] dark:border-white/[0.08] darkroom:border-red-500/25 p-6 sm:p-8 space-y-5 premium-bevel"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[13.5px] font-bold text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8]"
                      >
                        Your name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Alex Rivera"
                        aria-invalid={Boolean(errors.name)}
                        className="mt-1.5 w-full rounded-xl bg-[#FAF9F6] dark:bg-[#1C1F26] darkroom:bg-[#211214] border border-black/[0.12] dark:border-white/[0.12] darkroom:border-red-500/30 px-3.5 py-2.5 text-[14.5px] text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8] placeholder:text-[#767676] dark:placeholder:text-[#71717A] focus:outline-none focus:ring-2 focus:ring-[#141414] dark:focus:ring-white/40 darkroom:focus:ring-red-400"
                      />
                      {errors.name && (
                        <p role="alert" className="mt-1.5 text-[12.5px] font-semibold text-[#C93B2B] dark:text-[#F87171]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[13.5px] font-bold text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8]"
                      >
                        Email address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="alex@studio.com"
                        aria-invalid={Boolean(errors.email)}
                        className="mt-1.5 w-full rounded-xl bg-[#FAF9F6] dark:bg-[#1C1F26] darkroom:bg-[#211214] border border-black/[0.12] dark:border-white/[0.12] darkroom:border-red-500/30 px-3.5 py-2.5 text-[14.5px] text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8] placeholder:text-[#767676] dark:placeholder:text-[#71717A] focus:outline-none focus:ring-2 focus:ring-[#141414] dark:focus:ring-white/40 darkroom:focus:ring-red-400"
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1.5 text-[12.5px] font-semibold text-[#C93B2B] dark:text-[#F87171]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-[13.5px] font-bold text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8]"
                    >
                      Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-1.5 w-full rounded-xl bg-[#FAF9F6] dark:bg-[#1C1F26] darkroom:bg-[#211214] border border-black/[0.12] dark:border-white/[0.12] darkroom:border-red-500/30 px-3.5 py-2.5 text-[14.5px] text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8] focus:outline-none focus:ring-2 focus:ring-[#141414] dark:focus:ring-white/40 darkroom:focus:ring-red-400"
                    >
                      {TOPICS.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[13.5px] font-bold text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="Share your camera model, OS version, or question…"
                      aria-invalid={Boolean(errors.message)}
                      className="mt-1.5 w-full rounded-xl bg-[#FAF9F6] dark:bg-[#1C1F26] darkroom:bg-[#211214] border border-black/[0.12] dark:border-white/[0.12] darkroom:border-red-500/30 px-3.5 py-2.5 text-[14.5px] text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8] placeholder:text-[#767676] dark:placeholder:text-[#71717A] focus:outline-none focus:ring-2 focus:ring-[#141414] dark:focus:ring-white/40 darkroom:focus:ring-red-400"
                    />
                    {errors.message && (
                      <p role="alert" className="mt-1.5 text-[12.5px] font-semibold text-[#C93B2B] dark:text-[#F87171]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <MagneticWrap strength={0.12}>
                    <button
                      type="submit"
                      className="rounded-full bg-[#141414] dark:bg-[#F4F4F5] darkroom:bg-[#EF4444] px-7 py-3 text-[14.5px] font-semibold text-white dark:text-[#141414] shadow-[0_12px_28px_rgba(20,20,20,0.2)] hover:bg-[#272A30] dark:hover:bg-white active:scale-[0.98] transition-all cursor-pointer"
                    >
                      Send message
                    </button>
                  </MagneticWrap>
                </motion.form>
              )}
            </AnimatePresence>
          </MotionReveal>

          <MotionReveal delay={0.08} className="lg:col-span-5 space-y-5">
            <div className="rounded-[20px] bg-white dark:bg-[#15171C] darkroom:bg-[#170F10] border border-black/[0.08] dark:border-white/[0.08] darkroom:border-red-500/20 p-5 premium-bevel">
              <h2 className="type-card-title text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8]">
                Before you write
              </h2>
              <p className="mt-2 type-body-sm text-[#525252] dark:text-[#A1A1AA] darkroom:text-[#D5B2AE]">
                Many questions about external SSDs, camera RAW support, and local privacy are
                answered in the{' '}
                <AppLink
                  to="/help"
                  onNavigate={onNavigate}
                  className="font-semibold text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8] underline underline-offset-4"
                >
                  Help Center
                </AppLink>
                .
              </p>
            </div>

            <div className="rounded-[20px] bg-white dark:bg-[#15171C] darkroom:bg-[#170F10] border border-black/[0.08] dark:border-white/[0.08] darkroom:border-red-500/20 p-5 premium-bevel">
              <h2 className="type-card-title text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8]">
                Response time
              </h2>
              <p className="mt-2 type-body-sm text-[#525252] dark:text-[#A1A1AA] darkroom:text-[#D5B2AE]">
                We answer support emails Monday through Friday, usually within one business day.
              </p>
            </div>
          </MotionReveal>
        </div>
      </section>
    </div>
  );
}
