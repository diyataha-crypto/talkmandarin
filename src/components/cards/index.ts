import type { ComponentType } from 'react';
import type { CardType, SessionCard } from '../../data/types';
import type { CardComponentProps } from './CardProps';
import { ListenRepeatCard } from './ListenRepeatCard';
import { SpeakPhraseCard } from './SpeakPhraseCard';
import { FreeSpeakCard } from './FreeSpeakCard';
import { TrueFalseCard } from './TrueFalseCard';
import { MultipleChoiceCard } from './MultipleChoiceCard';
import { TapToPairCard } from './TapToPairCard';
import { PinyinTypeCard } from './PinyinTypeCard';

/**
 * Maps each card type to its component. Typed as `any` on the value side
 * because the union of per-type component prop types isn't assignable to
 * a single Record value type in TS - the CARD_COMPONENTS[card.type] call
 * site in SessionScreen still receives the correctly narrowed `card`.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const CARD_COMPONENTS: Record<CardType, ComponentType<CardComponentProps<any>>> = {
  'listen-repeat': ListenRepeatCard,
  'speak-phrase': SpeakPhraseCard,
  'free-speak': FreeSpeakCard,
  'true-false': TrueFalseCard,
  'multiple-choice-meaning': MultipleChoiceCard,
  'multiple-choice-image': MultipleChoiceCard,
  'tap-to-pair': TapToPairCard,
  'pinyin-type': PinyinTypeCard,
};

export type { CardComponentProps, CardResult } from './CardProps';
export type { SessionCard };
