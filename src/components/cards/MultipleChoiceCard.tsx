import { useState } from 'react';
import type {
  MultipleChoiceImageCard as MultipleChoiceImageCardData,
  MultipleChoiceMeaningCard as MultipleChoiceMeaningCardData,
} from '../../data/types';
import { getVocabById } from '../../data';
import { PinyinDisplay } from '../shared/PinyinDisplay';
import { ImagePlaceholder } from '../shared/ImagePlaceholder';
import { FeedbackState, type FeedbackStatus } from '../shared/FeedbackState';
import { ContinueButton } from '../shared/ContinueButton';
import { AudioButton } from '../shared/AudioButton';
import { usePlayAudio } from '../../stubs/audio';
import { usePersona } from '../../state/PersonaContext';
import type { CardComponentProps } from './CardProps';

type MultipleChoiceCardData = MultipleChoiceMeaningCardData | MultipleChoiceImageCardData;

export function MultipleChoiceCard({
  card,
  lesson,
  onComplete,
}: CardComponentProps<MultipleChoiceCardData>) {
  const [selected, setSelected] = useState<string | null>(null);
  const vocab = getVocabById(lesson, card.vocabId);
  const { settings } = usePersona();
  const playAudio = usePlayAudio();

  if (!vocab) return null;

  const choiceIds =
    card.type === 'multiple-choice-meaning' ? card.choiceVocabIds : card.choiceImageVocabIds;
  const choices = choiceIds
    .map((id) => getVocabById(lesson, id))
    .filter((v) => v !== undefined);

  const status: FeedbackStatus =
    selected === null ? 'idle' : selected === card.correctVocabId ? 'correct' : 'incorrect';

  const handleSelect = (vocabId: string) => {
    if (selected !== null) return;
    setSelected(vocabId);
  };

  return (
    <div className="flex flex-col items-center gap-6">
      {!settings.simplifiedInstructions && (
        <p className="font-display text-lg font-semibold text-tm-ink-soft">
          {card.type === 'multiple-choice-meaning' ? 'What does this mean?' : 'Which picture matches?'}
        </p>
      )}

      {card.type === 'multiple-choice-meaning' ? (
        <PinyinDisplay hanzi={vocab.hanzi} pinyin={vocab.pinyin} meaning="" showMeaning={false} size={settings.fontSizeScale} card />
      ) : (
        <div className="flex flex-col items-center gap-3">
          <PinyinDisplay hanzi={vocab.hanzi} pinyin={vocab.pinyin} meaning="" showMeaning={false} size={settings.fontSizeScale} card />
          <AudioButton
            aria-label={`Play audio for ${vocab.meaning}`}
            onClick={() => vocab.audio && playAudio(vocab.audio)}
            size="md"
          />
        </div>
      )}

      <div className="flex flex-wrap justify-center gap-4">
        {choices.map((choice, index) => {
          const isSelected = selected === choice.id;
          const isCorrectChoice = choice.id === card.correctVocabId;
          const showAsCorrect = selected !== null && isCorrectChoice;
          const showAsIncorrect = isSelected && !isCorrectChoice;
          const revealed = selected !== null;

          const stateClass = showAsCorrect
            ? 'translate-y-1 border-tm-green bg-tm-green text-white shadow-none'
            : showAsIncorrect
              ? 'translate-y-1 border-tm-red bg-tm-red text-white shadow-none'
              : revealed
                ? 'opacity-50'
                : '';

          const badgeClass = showAsCorrect || showAsIncorrect
            ? 'border-white/40 bg-white/15 text-white'
            : 'border-tm-line bg-tm-bg text-tm-ink-soft';

          return (
            <button
              key={choice.id}
              type="button"
              onClick={() => handleSelect(choice.id)}
              disabled={selected !== null}
              aria-pressed={isSelected}
              className={`flex min-h-14 min-w-24 items-center gap-3 rounded-tm-md border-2 border-tm-line bg-tm-card p-4 text-lg font-semibold text-tm-ink shadow-tm-line transition-[transform,box-shadow] duration-75 motion-reduce:transition-none focus-visible:outline focus-visible:outline-4 focus-visible:outline-tm-blue disabled:cursor-not-allowed active:translate-y-1 active:shadow-none ${stateClass}`}
            >
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-tm-sm border-2 font-display text-sm font-bold ${badgeClass}`}>
                {String.fromCharCode(65 + index)}
              </span>
              {card.type === 'multiple-choice-meaning' ? (
                <span className="font-display">{choice.meaning}</span>
              ) : (
                choice.image && <ImagePlaceholder image={choice.image} size="sm" />
              )}
            </button>
          );
        })}
      </div>

      <FeedbackState status={status} />
      {selected !== null && (
        <ContinueButton onClick={() => onComplete(status === 'correct' ? 'correct' : 'incorrect')} />
      )}
    </div>
  );
}
