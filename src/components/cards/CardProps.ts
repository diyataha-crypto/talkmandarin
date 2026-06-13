import type { Lesson, SessionCard } from '../../data/types';

export type CardResult = 'correct' | 'incorrect' | 'attempted';

export interface CardComponentProps<T extends SessionCard> {
  card: T;
  lesson: Lesson;
  onComplete: (result: CardResult) => void;
}
