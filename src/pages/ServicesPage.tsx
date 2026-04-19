import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TextReveal } from '@/components/TextReveal';
import { LinkCTA } from '@/components/LinkCTA';
import { PrimaryButton } from '@/components/PrimaryButton';
import { SecondaryButton } from '@/components/PrimaryButton';

gsap.registerPlugin(ScrollTrigger);

const services = [
  { title: 'DAF Multi', description: 'Comprehensive maintenance and repair contracts that keep your fleet running. Predictable costs, maximum uptime.', icon: '🔧' },
  { title: 'DAF Connect', description: 'Advanced fleet management and connectivity solutions. Real-time data, predictive maintenance, and operational insights.', icon: '📡' },
  { title: 'DAF Financial Services', description: 'Tailored financing, leasing, and insurance solutions designed specifically for the transport industry.', icon: '💰' },
  { title: 'DAF Shop', description: 'Genuine DAF parts and accessories. From engine components to driver comfort items — quality you can trust.', icon: '🛒' },
  { title: 'DAF Used Trucks', description: 'DAF Selected Used Trucks. Every pre-owned vehicle inspected, certified, and backed by a DAF warranty.', icon: '🚛' },
  { title: 'Bodybuilder Support', description: 'Technical support and documentation for bodybuilders. Seamless integration of your superstructure with the DAF chassis.', icon: '🏗️' },
];

export function ServicesPage() {
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cardsRef.current) return;
    const cards = cardsRef.current.querySelectorAll('.service-card');
    gsap.fromTo(cards, { y: 40, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
      scrollTrigger: { trigger: cardsRef.current, start: 'top 80%' },
    });
  }, []);

  return (
    <main>
      {/* Hero */}
      <section className="relative w-full min-h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/services-hero-bg.jpg" alt="DAF Service Center" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="relative z-10 content-padding max-w-daf mx-auto">
          <span className="tag-label text-white/50">SERVICES</span>
          <h1 className="heading-1 text-white mt-4">Total peace of mind</h1>
          <p className="body-large text-white/70 mt-4 max-w-[600px]">
            From maintenance contracts to fleet management, DAF services ensure maximum uptime and minimum total cost of ownership.
          </p>
        </div>
      </section>

      {/* Service Cards */}
      <section className="w-full bg-daf-dark py-20 md:py-[120px] content-padding">
        <div className="max-w-daf mx-auto">
          <TextReveal className="heading-2 text-white">Integrated service solutions</TextReveal>

          <div ref={cardsRef} className="mt-10 md:mt-[60px] grid grid-cols-1 md:grid-cols-3 gap-[10px]">
            {services.map((service) => (
              <div
                key={service.title}
                className="service-card bg-daf-mid rounded-[20px] p-8 md:p-10 border border-white/5 hover:border-white/15 hover:-translate-y-1 transition-all duration-300 opacity-0"
              >
                <div className="text-[2rem] mb-4">{service.icon}</div>
                <h3 className="heading-3 text-white mb-3">{service.title}</h3>
                <p className="body-text text-white/60 mb-6">{service.description}</p>
                <LinkCTA to="/contact">Learn more</LinkCTA>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Find Dealer CTA */}
      <section className="w-full bg-daf-light py-20 md:py-[120px] content-padding text-center">
        <h2 className="heading-2 text-black">Find your nearest dealer</h2>
        <p className="body-large text-black/60 mt-4 max-w-[600px] mx-auto">
          With over 1,100 dealers across Europe, expert DAF support is never far away.
        </p>
        <div className="mt-8 flex flex-wrap gap-4 justify-center">
          <PrimaryButton>Find a dealer</PrimaryButton>
          <SecondaryButton dark>Contact us</SecondaryButton>
        </div>
      </section>
    </main>
  );
}
