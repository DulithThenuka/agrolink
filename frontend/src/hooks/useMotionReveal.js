import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * useMotionReveal
 * Choreographed, restrained GSAP entrance & scroll reveals.
 * Elements marked with [data-reveal="hero"] stagger immediately;
 * elements marked with [data-reveal="section"] reveal on scroll.
 */
export function useMotionReveal(scopeRef) {
  useEffect(() => {
    const el = scopeRef?.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const heroItems = el.querySelectorAll('[data-reveal="hero"]');
      if (heroItems.length > 0) {
        gsap.fromTo(
          heroItems,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
      }

      const sections = el.querySelectorAll('[data-reveal="section"]');
      sections.forEach((section) => {
        gsap.fromTo(
          section,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: section,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, [scopeRef]);
}

export default useMotionReveal;
