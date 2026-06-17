import { useEffect, useRef, useState } from 'react';
import HanziWriter from 'hanzi-writer';
import { PRACTICE_CHARACTERS, PRACTICE_GROUPS, type PracticeCharacter } from '../data/writing/practice-characters';
import { ScreenHeader } from '../components/shared/ScreenHeader';
import { Button } from '../components/shared/Button';
import { TONE_TEXT_CLASS } from '../constants/toneColors';
import { useLanguage } from '../i18n/LanguageContext';

interface WritingScreenProps {
  onBack: () => void;
}

type Mode = 'animate' | 'practice';

function CharWriter({ char, mode, onComplete }: { char: string; mode: Mode; onComplete?: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const writerRef = useRef<HanziWriter | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    containerRef.current.innerHTML = '';
    const writer = HanziWriter.create(containerRef.current, char, {
      width: 240,
      height: 240,
      padding: 12,
      strokeColor: '#3a2e2a',
      outlineColor: '#f0e4dc',
      drawingColor: '#e8473f',
      highlightColor: '#1fb6a6',
      charDataLoader: (charData, onLoad, onError) => {
        fetch(`/hanzi-data/${encodeURIComponent(charData)}.json`)
          .then((r) => r.json())
          .then(onLoad)
          .catch(onError);
      },
    });
    writerRef.current = writer;

    if (mode === 'animate') {
      writer.animateCharacter({ onComplete });
    } else {
      writer.quiz({
        onComplete: () => onComplete?.(),
        leniency: 1.2,
      });
    }

    return () => {
      // cancel any in-progress stroke animation
      writer.hideCharacter({ duration: 0 });
    };
  }, [char, mode, onComplete]);

  const handleReset = () => {
    if (!writerRef.current) return;
    if (mode === 'animate') {
      writerRef.current.animateCharacter();
    } else {
      writerRef.current.quiz({ leniency: 1.2 });
    }
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        ref={containerRef}
        className="rounded-tm-lg border-2 border-tm-line bg-tm-card"
        style={{ width: 240, height: 240 }}
        aria-label={`${mode === 'animate' ? 'Stroke order animation for' : 'Writing practice for'} ${char}`}
      />
      <button
        type="button"
        onClick={handleReset}
        className="font-display text-sm font-bold text-tm-blue underline focus-visible:outline focus-visible:outline-4 focus-visible:outline-tm-blue"
      >
        ↺ Reset
      </button>
    </div>
  );
}

export function WritingScreen({ onBack }: WritingScreenProps) {
  const { t } = useLanguage();
  const [selectedGroup, setSelectedGroup] = useState<string | null>(null);
  const [selectedChar, setSelectedChar] = useState<PracticeCharacter | null>(null);
  const [mode, setMode] = useState<Mode>('animate');

  const groupChars = selectedGroup
    ? PRACTICE_CHARACTERS.filter((c) => c.group === selectedGroup)
    : [];

  if (selectedChar) {
    return (
      <main className="flex min-h-screen flex-col items-center gap-8 bg-tm-bg p-6">
        <ScreenHeader title={`${selectedChar.hanzi} · ${selectedChar.meaning}`} onBack={() => setSelectedChar(null)} />

        <div className="flex gap-3 rounded-tm-md border-2 border-tm-line bg-tm-card p-1">
          {(['animate', 'practice'] as Mode[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              aria-pressed={mode === m}
              className={`min-h-10 rounded-tm-sm px-4 font-display text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-4 focus-visible:outline-tm-blue ${
                mode === m ? 'bg-tm-teal text-white' : 'text-tm-ink-soft'
              }`}
            >
              {m === 'animate' ? t('animate') : t('practice')}
            </button>
          ))}
        </div>

        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-4">
            <span className="font-cn text-5xl font-black text-tm-ink">{selectedChar.hanzi}</span>
            <div className="flex flex-col gap-1">
              <span className={`font-body text-xl font-extrabold ${TONE_TEXT_CLASS[selectedChar.pinyin.tone]}`}>
                {selectedChar.pinyin.display}
              </span>
              <span className="font-display text-sm text-tm-ink-soft">{selectedChar.meaning}</span>
            </div>
          </div>

          <CharWriter key={`${selectedChar.hanzi}-${mode}`} char={selectedChar.hanzi} mode={mode} />
        </div>

        <p className="max-w-xs text-center text-sm text-tm-ink-soft">
          {mode === 'animate'
            ? 'Watch the stroke order, then switch to Practice to trace it yourself.'
            : 'Draw each stroke in the correct order. The character will guide you.'}
        </p>
      </main>
    );
  }

  if (selectedGroup) {
    return (
      <main className="flex min-h-screen flex-col items-center gap-8 bg-tm-bg p-6">
        <ScreenHeader title={selectedGroup} onBack={() => setSelectedGroup(null)} />
        <div className="grid w-full max-w-2xl grid-cols-3 gap-3 sm:grid-cols-5">
          {groupChars.map((char) => (
            <button
              key={char.hanzi}
              type="button"
              onClick={() => setSelectedChar(char)}
              className="flex min-h-[72px] flex-col items-center justify-center gap-1 rounded-tm-md border-2 border-tm-line bg-tm-card shadow-tm-line transition-[transform,box-shadow] duration-75 motion-reduce:transition-none focus-visible:outline focus-visible:outline-4 focus-visible:outline-tm-blue active:translate-y-1 active:shadow-none"
            >
              <span className="font-cn text-3xl font-black text-tm-ink">{char.hanzi}</span>
              <span className={`font-body text-xs font-bold ${TONE_TEXT_CLASS[char.pinyin.tone]}`}>
                {char.pinyin.display}
              </span>
            </button>
          ))}
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center gap-8 bg-tm-bg p-6">
      <ScreenHeader title={t('writingTitle')} onBack={onBack} />
      <p className="text-center font-display text-tm-ink-soft">{t('writingSubtitle')}</p>
      <div className="flex w-full max-w-2xl flex-col gap-3">
        {PRACTICE_GROUPS.map((group) => (
          <Button key={group} color="ghost" size="lg" onClick={() => setSelectedGroup(group)}>
            {group}
          </Button>
        ))}
      </div>
    </main>
  );
}
