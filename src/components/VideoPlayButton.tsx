import { PlayIcon } from './ArrowIcon';

export function VideoPlayButton({ onClick }: { onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className="absolute inset-0 flex items-center justify-center z-10 group"
    >
      <div className="w-[72px] h-[72px] rounded-full bg-white/20 backdrop-blur-[8px] border-2 border-white/40 flex items-center justify-center transition-all duration-200 group-hover:scale-110 group-hover:bg-white/30 group-hover:border-white/60">
        <PlayIcon className="text-white ml-1" size={24} />
      </div>
    </button>
  );
}
