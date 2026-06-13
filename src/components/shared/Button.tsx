import type { ButtonHTMLAttributes } from 'react';

export type ButtonColor = 'red' | 'green' | 'gold' | 'teal' | 'purple' | 'ghost';
export type ButtonSize = 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  color?: ButtonColor;
  size?: ButtonSize;
}

const COLOR_CLASS: Record<ButtonColor, string> = {
  red: 'bg-tm-red text-white shadow-tm-red',
  green: 'bg-tm-green text-white shadow-tm-green',
  gold: 'bg-tm-gold text-amber-950 shadow-tm-gold',
  teal: 'bg-tm-teal text-white shadow-tm-teal',
  purple: 'bg-tm-purple text-white shadow-tm-purple',
  ghost: 'bg-white text-tm-red border-2 border-tm-line shadow-tm-line',
};

const SIZE_CLASS: Record<ButtonSize, string> = {
  md: 'text-lg px-7 py-4',
  lg: 'w-full justify-center text-xl px-10 py-5',
};

/**
 * Chunky "press down" button: a hard bottom shadow that collapses to 0
 * (with the button translating down by the same amount) on press, so it
 * feels like a physical key.
 */
export function Button({ color = 'red', size = 'md', className = '', ...props }: ButtonProps) {
  return (
    <button
      type="button"
      className={`inline-flex select-none items-center justify-center gap-2 rounded-tm-md font-display font-bold transition-[transform,box-shadow] duration-75 motion-reduce:transition-none focus-visible:outline focus-visible:outline-4 focus-visible:outline-tm-blue disabled:cursor-not-allowed disabled:opacity-50 active:translate-y-1.5 active:shadow-none ${COLOR_CLASS[color]} ${SIZE_CLASS[size]} ${className}`}
      {...props}
    />
  );
}
