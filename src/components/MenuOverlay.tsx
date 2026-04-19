import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { CloseIcon, ChevronRight } from './ArrowIcon';

const navLinks = [
  { label: 'Trucks', to: '/products' },
  { label: 'Services', to: '/services' },
  { label: 'About DAF', to: '/about' },
  { label: 'News & Stories', to: '/news' },
  { label: 'Contact', to: '/contact' },
];

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MenuOverlay({ isOpen, onClose }: MenuOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    if (!overlayRef.current || !linksRef.current) return;

    const links = linksRef.current.querySelectorAll('.menu-link');

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      const tl = gsap.timeline();
      tlRef.current = tl;

      tl.set(overlayRef.current, { display: 'flex' })
        .fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3 })
        .fromTo(
          links,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, stagger: 0.06, ease: 'power3.out' },
          '-=0.1'
        );
    } else {
      document.body.style.overflow = '';
      if (tlRef.current) {
        tlRef.current.kill();
      }
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.3,
        onComplete: () => {
          if (overlayRef.current) {
            gsap.set(overlayRef.current, { display: 'none' });
          }
        },
      });
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-preloader bg-daf-dark flex-col hidden"
    >
      <div className="flex items-center justify-between h-16 content-padding">
        <Link to="/" className="text-white text-[2rem] font-bold tracking-[2px]" onClick={onClose}>
          DAF
        </Link>
        <button onClick={onClose} className="text-white hover:opacity-80 transition-opacity">
          <CloseIcon size={24} />
        </button>
      </div>

      <div className="flex-1 flex flex-col justify-center content-padding max-w-daf mx-auto w-full">
        <div ref={linksRef} className="space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={onClose}
              className="menu-link group flex items-center justify-between py-5 md:py-6 border-b border-white/10 text-white text-[1.8rem] md:text-[2.4rem] font-light uppercase tracking-[0.5px] hover:pl-3 transition-all duration-250"
            >
              <span>{link.label}</span>
              <ChevronRight className="text-white/40 group-hover:text-white transition-colors" />
            </Link>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-white/10">
          <div className="flex flex-wrap items-center gap-6 text-white/60 cta-text uppercase tracking-[0.5px]">
            <Link to="/contact" onClick={onClose} className="hover:text-white transition-colors hover:underline underline-offset-4">
              Contact Us
            </Link>
            <span className="text-white/20">·</span>
            <Link to="/contact" onClick={onClose} className="hover:text-white transition-colors hover:underline underline-offset-4">
              Find a Dealer
            </Link>
          </div>

          <div className="mt-8 micro-text text-white/40">
            <p>DAF Trucks N.V.</p>
            <p>Hogehuysplein 1 · 5461 AS Veghel · The Netherlands</p>
            <p className="mt-1">T +31 413 49 91 11</p>
          </div>

          <div className="mt-6 flex flex-wrap gap-4 micro-text text-white/40">
            <span className="hover:text-white transition-colors cursor-pointer">Privacy</span>
            <span className="text-white/20">·</span>
            <span className="hover:text-white transition-colors cursor-pointer">Legal</span>
            <span className="text-white/20">·</span>
            <span className="hover:text-white transition-colors cursor-pointer">Change cookie settings</span>
          </div>
        </div>
      </div>
    </div>
  );
}
