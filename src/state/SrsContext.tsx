import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { isDue, scheduleNext, type SrsCardState, type SrsGrade } from './srs';

const STORAGE_KEY = 'talkmandarin.srs';

type SrsMap = Record<string, SrsCardState>;

interface SrsContextValue {
  cardStates: SrsMap;
  /** Cards that are due now, or have never been reviewed - hardest cards first. */
  getDueIds: (vocabIds: string[]) => string[];
  reviewCard: (vocabId: string, grade: SrsGrade) => void;
  getCardState: (vocabId: string) => SrsCardState | undefined;
}

const SrsContext = createContext<SrsContextValue | undefined>(undefined);

function loadCardStates(): SrsMap {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return {};
  try {
    return JSON.parse(stored) as SrsMap;
  } catch {
    return {};
  }
}

export function SrsProvider({ children }: { children: ReactNode }) {
  const [cardStates, setCardStates] = useState<SrsMap>(loadCardStates);

  const reviewCard = useCallback((vocabId: string, grade: SrsGrade) => {
    setCardStates((prev) => {
      const current = prev[vocabId];
      const next = { ...prev, [vocabId]: scheduleNext(current ?? { interval: 0, easeFactor: 2.5, dueDate: '', repetitions: 0 }, grade) };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const getDueIds = useCallback(
    (vocabIds: string[]) => {
      const due = vocabIds.filter((id) => isDue(cardStates[id]));
      // Adaptive ordering: lower ease factor (harder cards) reviewed first,
      // never-seen cards mixed in after the hardest known cards.
      return due.sort((a, b) => {
        const stateA = cardStates[a];
        const stateB = cardStates[b];
        const easeA = stateA?.easeFactor ?? 2.5;
        const easeB = stateB?.easeFactor ?? 2.5;
        return easeA - easeB;
      });
    },
    [cardStates],
  );

  const getCardState = useCallback((vocabId: string) => cardStates[vocabId], [cardStates]);

  const value = useMemo<SrsContextValue>(
    () => ({ cardStates, getDueIds, reviewCard, getCardState }),
    [cardStates, getDueIds, reviewCard, getCardState],
  );

  return <SrsContext.Provider value={value}>{children}</SrsContext.Provider>;
}

export function useSrs(): SrsContextValue {
  const ctx = useContext(SrsContext);
  if (!ctx) throw new Error('useSrs must be used within a SrsProvider');
  return ctx;
}
