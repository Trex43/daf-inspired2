import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface StatCounterProps {
  target: number;
  suffix?: string;
  prefix?: string;
  label: string;
  className?: string;
}

export function StatCounter({ target, suffix = '', prefix = '', label, className = '' }: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [displayValue, setDisplayValue] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      onEnter: () => {
        if (hasAnimated.current) return;
        hasAnimated.current = true;
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 2,
          ease: 'power2.out',
          onUpdate: () => {
            setDisplayValue(Math.round(obj.val));
          },
        });
      },
    });

    return () => {
      st.kill();
    };
  }, [target]);

  const formattedValue = displayValue.toLocaleString();

  return (
    <div ref={ref} className={className}>
      <div className="text-[2.8rem] md:text-[4.2rem] font-normal text-white leading-tight">
        {prefix}{formattedValue}{suffix}
      </div>
      <div className="body-text text-white/60 mt-2">{label}</div>
    </div>
  );
}
