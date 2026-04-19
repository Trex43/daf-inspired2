import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TextReveal } from '@/components/TextReveal';
import { StatCounter } from '@/components/StatCounter';
import { PrimaryButton } from '@/components/PrimaryButton';

gsap.registerPlugin(ScrollTrigger);

const values = [
  { title: 'Innovation', description: 'We push boundaries and challenge conventions to deliver breakthrough solutions.', icon: '💡' },
  { title: 'Quality', description: 'Every component, every process, every interaction meets the highest standards.', icon: '✓' },
  { title: 'Partnership', description: 'We work alongside our customers, building relationships that last decades.', icon: '🤝' },
  { title: 'Sustainability', description: 'We are committed to a cleaner future through intelligent engineering.', icon: '🌱' },
];

export function AboutPage() {
  const storyRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (storyRef.current) {
      const textEls = storyRef.current.querySelectorAll('.story-text');
      gsap.fromTo(textEls, { y: 30, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: storyRef.current, start: 'top 80%' },
      });

      const img = storyRef.current.querySelector('.story-image');
      if (img) {
        gsap.fromTo(img, { clipPath: 'inset(0 0 0 100%)' }, {
          clipPath: 'inset(0 0 0 0)', duration: 1.2, ease: 'power3.inOut',
          scrollTrigger: { trigger: img, start: 'top 80%' },
        });
      }
    }

    if (valuesRef.current) {
      const cards = valuesRef.current.querySelectorAll('.value-card');
      gsap.fromTo(cards, { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: valuesRef.current, start: 'top 80%' },
      });
    }
  }, []);

  return (
    <main>
      {/* Hero */}
      <section className="relative w-full min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/about-hero-bg.jpg" alt="DAF Headquarters" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="relative z-10 text-center content-padding max-w-[900px] mx-auto">
          <span className="tag-label text-white/50">ABOUT DAF</span>
          <h1 className="heading-1 text-white mt-4">Driving progress since 1928</h1>
          <p className="body-large text-white/70 mt-5 max-w-[700px] mx-auto">
            For nearly a century, DAF has been at the forefront of commercial vehicle innovation. From our first truck to the award-winning XG+, our commitment to quality, efficiency, and driver comfort has never wavered.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="w-full bg-daf-dark py-20 md:py-[100px] content-padding border-t border-white/10">
        <div className="max-w-daf mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10">
          <StatCounter target={97} label="Years of innovation" />
          <StatCounter target={5000} suffix="+" label="Employees worldwide" />
          <StatCounter target={1100} suffix="+" label="DAF dealers in Europe" />
          <StatCounter target={1} suffix="M+" label="Trucks on the road" />
        </div>
      </section>

      {/* Our Story */}
      <section className="w-full bg-daf-light py-20 md:py-[120px] content-padding">
        <div ref={storyRef} className="max-w-daf mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20">
          <div>
            <TextReveal className="heading-2 text-black">A legacy of innovation</TextReveal>
            <div className="mt-8 space-y-5">
              <p className="story-text body-text text-black/70 opacity-0">
                Founded in 1928 by Hub van Doorne in Eindhoven, Netherlands, DAF (Van Doorne's Aanhangwagen Fabriek) began as a small engineering workshop. The company's first major breakthrough came in 1949 with the introduction of the DAF A30, the first truck to feature a fully automatic transmission — the Variomatic.
              </p>
              <p className="story-text body-text text-black/70 opacity-0">
                In the decades that followed, DAF established itself as a pioneer in truck technology. The introduction of the DAF 2600 in 1962 set new standards for driver comfort, featuring a tilting cab for easy engine access. The iconic DAF 95, launched in 1987, became the foundation of the modern DAF lineup.
              </p>
              <p className="story-text body-text text-black/70 opacity-0">
                Today, as part of PACCAR Inc., DAF continues to push the boundaries of what a truck can be. The new generation XF, XG, and XG+ models, introduced in 2021, represent a quantum leap in aerodynamics, fuel efficiency, and driver experience.
              </p>
            </div>
          </div>
          <div className="story-image rounded-[20px] overflow-hidden" style={{ clipPath: 'inset(0 0 0 100%)' }}>
            <img src="/images/about-heritage.jpg" alt="DAF Heritage" className="w-full h-full object-cover min-h-[400px]" />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="w-full bg-daf-dark py-20 md:py-[120px] content-padding">
        <div className="max-w-daf mx-auto">
          <h2 className="heading-2 text-white text-center max-w-[700px] mx-auto">
            Our values drive everything we do
          </h2>
          <div ref={valuesRef} className="mt-10 md:mt-[60px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v) => (
              <div key={v.title} className="value-card bg-daf-mid rounded-[20px] p-8 md:p-10 opacity-0">
                <div className="text-[2rem] mb-4">{v.icon}</div>
                <h4 className="heading-4 text-white mb-3">{v.title}</h4>
                <p className="body-text text-white/60">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative w-full min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/about-cta-bg.jpg" alt="DAF Fleet" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="relative z-10 text-center content-padding">
          <h2 className="heading-2 text-white">Join the DAF family</h2>
          <div className="mt-6">
            <PrimaryButton to="/contact">Contact us</PrimaryButton>
          </div>
        </div>
      </section>
    </main>
  );
}
