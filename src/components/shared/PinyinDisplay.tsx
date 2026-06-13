import type { PinyinSyllable } from '../../data/types';
import { TONE_TEXT_CLASS, TONE_LABEL } from '../../constants/toneColors';

export type PinyinDisplaySize = 'sm' | 'md' | 'lg';

interface PinyinDisplayProps {
  hanzi: string;
  pinyin: PinyinSyllable[];
  meaning: string;
  size?: PinyinDisplaySize;
  showMeaning?: boolean;
  /** Wrap the display in a "word card" - a bordered, rounded card. */
  card?: boolean;
  className?: string;
}

const HANZI_SIZE: Record<PinyinDisplaySize, string> = {
  sm: 'text-4xl',
  md: 'text-5xl sm:text-6xl',
  lg: 'text-6xl sm:text-7xl',
};

const PINYIN_SIZE: Record<PinyinDisplaySize, string> = {
  sm: 'text-base',
  md: 'text-xl',
  lg: 'text-2xl',
};

const MEANING_SIZE: Record<PinyinDisplaySize, string> = {
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-lg',
};

/**
 * Renders hanzi characters together with tone-colored pinyin and the
 * English meaning. Tone color is always paired with the tone-marked
 * diacritic and an accessible label - color is never the sole indicator.
 */
export function PinyinDisplay({
  hanzi,
  pinyin,
  meaning,
  size = 'md',
  showMeaning = true,
  card = false,
  className = '',
}: PinyinDisplayProps) {
  return (
    <div
      className={`flex flex-col items-center gap-2 ${card ? 'rounded-tm-lg border-2 border-tm-line bg-tm-card p-6 sm:p-8' : ''} ${className}`}
    >
      <div className={`font-cn font-black text-tm-ink ${HANZI_SIZE[size]}`}>{hanzi}</div>
      <div className={`flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-body font-extrabold ${PINYIN_SIZE[size]}`}>
        {pinyin.map((syllable, i) => (
          <span
            key={i}
            className={TONE_TEXT_CLASS[syllable.tone]}
            aria-label={`${syllable.display}, ${TONE_LABEL[syllable.tone]}`}
            title={TONE_LABEL[syllable.tone]}
          >
            {syllable.display}
          </span>
        ))}
      </div>
      {showMeaning && (
        <div className={`font-display font-semibold text-tm-ink-soft ${MEANING_SIZE[size]}`}>{meaning}</div>
      )}
    </div>
  );
}
