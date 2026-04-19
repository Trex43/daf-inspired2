import { useParams } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PrimaryButton } from '@/components/PrimaryButton';
import { SecondaryButton } from '@/components/PrimaryButton';

gsap.registerPlugin(ScrollTrigger);

const truckData: Record<string, {
  name: string; tagline: string; image: string;
  specs: { label: string; value: string }[];
  features: { title: string; description: string; image: string }[];
  gallery: string[];
}> = {
  'xg-plus': {
    name: 'DAF XG+',
    tagline: 'European Truck of the Year 2025',
    image: '/images/product-detail-hero.jpg',
    specs: [
      { label: 'Engine', value: 'PACCAR MX-13' },
      { label: 'Power', value: '390-530 hp' },
      { label: 'Torque', value: '2,600 Nm' },
      { label: 'Cab', value: 'XG+ Super Space' },
    ],
    features: [
      { title: 'Aerodynamics', description: 'Advanced aerodynamic design reduces fuel consumption by up to 10% compared to previous generation.', image: '/images/discover-xf-future.jpg' },
      { title: 'Driver Comfort', description: 'The largest cab in the industry with premium interior, standing height over 2.2m, and ample storage.', image: '/images/product-detail-interior.jpg' },
      { title: 'Fuel Efficiency', description: 'Combined with the PACCAR MX-13 engine and optimized driveline for maximum fuel economy.', image: '/images/discover-mx13-engine.jpg' },
    ],
    gallery: ['/images/product-xg-plus.jpg', '/images/product-detail-hero.jpg', '/images/product-detail-interior.jpg'],
  },
};

const defaultTruck = truckData['xg-plus'];

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const truck = truckData[slug || ''] || defaultTruck;
  const specsRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (specsRef.current) {
      const specs = specsRef.current.querySelectorAll('.spec-item');
      gsap.fromTo(specs, { y: 20, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.6, stagger: 0.06, ease: 'power3.out',
        scrollTrigger: { trigger: specsRef.current, start: 'top 85%' },
      });
    }
    if (featuresRef.current) {
      const cards = featuresRef.current.querySelectorAll('.feature-card');
      gsap.fromTo(cards, { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: featuresRef.current, start: 'top 80%' },
      });
    }
    if (galleryRef.current) {
      const images = galleryRef.current.querySelectorAll('.gallery-item');
      gsap.fromTo(images, { y: 30, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: galleryRef.current, start: 'top 80%' },
      });
    }
  }, [slug]);

  return (
    <main>
      {/* Hero */}
      <section className="relative w-full min-h-[90vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={truck.image} alt={truck.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
        </div>
        <div className="relative z-10 content-padding max-w-daf mx-auto pb-20 md:pb-[100px]">
          <span className="tag-label text-daf-red">MODEL</span>
          <h1 className="heading-1 text-white mt-3">{truck.name}</h1>
          <p className="body-large text-white mt-3">{truck.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <PrimaryButton>Configure your truck</PrimaryButton>
            <SecondaryButton>Download brochure</SecondaryButton>
          </div>
        </div>
      </section>

      {/* Key Specs */}
      <section className="w-full bg-daf-dark py-16 md:py-20 content-padding border-t border-white/10">
        <div ref={specsRef} className="max-w-daf mx-auto grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-8">
          {truck.specs.map((spec) => (
            <div key={spec.label} className="spec-item opacity-0">
              <span className="micro-text text-white/50 uppercase">{spec.label}</span>
              <p className="heading-4 text-white mt-1">{spec.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="w-full bg-daf-light py-20 md:py-[120px] content-padding">
        <div className="max-w-daf mx-auto">
          <h2 className="heading-2 text-black">Designed for performance</h2>
          <div ref={featuresRef} className="mt-8 md:mt-10 grid grid-cols-1 md:grid-cols-3 gap-[10px]">
            {truck.features.map((feature) => (
              <div key={feature.title} className="feature-card bg-white rounded-[20px] overflow-hidden opacity-0">
                <div className="aspect-[16/10]">
                  <img src={feature.image} alt={feature.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-6 md:p-8">
                  <h3 className="heading-4 text-black mb-2">{feature.title}</h3>
                  <p className="body-text text-black/60">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="w-full bg-daf-dark py-16 md:py-20 content-padding">
        <div ref={galleryRef} className="max-w-daf mx-auto grid grid-cols-1 md:grid-cols-3 gap-[10px]">
          {truck.gallery.map((img, i) => (
            <div key={i} className="gallery-item aspect-[16/10] rounded-xl overflow-hidden opacity-0">
              <img src={img} alt={`${truck.name} gallery ${i + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-400" />
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="w-full bg-daf-light py-20 md:py-[100px] content-padding text-center">
        <h2 className="heading-2 text-black">Ready to experience the {truck.name}?</h2>
        <div className="mt-8 flex flex-wrap gap-4 justify-center">
          <PrimaryButton>Request a test drive</PrimaryButton>
          <SecondaryButton dark>Find a dealer</SecondaryButton>
        </div>
      </section>
    </main>
  );
}
