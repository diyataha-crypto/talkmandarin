// --- Pinyin & tones ---

/** Tone numbers: 1-4 are the standard tones, 5 is the neutral tone. */
export type ToneNumber = 1 | 2 | 3 | 4 | 5;

/** A single pinyin syllable with its tone, used for per-syllable coloring. */
export interface PinyinSyllable {
  /** Syllable text without tone marks, e.g. "ni" */
  text: string;
  /** Syllable text with tone mark, e.g. "nǐ" - for display */
  display: string;
  tone: ToneNumber;
}

// --- Audio / image placeholders ---

/** Reference to an audio asset, resolved later by the audio stub. */
export interface AudioRef {
  id: string;
  label?: string;
}

/** Reference to an image asset, resolved later (placeholder shown until then). */
export interface ImageRef {
  id: string;
  alt: string;
}

// --- Vocabulary item ---

export type VocabCategory =
  | 'greetings'
  | 'numbers'
  | 'animals'
  | 'family'
  | 'food'
  | 'colors';

export interface PhraseText {
  hanzi: string;
  pinyin: PinyinSyllable[];
  meaning: string;
}

export interface VocabItem {
  id: string;
  hanzi: string;
  pinyin: PinyinSyllable[];
  meaning: string;
  category: VocabCategory;
  audio?: AudioRef;
  image?: ImageRef;
  /** Optional example sentence for Free Speak / extended cards. */
  example?: PhraseText;
}

// --- Session cards (discriminated union) ---

export type CardType =
  | 'listen-repeat'
  | 'speak-phrase'
  | 'free-speak'
  | 'true-false'
  | 'multiple-choice-meaning'
  | 'multiple-choice-image'
  | 'tap-to-pair';

interface BaseCard {
  id: string;
  type: CardType;
}

export interface ListenRepeatCard extends BaseCard {
  type: 'listen-repeat';
  vocabId: string;
}

export interface SpeakPhraseCard extends BaseCard {
  type: 'speak-phrase';
  vocabId: string;
  /** Optional custom prompt phrase overriding the vocab's hanzi (for sentences). */
  promptOverride?: PhraseText;
}

export interface FreeSpeakCard extends BaseCard {
  type: 'free-speak';
  prompt: string;
  relatedVocabIds: string[];
}

export interface TrueFalseCard extends BaseCard {
  type: 'true-false';
  vocabId: string;
  statement: PhraseText & { meaningShown: string };
  isTrue: boolean;
}

export interface MultipleChoiceMeaningCard extends BaseCard {
  type: 'multiple-choice-meaning';
  vocabId: string;
  choiceVocabIds: string[];
  correctVocabId: string;
}

export interface MultipleChoiceImageCard extends BaseCard {
  type: 'multiple-choice-image';
  vocabId: string;
  choiceImageVocabIds: string[];
  correctVocabId: string;
}

export interface TapToPairCard extends BaseCard {
  type: 'tap-to-pair';
  pairs: { leftVocabId: string; rightVocabId: string }[];
  pairMode: 'hanzi-meaning' | 'hanzi-image';
}

export type SessionCard =
  | ListenRepeatCard
  | SpeakPhraseCard
  | FreeSpeakCard
  | TrueFalseCard
  | MultipleChoiceMeaningCard
  | MultipleChoiceImageCard
  | TapToPairCard;

// --- Lesson / Unit ---

export interface Lesson {
  id: string;
  title: string;
  titleHanzi: string;
  description: string;
  vocab: VocabItem[];
  cards: SessionCard[];
}
