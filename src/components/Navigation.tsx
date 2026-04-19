import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HamburgerIcon, SearchIcon } from './ArrowIcon';
import { MenuOverlay } from './MenuOverlay';

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 h-16 z-nav flex items-center justify-between content-padding transition-all duration-300 ${
          scrolled ? 'bg-daf-dark/95 backdrop-blur-[12px]' : 'bg-transparent'
        }`}
      >
        <button
          onClick={() => setMenuOpen(true)}
          className="flex items-center gap-3 text-white uppercase tracking-[0.5px] text-[1.2rem] font-medium hover:opacity-80 transition-opacity"
        >
          <HamburgerIcon />
          <span className="hidden md:inline">Menu</span>
        </button>

        <Link to="/" className="absolute left-1/2 -translate-x-1/2">
          <span className="text-white text-[2rem] font-bold tracking-[2px]">DAF</span>
        </Link>

        <div className="flex items-center gap-4">
          <button className="text-white hover:opacity-80 transition-opacity">
            <SearchIcon size={20} />
          </button>
        </div>
      </nav>

      <MenuOverlay isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
