import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Lesson, SessionCard } from '../data/types';
import type { CardResult } from '../components/cards/CardProps';

interface SessionContextValue {
  lesson: Lesson;
  cards: SessionCard[];
  currentCardIndex: number;
  currentCard: SessionCard | undefined;
  results: Record<string, CardResult>;
  isComplete: boolean;
  recordResult: (cardId: string, result: CardResult) => void;
  goToNextCard: () => void;
  restartSession: () => void;
}

const SessionContext = createContext<SessionContextValue | undefined>(undefined);

interface SessionProviderProps {
  lesson: Lesson;
  sessionLength: number;
  children: ReactNode;
}

/**
 * Sequences a lesson's cards into a session. `sessionLength` from the
 * Parent Area caps how many of the lesson's cards are used.
 */
export function SessionProvider({ lesson, sessionLength, children }: SessionProviderProps) {
  const cards = useMemo(
    () => lesson.cards.slice(0, Math.min(sessionLength, lesson.cards.length)),
    [lesson, sessionLength],
  );
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [results, setResults] = useState<Record<string, CardResult>>({});

  const recordResult = useCallback((cardId: string, result: CardResult) => {
    setResults((prev) => ({ ...prev, [cardId]: result }));
  }, []);

  const goToNextCard = useCallback(() => {
    setCurrentCardIndex((prev) => Math.min(prev + 1, cards.length));
  }, [cards.length]);

  const restartSession = useCallback(() => {
    setCurrentCardIndex(0);
    setResults({});
  }, []);

  const value = useMemo<SessionContextValue>(
    () => ({
      lesson,
      cards,
      currentCardIndex,
      currentCard: cards[currentCardIndex],
      results,
      isComplete: currentCardIndex >= cards.length,
      recordResult,
      goToNextCard,
      restartSession,
    }),
    [lesson, cards, currentCardIndex, results, recordResult, goToNextCard, restartSession],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession(): SessionContextValue {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error('useSession must be used within a SessionProvider');
  return ctx;
}
