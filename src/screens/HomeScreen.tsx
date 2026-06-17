import type { Lesson } from '../data/types';
import { ALL_LESSONS } from '../data';
import { usePersona, PERSONA_LABELS, type Persona } from '../state/PersonaContext';
import { useProgress } from '../state/ProgressContext';
import { useSrs } from '../state/SrsContext';
import { ALL_VOCAB } from '../data';
import { Button } from '../components/shared/Button';
import { LanguageToggle } from '../components/shared/LanguageToggle';
import { useLanguage } from '../i18n/LanguageContext';

const PERSONA_ORDER: Persona[] = ['young-child', 'parent-copilot', 'teen-adult'];

const PERSONA_DESCRIPTIONS: Record<Persona, string> = {
  'young-child': 'Big buttons, simple icons, audio plays automatically.',
  'parent-copilot': 'Balanced view for practicing together.',
  'teen-adult': 'Compact layout with full text instructions.',
};

interface HubTile {
  icon: string;
  labelKey: 'navFlashcards' | 'navGrammar' | 'navReading' | 'navWriting' | 'navConversation' | 'navProgress' | 'navMyWords';
  view: string;
  color: string;
}

const HUB_TILES: HubTile[] = [
  { icon: '🃏', labelKey: 'navFlashcards', view: 'flashcards', color: 'border-tm-gold bg-tm-gold shadow-tm-gold' },
  { icon: '📖', labelKey: 'navGrammar', view: 'grammar', color: 'border-tm-purple bg-tm-purple shadow-tm-purple' },
  { icon: '🎧', labelKey: 'navReading', view: 'reading', color: 'border-tm-teal bg-tm-teal shadow-tm-teal' },
  { icon: '✏️', labelKey: 'navWriting', view: 'writing', color: 'border-tm-blue bg-tm-blue shadow-tm-blue' },
  { icon: '💬', labelKey: 'navConversation', view: 'conversation', color: 'border-tm-green bg-tm-green shadow-tm-green' },
  { icon: '⭐', labelKey: 'navMyWords', view: 'my-words', color: 'border-tm-red bg-tm-red shadow-tm-red' },
];

interface HomeScreenProps {
  onSelectLesson: (lesson: Lesson) => void;
  onOpenParentArea: () => void;
  onNavigate: (view: string) => void;
}

export function HomeScreen({ onSelectLesson, onOpenParentArea, onNavigate }: HomeScreenProps) {
  const { persona, setPersona } = usePersona();
  const { state } = useProgress();
  const { getDueIds } = useSrs();
  const { t } = useLanguage();

  const dueCount = getDueIds(ALL_VOCAB.map((v) => v.id)).length;
  const goalPercent = Math.min(100, (state.cardsToday / state.dailyGoal) * 100);

  return (
    <main className="flex min-h-screen flex-col items-center gap-10 bg-tm-bg p-6">
      <header className="flex w-full max-w-2xl flex-col gap-3">
        <div className="flex items-center justify-between">
          <h1 className="flex items-baseline gap-3 font-display text-3xl font-extrabold text-tm-ink">
            TalkMandarin
            <span className="font-cn text-tm-red">学中文</span>
          </h1>
          <LanguageToggle />
        </div>
        <p className="font-display text-lg font-semibold text-tm-ink-soft">{t('tagline')}</p>
        <div className="flex items-center gap-4 rounded-tm-md border-2 border-tm-line bg-tm-card px-4 py-2">
          <span className="font-display text-sm font-bold text-tm-ink">🔥 {state.streak}</span>
          <span className="font-display text-sm font-bold text-tm-ink">💎 {state.points}</span>
          <div className="flex flex-1 flex-col gap-1">
            <div className="h-2 overflow-hidden rounded-full bg-tm-line">
              <div className="h-full rounded-full bg-tm-green transition-all" style={{ width: `${goalPercent}%` }} />
            </div>
            <span className="text-xs text-tm-ink-soft">{state.cardsToday}/{state.dailyGoal} {t('cardsToday')}</span>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('progress')}
            className="font-display text-xs font-bold text-tm-teal underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-tm-blue"
          >
            {t('navProgress')}
          </button>
        </div>
      </header>

      <section className="w-full max-w-2xl">
        <h2 className="mb-3 font-display text-lg font-bold text-tm-ink">{t('whoLearning')}</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {PERSONA_ORDER.map((option) => {
            const isSelected = option === persona;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setPersona(option)}
                aria-pressed={isSelected}
                className={`flex min-h-14 flex-col items-center gap-1 rounded-tm-md border-2 p-4 text-center transition-[transform,box-shadow] duration-75 motion-reduce:transition-none focus-visible:outline focus-visible:outline-4 focus-visible:outline-tm-blue active:translate-y-1 active:shadow-none ${
                  isSelected
                    ? 'translate-y-1 border-tm-teal bg-tm-teal text-white shadow-none'
                    : 'border-tm-line bg-tm-card text-tm-ink shadow-tm-line'
                }`}
              >
                <span className="font-display text-lg font-bold">{PERSONA_LABELS[option]}</span>
                <span className={`text-sm ${isSelected ? 'text-white/90' : 'text-tm-ink-soft'}`}>
                  {PERSONA_DESCRIPTIONS[option]}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="w-full max-w-2xl">
        <h2 className="mb-3 font-display text-lg font-bold text-tm-ink">{t('practiceHub')}</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {HUB_TILES.map(({ icon, labelKey, view, color }) => (
            <button
              key={view}
              type="button"
              onClick={() => onNavigate(view)}
              className={`relative flex min-h-[80px] flex-col items-center justify-center gap-1 rounded-tm-md border-2 text-white shadow-md transition-[transform,box-shadow] duration-75 motion-reduce:transition-none focus-visible:outline focus-visible:outline-4 focus-visible:outline-tm-blue active:translate-y-1 active:shadow-none ${color}`}
            >
              <span className="text-2xl" aria-hidden="true">{icon}</span>
              <span className="font-display text-sm font-bold">{t(labelKey)}</span>
              {view === 'flashcards' && dueCount > 0 && (
                <span className="absolute right-2 top-2 rounded-full bg-white px-1.5 py-0.5 font-display text-xs font-extrabold text-tm-gold">
                  {dueCount}
                </span>
              )}
            </button>
          ))}
        </div>
      </section>

      <section className="w-full max-w-2xl">
        <h2 className="mb-3 font-display text-lg font-bold text-tm-ink">{t('chooseLesson')}</h2>
        <div className="flex flex-col gap-3">
          {ALL_LESSONS.map((lesson) => (
            <button
              key={lesson.id}
              type="button"
              onClick={() => onSelectLesson(lesson)}
              className="flex min-h-14 flex-col items-start gap-1 rounded-tm-md border-2 border-tm-line bg-tm-card p-4 text-left shadow-tm-line transition-[transform,box-shadow] duration-75 motion-reduce:transition-none focus-visible:outline focus-visible:outline-4 focus-visible:outline-tm-blue active:translate-y-1 active:shadow-none"
            >
              <span className="font-display text-xl font-bold text-tm-ink">
                {lesson.titleHanzi} · {lesson.title}
              </span>
              <span className="text-sm text-tm-ink-soft">{lesson.description}</span>
            </button>
          ))}
        </div>
      </section>

      <Button color="ghost" onClick={onOpenParentArea}>
        {t('parentArea')}
      </Button>
    </main>
  );
}
