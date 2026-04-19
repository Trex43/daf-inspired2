import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        setVisible(false);
        onComplete();
      },
    });

    tl.fromTo(
      logoRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.3 }
    )
      .to({}, { duration: 0.9 })
      .to(logoRef.current, { opacity: 0, duration: 0.3 })
      .to(
        overlayRef.current,
        {
          yPercent: -100,
          duration: 0.6,
          ease: 'power2.inOut',
        },
        '+=0.1'
      );

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-preloader bg-daf-dark flex items-center justify-center"
    >
      <div ref={logoRef} className="opacity-0">
        <span className="text-white text-[4rem] font-bold tracking-[4px]">DAF</span>
      </div>
    </div>
  );
}
