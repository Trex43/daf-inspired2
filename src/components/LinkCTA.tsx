import { ArrowIcon } from './ArrowIcon';
import { Link } from 'react-router-dom';

interface LinkCTAProps {
  children: React.ReactNode;
  to?: string;
  dark?: boolean;
  onClick?: () => void;
  className?: string;
}

export function LinkCTA({ children, to, dark = false, onClick, className = '' }: LinkCTAProps) {
  const textColor = dark ? 'text-black' : 'text-white';
  const underlineColor = dark ? 'bg-black/30 group-hover:bg-daf-red' : 'bg-white/30 group-hover:bg-daf-red';

  const inner = (
    <>
      <span className="cta-text">{children}</span>
      <ArrowIcon className="transition-transform duration-200 group-hover:translate-x-1" />
      <span className={`absolute bottom-0 left-0 h-px w-full ${underlineColor} transition-colors duration-200`} />
    </>
  );

  const classes = `group relative inline-flex items-center gap-2 ${textColor} transition-all duration-200 ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes}>
        {inner}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      {inner}
    </button>
  );
}
