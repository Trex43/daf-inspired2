import { Hero } from '@/sections/home/Hero';
import { System } from '@/sections/home/System';
import { Powertrains } from '@/sections/home/Powertrains';
import { ServicesSection } from '@/sections/home/ServicesSection';
import { Discover } from '@/sections/home/Discover';
import { Newsletter } from '@/sections/home/Newsletter';

export function HomePage() {
  return (
    <main>
      <Hero isLoaded={true} />
      <System />
      <Powertrains />
      <ServicesSection />
      <Discover />
      <Newsletter />
    </main>
  );
}
