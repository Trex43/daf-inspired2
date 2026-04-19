import { useState, useEffect } from 'react';
import { ArrowUpIcon } from './ArrowIcon';
import { getLenis } from '@/hooks/useLenis';

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(0, { duration: 0.8 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-8 right-8 w-14 h-14 rounded-full bg-[#2A2A2A] border border-[#3A3A3A] flex items-center justify-center text-white z-back-to-top transition-all duration-300 hover:bg-[#3A3A3A] ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2.5 pointer-events-none'
      }`}
      aria-label="Back to top"
    >
      <ArrowUpIcon size={24} />
    </button>
  );
}
