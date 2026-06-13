import type { Lesson, SessionCard } from '../data/types';
import type { CardResult } from '../components/cards/CardProps';
import { usePersona } from '../state/PersonaContext';
import { Button } from '../components/shared/Button';

interface CompletionScreenProps {
  lesson: Lesson;
  cards: SessionCard[];
  results: Record<string, CardResult>;
  onTryAgain: () => void;
  onBackToHome: () => void;
}

export function CompletionScreen({ lesson, cards, results, onTryAgain, onBackToHome }: CompletionScreenProps) {
  const { settings } = usePersona();

  const total = cards.length;
  const correct = cards.filter((card) => results[card.id] === 'correct').length;
  const incorrect = cards.filter((card) => results[card.id] === 'incorrect').length;
  const attempted = cards.filter((card) => results[card.id] === 'attempted').length;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 bg-tm-bg p-6 text-center">
      <div className="flex flex-col items-center gap-2">
        <span className="text-6xl" aria-hidden="true">
          🎉
        </span>
        <h1 className="font-display text-3xl font-extrabold text-tm-ink">Great job!</h1>
        <p className="font-display text-lg font-semibold text-tm-ink-soft">
          You finished {lesson.titleHanzi} · {lesson.title}
        </p>
      </div>

      <div className="flex w-full max-w-md flex-col gap-3 rounded-tm-lg border-2 border-tm-line bg-tm-card p-6">
        {!settings.simplifiedInstructions && (
          <h2 className="font-display text-lg font-bold text-tm-ink">Session summary</h2>
        )}
        <div className="flex justify-center gap-6 text-center">
          <div className="flex flex-col">
            <span className="font-display text-3xl font-extrabold text-tm-green">{correct}</span>
            <span className="text-sm text-tm-ink-soft">Correct</span>
          </div>
          <div className="flex flex-col">
            <span className="font-display text-3xl font-extrabold text-tm-red">{incorrect}</span>
            <span className="text-sm text-tm-ink-soft">Incorrect</span>
          </div>
          <div className="flex flex-col">
            <span className="font-display text-3xl font-extrabold text-tm-blue">{attempted}</span>
            <span className="text-sm text-tm-ink-soft">Practiced</span>
          </div>
          <div className="flex flex-col">
            <span className="font-display text-3xl font-extrabold text-tm-ink">{total}</span>
            <span className="text-sm text-tm-ink-soft">Total cards</span>
          </div>
        </div>
      </div>

      <div className="flex gap-4">
        <Button color="green" onClick={onTryAgain}>
          Try Again
        </Button>
        <Button color="ghost" onClick={onBackToHome}>
          Back to Home
        </Button>
      </div>
    </main>
  );
}
