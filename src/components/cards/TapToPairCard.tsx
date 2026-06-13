import { useEffect, useRef, useState } from 'react';
import type { TapToPairCard as TapToPairCardData } from '../../data/types';
import { getVocabById } from '../../data';
import { PinyinDisplay } from '../shared/PinyinDisplay';
import { ImagePlaceholder } from '../shared/ImagePlaceholder';
import { FeedbackState } from '../shared/FeedbackState';
import { ContinueButton } from '../shared/ContinueButton';
import { usePersona } from '../../state/PersonaContext';
import type { CardComponentProps } from './CardProps';

const MISMATCH_FLASH_MS = 600;

/** Fisher-Yates shuffle of pair indices, computed once per card mount. */
function shuffledIndices(length: number): number[] {
  const indices = Array.from({ length }, (_, i) => i);
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  return indices;
}

export function TapToPairCard({ card, lesson, onComplete }: CardComponentProps<TapToPairCardData>) {
  const [rightOrder] = useState(() => shuffledIndices(card.pairs.length));
  const [selectedLeft, setSelectedLeft] = useState<number | null>(null);
  const [matched, setMatched] = useState<Set<number>>(new Set());
  const [mismatchRight, setMismatchRight] = useState<number | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { settings } = usePersona();

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const allMatched = matched.size === card.pairs.length;

  const handleLeftClick = (pairIndex: number) => {
    if (matched.has(pairIndex)) return;
    setSelectedLeft((prev) => (prev === pairIndex ? null : pairIndex));
  };

  const handleRightClick = (pairIndex: number) => {
    if (matched.has(pairIndex) || selectedLeft === null) return;

    if (selectedLeft === pairIndex) {
      setMatched((prev) => new Set(prev).add(pairIndex));
      setSelectedLeft(null);
    } else {
      setMismatchRight(pairIndex);
      timeoutRef.current = setTimeout(() => setMismatchRight(null), MISMATCH_FLASH_MS);
      setSelectedLeft(null);
    }
  };

  return (
    <div className="flex flex-col items-center gap-6">
      {!settings.simplifiedInstructions && (
        <p className="font-display text-lg font-semibold text-tm-ink-soft">Tap to match the pairs</p>
      )}
      <div className="grid grid-cols-2 gap-x-8 gap-y-4">
        <div className="flex flex-col gap-3">
          {card.pairs.map((pair, pairIndex) => {
            const vocab = getVocabById(lesson, pair.leftVocabId);
            if (!vocab) return null;
            const isMatched = matched.has(pairIndex);
            const isSelected = selectedLeft === pairIndex;

            return (
              <button
                key={pairIndex}
                type="button"
                onClick={() => handleLeftClick(pairIndex)}
                disabled={isMatched}
                aria-pressed={isSelected}
                className={`flex min-h-14 items-center justify-center rounded-tm-md border-2 border-tm-line bg-tm-card p-3 shadow-tm-line transition-[transform,box-shadow] duration-75 motion-reduce:transition-none focus-visible:outline focus-visible:outline-4 focus-visible:outline-tm-blue disabled:cursor-not-allowed active:translate-y-1 active:shadow-none ${
                  isMatched
                    ? 'translate-y-1 border-tm-green bg-tm-green text-white shadow-none opacity-70'
                    : isSelected
                      ? 'translate-y-1 border-tm-blue bg-tm-pink shadow-none'
                      : ''
                }`}
              >
                <PinyinDisplay
                  hanzi={vocab.hanzi}
                  pinyin={vocab.pinyin}
                  meaning=""
                  showMeaning={false}
                  size="sm"
                />
              </button>
            );
          })}
        </div>
        <div className="flex flex-col gap-3">
          {rightOrder.map((pairIndex) => {
            const pair = card.pairs[pairIndex];
            const vocab = getVocabById(lesson, pair.rightVocabId);
            if (!vocab) return null;
            const isMatched = matched.has(pairIndex);
            const isMismatch = mismatchRight === pairIndex;

            return (
              <button
                key={pairIndex}
                type="button"
                onClick={() => handleRightClick(pairIndex)}
                disabled={isMatched}
                className={`flex min-h-14 items-center justify-center rounded-tm-md border-2 border-tm-line bg-tm-card p-3 font-display text-tm-ink shadow-tm-line transition-[transform,box-shadow] duration-75 motion-reduce:transition-none focus-visible:outline focus-visible:outline-4 focus-visible:outline-tm-blue disabled:cursor-not-allowed active:translate-y-1 active:shadow-none ${
                  isMatched
                    ? 'translate-y-1 border-tm-green bg-tm-green text-white shadow-none opacity-70'
                    : isMismatch
                      ? 'translate-y-1 border-tm-red bg-tm-red text-white shadow-none'
                      : ''
                }`}
              >
                {card.pairMode === 'hanzi-image' && vocab.image ? (
                  <ImagePlaceholder image={vocab.image} size="sm" />
                ) : (
                  <span className="text-lg font-semibold">{vocab.meaning}</span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <FeedbackState status={allMatched ? 'correct' : 'idle'} message="All matched!" />
      {allMatched && <ContinueButton onClick={() => onComplete('correct')} />}
    </div>
  );
}
