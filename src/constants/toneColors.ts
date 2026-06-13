import type { ToneNumber } from '../data/types';

/**
 * Tailwind text color class per tone, backed by the @theme tokens
 * defined in src/index.css (--color-tone-1..4, --color-tone-neutral).
 */
export const TONE_TEXT_CLASS: Record<ToneNumber, string> = {
  1: 'text-tone-1',
  2: 'text-tone-2',
  3: 'text-tone-3',
  4: 'text-tone-4',
  5: 'text-tone-neutral',
};

/** Human-readable label per tone, for aria-labels and tooltips. */
export const TONE_LABEL: Record<ToneNumber, string> = {
  1: 'Tone 1 (flat)',
  2: 'Tone 2 (rising)',
  3: 'Tone 3 (dipping)',
  4: 'Tone 4 (falling)',
  5: 'Neutral tone',
};

/**
 * Raw hex values, kept in sync with the @theme tokens in src/index.css,
 * for contexts where a Tailwind class can't be used (e.g. inline SVG).
 * Convention: tone 1 = blue, tone 2 = green, tone 3 = orange, tone 4 = red,
 * neutral = gray - each darkened to >=4.5:1 contrast on white.
 */
export const TONE_HEX: Record<ToneNumber, string> = {
  1: '#1b6fb0',
  2: '#277a39',
  3: '#b45309',
  4: '#c0392b',
  5: '#7a6e69',
};
