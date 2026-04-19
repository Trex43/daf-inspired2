import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PrimaryButton } from '@/components/PrimaryButton';

gsap.registerPlugin(ScrollTrigger);

export function Newsletter() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current) return;

    const els = contentRef.current.querySelectorAll('.newsletter-animate');
    gsap.fromTo(
      els,
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
        },
      }
    );
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-daf-dark py-16 md:py-20 content-padding border-t border-white/10">
      <div ref={contentRef} className="max-w-[600px] mx-auto text-center">
        <h3 className="newsletter-animate heading-3 text-white opacity-0">Stay informed</h3>
        <p className="newsletter-animate body-text text-white/60 mt-3 opacity-0">
          Subscribe to our newsletter and receive the latest DAF news, product updates, and industry insights directly in your inbox.
        </p>

        <div className="newsletter-animate mt-8 flex flex-col md:flex-row gap-[10px] opacity-0">
          <input
            type="email"
            placeholder="Enter your email address"
            className="flex-1 bg-white/5 border border-white/15 rounded-lg px-4 py-[14px] body-text text-white placeholder:text-white/30 focus:border-daf-red focus:outline-none transition-colors"
          />
          <PrimaryButton>Subscribe</PrimaryButton>
        </div>

        <p className="newsletter-animate micro-text text-white/30 mt-3 opacity-0">
          By subscribing, you agree to our privacy policy.
        </p>
      </div>
    </section>
  );
}
