import { useEffect } from 'react';
import type { Lesson, SessionCard } from '../data/types';
import type { CardResult } from '../components/cards/CardProps';
import { CARD_COMPONENTS } from '../components/cards';
import { ProgressBar } from '../components/shared/ProgressBar';
import { SessionProvider, useSession } from '../state/SessionContext';

interface SessionScreenProps {
  lesson: Lesson;
  sessionLength: number;
  onExit: () => void;
  onComplete: (cards: SessionCard[], results: Record<string, CardResult>) => void;
  onCardComplete?: (result: CardResult) => void;
}

export function SessionScreen({ lesson, sessionLength, onExit, onComplete, onCardComplete }: SessionScreenProps) {
  return (
    <SessionProvider lesson={lesson} sessionLength={sessionLength}>
      <SessionContent onExit={onExit} onComplete={onComplete} onCardComplete={onCardComplete} />
    </SessionProvider>
  );
}

function SessionContent({
  onExit,
  onComplete,
  onCardComplete,
}: {
  onExit: () => void;
  onComplete: (cards: SessionCard[], results: Record<string, CardResult>) => void;
  onCardComplete?: (result: CardResult) => void;
}) {
  const { lesson, cards, currentCardIndex, currentCard, results, isComplete, recordResult, goToNextCard } =
    useSession();

  useEffect(() => {
    if (isComplete) onComplete(cards, results);
  }, [isComplete, onComplete, cards, results]);

  if (isComplete || !currentCard) return null;

  const CardComponent = CARD_COMPONENTS[currentCard.type];

  const handleCardComplete = (result: CardResult) => {
    recordResult(currentCard.id, result);
    goToNextCard();
    onCardComplete?.(result);
  };

  return (
    <main className="flex min-h-screen flex-col items-center gap-8 bg-tm-bg p-6">
      <div className="flex w-full max-w-md items-center justify-between">
        <button
          type="button"
          onClick={onExit}
          aria-label="Exit session"
          className="flex min-h-11 items-center justify-center rounded-tm-md border-2 border-tm-line bg-tm-card px-4 py-2 font-display font-bold text-tm-ink-soft shadow-tm-line transition-[transform,box-shadow] duration-75 motion-reduce:transition-none focus-visible:outline focus-visible:outline-4 focus-visible:outline-tm-blue active:translate-y-1 active:shadow-none"
        >
          Exit
        </button>
        <ProgressBar current={currentCardIndex} total={cards.length} />
        <div className="min-w-11" aria-hidden="true" />
      </div>

      <h1 className="font-display text-xl font-bold text-tm-ink">
        {lesson.titleHanzi} · {lesson.title}
      </h1>

      <div className="w-full max-w-2xl rounded-tm-lg border-2 border-tm-line bg-tm-card p-6 sm:p-10">
        <CardComponent key={currentCard.id} card={currentCard} lesson={lesson} onComplete={handleCardComplete} />
      </div>
    </main>
  );
}
