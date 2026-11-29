import type React from 'react';
import { useEffect, useRef } from 'react';
import { animate, mix, motionValue, stagger, transform } from 'motion/react';
import '@/styles/thermal-dial.css';

export type OpticalMood = 'Twilight' | 'Mist' | 'Golden' | 'Crimson';

export interface OpticalWarmthDialProps {
  /** Initial / controlled reading on the warmth dial (-9 to 70). */
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  /** Width of the dial card in px; capped cleanly for small viewports. */
  size?: number;
  theme?: 'light' | 'dark';
  hint?: boolean;
  onChange?: (value: number, mood: OpticalMood) => void;
}

const N = 96;
const A0 = -115;
const A1 = 115;
const GAP_HALF = (360 - (A1 - A0)) / 2;
const CX = 220;
const CY = 322;
const R = 166;
const NEEDLE_TOP = CY - R - 16;
const NEEDLE_LEN = 100;
const SVGNS = 'http://www.w3.org/2000/svg';

export function moodForWarmth(v: number): OpticalMood {
  if (v < 5) return 'Twilight';
  if (v < 16) return 'Mist';
  if (v < 26) return 'Golden';
  return 'Crimson';
}

/* Heat palette: icy cobalt blue -> cool cyan -> warm amber -> summer crimson */
const STOPS = [-9, 8, 22, 38, 70];
const c1 = transform(STOPS, ['#1d4ed8', '#0e7490', '#c2410c', '#e01e0b', '#b3071f']);
const c2 = transform(STOPS, ['#3b82f6', '#22d3ee', '#f59e0b', '#ff6410', '#ff3d1a']);
const c3 = transform(STOPS, ['#bfdbfe', '#a5f3fc', '#fde68a', '#ffc24a', '#ffb347']);

