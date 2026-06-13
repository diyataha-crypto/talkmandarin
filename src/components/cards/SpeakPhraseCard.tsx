import { useEffect } from 'react';
import type { SpeakPhraseCard as SpeakPhraseCardData } from '../../data/types';
import { getVocabById } from '../../data';
import { PinyinDisplay } from '../shared/PinyinDisplay';
import { MicButton, type MicButtonState } from '../shared/MicButton';
import { FeedbackState, type FeedbackStatus } from '../shared/FeedbackState';
import { ContinueButton } from '../shared/ContinueButton';
import { usePlayAudio } from '../../stubs/audio';
import { useSpeechRecognition } from '../../stubs/speechRecognition';
import { usePersona } from '../../state/PersonaContext';
import type { CardComponentProps } from './CardProps';

export function SpeakPhraseCard({
  card,
  lesson,
  onComplete,
}: CardComponentProps<SpeakPhraseCardData>) {
  const vocab = getVocabById(lesson, card.vocabId);
  const phrase = card.promptOverride ?? vocab;
  const recognition = useSpeechRecognition();
  const { settings } = usePersona();
  const playAudio = usePlayAudio();

  useEffect(() => {
    if (settings.autoPlayAudio && vocab?.audio) {
      playAudio(vocab.audio);
    }
    // Auto-play only once, when this card first appears.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!phrase) return null;

  const micState: MicButtonState =
    recognition.state === 'listening'
      ? 'recording'
      : recognition.state === 'processing'
        ? 'processing'
        : 'idle';

  const feedbackStatus: FeedbackStatus =
    recognition.state === 'listening' || recognition.state === 'processing'
      ? 'speaking'
      : recognition.state === 'done'
        ? 'correct'
        : 'idle';

  return (
    <div className="flex flex-col items-center gap-6">
      {!settings.simplifiedInstructions && (
        <p className="font-display text-lg font-semibold text-tm-ink-soft">Hold the mic and say this phrase</p>
      )}
      <PinyinDisplay
        hanzi={phrase.hanzi}
        pinyin={phrase.pinyin}
        meaning={phrase.meaning}
        size={settings.fontSizeScale}
        card
      />
      <MicButton
        state={micState}
        onHoldStart={recognition.start}
        onHoldEnd={recognition.stop}
        aria-label="Hold to speak this phrase"
        size="xl"
      />
      <FeedbackState
        status={feedbackStatus}
        message={feedbackStatus === 'correct' ? 'Great speaking!' : undefined}
      />
      {recognition.state === 'done' && (
        <ContinueButton onClick={() => onComplete('correct')} />
      )}
    </div>
  );
}
