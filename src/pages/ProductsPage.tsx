import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TextReveal } from '@/components/TextReveal';
import { LinkCTA } from '@/components/LinkCTA';
import { PrimaryButton } from '@/components/PrimaryButton';

gsap.registerPlugin(ScrollTrigger);

const trucks = [
  { name: 'DAF XG+', description: 'Our flagship. Maximum space, comfort, and efficiency for long-haul.', image: '/images/product-xg-plus.jpg', slug: 'xg-plus' },
  { name: 'DAF XG', description: 'Premium long-haul with exceptional aerodynamics and driver comfort.', image: '/images/product-xg.jpg', slug: 'xg' },
  { name: 'DAF XF', description: 'The proven long-distance champion. Redesigned for the future.', image: '/images/product-xf.jpg', slug: 'xf' },
  { name: 'DAF XD', description: 'Versatile distribution truck for regional and urban operations.', image: '/images/product-xd.jpg', slug: 'xd' },
  { name: 'DAF XB', description: 'Compact and agile. Perfect for urban delivery and tight spaces.', image: '/images/product-xb.jpg', slug: 'xb' },
  { name: 'DAF LF', description: 'Lightweight efficiency. Ideal for city distribution and light construction.', image: '/images/product-lf.jpg', slug: 'lf' },
];

export function ProductsPage() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!gridRef.current) return;
    const cards = gridRef.current.querySelectorAll('.truck-card');
    gsap.fromTo(cards, { y: 40, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
      scrollTrigger: { trigger: gridRef.current, start: 'top 80%' },
    });
  }, []);

  return (
    <main>
      {/* Hero */}
      <section className="relative w-full min-h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/products-hero-bg.jpg" alt="DAF Truck Lineup" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="relative z-10 content-padding max-w-daf mx-auto">
          <span className="tag-label text-white/50">TRUCKS</span>
          <h1 className="heading-1 text-white mt-4">Built for every application</h1>
          <p className="body-large text-white/70 mt-4 max-w-[600px]">
            From long-haul efficiency to urban distribution, DAF offers a complete range of trucks designed to excel in every transport segment.
          </p>
        </div>
      </section>

      {/* Models Grid */}
      <section className="w-full bg-daf-light py-20 md:py-[120px] content-padding">
        <div className="max-w-daf mx-auto">
          <TextReveal className="heading-2 text-black">Our range</TextReveal>

          <div ref={gridRef} className="mt-10 md:mt-[60px] grid grid-cols-1 md:grid-cols-2 gap-[10px]">
            {trucks.map((truck) => (
              <Link
                key={truck.slug}
                to={`/products/${truck.slug}`}
                className="truck-card group bg-white rounded-[20px] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.1)] opacity-0"
              >
                <div className="aspect-[3/2] overflow-hidden">
                  <img
                    src={truck.image}
                    alt={truck.name}
                    className="w-full h-full object-cover transition-transform duration-400 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 md:p-8">
                  <h3 className="heading-3 text-black mb-2">{truck.name}</h3>
                  <p className="body-text text-black/60 mb-4">{truck.description}</p>
                  <LinkCTA to={`/products/${truck.slug}`} dark>Learn more</LinkCTA>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Compare CTA */}
      <section className="w-full bg-daf-dark py-20 md:py-[100px] content-padding text-center">
        <h2 className="heading-2 text-white">Find your perfect truck</h2>
        <p className="body-large text-white/60 mt-4 max-w-[600px] mx-auto">
          Compare models, specifications, and features to discover the ideal DAF for your business.
        </p>
        <div className="mt-8">
          <PrimaryButton to="/products">Compare trucks</PrimaryButton>
        </div>
      </section>
    </main>
  );
}
