import { PlayIcon } from './icons';

export type AudioButtonSize = 'md' | 'lg';

interface AudioButtonProps {
  onClick: () => void;
  'aria-label': string;
  size?: AudioButtonSize;
}

const SIZE_CLASS: Record<AudioButtonSize, string> = {
  md: 'h-12 w-12',
  lg: 'h-[60px] w-[60px]',
};

const ICON_SIZE: Record<AudioButtonSize, string> = {
  md: 'h-5 w-5',
  lg: 'h-6 w-6',
};

/** Circular "play audio" button - chunky blue, per the word-card audio control. */
export function AudioButton({ onClick, 'aria-label': ariaLabel, size = 'lg' }: AudioButtonProps) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      onClick={onClick}
      className={`relative flex items-center justify-center rounded-full bg-tm-blue text-white shadow-tm-blue transition-[transform,box-shadow] duration-75 motion-reduce:transition-none hover:brightness-105 active:translate-y-[5px] active:shadow-none focus-visible:outline focus-visible:outline-4 focus-visible:outline-tm-blue ${SIZE_CLASS[size]}`}
    >
      <PlayIcon className={ICON_SIZE[size]} />
    </button>
  );
}
