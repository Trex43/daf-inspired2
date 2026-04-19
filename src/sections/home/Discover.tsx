import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TextReveal } from '@/components/TextReveal';
import { LinkCTA } from '@/components/LinkCTA';
import { VideoPlayButton } from '@/components/VideoPlayButton';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

const cards = [
  {
    title: 'New DAF XF: Ready for the future',
    category: 'NEWS',
    image: '/images/discover-xf-future.jpg',
    hasVideo: true,
    size: 'large',
  },
  {
    title: 'Winning with Electromobility',
    category: 'INNOVATIONS',
    image: '/images/discover-electromobility.jpg',
    hasVideo: true,
    size: 'medium',
  },
  {
    title: 'Improved uptime with new connectivity features',
    category: 'NEWS',
    image: '/images/discover-connectivity.jpg',
    hasVideo: false,
    size: 'standard',
  },
  {
    title: 'PACCAR MX-13: Power meets efficiency',
    category: 'INNOVATIONS',
    image: '/images/discover-mx13-engine.jpg',
    hasVideo: false,
    size: 'standard',
  },
];

export function Discover() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!gridRef.current) return;

    const cards = gridRef.current.querySelectorAll('.discover-card');
    gsap.fromTo(
      cards,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 80%',
        },
      }
    );

    return () => {};
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-daf-light py-20 md:py-[120px] content-padding">
      <div className="max-w-daf mx-auto">
        <div ref={headerRef} className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <TextReveal className="heading-2 text-black">
            Discover DAF
          </TextReveal>
          <LinkCTA to="/news" dark className="shrink-0">
            View all DAF stories
          </LinkCTA>
        </div>

        <div ref={gridRef} className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-[10px]">
          {cards.map((card, i) => (
            <Link
              key={i}
              to="/news"
              className={`discover-card group relative rounded-[20px] overflow-hidden aspect-[16/10] cursor-pointer ${
                card.size === 'large' ? 'md:col-span-2 md:row-span-1' : ''
              } opacity-0`}
            >
              <img
                src={card.image}
                alt={card.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-400 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

              {card.hasVideo && <VideoPlayButton />}

              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
                <span className="tag-label text-white bg-white/15 backdrop-blur-[8px] px-3 py-[6px] rounded inline-block mb-3">
                  {card.category}
                </span>
                <h3 className="heading-3 text-white transition-transform duration-300 group-hover:-translate-y-1">
                  {card.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
