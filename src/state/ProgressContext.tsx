import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { CardResult } from '../components/cards/CardProps';

export interface Badge {
  id: string;
  icon: string;
  name: { en: string; zh: string };
  description: { en: string; zh: string };
  condition: (stats: ProgressStats) => boolean;
}

export interface ProgressStats {
  points: number;
  streak: number;
  totalCardsCompleted: number;
}

export interface ProgressState extends ProgressStats {
  lastActiveDate: string | null;
  cardsToday: number;
  dailyGoal: number;
  earnedBadgeIds: string[];
}

export const BADGES: Badge[] = [
  {
    id: 'first-steps',
    icon: '🌱',
    name: { en: 'First Steps', zh: '初次尝试' },
    description: { en: 'Complete your first card.', zh: '完成第一张卡片。' },
    condition: (s) => s.totalCardsCompleted >= 1,
  },
  {
    id: 'ten-cards',
    icon: '📚',
    name: { en: 'Getting Started', zh: '渐入佳境' },
    description: { en: 'Complete 10 cards.', zh: '完成10张卡片。' },
    condition: (s) => s.totalCardsCompleted >= 10,
  },
  {
    id: 'fifty-cards',
    icon: '🎯',
    name: { en: 'Dedicated Learner', zh: '勤奋学习者' },
    description: { en: 'Complete 50 cards.', zh: '完成50张卡片。' },
    condition: (s) => s.totalCardsCompleted >= 50,
  },
  {
    id: 'hundred-cards',
    icon: '🏆',
    name: { en: 'Centurion', zh: '百卡达成' },
    description: { en: 'Complete 100 cards.', zh: '完成100张卡片。' },
    condition: (s) => s.totalCardsCompleted >= 100,
  },
  {
    id: 'three-day-streak',
    icon: '🔥',
    name: { en: '3-Day Streak', zh: '连续三天' },
    description: { en: 'Practice 3 days in a row.', zh: '连续三天练习。' },
    condition: (s) => s.streak >= 3,
  },
  {
    id: 'seven-day-streak',
    icon: '⭐',
    name: { en: '7-Day Streak', zh: '连续一周' },
    description: { en: 'Practice 7 days in a row.', zh: '连续七天练习。' },
    condition: (s) => s.streak >= 7,
  },
  {
    id: 'point-collector',
    icon: '💎',
    name: { en: 'Point Collector', zh: '积分达人' },
    description: { en: 'Earn 100 points.', zh: '获得100积分。' },
    condition: (s) => s.points >= 100,
  },
  {
    id: 'point-master',
    icon: '👑',
    name: { en: 'Point Master', zh: '积分大师' },
    description: { en: 'Earn 500 points.', zh: '获得500积分。' },
    condition: (s) => s.points >= 500,
  },
];

const POINTS_BY_RESULT: Record<CardResult, number> = {
  correct: 10,
  attempted: 5,
  incorrect: 2,
};

const STORAGE_KEY = 'talkmandarin.progress';

const DEFAULT_STATE: ProgressState = {
  points: 0,
  streak: 0,
  lastActiveDate: null,
  cardsToday: 0,
  dailyGoal: 10,
  totalCardsCompleted: 0,
  earnedBadgeIds: [],
};

function todayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

function yesterdayStr(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

function loadState(): ProgressState {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return DEFAULT_STATE;
  try {
    return { ...DEFAULT_STATE, ...JSON.parse(stored) };
  } catch {
    return DEFAULT_STATE;
  }
}

interface ProgressContextValue {
  state: ProgressState;
  /** Record one completed session card, awarding points and updating streak/badges. */
  recordCardCompletion: (result: CardResult) => Badge[];
  setDailyGoal: (value: number) => void;
  newlyEarnedBadges: Badge[];
  clearNewlyEarnedBadges: () => void;
}

const ProgressContext = createContext<ProgressContextValue | undefined>(undefined);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ProgressState>(loadState);
  const [newlyEarnedBadges, setNewlyEarnedBadges] = useState<Badge[]>([]);

  const persist = useCallback((next: ProgressState) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setState(next);
  }, []);

  const recordCardCompletion = useCallback(
    (result: CardResult): Badge[] => {
      const today = todayStr();
      const prev = state;

      let streak = prev.streak;
      let cardsToday = prev.cardsToday;
      if (prev.lastActiveDate !== today) {
        cardsToday = 0;
        streak = prev.lastActiveDate === yesterdayStr() ? prev.streak + 1 : 1;
      }

      const next: ProgressState = {
        ...prev,
        points: prev.points + POINTS_BY_RESULT[result],
        streak,
        lastActiveDate: today,
        cardsToday: cardsToday + 1,
        totalCardsCompleted: prev.totalCardsCompleted + 1,
      };

      const newlyEarned = BADGES.filter(
        (badge) => !next.earnedBadgeIds.includes(badge.id) && badge.condition(next),
      );
      if (newlyEarned.length > 0) {
        next.earnedBadgeIds = [...next.earnedBadgeIds, ...newlyEarned.map((b) => b.id)];
        setNewlyEarnedBadges((current) => [...current, ...newlyEarned]);
      }

      persist(next);
      return newlyEarned;
    },
    [state, persist],
  );

  const setDailyGoal = useCallback(
    (value: number) => {
      persist({ ...state, dailyGoal: value });
    },
    [state, persist],
  );

  const clearNewlyEarnedBadges = useCallback(() => setNewlyEarnedBadges([]), []);

  const value = useMemo<ProgressContextValue>(
    () => ({ state, recordCardCompletion, setDailyGoal, newlyEarnedBadges, clearNewlyEarnedBadges }),
    [state, recordCardCompletion, setDailyGoal, newlyEarnedBadges, clearNewlyEarnedBadges],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within a ProgressProvider');
  return ctx;
}
