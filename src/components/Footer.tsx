import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const footerColumns = [
  {
    title: 'Trucks',
    links: [
      { label: 'DAF XG+', to: '/products/xg-plus' },
      { label: 'DAF XG', to: '/products/xg' },
      { label: 'DAF XF', to: '/products/xf' },
      { label: 'DAF XD', to: '/products/xd' },
      { label: 'DAF XB', to: '/products/xb' },
      { label: 'DAF LF', to: '/products/lf' },
      { label: 'Used Trucks', to: '/products' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'DAF Multi', to: '/services' },
      { label: 'DAF Connect', to: '/services' },
      { label: 'DAF Financial Services', to: '/services' },
      { label: 'DAF Shop', to: '/services' },
      { label: 'DAF Used Trucks', to: '/services' },
    ],
  },
  {
    title: 'About DAF',
    links: [
      { label: 'About DAF', to: '/about' },
      { label: 'History', to: '/about' },
      { label: 'Innovations', to: '/about' },
      { label: 'DAF in your country', to: '/about' },
    ],
  },
  {
    title: 'News & Careers',
    links: [
      { label: 'News & Stories', to: '/news' },
      { label: 'Press releases', to: '/news' },
      { label: 'Perspectives', to: '/news' },
      { label: 'Careers', to: '/about' },
    ],
  },
];

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;

    const columns = el.querySelectorAll('.footer-column');
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
    });

    tl.fromTo(
      columns,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power3.out' }
    );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <footer ref={footerRef} className="bg-daf-dark min-h-[660px] pt-20 pb-10">
      <div className="max-w-daf mx-auto content-padding">
        <div className="mb-12">
          <Link to="/" className="text-white text-[2rem] font-bold tracking-[2px]">DAF</Link>
          <div className="mt-4 h-px bg-white/10 w-full" />
          <p className="micro-text text-white/40 mt-4">&copy; 2026 DAF. All rights reserved.</p>
        </div>

        <div className="mb-8">
          <span className="tag-label text-white/50">A PACCAR COMPANY</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {footerColumns.map((col) => (
            <div key={col.title} className="footer-column">
              <h4 className="tag-label text-white mb-4">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="body-text text-white/60 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-white/10">
          <p className="micro-text text-white/40">
            &copy; 2026 DAF. All rights reserved.
          </p>
          <p className="micro-text text-white/40 mt-1">
            DAF Trucks N.V. &middot; Hogehuysplein 1 &middot; 5461 AS Veghel &middot; The Netherlands &middot; T +31 413 49 91 11
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-white/40 cta-text uppercase">
            <Link to="/contact" className="hover:text-white transition-colors">Contact us</Link>
            <span>&middot;</span>
            <Link to="/contact" className="hover:text-white transition-colors">Find a dealer</Link>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <span className="micro-text text-white/40">Follow DAF Trucks:</span>
            {['FB', 'LI', 'YT', 'IG', 'X'].map((social) => (
              <span
                key={social}
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/60 text-[0.7rem] font-medium hover:border-white/40 hover:text-white transition-all duration-200 cursor-pointer"
              >
                {social}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-4 micro-text text-white/30">
            <span className="hover:text-white transition-colors cursor-pointer">Privacy</span>
            <span>&middot;</span>
            <span className="hover:text-white transition-colors cursor-pointer">Legal</span>
            <span>&middot;</span>
            <span className="hover:text-white transition-colors cursor-pointer">Change cookie settings</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
