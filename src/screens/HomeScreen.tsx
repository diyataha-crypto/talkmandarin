import type { Lesson } from '../data/types';
import { ALL_LESSONS } from '../data';
import { usePersona, PERSONA_LABELS, type Persona } from '../state/PersonaContext';
import { Button } from '../components/shared/Button';

const PERSONA_ORDER: Persona[] = ['young-child', 'parent-copilot', 'teen-adult'];

const PERSONA_DESCRIPTIONS: Record<Persona, string> = {
  'young-child': 'Big buttons, simple icons, audio plays automatically.',
  'parent-copilot': 'Balanced view for practicing together.',
  'teen-adult': 'Compact layout with full text instructions.',
};

interface HomeScreenProps {
  onSelectLesson: (lesson: Lesson) => void;
  onOpenParentArea: () => void;
}

export function HomeScreen({ onSelectLesson, onOpenParentArea }: HomeScreenProps) {
  const { persona, setPersona } = usePersona();

  return (
    <main className="flex min-h-screen flex-col items-center gap-10 bg-tm-bg p-6">
      <header className="flex flex-col items-center gap-2 text-center">
        <h1 className="flex items-baseline gap-3 font-display text-3xl font-extrabold text-tm-ink">
          TalkMandarin
          <span className="font-cn text-tm-red">学中文</span>
        </h1>
        <p className="font-display text-lg font-semibold text-tm-ink-soft">Speak Mandarin from day one.</p>
      </header>

      <section className="w-full max-w-2xl">
        <h2 className="mb-3 font-display text-lg font-bold text-tm-ink">Who's learning today?</h2>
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
        <h2 className="mb-3 font-display text-lg font-bold text-tm-ink">Choose a lesson</h2>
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
        Parent Area
      </Button>
    </main>
  );
}
