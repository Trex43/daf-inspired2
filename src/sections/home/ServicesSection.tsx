import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TextReveal } from '@/components/TextReveal';
import { ChevronRight } from '@/components/ArrowIcon';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

const services = [
  'DAF Multi',
  'DAF Connect',
  'DAF Financial Services',
  'DAF Shop',
  'DAF Used Trucks',
];

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    });

    if (imageRef.current) {
      tl.fromTo(
        imageRef.current,
        { clipPath: 'inset(0 100% 0 0)' },
        { clipPath: 'inset(0 0% 0 0)', duration: 1.2, ease: 'power3.inOut' }
      );
    }

    tl.fromTo(
      eyebrowRef.current,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.5 },
      '-=0.8'
    );

    if (listRef.current) {
      const items = listRef.current.querySelectorAll('.service-item');
      tl.fromTo(
        items,
        { x: 30, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power3.out' },
        '-=0.5'
      );
    }

    return () => { tl.kill(); };
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-daf-dark min-h-[80vh]">
      <div className="grid grid-cols-1 md:grid-cols-[55%_45%]">
        <div
          ref={imageRef}
          className="relative h-[40vh] md:h-auto md:min-h-[80vh]"
          style={{ clipPath: 'inset(0 100% 0 0)' }}
        >
          <img
            src="/images/services-truck-closeup.jpg"
            alt="DAF Truck close-up"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-daf-dark hidden md:block" style={{ background: 'linear-gradient(to right, transparent 60%, #0A0A0A 100%)' }} />
        </div>

        <div className="flex flex-col justify-center py-16 md:py-[120px] px-6 md:pl-[60px] md:pr-[8vw]">
          <div ref={eyebrowRef} className="opacity-0">
            <span className="tag-label text-white/50">SERVICES</span>
          </div>

          <TextReveal className="heading-2 text-white mt-3 max-w-[500px]">
            Integrated Services
          </TextReveal>

          <div ref={listRef} className="mt-10 space-y-0">
            {services.map((service) => (
              <Link
                key={service}
                to="/services"
                className="service-item group flex items-center justify-between py-5 md:py-6 border-b border-white/10 body-text text-white hover:translate-x-2 transition-transform duration-250 opacity-0"
              >
                <span>{service}</span>
                <ChevronRight className="text-white/40 group-hover:text-white transition-colors" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
