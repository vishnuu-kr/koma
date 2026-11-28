import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { SPRING_TACTILE } from '@/components/effects/MotionPrimitives';

interface SectionScrollRailProps {
  accentHex: string;
  darkroomMode: boolean;
}

interface ChapterItem {
  id: string;
  code: string;
  label: string;
}

const CHAPTERS: ChapterItem[] = [
  { id: 'top', code: '00', label: '00. Overview' },
  { id: 'intelligence', code: '01', label: '01. Auto-Sort' },
  { id: 'indexing', code: '02', label: '02. Smart Culling' },
  { id: 'recall', code: '03', label: '03. Recall' },
  { id: 'waitlist', code: '04', label: '04. Download' },
];

export function SectionScrollRail({ accentHex, darkroomMode }: SectionScrollRailProps) {
  const [activeId, setActiveId] = useState<string>('top');

  useEffect(() => {
    const handleScroll = () => {
      const viewportTrigger = window.innerHeight * 0.38;
      let current = CHAPTERS[0].id;

      for (const chapter of CHAPTERS) {
        const el = document.getElementById(chapter.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportTrigger) {
          current = chapter.id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <aside
      aria-label="Page chapters"
      className="hidden xl:flex fixed right-4 top-1/2 -translate-y-1/2 z-30"
    >
      <div
        className={`flex flex-col items-center gap-2 rounded-full backdrop-blur-md border px-2 py-3 shadow-[0_12px_32px_rgba(17,17,17,0.08)] transition-colors duration-500 ${
          darkroomMode
            ? 'bg-[#180C0D]/90 border-red-500/25'
            : 'bg-white/88 border-black/[0.08]'
        }`}
      >
        {CHAPTERS.map((chapter) => {
          const isActive = activeId === chapter.id;
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => jumpTo(chapter.id)}
              aria-label={`Jump to ${chapter.code} ${chapter.label.replace(/^\d+\.\s*/, '')}`}
              aria-current={isActive ? 'location' : undefined}
              className="group relative flex h-6 w-6 items-center justify-center rounded-full cursor-pointer focus:outline-none"
            >
              {isActive && (
                <motion.span
                  layoutId="scroll-rail-active-ring"
                  transition={SPRING_TACTILE}
                  style={{
                    borderColor: darkroomMode ? '#EF4444' : accentHex,
                  }}
                  className="pointer-events-none absolute inset-0.5 rounded-full border-2"
                />
              )}
              <span
                style={{
                  backgroundColor: isActive
                    ? darkroomMode
                      ? '#EF4444'
                      : accentHex
                    : undefined,
                }}
                className={`rounded-full transition-all duration-200 ${
                  isActive
                    ? 'h-2 w-2'
                    : darkroomMode
                      ? 'h-1.5 w-1.5 bg-red-300/40 group-hover:bg-red-200'
                      : 'h-1.5 w-1.5 bg-black/25 group-hover:bg-black/60'
                }`}
              />

              {/* Hover chapter tooltip */}
              <span
                className={`pointer-events-none absolute right-full mr-2.5 whitespace-nowrap rounded-full px-2.5 py-1 font-mono text-[10.5px] font-semibold opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all shadow-md ${
                  darkroomMode
                    ? 'bg-[#1F0E10] text-[#F8EAE8] border border-red-500/30'
                    : 'bg-[#141414] text-white'
                }`}
              >
                {chapter.label}
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
