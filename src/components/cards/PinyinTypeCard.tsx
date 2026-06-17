import { useState } from 'react';
import type { PinyinTypeCard as PinyinTypeCardData } from '../../data/types';
import { getVocabById } from '../../data';
import { PinyinDisplay } from '../shared/PinyinDisplay';
import { FeedbackState, type FeedbackStatus } from '../shared/FeedbackState';
import { ContinueButton } from '../shared/ContinueButton';
import { usePersona } from '../../state/PersonaContext';
import type { CardComponentProps } from './CardProps';

function stripDiacritics(s: string): string {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '');
}

function normalizePinyin(s: string): string {
  return stripDiacritics(s.trim().toLowerCase().replace(/\s+/g, ''));
}

export function PinyinTypeCard({
  card,
  lesson,
  onComplete,
}: CardComponentProps<PinyinTypeCardData>) {
  const vocab = getVocabById(lesson, card.vocabId);
  const { settings } = usePersona();
  const [input, setInput] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!vocab) return null;

  const expectedNorm = normalizePinyin(vocab.pinyin.map((s) => s.display).join(''));
  const inputNorm = normalizePinyin(input);
  const isCorrect = submitted && inputNorm === expectedNorm;
  const status: FeedbackStatus = submitted ? (isCorrect ? 'correct' : 'incorrect') : 'idle';

  const handleSubmit = () => {
    if (!input.trim() || submitted) return;
    setSubmitted(true);
  };

  return (
    <div className="flex flex-col items-center gap-6">
      {!settings.simplifiedInstructions && (
        <p className="font-display text-lg font-semibold text-tm-ink-soft">
          Type the pinyin for this character
        </p>
      )}
      <PinyinDisplay
        hanzi={vocab.hanzi}
        pinyin={[]}
        meaning={vocab.meaning}
        showMeaning
        size={settings.fontSizeScale}
        card
      />
      <div className="flex w-full max-w-xs flex-col gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
          disabled={submitted}
          placeholder="e.g. nǐ hǎo or ni hao"
          aria-label="Type the pinyin"
          className="rounded-tm-md border-2 border-tm-line bg-tm-card px-4 py-3 font-body text-lg text-tm-ink placeholder:text-tm-ink-soft focus-visible:outline focus-visible:outline-4 focus-visible:outline-tm-blue disabled:opacity-70"
        />
        {!submitted && (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!input.trim()}
            className="min-h-12 rounded-tm-md border-2 border-tm-teal bg-tm-teal px-6 py-3 font-display font-bold text-white shadow-tm-teal transition-[transform,box-shadow] duration-75 focus-visible:outline focus-visible:outline-4 focus-visible:outline-tm-blue active:translate-y-1 active:shadow-none disabled:cursor-not-allowed disabled:opacity-50"
          >
            Check
          </button>
        )}
      </div>
      {submitted && !isCorrect && (
        <p className="font-display text-sm text-tm-ink-soft">
          Correct: <span className="font-bold text-tm-ink">{vocab.pinyin.map((s) => s.display).join(' ')}</span>
        </p>
      )}
      <FeedbackState status={status} />
      {submitted && <ContinueButton onClick={() => onComplete(isCorrect ? 'correct' : 'incorrect')} />}
    </div>
  );
}
