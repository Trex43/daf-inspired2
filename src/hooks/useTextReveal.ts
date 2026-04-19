import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useTextReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const lines = el.querySelectorAll('.reveal-line');
    if (lines.length === 0) return;

    gsap.set(lines, { yPercent: 120 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
    });

    tl.to(lines, {
      yPercent: 0,
      duration: 1.2,
      ease: 'power3.out',
      stagger: 0.08,
    });

    return () => {
      tl.kill();
    };
  }, []);

  return ref;
}
