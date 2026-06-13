import type { ImageRef } from '../../data/types';
import { ImageIcon } from './icons';

interface ImagePlaceholderProps {
  image: ImageRef;
  size?: 'sm' | 'md';
  className?: string;
}

const SIZE_CLASS: Record<'sm' | 'md', string> = {
  sm: 'h-16 w-16',
  md: 'h-24 w-24',
};

/**
 * Placeholder for a future real image asset. Shows a generic image icon
 * plus the asset's alt text, which doubles as the accessible label and
 * a content hint while the real artwork isn't wired up yet.
 */
export function ImagePlaceholder({ image, size = 'md', className = '' }: ImagePlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={image.alt}
      className={`flex flex-col items-center justify-center gap-1 rounded-tm-md border-2 border-tm-line bg-tm-bg p-2 text-tm-ink-soft ${SIZE_CLASS[size]} ${className}`}
    >
      <ImageIcon className="h-1/2 w-1/2" />
      <span className="px-1 text-center text-xs leading-tight text-tm-ink-soft">{image.alt}</span>
    </div>
  );
}
