import { useState } from 'react';
import { READING_PASSAGES } from '../data/reading/reading-passages';
import type { ReadingPassage } from '../data/types';
import { AudioButton } from '../components/shared/AudioButton';
import { ScreenHeader } from '../components/shared/ScreenHeader';
import { Slider } from '../components/shared/Slider';
import { Button } from '../components/shared/Button';
import { CheckIcon, XIcon } from '../components/shared/icons';
import { TONE_TEXT_CLASS, TONE_LABEL } from '../constants/toneColors';
import { usePlayAudio } from '../stubs/audio';
import { useLanguage } from '../i18n/LanguageContext';

interface ReadingScreenProps {
  onBack: () => void;
}

export function ReadingScreen({ onBack }: ReadingScreenProps) {
  const { t } = useLanguage();
  const [selected, setSelected] = useState<ReadingPassage | null>(null);
  const [showPinyin, setShowPinyin] = useState(true);
  const [showTranslation, setShowTranslation] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const playAudio = usePlayAudio();

  const handleSelect = (passage: ReadingPassage) => {
    setSelected(passage);
    setAnswers({});
  };

  const playPassage = async (passage: ReadingPassage) => {
    for (const sentence of passage.sentences) {
      await playAudio(sentence.hanzi, speed);
    }
  };

  if (selected) {
    return (
      <main className="flex min-h-screen flex-col items-center gap-8 bg-tm-bg p-6">
        <ScreenHeader title={`${selected.titleHanzi} · ${selected.title}`} onBack={() => setSelected(null)} />

        <div className="flex w-full max-w-2xl flex-wrap items-center justify-between gap-4 rounded-tm-lg border-2 border-tm-line bg-tm-card p-4">
          <label className="flex items-center gap-2 font-display text-sm font-bold text-tm-ink">
            <input type="checkbox" checked={showPinyin} onChange={(e) => setShowPinyin(e.target.checked)} className="h-5 w-5 accent-tm-teal" />
            {t('showPinyin')}
          </label>
          <label className="flex items-center gap-2 font-display text-sm font-bold text-tm-ink">
            <input type="checkbox" checked={showTranslation} onChange={(e) => setShowTranslation(e.target.checked)} className="h-5 w-5 accent-tm-teal" />
            {t('showTranslation')}
          </label>
          <Slider
            label={t('playbackSpeed')}
            value={speed}
            min={0.5}
            max={1.5}
            step={0.25}
            onChange={setSpeed}
            formatValue={(v) => `${v}x`}
          />
        </div>

        <Button color="teal" size="lg" onClick={() => playPassage(selected)}>
          {t('playAll')}
        </Button>

        <div className="flex w-full max-w-2xl flex-col gap-4">
          {selected.sentences.map((sentence, i) => (
            <div key={i} className="flex items-start gap-3 rounded-tm-lg border-2 border-tm-line bg-tm-card p-4">
              <AudioButton aria-label={`Play: ${sentence.translation}`} onClick={() => playAudio(sentence.hanzi, speed)} size="md" />
              <div className="flex flex-col gap-1">
                <span className="font-cn text-2xl font-black text-tm-ink">{sentence.hanzi}</span>
                {showPinyin && (
                  <div className="flex flex-wrap gap-x-2 gap-y-1 font-body text-base font-extrabold">
                    {sentence.pinyin.map((syllable, si) => (
                      <span
                        key={si}
                        className={TONE_TEXT_CLASS[syllable.tone]}
                        aria-label={`${syllable.display}, ${TONE_LABEL[syllable.tone]}`}
                        title={TONE_LABEL[syllable.tone]}
                      >
                        {syllable.display}
                      </span>
                    ))}
                  </div>
                )}
                {showTranslation && <span className="text-sm text-tm-ink-soft">{sentence.translation}</span>}
              </div>
            </div>
          ))}
        </div>

        <section className="w-full max-w-2xl">
          <h2 className="mb-3 font-display text-lg font-bold text-tm-ink">{t('comprehensionCheck')}</h2>
          <div className="flex flex-col gap-4">
            {selected.comprehensionQuestions.map((q, qi) => (
              <div key={qi} className="rounded-tm-lg border-2 border-tm-line bg-tm-card p-4">
                <p className="mb-3 font-display font-bold text-tm-ink">{q.question}</p>
                <div className="flex flex-col gap-2">
                  {q.options.map((option, oi) => {
                    const isSelected = answers[qi] === oi;
                    const revealed = answers[qi] !== undefined;
                    const isCorrect = oi === q.correctIndex;
                    const stateClass =
                      revealed && isCorrect
                        ? 'border-tm-green bg-tm-green text-white'
                        : revealed && isSelected
                          ? 'border-tm-red bg-tm-red text-white'
                          : 'border-tm-line bg-tm-bg text-tm-ink';
                    return (
                      <button
                        key={oi}
                        type="button"
                        disabled={revealed}
                        onClick={() => setAnswers((prev) => ({ ...prev, [qi]: oi }))}
                        className={`flex min-h-11 items-center justify-between gap-2 rounded-tm-md border-2 px-4 py-2 text-left font-display transition-colors focus-visible:outline focus-visible:outline-4 focus-visible:outline-tm-blue disabled:cursor-not-allowed ${stateClass}`}
                      >
                        {option}
                        {revealed && isCorrect && <CheckIcon className="h-5 w-5" />}
                        {revealed && isSelected && !isCorrect && <XIcon className="h-5 w-5" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center gap-8 bg-tm-bg p-6">
      <ScreenHeader title={t('readingTitle')} onBack={onBack} />
      <p className="text-center font-display text-tm-ink-soft">{t('readingSubtitle')}</p>
      <div className="flex w-full max-w-2xl flex-col gap-3">
        {READING_PASSAGES.map((passage) => (
          <button
            key={passage.id}
            type="button"
            onClick={() => handleSelect(passage)}
            className="flex min-h-14 items-center justify-between gap-3 rounded-tm-md border-2 border-tm-line bg-tm-card p-4 text-left shadow-tm-line transition-[transform,box-shadow] duration-75 motion-reduce:transition-none focus-visible:outline focus-visible:outline-4 focus-visible:outline-tm-blue active:translate-y-1 active:shadow-none"
          >
            <span className="font-display text-xl font-bold text-tm-ink">
              {passage.titleHanzi} · {passage.title}
            </span>
            <span className="shrink-0 rounded-full bg-tm-purple px-3 py-1 font-display text-xs font-bold text-white">
              HSK {passage.hskLevel}
            </span>
          </button>
        ))}
      </div>
    </main>
  );
}
