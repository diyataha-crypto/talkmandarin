import { ALL_VOCAB } from '../data';
import { PinyinDisplay } from '../components/shared/PinyinDisplay';
import { AudioButton } from '../components/shared/AudioButton';
import { ScreenHeader } from '../components/shared/ScreenHeader';
import { StarIcon } from '../components/shared/icons';
import { usePlayAudio } from '../stubs/audio';
import { useVocabList } from '../state/VocabListContext';
import { useLanguage } from '../i18n/LanguageContext';

interface MyWordsScreenProps {
  onBack: () => void;
}

export function MyWordsScreen({ onBack }: MyWordsScreenProps) {
  const { t } = useLanguage();
  const { bookmarkedIds, toggleBookmark } = useVocabList();
  const playAudio = usePlayAudio();

  const words = ALL_VOCAB.filter((v) => bookmarkedIds.includes(v.id));

  return (
    <main className="flex min-h-screen flex-col items-center gap-8 bg-tm-bg p-6">
      <ScreenHeader title={t('myWordsTitle')} onBack={onBack} />
      <p className="text-center font-display text-tm-ink-soft">{t('myWordsSubtitle')}</p>

      {words.length === 0 ? (
        <p className="max-w-md text-center text-tm-ink-soft">{t('myWordsEmpty')}</p>
      ) : (
        <div className="grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
          {words.map((vocab) => (
            <div key={vocab.id} className="relative flex flex-col items-center gap-3 rounded-tm-lg border-2 border-tm-line bg-tm-card p-5">
              <button
                type="button"
                onClick={() => toggleBookmark(vocab.id)}
                aria-pressed
                aria-label={t('saveWord')}
                className="absolute right-3 top-3 h-8 w-8 text-tm-gold transition-colors focus-visible:outline focus-visible:outline-4 focus-visible:outline-tm-blue"
              >
                <StarIcon className="h-full w-full" />
              </button>
              <PinyinDisplay hanzi={vocab.hanzi} pinyin={vocab.pinyin} meaning={vocab.meaning} size="sm" />
              <AudioButton aria-label={`Play audio for ${vocab.meaning}`} onClick={() => playAudio(vocab.hanzi)} size="md" />
              {vocab.culturalNote && (
                <p className="text-center text-xs text-tm-ink-soft">
                  <span className="font-display font-bold text-tm-ink">{t('culturalNote')}: </span>
                  {vocab.culturalNote}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
