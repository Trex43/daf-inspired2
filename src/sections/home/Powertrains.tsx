import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TextReveal } from '@/components/TextReveal';
import { LinkCTA } from '@/components/LinkCTA';

gsap.registerPlugin(ScrollTrigger);

const powertrains = [
  {
    title: 'Diesel',
    description: 'Our proven PACCAR MX engines deliver exceptional fuel efficiency and reliability. The MX-11 and MX-13 engines set the standard for diesel powertrains in the heavy-duty segment.',
    icon: (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
        <rect x="8" y="24" width="48" height="24" rx="4" stroke="black" strokeWidth="2" />
        <rect x="16" y="12" width="24" height="12" rx="3" stroke="black" strokeWidth="2" />
        <circle cx="20" cy="52" r="6" stroke="black" strokeWidth="2" />
        <circle cx="44" cy="52" r="6" stroke="black" strokeWidth="2" />
        <path d="M24 24V16M40 24V16" stroke="black" strokeWidth="2" />
        <path d="M12 32H20M44 32H52" stroke="black" strokeWidth="2" />
      </svg>
    ),
  },
  {
    title: 'Electric',
    description: 'The DAF XB Electric and XD Electric represent our commitment to zero-emission urban and regional distribution. Silent, clean, and efficient.',
    icon: (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
        <path d="M36 8L20 36H32L28 56L48 28H36L40 8H36Z" stroke="black" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="16" cy="48" r="6" stroke="black" strokeWidth="2" />
        <circle cx="48" cy="48" r="6" stroke="black" strokeWidth="2" />
      </svg>
    ),
  },
  {
    title: 'Hydrogen',
    description: 'Hydrogen-powered trucks offer a compelling solution for sustainable long-haul transport. DAF is pioneering hydrogen internal combustion engine technology for the future.',
    icon: (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
        <text x="8" y="36" fontSize="24" fontWeight="600" fill="black">H₂</text>
        <circle cx="16" cy="48" r="6" stroke="black" strokeWidth="2" />
        <circle cx="48" cy="48" r="6" stroke="black" strokeWidth="2" />
        <path d="M44 16L48 24L52 16" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export function Powertrains() {
  const sectionRef = useRef<HTMLElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !cardsRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    });

    tl.fromTo(descRef.current, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.6, delay: 0.2 });

    const cards = cardsRef.current.querySelectorAll('.powertrain-card');
    gsap.fromTo(
      cards,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: cardsRef.current,
          start: 'top 80%',
        },
      }
    );

    return () => { tl.kill(); };
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-daf-light py-20 md:py-[120px] content-padding">
      <div className="max-w-daf mx-auto">
        <TextReveal className="heading-2 text-black max-w-[800px]">
          Choose your powertrain
        </TextReveal>

        <p ref={descRef} className="body-large text-black/60 max-w-[700px] mt-4 opacity-0">
          We are continuously developing our drivelines to improve performance and reduce emissions. DAF's multi-technology approach ensures the right solution for every application.
        </p>

        <div ref={cardsRef} className="mt-10 md:mt-[60px] grid grid-cols-1 md:grid-cols-3 gap-[10px]">
          {powertrains.map((pt) => (
            <div
              key={pt.title}
              className="powertrain-card bg-white rounded-[20px] p-8 md:p-10 min-h-[320px] flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)] opacity-0"
            >
              <div>
                <div className="mb-6">{pt.icon}</div>
                <h3 className="heading-3 text-black mb-4">{pt.title}</h3>
                <p className="body-text text-black/60">{pt.description}</p>
              </div>
              <div className="mt-6">
                <LinkCTA to="/products" dark>
                  Learn more
                </LinkCTA>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
