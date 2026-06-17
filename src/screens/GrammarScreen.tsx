import { useState } from 'react';
import { GRAMMAR_LESSONS } from '../data/grammar/grammar-lessons';
import type { GrammarPoint } from '../data/types';
import { PinyinDisplay } from '../components/shared/PinyinDisplay';
import { AudioButton } from '../components/shared/AudioButton';
import { ScreenHeader } from '../components/shared/ScreenHeader';
import { usePlayAudio } from '../stubs/audio';
import { useLanguage } from '../i18n/LanguageContext';

interface GrammarScreenProps {
  onBack: () => void;
}

export function GrammarScreen({ onBack }: GrammarScreenProps) {
  const { t } = useLanguage();
  const [selected, setSelected] = useState<GrammarPoint | null>(null);
  const playAudio = usePlayAudio();

  if (selected) {
    return (
      <main className="flex min-h-screen flex-col items-center gap-8 bg-tm-bg p-6">
        <ScreenHeader title={`${selected.titleHanzi} · ${selected.title}`} onBack={() => setSelected(null)} />
        <div className="w-full max-w-2xl rounded-tm-lg border-2 border-tm-line bg-tm-card p-6">
          <span className="mb-3 inline-block rounded-full bg-tm-purple px-3 py-1 font-display text-xs font-bold text-white">
            HSK {selected.hskLevel}
          </span>
          <p className="text-tm-ink">{selected.explanation}</p>
        </div>
        <section className="w-full max-w-2xl">
          <h2 className="mb-3 font-display text-lg font-bold text-tm-ink">{t('examples')}</h2>
          <div className="flex flex-col gap-4">
            {selected.examples.map((example, i) => (
              <div key={i} className="flex flex-col items-center gap-3 rounded-tm-lg border-2 border-tm-line bg-tm-card p-5">
                <PinyinDisplay hanzi={example.hanzi} pinyin={example.pinyin} meaning={example.meaning} size="sm" />
                <AudioButton aria-label={`Play audio for ${example.meaning}`} onClick={() => playAudio(example.hanzi)} size="md" />
              </div>
            ))}
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center gap-8 bg-tm-bg p-6">
      <ScreenHeader title={t('grammarTitle')} onBack={onBack} />
      <p className="text-center font-display text-tm-ink-soft">{t('grammarSubtitle')}</p>
      <div className="flex w-full max-w-2xl flex-col gap-3">
        {GRAMMAR_LESSONS.map((lesson) => (
          <button
            key={lesson.id}
            type="button"
            onClick={() => setSelected(lesson)}
            className="flex min-h-14 items-center justify-between gap-3 rounded-tm-md border-2 border-tm-line bg-tm-card p-4 text-left shadow-tm-line transition-[transform,box-shadow] duration-75 motion-reduce:transition-none focus-visible:outline focus-visible:outline-4 focus-visible:outline-tm-blue active:translate-y-1 active:shadow-none"
          >
            <span className="flex flex-col gap-1">
              <span className="font-display text-xl font-bold text-tm-ink">
                {lesson.titleHanzi} · {lesson.title}
              </span>
            </span>
            <span className="shrink-0 rounded-full bg-tm-purple px-3 py-1 font-display text-xs font-bold text-white">
              HSK {lesson.hskLevel}
            </span>
          </button>
        ))}
      </div>
    </main>
  );
}
