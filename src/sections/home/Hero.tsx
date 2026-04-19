import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { PrimaryButton } from '@/components/PrimaryButton';

const heroCards = [
  {
    title: 'Better Together',
    cta: 'Discover how',
    image: '/images/hero-card-better-together.jpg',
  },
  {
    title: 'Watch the XF movie',
    cta: 'Watch now',
    image: '/images/hero-card-xf-movie.jpg',
  },
  {
    title: 'Design Centre',
    cta: 'Be inspired',
    image: '/images/hero-card-design-centre.jpg',
  },
];

interface HeroProps {
  isLoaded: boolean;
}

export function Hero({ isLoaded }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const tagRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isLoaded) return;

    const tl = gsap.timeline();

    tl.fromTo(
      tagRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', delay: 0.2 }
    )
      .fromTo(
        headingRef.current?.querySelectorAll('.hero-line') || [],
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.12 },
        '-=0.25'
      )
      .fromTo(
        ctaRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.5 },
        '-=0.3'
      )
      .fromTo(
        cardsRef.current?.querySelectorAll('.hero-card') || [],
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.1 },
        '-=0.4'
      );

    return () => { tl.kill(); };
  }, [isLoaded]);

  return (
    <section ref={sectionRef} className="relative w-full min-h-[100dvh] overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-bg-video.jpg"
          alt="DAF Truck on highway"
          className="w-full h-full object-cover object-[70%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/40" />
      </div>

      <div className="relative z-hero-content flex flex-col justify-end min-h-[100dvh] pb-10 md:pb-[100px] content-padding max-w-daf mx-auto">
        <div className="mb-auto pt-32">
          <div ref={tagRef} className="opacity-0">
            <span className="tag-label text-white">
              DAF XG+ — European Truck of the Year 2025
            </span>
          </div>

          <div ref={headingRef} className="mt-4 max-w-[800px]">
            <div className="overflow-hidden">
              <h1 className="hero-line heading-1 text-white">Discover the</h1>
            </div>
            <div className="overflow-hidden">
              <h1 className="hero-line heading-1 text-white">new generation</h1>
            </div>
          </div>

          <div ref={ctaRef} className="mt-8 opacity-0">
            <PrimaryButton to="/products/xg-plus">Discover the new XG+</PrimaryButton>
          </div>
        </div>

        <div
          ref={cardsRef}
          className="flex flex-col md:flex-row gap-3 md:gap-[10px] md:justify-end"
        >
          {heroCards.map((card, i) => (
            <div
              key={i}
              className="hero-card group relative w-full md:w-[clamp(220px,25vw,340px)] h-[160px] md:h-[200px] rounded-[12px] overflow-hidden cursor-pointer opacity-0"
            >
              <img
                src={card.image}
                alt={card.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-400 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="body-text text-white mb-2">{card.title}</p>
                <span className="inline-block bg-daf-red text-white text-[1rem] font-normal px-5 py-[10px] rounded-[24px] transition-transform duration-200 group-hover:scale-105">
                  {card.cta}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
