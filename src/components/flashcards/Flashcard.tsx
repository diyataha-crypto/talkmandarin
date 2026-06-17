import { useState } from 'react';
import type { VocabItem } from '../../data/types';
import { PinyinDisplay } from '../shared/PinyinDisplay';
import { AudioButton } from '../shared/AudioButton';
import { Button } from '../shared/Button';
import { StarIcon } from '../shared/icons';
import { usePlayAudio } from '../../stubs/audio';
import { useVocabList } from '../../state/VocabListContext';
import { useLanguage } from '../../i18n/LanguageContext';
import type { SrsGrade } from '../../state/srs';

interface FlashcardProps {
  vocab: VocabItem;
  onGrade: (grade: SrsGrade) => void;
}

const GRADE_BUTTONS: { grade: SrsGrade; color: 'red' | 'gold' | 'teal' | 'green'; labelKey: 'again' | 'hard' | 'good' | 'easy' }[] = [
  { grade: 'again', color: 'red', labelKey: 'again' },
  { grade: 'hard', color: 'gold', labelKey: 'hard' },
  { grade: 'good', color: 'teal', labelKey: 'good' },
  { grade: 'easy', color: 'green', labelKey: 'easy' },
];

export function Flashcard({ vocab, onGrade }: FlashcardProps) {
  const [revealed, setRevealed] = useState(false);
  const playAudio = usePlayAudio();
  const { isBookmarked, toggleBookmark } = useVocabList();
  const { t } = useLanguage();
  const bookmarked = isBookmarked(vocab.id);

  const handleGrade = (grade: SrsGrade) => {
    setRevealed(false);
    onGrade(grade);
  };

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-5">
      <div className="relative flex w-full flex-col items-center gap-3 rounded-tm-lg border-2 border-tm-line bg-tm-card p-6 sm:p-8">
        <button
          type="button"
          onClick={() => toggleBookmark(vocab.id)}
          aria-pressed={bookmarked}
          aria-label={t('saveWord')}
          className={`absolute right-4 top-4 h-9 w-9 rounded-full transition-colors focus-visible:outline focus-visible:outline-4 focus-visible:outline-tm-blue ${
            bookmarked ? 'text-tm-gold' : 'text-tm-line'
          }`}
        >
          <StarIcon className="h-full w-full" />
        </button>
        <PinyinDisplay hanzi={vocab.hanzi} pinyin={vocab.pinyin} meaning={vocab.meaning} showMeaning={revealed} />
        <AudioButton aria-label={`Play audio for ${vocab.meaning}`} onClick={() => playAudio(vocab.hanzi)} />
        {revealed && vocab.culturalNote && (
          <div className="mt-2 rounded-tm-md border-2 border-tm-line bg-tm-bg p-3 text-sm text-tm-ink-soft">
            <span className="font-display font-bold text-tm-ink">{t('culturalNote')}: </span>
            {vocab.culturalNote}
          </div>
        )}
      </div>

      {!revealed ? (
        <Button color="teal" size="lg" onClick={() => setRevealed(true)}>
          {t('showAnswer')}
        </Button>
      ) : (
        <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-4">
          {GRADE_BUTTONS.map(({ grade, color, labelKey }) => (
            <Button key={grade} color={color} onClick={() => handleGrade(grade)}>
              {t(labelKey)}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}
