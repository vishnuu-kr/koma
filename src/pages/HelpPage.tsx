import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronDown, Search, X } from 'lucide-react';
import { AppLink } from '@/components/layout/AppLink';
import { PageHeaderStage } from '@/components/layout/PageHeaderStage';
import {
  EASE_EDITORIAL,
  MotionReveal,
  SPRING_LIQUID,
  SPRING_TACTILE,
} from '@/components/effects/MotionPrimitives';
import {
  GETTING_STARTED_STEPS,
  HELP_ARTICLES,
  HELP_CATEGORIES,
  TROUBLESHOOTING_CHECKS,
  type HelpCategory,
} from '@/features/help/helpData';
import { filterHelpArticles } from '@/features/help/helpSearch';

interface HelpPageProps {
  onNavigate: (to: string) => void;
}

export function HelpPage({ onNavigate }: HelpPageProps) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<HelpCategory>('All');
  const [openId, setOpenId] = useState<string | null>(HELP_ARTICLES[0]?.id ?? null);

  const filteredArticles = useMemo(
    () => filterHelpArticles(HELP_ARTICLES, query, selectedCategory).articles,
    [query, selectedCategory],
  );

  return (
    <div className="pb-20">
      <PageHeaderStage>
        <div className="max-w-[740px]">
          <p className="type-eyebrow text-[#525252] dark:text-[#A1A1AA] darkroom:text-[#D5B2AE]">
            Help Center
          </p>
          <h1 className="mt-2.5 type-page-title text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8]">
            Documentation & answers.
          </h1>
          <p className="mt-4 type-lead text-[#404040] dark:text-[#A1A1AA] darkroom:text-[#DFBEBA]">
            Everything you need to know about indexing external drives, camera RAW support, local
            privacy, and the 14-day local trial.
          </p>

          {/* Clean Search Input */}
          <div className="mt-7 max-w-[520px] relative">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#767676] dark:text-[#8E8E93]"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search help articles (e.g. ProRAW, external SSD, offline)…"
              aria-label="Search help center"
              className="w-full rounded-full bg-white dark:bg-[#1C1F26] darkroom:bg-[#191011] border border-black/[0.12] dark:border-white/[0.12] darkroom:border-red-500/30 pl-10 pr-9 py-2.5 text-[15px] text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8] placeholder:text-[#767676] dark:placeholder:text-[#71717A] shadow-xs focus:outline-none focus:ring-2 focus:ring-[#141414] dark:focus:ring-white/40 darkroom:focus:ring-red-400"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear help search"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#767676] dark:text-[#A1A1AA] hover:text-[#141414] dark:hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </PageHeaderStage>

      {/* Getting Started Steps */}
      <section
        id="getting-started"
        className="mx-auto max-w-[1160px] px-5 sm:px-8 pt-14 sm:pt-18 pb-14 border-b border-black/[0.07] dark:border-white/[0.08] darkroom:border-red-500/15"
      >
        <MotionReveal>
          <h2 className="type-subsection text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8]">
            Getting started on desktop
          </h2>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {GETTING_STARTED_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-[22px] bg-white dark:bg-[#0D0E12] darkroom:bg-[#130A0B] border border-black/[0.08] dark:border-white/[0.11] darkroom:border-red-500/20 p-5 premium-bevel flex flex-col justify-between"
              >
                <div>
                  <span className="inline-flex items-center rounded-full bg-[#F5F4EF] dark:bg-white/[0.07] border border-black/[0.06] dark:border-white/[0.08] px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-[#525252] dark:text-zinc-300 darkroom:text-[#C99E9A]">
                    Step {item.step}
                  </span>
                  <h3 className="mt-3 type-card-title text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8]">
                    {item.title}
                  </h3>
                  <p className="mt-2 type-body-sm text-[#525252] dark:text-[#A1A1AA] darkroom:text-[#D5B2AE]">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </MotionReveal>
      </section>

      {/* Filterable Knowledge Base */}
      <section className="mx-auto max-w-[1160px] px-5 sm:px-8 pt-14 sm:pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Category Rail */}
          <aside className="lg:col-span-3">
            <p className="type-eyebrow text-[#666666] dark:text-[#8E8E93] darkroom:text-[#C99E9A] mb-2.5">
              Topics
            </p>
            <nav aria-label="Help categories" className="flex flex-wrap lg:flex-col gap-1.5">
              {HELP_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={active}
                    className={`relative text-left rounded-xl px-3.5 py-2 type-body-sm transition-colors cursor-pointer ${
                      active
                        ? 'font-bold text-white dark:text-[#141414]'
                        : 'text-[#525252] dark:text-[#A1A1AA] darkroom:text-[#D5B2AE] hover:bg-white dark:hover:bg-[#15171C] darkroom:hover:bg-[#170F10] hover:text-[#141414] dark:hover:text-white darkroom:hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="help-category-pill"
                        transition={SPRING_TACTILE}
                        className="absolute inset-0 rounded-xl bg-[#141414] dark:bg-[#F4F4F5] darkroom:bg-[#EF4444]"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Articles List */}
          <div className="lg:col-span-9">
            <div className="flex items-center justify-between pb-4 border-b border-black/[0.08] dark:border-white/[0.08] darkroom:border-red-500/20">
              <h2 className="type-subsection text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8]">
                {selectedCategory === 'All' ? 'All articles' : selectedCategory}
              </h2>
              <span className="type-caption text-[#666666] dark:text-[#8E8E93] darkroom:text-[#C99E9A] tabular-nums">
                {filteredArticles.length}{' '}
                {filteredArticles.length === 1 ? 'article' : 'articles'}
              </span>
            </div>

            {filteredArticles.length === 0 ? (
              <div className="py-12 text-center">
                <p className="text-[16px] font-bold text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8]">
                  No help articles match “{query}”
                </p>
                <p className="mt-1.5 text-[14px] text-[#525252] dark:text-[#A1A1AA] darkroom:text-[#D5B2AE]">
                  Try clearing your search or send us a direct note on the Contact page.
                </p>
                <div className="mt-5 flex items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      setSelectedCategory('All');
                    }}
                    className="rounded-full border border-black/[0.1] dark:border-white/[0.12] bg-white dark:bg-[#15171C] darkroom:bg-[#170F10] px-4 py-2 text-[13.5px] font-semibold text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8] cursor-pointer"
                  >
                    Reset filters
                  </button>
                  <AppLink
                    to="/contact"
                    onNavigate={onNavigate}
                    className="text-[14px] font-semibold text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8] underline underline-offset-4"
                  >
                    Contact support
                  </AppLink>
                </div>
              </div>
            ) : (
              <div className="mt-4 space-y-2.5">
                {filteredArticles.map((article) => {
                  const isOpen = openId === article.id;
                  return (
                    <motion.div
                      key={article.id}
                      layout
                      transition={SPRING_LIQUID}
                      className="rounded-[20px] bg-white dark:bg-[#15171C] darkroom:bg-[#170F10] border border-black/[0.08] dark:border-white/[0.08] darkroom:border-red-500/20 overflow-hidden premium-bevel"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenId(isOpen ? null : article.id)}
                        aria-expanded={isOpen}
                        className="w-full px-5 py-4.5 flex items-start justify-between gap-4 text-left focus:outline-none cursor-pointer"
                      >
                        <div>
                          <p className="type-caption text-[#666666] dark:text-[#8E8E93] darkroom:text-[#C99E9A]">
                            {article.category}
                          </p>
                          <h3 className="mt-1 type-card-title text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8]">
                            {article.question}
                          </h3>
                          {!isOpen && (
                            <p className="mt-1 type-body-sm text-[#525252] dark:text-[#A1A1AA] darkroom:text-[#D5B2AE]">
                              {article.summary}
                            </p>
                          )}
                        </div>
                        <motion.span
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                          className="mt-1 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#F3F2EE] dark:bg-[#1C1F26] darkroom:bg-red-950/60 text-[#525252] dark:text-[#A1A1AA] darkroom:text-[#E7B8B4] shrink-0"
                        >
                          <ChevronDown className="h-4 w-4" aria-hidden="true" />
                        </motion.span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            key="help-answer"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.26, ease: EASE_EDITORIAL }}
                            className="overflow-hidden"
                          >
                            <div className="px-5 pb-5 max-w-[64ch] space-y-3 type-body text-[#525252] dark:text-[#A1A1AA] darkroom:text-[#D5B2AE]">
                              {article.answer.map((paragraph) => (
                                <p key={paragraph}>{paragraph}</p>
                              ))}
                              {article.relatedRoute && (
                                <div className="pt-1">
                                  <AppLink
                                    to={article.relatedRoute.to}
                                    onNavigate={onNavigate}
                                    className="inline-flex items-center gap-1.5 type-body-sm font-semibold text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8] underline underline-offset-4"
                                  >
                                    <span>{article.relatedRoute.label}</span>
                                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                                  </AppLink>
                                </div>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
            )}

            {/* Quick Troubleshooting Checks */}
            <div className="mt-14 pt-10 border-t border-black/[0.08] dark:border-white/[0.08] darkroom:border-red-500/20">
              <h2 className="type-subsection text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8]">
                Quick troubleshooting
              </h2>
              <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-5">
                {TROUBLESHOOTING_CHECKS.map((check) => (
                  <div
                    key={check.title}
                    className="rounded-[18px] bg-white dark:bg-[#15171C] darkroom:bg-[#170F10] border border-black/[0.08] dark:border-white/[0.08] darkroom:border-red-500/20 p-4 premium-bevel"
                  >
                    <h3 className="type-card-title text-[#141414] dark:text-[#F4F4F5] darkroom:text-[#F8EAE8]">
                      {check.title}
                    </h3>
                    <p className="mt-2 type-body-sm text-[#525252] dark:text-[#A1A1AA] darkroom:text-[#D5B2AE]">
                      {check.fix}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
