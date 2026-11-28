import { motion } from 'motion/react';

interface AmbientAuraProps {
  primaryHex: string;
  secondaryHex: string;
  darkroomMode: boolean;
}

/**
 * Compositor-only color-reactive studio atmosphere pinned gently behind the paper canvas.
 * Shifts its soft radial light wash to echo the visitor's currently chosen photograph—or
 * transforms into an authentic warm ruby safelight glow when Darkroom Mode is unlocked.
 */
export function AmbientAura({ primaryHex, secondaryHex, darkroomMode }: AmbientAuraProps) {
  const topColor = darkroomMode ? '#DC2626' : primaryHex;
  const bottomColor = darkroomMode ? '#991B1B' : secondaryHex;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Top-right breathing color wash */}
      <motion.div
        animate={{
          opacity: darkroomMode ? 0.24 : 0.11,
          scale: [1, 1.05, 1],
        }}
        transition={{
          opacity: { duration: 0.65 },
          scale: { duration: 16, repeat: Infinity, ease: 'easeInOut' },
        }}
        style={{ backgroundColor: topColor }}
        className="absolute -top-48 -right-44 h-[560px] w-[560px] rounded-full blur-[150px] transition-colors duration-700"
      />

      {/* Lower-left complementary tone wash */}
      <motion.div
        animate={{
          opacity: darkroomMode ? 0.2 : 0.085,
          scale: [1.04, 0.98, 1.04],
        }}
        transition={{
          opacity: { duration: 0.65 },
          scale: { duration: 19, repeat: Infinity, ease: 'easeInOut' },
        }}
        style={{ backgroundColor: bottomColor }}
        className="absolute top-[52%] -left-52 h-[540px] w-[540px] rounded-full blur-[160px] transition-colors duration-700"
      />

      {/* Micro-fine tactile studio paper grain */}
      <div
        className={`absolute inset-0 surface-grain transition-opacity duration-500 ${
          darkroomMode ? 'opacity-25' : 'opacity-70'
        }`}
      />

      {/* Subtle ruby safelight vignette edge in Darkroom Mode */}
      {darkroomMode && (
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 0%, rgba(220, 38, 38, 0.14) 0%, transparent 56%), radial-gradient(ellipse at 50% 100%, rgba(127, 29, 29, 0.2) 0%, transparent 60%)',
          }}
        />
      )}
    </div>
  );
}
