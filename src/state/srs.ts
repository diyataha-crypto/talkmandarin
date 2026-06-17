/** Simplified SM-2 style spaced-repetition scheduler. */

export type SrsGrade = 'again' | 'hard' | 'good' | 'easy';

export interface SrsCardState {
  interval: number;
  easeFactor: number;
  dueDate: string;
  repetitions: number;
}

export function todayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

export const NEW_CARD_STATE: SrsCardState = {
  interval: 0,
  easeFactor: 2.5,
  dueDate: todayStr(),
  repetitions: 0,
};

/** Given a card's current state and a self-rated grade, compute its next schedule. */
export function scheduleNext(state: SrsCardState, grade: SrsGrade): SrsCardState {
  let { interval, easeFactor, repetitions } = state;

  if (grade === 'again') {
    repetitions = 0;
    interval = 0;
    easeFactor = Math.max(1.3, easeFactor - 0.2);
  } else {
    repetitions += 1;
    if (grade === 'hard') easeFactor = Math.max(1.3, easeFactor - 0.15);
    if (grade === 'easy') easeFactor = easeFactor + 0.15;

    if (repetitions === 1) {
      interval = grade === 'hard' ? 1 : grade === 'easy' ? 3 : 1;
    } else {
      interval = Math.max(1, Math.round(interval * easeFactor));
      if (grade === 'hard') interval = Math.max(1, Math.round(interval * 0.8));
    }
  }

  const due = new Date();
  due.setDate(due.getDate() + Math.max(0, interval));

  return { interval, easeFactor, repetitions, dueDate: due.toISOString().slice(0, 10) };
}

/** Whether a card is due for review (or has never been reviewed). */
export function isDue(state: SrsCardState | undefined): boolean {
  if (!state) return true;
  return state.dueDate <= todayStr();
}
