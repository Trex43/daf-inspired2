import { useTextReveal } from '@/hooks/useTextReveal';

interface TextRevealProps {
  children: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';
}

export function TextReveal({ children, className = '', as: Tag = 'h2' }: TextRevealProps) {
  const ref = useTextReveal<HTMLDivElement>();

  const lines = children.split('\n').filter(Boolean);

  return (
    <Tag ref={ref as React.Ref<any>} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden">
          <span className="reveal-line block">{line}</span>
        </span>
      ))}
    </Tag>
  );
}
