import { ArrowIcon } from './ArrowIcon';
import { Link } from 'react-router-dom';

interface PrimaryButtonProps {
  children: React.ReactNode;
  to?: string;
  onClick?: () => void;
  className?: string;
  fullWidth?: boolean;
}

export function PrimaryButton({ children, to, onClick, className = '', fullWidth = false }: PrimaryButtonProps) {
  const classes = `group inline-flex items-center gap-3 bg-daf-red hover:bg-daf-red-light text-white cta-text px-6 py-[14px] rounded-md transition-all duration-200 hover:scale-[1.03] ${fullWidth ? 'w-full justify-center' : ''} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes}>
        <span>{children}</span>
        <ArrowIcon className="transition-transform duration-200 group-hover:translate-x-1" />
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      <span>{children}</span>
      <ArrowIcon className="transition-transform duration-200 group-hover:translate-x-1" />
    </button>
  );
}

export function SecondaryButton({ children, to, onClick, className = '', dark = false }: PrimaryButtonProps & { dark?: boolean }) {
  const classes = `group inline-flex items-center gap-3 ${dark ? 'bg-black/10 border-black/20 text-black hover:bg-black/20' : 'bg-white/15 border-white/20 text-white hover:bg-white/25'} border backdrop-blur-[10px] cta-text px-6 py-[14px] rounded-md transition-all duration-200 ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes}>
        <span>{children}</span>
        <ArrowIcon className="transition-transform duration-200 group-hover:translate-x-1" />
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      <span>{children}</span>
      <ArrowIcon className="transition-transform duration-200 group-hover:translate-x-1" />
    </button>
  );
}
