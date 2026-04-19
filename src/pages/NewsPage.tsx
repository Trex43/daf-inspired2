import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LinkCTA } from '@/components/LinkCTA';

gsap.registerPlugin(ScrollTrigger);

const tabs = ['All', 'News', 'Innovations', 'Perspectives'];

const articles = [
  { title: 'New DAF XF: Ready for the future', category: 'News', excerpt: 'The latest generation of the DAF XF sets new benchmarks in efficiency, comfort, and connectivity for long-haul transport.', date: 'March 15, 2026', image: '/images/discover-xf-future.jpg' },
  { title: 'Winning with Electromobility', category: 'Innovations', excerpt: 'DAF is leading the charge in sustainable transport with its expanding range of electric trucks.', date: 'March 10, 2026', image: '/images/discover-electromobility.jpg' },
  { title: 'DAF Connect: New features unveiled', category: 'News', excerpt: 'The latest update to DAF Connect brings predictive maintenance and enhanced fleet analytics.', date: 'February 28, 2026', image: '/images/discover-connectivity.jpg' },
  { title: 'PACCAR MX-13: Engineering excellence', category: 'Innovations', excerpt: 'A deep dive into the engineering that makes the PACCAR MX-13 one of the most efficient engines on the market.', date: 'February 20, 2026', image: '/images/discover-mx13-engine.jpg' },
  { title: 'DAF celebrates 97 years', category: 'Perspectives', excerpt: 'Nearly a century of innovation, quality, and partnership. Looking back at what makes DAF special.', date: 'February 15, 2026', image: '/images/about-hero-bg.jpg' },
  { title: 'Sustainability report 2025', category: 'News', excerpt: 'DAF publishes its annual sustainability report, highlighting progress in reducing emissions and improving efficiency.', date: 'February 5, 2026', image: '/images/products-hero-bg.jpg' },
];

export function NewsPage() {
  const [activeTab, setActiveTab] = useState('All');
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredArticles = activeTab === 'All'
    ? articles
    : articles.filter(a => a.category === activeTab);

  useEffect(() => {
    if (!gridRef.current) return;
    const cards = gridRef.current.querySelectorAll('.news-card');
    gsap.fromTo(cards, { y: 40, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: 'power3.out',
      scrollTrigger: { trigger: gridRef.current, start: 'top 80%' },
    });
  }, [activeTab]);

  return (
    <main>
      {/* Hero */}
      <section className="w-full bg-daf-dark min-h-[50vh] flex flex-col items-center justify-center content-padding text-center">
        <h1 className="heading-1 text-white">News & Stories</h1>
        <p className="body-large text-white/70 mt-4 max-w-[600px]">
          The latest from DAF — product launches, industry insights, and company updates.
        </p>
      </section>

      {/* Featured Article */}
      <section className="w-full bg-daf-light py-10 md:py-[60px] content-padding">
        <div className="max-w-daf mx-auto">
          <div className="bg-white rounded-[20px] overflow-hidden grid grid-cols-1 md:grid-cols-[1.2fr_1fr]">
            <div className="aspect-[16/10] md:aspect-auto">
              <img src="/images/news-featured.jpg" alt="Featured article" className="w-full h-full object-cover" />
            </div>
            <div className="p-8 md:p-[60px] flex flex-col justify-center">
              <span className="tag-label text-daf-red mb-4">FEATURED</span>
              <h2 className="heading-2 text-black mb-4">New DAF XF: Ready for the future</h2>
              <p className="body-text text-black/60 mb-4">
                The latest generation of the DAF XF represents a significant step forward in truck technology, combining enhanced aerodynamics with the latest connectivity features.
              </p>
              <span className="micro-text text-black/40 mb-6">March 15, 2026</span>
              <LinkCTA to="/news" dark>Read more</LinkCTA>
            </div>
          </div>
        </div>
      </section>

      {/* News Grid */}
      <section className="w-full bg-daf-light pb-20 md:pb-[120px] content-padding">
        <div className="max-w-daf mx-auto">
          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 mb-10">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`tag-label px-4 py-2 rounded-[20px] border transition-all duration-200 ${
                  activeTab === tab
                    ? 'bg-black text-white border-black'
                    : 'bg-transparent text-black border-black/15 hover:border-black/30'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-3 gap-[10px]">
            {filteredArticles.map((article, i) => (
              <Link
                key={i}
                to="/news"
                className="news-card group bg-white rounded-[20px] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] opacity-0"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={article.image} alt={article.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
                </div>
                <div className="p-6">
                  <span className="tag-label text-daf-red">{article.category.toUpperCase()}</span>
                  <h4 className="heading-4 text-black mt-2 mb-2 line-clamp-2">{article.title}</h4>
                  <p className="body-text text-black/60 line-clamp-2 mb-3">{article.excerpt}</p>
                  <span className="micro-text text-black/40">{article.date}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