export function OpticalWarmthDial({
  value,
  defaultValue = 38,
  min = -9,
  max = 70,
  size = 300,
  theme = 'dark',
  hint = true,
  onChange,
}: OpticalWarmthDialProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const ticksRef = useRef<SVGGElement>(null);
  const needleRef = useRef<SVGGElement>(null);
  const washRef = useRef<HTMLDivElement>(null);
  const bloomRef = useRef<HTMLDivElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);
  const moodRef = useRef<HTMLHeadingElement>(null);
  const leadRef = useRef<HTMLSpanElement>(null);
  const mainRef = useRef<HTMLSpanElement>(null);
  const hintRef = useRef<HTMLParagraphElement>(null);

  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  const setExternalTargetRef = useRef<((v: number) => void) | null>(null);
  const glowK = useRef(theme === 'light' ? 0.55 : 1);

  useEffect(() => {
    glowK.current = theme === 'light' ? 0.55 : 1;
  }, [theme]);

  useEffect(() => {
    if (typeof value === 'number') {
      setExternalTargetRef.current?.(value);
    }
  }, [value]);

  useEffect(() => {
    const root = rootRef.current!;
    const card = cardRef.current!;
    const dial = svgRef.current!;
    const ticksG = ticksRef.current!;
    const needle = needleRef.current!;
    const wash = washRef.current!;
    const bloom = bloomRef.current!;
    const halo = haloRef.current!;
    const moodEl = moodRef.current!;
    const leadDigit = leadRef.current!;
    const mainDigit = mainRef.current!;
    const hintEl = hintRef.current;

    const MIN = min;
    const MAX = max;
    const START = Math.min(MAX, Math.max(MIN, value ?? defaultValue));
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let alive = true;
    let hasStartedIntro = false;
    let inViewport = true;
    const cleanups: (() => void)[] = [];

    const clamp = (v: number, a = MIN, b = MAX) => Math.min(b, Math.max(a, v));
    const toAngle = (v: number) => A0 + ((v - MIN) / (MAX - MIN)) * (A1 - A0);

    /* Tick ring */
    ticksG.replaceChildren();
    const ticks: { el: SVGLineElement; tf: number; edge: number; len: number; op: string }[] = [];
    for (let i = 0; i < N; i++) {
      const tf = i / (N - 1);
      const a = A0 + tf * (A1 - A0);
      const line = document.createElementNS(SVGNS, 'line');
      line.setAttribute('x1', String(CX));
      line.setAttribute('x2', String(CX));
      line.setAttribute('y1', String(CY - R));
      line.setAttribute('stroke-width', '1.2');
      line.setAttribute('transform', `rotate(${a.toFixed(2)} ${CX} ${CY})`);
      ticksG.appendChild(line);
      const edge = 1 - Math.pow(Math.abs(a) / 120, 4);
      ticks.push({ el: line, tf, edge, len: -1, op: '' });
    }

    /* Rolling split-slot digits */
    let shownInt: number | null = null;
    function roll(el: HTMLElement, ch: string, dir: number) {
      if (el.textContent === ch) return;
      el.textContent = ch;
      if (reduce || !dir) return;
      animate(el, { y: [dir * 22, 0] }, { type: 'spring', stiffness: 600, damping: 34 });
      animate(
        el,
        { opacity: [0.35, 1], filter: ['blur(5px)', 'blur(0px)'] },
        { duration: 0.24, ease: 'easeOut' },
      );
    }
    function setDigits(n: number, dir: number) {
      const s = String(Math.abs(n));
      const lead = (n < 0 ? '−' : '') + s.slice(0, -1);
      roll(leadDigit, lead, dir);
      roll(mainDigit, s[s.length - 1], dir);
    }

    /* Staggered letter swap through blur */
    let moodName: OpticalMood | null = null;
    let moodTimer: ReturnType<typeof setTimeout> | undefined;
    const OUT_MS = 150;
    function letters(word: string) {
      moodEl.replaceChildren(
        ...[...word].map((ch) => Object.assign(document.createElement('span'), { textContent: ch })),
      );
      return moodEl.querySelectorAll('span');
    }
    function lettersIn(word: string) {
      const fresh = letters(word);
      if (reduce) return;
      animate(
        fresh,
        { y: [14, 0], scale: [0.9, 1] },
        { type: 'spring', stiffness: 420, damping: 26, delay: stagger(0.03) },
      );
      animate(
        fresh,
        { opacity: [0, 1], filter: ['blur(8px)', 'blur(0px)'] },
        { duration: 0.34, delay: stagger(0.03), ease: 'easeOut' },
      );
    }
    function setMood(name: OpticalMood) {
      if (name === moodName) return;
      const first = moodName === null;
      moodName = name;
      clearTimeout(moodTimer);
      if (first || reduce) {
        lettersIn(name);
        return;
      }
      const old = moodEl.querySelectorAll('span');
      animate(
        old,
        { y: -10, opacity: 0, filter: 'blur(6px)' },
        { duration: OUT_MS / 1000, delay: stagger(0.015), ease: 'easeIn' },
      );
      moodTimer = setTimeout(() => {
        if (alive && moodName === name) lettersIn(name);
      }, OUT_MS + old.length * 15);
    }
    cleanups.push(() => clearTimeout(moodTimer));

    /* Hand-rolled spring + free-running comet wave */
    let target = reduce ? START : MIN;
    let cur = target;
    let vel = 0;
    let wave = 0;
    let lastColorAt: number | null = null;
    const glowIn = motionValue(reduce ? 1 : 0);

    function render() {
      const f = clamp((cur - MIN) / (MAX - MIN), 0, 1);

      if (lastColorAt === null || Math.abs(cur - lastColorAt) > 0.05) {
        root.style.setProperty('--pdial-c1', c1(cur));
        root.style.setProperty('--pdial-c2', c2(cur));
        root.style.setProperty('--pdial-c3', c3(cur));
        lastColorAt = cur;
      }

      const amp = reduce ? 0 : 0.8 + f * 1.6;
      for (let i = 0; i < N; i++) {
        const tk = ticks[i];
        const on = tk.tf <= f + 0.001;
        const behind = f - tk.tf;
        const comet = on && behind < 0.12 ? (1 - behind / 0.12) * 7 : 0;
        const undulate = on ? Math.sin(wave + i * 0.5) * amp : 0;
        const len = (on ? 12 : 9) + comet + undulate;
        const op = (
          (on ? 0.42 + (1 - clamp(behind * 2.2, 0, 1)) * 0.58 : 0.26) * tk.edge
        ).toFixed(3);
        if (Math.abs(len - tk.len) > 0.04) {
          tk.el.setAttribute('y2', (CY - R - len).toFixed(2));
          tk.len = len;
        }
        if (op !== tk.op) {
          tk.el.setAttribute('stroke-opacity', op);
          tk.op = op;
        }
      }

      needle.setAttribute('transform', `rotate(${toAngle(cur).toFixed(2)} ${CX} ${CY})`);

      const breathe = reduce ? 1 : 1 + Math.sin(wave * 0.5) * 0.015;
      wash.style.transform = `scaleY(${(mix(0.62, 1.05, f) * breathe).toFixed(4)})`;
      const g = glowIn.get() * glowK.current;
      bloom.style.opacity = (g * mix(0.4, 0.95, f) * breathe).toFixed(3);
      halo.style.opacity = (g * mix(0.2, 0.6, f)).toFixed(3);

      const r = Math.round(cur);
      if (r !== shownInt) {
        const dir = shownInt === null ? 0 : Math.sign(r - shownInt);
        shownInt = r;
        setDigits(r, dir);
        const name = moodForWarmth(r);
        setMood(name);
        card.setAttribute('aria-valuenow', String(r));
        card.setAttribute('aria-valuetext', `${r} warmth index, ${name}`);
      }
    }

    let raf = 0;
    let last = performance.now();
    function tick(now: number) {
      if (!alive || !inViewport) {
        raf = 0;
        return;
      }
      let frames = Math.min(60, (now - last) / 16.67);
      last = now;
      wave += frames * 0.055;
      if (reduce) {
        cur = target;
      } else {
        const k = 0.16;
        const d = 0.76;
        while (frames > 0) {
          const dt = Math.min(1, frames);
          frames -= dt;
          vel += (target - cur) * k * dt;
          vel *= Math.pow(d, dt);
          cur += vel * dt;
        }
        if (Math.abs(target - cur) < 0.02 && Math.abs(vel) < 0.02) {
          cur = target;
          vel = 0;
        }
      }
      render();
      raf = requestAnimationFrame(tick);
    }
    cleanups.push(() => {
      if (raf) cancelAnimationFrame(raf);
    });

    let reported = START;
    const setTarget = (v: number, emit = true) => {
      const next = clamp(Math.round(v));
      target = next;
      if (emit && next !== reported) {
        reported = next;
        onChangeRef.current?.(next, moodForWarmth(next));
      }
    };
    setExternalTargetRef.current = (v: number) => setTarget(v, false);

    let introTimer: ReturnType<typeof setTimeout> | undefined;
    function startIntro() {
      if (!alive || hasStartedIntro) return;
      hasStartedIntro = true;
      last = performance.now();
      if (!raf) raf = requestAnimationFrame(tick);
      if (reduce) {
        card.style.opacity = '1';
        if (hintEl) hintEl.style.opacity = '1';
        return;
      }
      animate(card, { scale: [0.88, 1], y: [30, 0] }, { type: 'spring', stiffness: 145, damping: 18 });
      animate(
        card,
        { opacity: [0, 1], filter: ['blur(16px)', 'blur(0px)'] },
        { duration: 0.62, ease: 'easeOut' },
      );
      animate(
        ticks.map((t) => t.el),
        { opacity: [0, 1] },
        { duration: 0.3, delay: stagger(0.005, { startDelay: 0.18, from: 'center' }) },
      );
      animate(needle, { opacity: [0, 1] }, { duration: 0.38, delay: 0.42 });
      animate(glowIn, 1, { duration: 1.3, delay: 0.25, ease: 'easeOut' });
      if (hintEl) {
        animate(hintEl, { opacity: [0, 1], y: [6, 0] }, { duration: 0.55, delay: 1.1, ease: 'easeOut' });
      }
      introTimer = setTimeout(() => {
        if (alive) target = START;
      }, 340);
    }
    cleanups.push(() => clearTimeout(introTimer));

    /* Only run intro once visible and pause RAF loop when scrolled off-screen */
    if (typeof IntersectionObserver !== 'undefined') {
      const io = new IntersectionObserver(
        (entries) => {
          const visible = entries.some((entry) => entry.isIntersecting);
          inViewport = visible;
          if (visible) {
            if (!hasStartedIntro) {
              void Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 700))]).then(
                startIntro,
              );
            } else if (!raf) {
              last = performance.now();
              raf = requestAnimationFrame(tick);
            }
          }
        },
        { threshold: 0.12, rootMargin: '80px 0px' },
      );
      io.observe(root);
      cleanups.push(() => io.disconnect());
    } else {
      void Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 700))]).then(startIntro);
    }

    /* Pointer drag & keyboard controls (no passive scroll hijacking on wheel) */
    let dragging = false;
    function valueFromPointer(e: PointerEvent) {
      const b = dial.getBoundingClientRect();
      const x = ((e.clientX - b.left) / b.width) * 440 - CX;
      const y = ((e.clientY - b.top) / b.height) * 458 - CY;
      let a = (Math.atan2(x, -y) * 180) / Math.PI;
      if (a > A1) a = a < A1 + GAP_HALF ? A1 : A0;
      if (a < A0) a = a > A0 - GAP_HALF ? A0 : A1;
      return MIN + ((a - A0) / (A1 - A0)) * (MAX - MIN);
    }
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      dragging = true;
      card.dataset.dragging = 'true';
      card.setPointerCapture(e.pointerId);
      setTarget(valueFromPointer(e));
    };
    const onMove = (e: PointerEvent) => {
      if (dragging) setTarget(valueFromPointer(e));
    };
    const release = () => {
      if (!dragging) return;
      dragging = false;
      card.dataset.dragging = 'false';
    };
    const onWheel = (e: WheelEvent) => {
      if (document.activeElement !== card) return;
      e.preventDefault();
      setTarget(target - Math.sign(e.deltaY));
    };
    const onKey = (e: KeyboardEvent) => {
      const step = e.shiftKey ? 5 : 1;
      const map: Record<string, number> = {
        ArrowUp: step,
        ArrowRight: step,
        ArrowDown: -step,
        ArrowLeft: -step,
      };
      if (e.key in map) setTarget(target + map[e.key]);
      else if (e.key === 'Home') setTarget(MIN);
      else if (e.key === 'End') setTarget(MAX);
      else return;
      e.preventDefault();
    };
    card.addEventListener('pointerdown', onDown);
    card.addEventListener('pointermove', onMove);
    card.addEventListener('pointerup', release);
    card.addEventListener('pointercancel', release);
    card.addEventListener('wheel', onWheel, { passive: false });
    card.addEventListener('keydown', onKey);
    cleanups.push(() => {
      setExternalTargetRef.current = null;
      card.removeEventListener('pointerdown', onDown);
      card.removeEventListener('pointermove', onMove);
      card.removeEventListener('pointerup', release);
      card.removeEventListener('pointercancel', release);
      card.removeEventListener('wheel', onWheel);
      card.removeEventListener('keydown', onKey);
    });

    return () => {
      alive = false;
      cleanups.forEach((fn) => fn());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [min, max]);

  return (
    <div
      ref={rootRef}
      className="pdial"
      data-theme={theme}
      style={{ '--pdial-w': `min(${size}px, 76vw)` } as React.CSSProperties}
    >
      <div className="pdial__wrap">
        <div ref={haloRef} className="pdial__halo" aria-hidden="true" />
        <div ref={bloomRef} className="pdial__bloom" aria-hidden="true" />

        <div
          ref={cardRef}
          className="pdial__card"
          tabIndex={0}
          role="slider"
          aria-label="Color warmth dial"
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={value ?? defaultValue}
          aria-valuetext={`${value ?? defaultValue} warmth index, ${moodForWarmth(value ?? defaultValue)}`}
        >
          <div className="pdial__clip">
            <div ref={washRef} className="pdial__wash" />
            <div className="pdial__walls" />
          </div>
          <div className="pdial__rim" />

          <svg ref={svgRef} className="pdial__dial" viewBox="0 0 440 458" aria-hidden="true">
            <defs>
              <linearGradient id="koma-pdial-needle" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" style={{ stopColor: 'var(--pdial-ink)' }} stopOpacity="1" />
                <stop offset="1" style={{ stopColor: 'var(--pdial-ink)' }} stopOpacity=".12" />
              </linearGradient>
            </defs>
            <g ref={ticksRef} className="pdial__ticks" strokeLinecap="round" />
            <g ref={needleRef} className="pdial__needle">
              <rect
                x={CX - 0.9}
                y={NEEDLE_TOP}
                width="1.8"
                height={NEEDLE_LEN}
                rx=".9"
                fill="url(#koma-pdial-needle)"
              />
            </g>
          </svg>

          <h3 ref={moodRef} className="pdial__season" aria-hidden="true" />

          <div className="pdial__value" aria-hidden="true">
            <div className="pdial__num">
              <span className="pdial__slot pdial__lead">
                <span ref={leadRef} />
              </span>
              <span className="pdial__slot pdial__main">
                <span ref={mainRef} />
                <i className="pdial__degree" />
              </span>
            </div>
          </div>
        </div>
      </div>

      {hint && (
        <p ref={hintRef} className="pdial__hint">
          Drag around the dial to shift light &amp; mood
        </p>
      )}
    </div>
  );
}
