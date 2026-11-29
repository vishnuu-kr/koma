import { useEffect, useRef, useState, type ImgHTMLAttributes } from 'react';
import { getLqipForSrc } from '@/features/showcase/lqip';

type ProgressiveImageProps = ImgHTMLAttributes<HTMLImageElement>;

/**
 * Renders an instant 0ms inline WebP LQIP placeholder on initial paint,
 * then loads the full-resolution image (respecting `loading="lazy"` via
 * IntersectionObserver) and swaps it in seamlessly once downloaded.
 */
export function ProgressiveImage({
  src,
  loading,
  className = '',
  style,
  onLoad,
  ...rest
}: ProgressiveImageProps) {
  const lqip = getLqipForSrc(src);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const [inView, setInView] = useState<boolean>(() => loading !== 'lazy');

  const isHighResReady = !lqip || loadedSrc === src;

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
    if (!src || !lqip || !inView) return;
    if (loadedSrc === src) return;

    let cancelled = false;
    const preloader = new window.Image();
    preloader.decoding = 'async';
    preloader.src = src;

    if (preloader.complete && preloader.naturalWidth > 0) {
      setLoadedSrc(src);
      return;
    }

    preloader.onload = () => {
      if (!cancelled) {
        setLoadedSrc(src);
      }
    };

    return () => {
      cancelled = true;
      preloader.onload = null;
    };
  }, [src, lqip, inView, loadedSrc]);

  const activeSrc = isHighResReady ? src : lqip;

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
