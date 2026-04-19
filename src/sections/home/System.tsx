import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TextReveal } from '@/components/TextReveal';
import { LinkCTA } from '@/components/LinkCTA';

gsap.registerPlugin(ScrollTrigger);

const pillars = [
  {
    title: 'Trucks',
    description: 'Built for performance. Engineered for efficiency.',
    cta: 'Explore range',
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" className="text-white">
        <rect x="4" y="20" width="40" height="16" rx="2" stroke="currentColor" strokeWidth="2" />
        <rect x="8" y="12" width="20" height="8" rx="2" stroke="currentColor" strokeWidth="2" />
        <circle cx="14" cy="40" r="4" stroke="currentColor" strokeWidth="2" />
        <circle cx="34" cy="40" r="4" stroke="currentColor" strokeWidth="2" />
        <path d="M12 20V16M36 20V16" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
  {
    title: 'Services',
    description: 'Keeping you on the road with comprehensive support.',
    cta: 'Our services',
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" className="text-white">
        <circle cx="24" cy="18" r="10" stroke="currentColor" strokeWidth="2" />
        <path d="M24 28V42" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M18 36H30" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="24" cy="18" r="4" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
  {
    title: 'Connectivity',
    description: 'Smart technology that connects your fleet to the future.',
    cta: 'DAF Connect',
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" className="text-white">
        <circle cx="12" cy="24" r="6" stroke="currentColor" strokeWidth="2" />
        <circle cx="36" cy="12" r="6" stroke="currentColor" strokeWidth="2" />
        <circle cx="36" cy="36" r="6" stroke="currentColor" strokeWidth="2" />
        <path d="M17 21L30 15M17 27L30 33" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
];

interface Pill {
  x: number;
  y: number;
  width: number;
  height: number;
  progress: number;
  speed: number;
  pathIndex: number;
  label: string;
  highlighted: boolean;
  opacity: number;
}

interface Path {
  points: { x: number; y: number }[];
}

function createPaths(canvasWidth: number, canvasHeight: number): Path[] {
  const paths: Path[] = [];
  const numPaths = 10;
  for (let i = 0; i < numPaths; i++) {
    const yBase = (canvasHeight / (numPaths + 1)) * (i + 1);
    const amplitude = canvasHeight * 0.08;
    const frequency = 2 + Math.random() * 2;
    const points: { x: number; y: number }[] = [];
    const numPoints = 8;
    for (let j = 0; j < numPoints; j++) {
      const x = (canvasWidth / (numPoints - 1)) * j;
      const y = yBase + Math.sin((j / numPoints) * Math.PI * frequency + i) * amplitude;
      points.push({ x, y });
    }
    paths.push({ points });
  }
  return paths;
}

function getPointOnPath(path: Path, t: number): { x: number; y: number } {
  const points = path.points;
  const totalSegments = points.length - 1;
  const scaledT = t * totalSegments;
  const segmentIndex = Math.floor(scaledT);
  const segmentT = scaledT - segmentIndex;

  const i0 = Math.max(0, segmentIndex - 1);
  const i1 = segmentIndex;
  const i2 = Math.min(points.length - 1, segmentIndex + 1);
  const i3 = Math.min(points.length - 1, segmentIndex + 2);

  const p0 = points[i0];
  const p1 = points[i1];
  const p2 = points[i2];
  const p3 = points[i3];

  const tt = segmentT;
  const tt2 = tt * tt;
  const tt3 = tt2 * tt;

  const x =
    0.5 * ((2 * p1.x) +
      (-p0.x + p2.x) * tt +
      (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * tt2 +
      (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * tt3);

  const y =
    0.5 * ((2 * p1.y) +
      (-p0.y + p2.y) * tt +
      (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * tt2 +
      (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * tt3);

  return { x, y };
}

export function System() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pillsRef = useRef<Pill[]>([]);
  const pathsRef = useRef<Path[]>([]);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const rafRef = useRef<number>(0);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = parent.clientWidth * dpr;
      canvas.height = parent.clientHeight * dpr;
      ctx.scale(dpr, dpr);
      canvas.style.width = parent.clientWidth + 'px';
      canvas.style.height = parent.clientHeight + 'px';
      pathsRef.current = createPaths(parent.clientWidth, parent.clientHeight);
    };

    resizeCanvas();

    const labels = ['FUEL EFFICIENCY', 'CONNECTIVITY', 'UPTIME', 'SUSTAINABILITY', 'DRIVER COMFORT', 'TOTAL COST'];
    const pills: Pill[] = [];
    pathsRef.current.forEach((_path, pathIndex) => {
      const numPills = 3 + Math.floor(Math.random() * 3);
      for (let j = 0; j < numPills; j++) {
        const hasLabel = Math.random() > 0.5 && labels.length > 0;
        pills.push({
          x: 0,
          y: 0,
          width: hasLabel ? 140 + Math.random() * 80 : 60 + Math.random() * 60,
          height: 32 + Math.random() * 16,
          progress: j / numPills,
          speed: 0.0002 + Math.random() * 0.0003,
          pathIndex,
          label: hasLabel ? labels[Math.floor(Math.random() * labels.length)] : '',
          highlighted: hasLabel,
          opacity: 0.6 + Math.random() * 0.4,
        });
      }
    });
    pillsRef.current = pills;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', resizeCanvas);

    const animate = () => {
      const parent = canvas.parentElement;
      if (!parent || !ctx) return;
      const w = parent.clientWidth;
      const h = parent.clientHeight;

      ctx.clearRect(0, 0, w, h);

      const paths = pathsRef.current;
      if (paths.length === 0) return;

      pills.forEach((pill) => {
        pill.progress += pill.speed;
        if (pill.progress > 1) pill.progress -= 1;

        const pos = getPointOnPath(paths[pill.pathIndex], pill.progress);

        const dx = mouseRef.current.x - pos.x;
        const dy = mouseRef.current.y - pos.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          pill.progress += 0.002;
        }

        pill.x = pos.x - pill.width / 2;
        pill.y = pos.y - pill.height / 2;

        const radius = pill.height / 2;
        ctx.beginPath();
        ctx.roundRect(pill.x, pill.y, pill.width, pill.height, radius);
        ctx.fillStyle = pill.highlighted ? 'rgba(42,42,42,0.9)' : 'rgba(26,26,26,0.8)';
        ctx.fill();

        if (pill.highlighted) {
          ctx.shadowColor = 'rgba(227,6,19,0.15)';
          ctx.shadowBlur = 30;
          ctx.stroke();
          ctx.shadowBlur = 0;
        }

        if (pill.label) {
          ctx.fillStyle = `rgba(255,255,255,${pill.opacity})`;
          ctx.font = '500 10px Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(pill.label, pos.x, pos.y);
        }
      });

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    });

    tl.fromTo(eyebrowRef.current, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.6 })
      .fromTo(subtitleRef.current, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.4')
      .fromTo(
        canvasRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1 },
        '-=0.3'
      );

    if (pillarsRef.current) {
      const cards = pillarsRef.current.querySelectorAll('.pillar-card');
      gsap.fromTo(
        cards,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: pillarsRef.current,
            start: 'top 80%',
          },
        }
      );
    }

    return () => { tl.kill(); };
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-daf-dark py-20 md:py-[120px] content-padding">
      <div className="max-w-daf mx-auto">
        <div ref={eyebrowRef} className="opacity-0">
          <span className="tag-label text-white/50">INTRODUCING</span>
        </div>

        <TextReveal className="heading-2 text-white mt-3">
          DAF System
        </TextReveal>

        <p ref={subtitleRef} className="body-large text-white/60 max-w-[600px] mt-4 opacity-0">
          Trucks, services and connectivity integrated into one intelligent ecosystem. Every element designed to work in perfect harmony.
        </p>

        <div className="mt-[60px] relative w-full h-[40vh] md:h-[60vh] min-h-[400px] md:min-h-[500px]">
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full"
          />
        </div>

        <div ref={pillarsRef} className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="pillar-card bg-daf-dark p-8 md:p-10 group hover:bg-daf-mid transition-colors duration-300"
            >
              <div className="mb-6">{pillar.icon}</div>
              <h4 className="heading-4 text-white mb-3">{pillar.title}</h4>
              <p className="body-text text-white/60 mb-6">{pillar.description}</p>
              <LinkCTA to={pillar.title === 'Services' ? '/services' : pillar.title === 'Connectivity' ? '/services' : '/products'}>
                {pillar.cta}
              </LinkCTA>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
