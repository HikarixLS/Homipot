import { useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';
import { prefersReducedMotion } from '../utils/motion';

/**
 * Reveals `[data-reveal]` children inside the returned ref once when scrolled into view,
 * respecting `prefers-reduced-motion` and cleaning up cleanly on unmount.
 */
export function useScrollReveal(options = {}) {
  const containerRef = useRef(null);
  const {
    selector = '[data-reveal]',
    staggerDelay = 85,
    distance = 24,
    duration = 620,
    threshold = 0.12,
  } = options;

  useEffect(() => {
    const container = containerRef.current;
    if (!container || prefersReducedMotion()) return undefined;

    const targets = Array.from(container.querySelectorAll(selector));
    if (targets.length === 0) return undefined;

    let activeAnimation = null;
    let hasRevealed = false;

    const clearInlineStyles = () => {
      targets.forEach((el) => {
        el.style.opacity = '';
        el.style.transform = '';
      });
    };

    const runReveal = () => {
      if (hasRevealed) return;
      hasRevealed = true;
      activeAnimation = animate(targets, {
        opacity: [0, 1],
        translateY: [distance, 0],
        duration,
        delay: stagger(staggerDelay),
        ease: 'outCubic',
        onComplete: clearInlineStyles,
      });
    };

    // Hide targets before intersection only when IntersectionObserver is supported
    if (typeof IntersectionObserver === 'undefined') {
      runReveal();
      return () => {
        if (activeAnimation) activeAnimation.revert();
        clearInlineStyles();
      };
    }

    targets.forEach((el) => {
      el.style.opacity = '0';
      el.style.transform = `translateY(${distance}px)`;
    });

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          runReveal();
        }
      },
      { threshold, rootMargin: '0px 0px -36px 0px' }
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
      if (activeAnimation) {
        activeAnimation.revert();
      }
      clearInlineStyles();
    };
  }, [selector, staggerDelay, distance, duration, threshold]);

  return containerRef;
}
