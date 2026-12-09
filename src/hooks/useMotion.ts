import { useEffect, useState } from 'react';

export interface ScrollHeaderState {
  scrolled: boolean;
  hidden: boolean;
  progress: number;
}

/**
 * Tracks user preference for reduced motion so JS-driven animations can
 * degrade gracefully to static states.
 */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);

    mediaQuery.addEventListener('change', onChange);
    return () => mediaQuery.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

/**
 * Provides smart header visibility (hide on scroll down, reveal on scroll up),
 * elevated glass state, and normalized page scroll progress.
 */
export function useScrollHeader(menuOpen: boolean): ScrollHeaderState {
  const [state, setState] = useState<ScrollHeaderState>({
    scrolled: false,
    hidden: false,
    progress: 0,
  });

  useEffect(() => {
    let lastY = window.scrollY;
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const y = Math.max(0, window.scrollY);
      const delta = y - lastY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
      const scrolled = y > 24;

      setState((prev) => {
        let nextHidden = prev.hidden;
        if (menuOpen || y < 120) {
          nextHidden = false;
        } else if (delta > 8) {
          nextHidden = true;
        } else if (delta < -6) {
          nextHidden = false;
        }

        if (
          prev.scrolled === scrolled &&
          prev.hidden === nextHidden &&
          Math.abs(prev.progress - progress) < 0.002
        ) {
          return prev;
        }

        return { scrolled, hidden: nextHidden, progress };
      });

      lastY = y;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [menuOpen]);

  return state;
}

/**
 * Observes `[data-reveal]` elements and marks them `is-visible` once they
 * enter the viewport, plus drives subtle CSS custom property `--scroll-p`
 * on `[data-scroll-progress]` containers without React re-renders.
 */
export function useScrollChoreography(reducedMotion: boolean): void {
  useEffect(() => {
    const revealTargets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));

    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      revealTargets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -48px 0px',
      }
    );

    revealTargets.forEach((el) => observer.observe(el));

    // Scrubbed scroll-progress driver for smooth parallax & surface expansion
    const scrubTargets = Array.from(
      document.querySelectorAll<HTMLElement>('[data-scroll-progress]')
    );
    let rafId = 0;

    const updateScrub = () => {
      rafId = 0;
      const vh = window.innerHeight || 1;
      scrubTargets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        // 0 when top enters bottom of viewport; 1 when top reaches 35% of viewport
        const start = vh * 0.96;
        const end = vh * 0.32;
        const raw = (start - rect.top) / (start - end);
        const clamped = Math.min(1, Math.max(0, raw));
        el.style.setProperty('--scroll-p', clamped.toFixed(4));
      });
    };

    const onScroll = () => {
      if (!rafId && scrubTargets.length > 0) {
        rafId = window.requestAnimationFrame(updateScrub);
      }
    };

    updateScrub();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);
}
