import { useState } from 'react';
import type { TrueFalseCard as TrueFalseCardData } from '../../data/types';
import { PinyinDisplay } from '../shared/PinyinDisplay';
import { FeedbackState, type FeedbackStatus } from '../shared/FeedbackState';
import { ContinueButton } from '../shared/ContinueButton';
import { CheckIcon, XIcon } from '../shared/icons';
import { usePersona } from '../../state/PersonaContext';
import type { CardComponentProps } from './CardProps';

export function TrueFalseCard({ card, onComplete }: CardComponentProps<TrueFalseCardData>) {
  const [answer, setAnswer] = useState<boolean | null>(null);
  const { settings } = usePersona();

  const status: FeedbackStatus =
    answer === null ? 'idle' : answer === card.isTrue ? 'correct' : 'incorrect';

  const handleAnswer = (value: boolean) => {
    if (answer !== null) return;
    setAnswer(value);
  };

  return (
    <div className="flex flex-col items-center gap-6">
      {!settings.simplifiedInstructions && (
        <p className="font-display text-lg font-semibold text-tm-ink-soft">True or False?</p>
      )}
      <PinyinDisplay
        hanzi={card.statement.hanzi}
        pinyin={card.statement.pinyin}
        meaning={card.statement.meaningShown}
        size={settings.fontSizeScale}
        card
      />
      <div className="flex gap-4">
        <button
          type="button"
          onClick={() => handleAnswer(true)}
          disabled={answer !== null}
          aria-pressed={answer === true}
          className={`flex min-h-14 min-w-32 items-center justify-center gap-2 rounded-tm-md bg-tm-green px-6 py-3 font-display text-xl font-bold text-white shadow-tm-green transition-[transform,box-shadow] duration-75 motion-reduce:transition-none focus-visible:outline focus-visible:outline-4 focus-visible:outline-tm-blue disabled:cursor-not-allowed active:translate-y-1.5 active:shadow-none ${
            answer === true ? 'translate-y-1.5 shadow-none ring-4 ring-tm-ink/20' : answer !== null ? 'opacity-50' : ''
          }`}
        >
          <CheckIcon className="h-6 w-6" />
          True
        </button>
        <button
          type="button"
          onClick={() => handleAnswer(false)}
          disabled={answer !== null}
          aria-pressed={answer === false}
          className={`flex min-h-14 min-w-32 items-center justify-center gap-2 rounded-tm-md bg-tm-red px-6 py-3 font-display text-xl font-bold text-white shadow-tm-red transition-[transform,box-shadow] duration-75 motion-reduce:transition-none focus-visible:outline focus-visible:outline-4 focus-visible:outline-tm-blue disabled:cursor-not-allowed active:translate-y-1.5 active:shadow-none ${
            answer === false ? 'translate-y-1.5 shadow-none ring-4 ring-tm-ink/20' : answer !== null ? 'opacity-50' : ''
          }`}
        >
          <XIcon className="h-6 w-6" />
          False
        </button>
      </div>
      <FeedbackState status={status} />
      {answer !== null && (
        <ContinueButton onClick={() => onComplete(status === 'correct' ? 'correct' : 'incorrect')} />
      )}
    </div>
  );
}
