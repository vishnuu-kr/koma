import { useEffect, useRef, useState, type ImgHTMLAttributes } from 'react';
import { getLqipForSrc } from '@/features/showcase/lqip';

interface ProgressiveImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  /** Use full-resolution `/gallery/` asset instead of `/gallery-sm/` thumbnail. */
  highRes?: boolean;
}

/**
 * Renders an instant 0ms inline WebP LQIP placeholder on initial paint,
 * then loads the appropriately sized WebP (respecting `loading="lazy"` via
 * IntersectionObserver) and swaps it in seamlessly once downloaded.
 */
export function ProgressiveImage({
  src,
  highRes = false,
  loading,
  className = '',
  style,
  onLoad,
  ...rest
}: ProgressiveImageProps) {
  const lqip = getLqipForSrc(src);
  const resolvedSrc =
    !highRes && src && src.startsWith('/gallery/')
      ? src.replace('/gallery/', '/gallery-sm/')
      : src;
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const [inView, setInView] = useState<boolean>(() => loading !== 'lazy');

  const isHighResReady = !lqip || loadedSrc === resolvedSrc;

  useEffect(() => {
    if (loading !== 'lazy') {
      setInView(true);
      return;
    }
    const el = imgRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '320px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [loading]);

  useEffect(() => {
    if (!resolvedSrc || !lqip || !inView) return;
    if (loadedSrc === resolvedSrc) return;

    let cancelled = false;
    const preloader = new window.Image();
    preloader.decoding = 'async';
    preloader.src = resolvedSrc;

    if (preloader.complete && preloader.naturalWidth > 0) {
      setLoadedSrc(resolvedSrc);
      return;
    }

    preloader.onload = () => {
      if (!cancelled) {
        setLoadedSrc(resolvedSrc);
      }
    };

    return () => {
      cancelled = true;
      preloader.onload = null;
    };
  }, [resolvedSrc, lqip, inView, loadedSrc]);

  const activeSrc = isHighResReady ? resolvedSrc : lqip;

  return (
    <img
      ref={imgRef}
      src={activeSrc}
      loading={isHighResReady ? loading : undefined}
      onLoad={onLoad}
      style={
        !isHighResReady
          ? {
              filter: 'blur(6px)',
              transform: 'scale(1.04)',
              ...style,
            }
          : style
      }
      className={`${className} transition-[filter,transform] duration-300 ease-out`}
      {...rest}
    />
  );
}
