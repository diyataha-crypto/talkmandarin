import { useEffect } from 'react';
import type { ListenRepeatCard as ListenRepeatCardData } from '../../data/types';
import { getVocabById } from '../../data';
import { PinyinDisplay } from '../shared/PinyinDisplay';
import { MicButton, type MicButtonState } from '../shared/MicButton';
import { FeedbackState, type FeedbackStatus } from '../shared/FeedbackState';
import { AudioButton } from '../shared/AudioButton';
import { ContinueButton } from '../shared/ContinueButton';
import { usePlayAudio } from '../../stubs/audio';
import { useSpeechRecognition } from '../../stubs/speechRecognition';
import { usePersona } from '../../state/PersonaContext';
import type { CardComponentProps } from './CardProps';

export function ListenRepeatCard({
  card,
  lesson,
  onComplete,
}: CardComponentProps<ListenRepeatCardData>) {
  const vocab = getVocabById(lesson, card.vocabId);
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

  if (!vocab) return null;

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
        <p className="font-display text-lg font-semibold text-tm-ink-soft">Listen, then repeat!</p>
      )}
      <PinyinDisplay hanzi={vocab.hanzi} pinyin={vocab.pinyin} meaning={vocab.meaning} size={settings.fontSizeScale} card />
      <AudioButton
        aria-label={`Play audio for ${vocab.meaning}`}
        onClick={() => vocab.audio && playAudio(vocab.audio)}
      />
      <MicButton
        state={micState}
        onHoldStart={recognition.start}
        onHoldEnd={recognition.stop}
        aria-label="Hold to repeat"
        size="xl"
      />
      <FeedbackState status={feedbackStatus} message={feedbackStatus === 'correct' ? 'Nice job!' : undefined} />
      {recognition.state === 'done' && (
        <ContinueButton onClick={() => onComplete('attempted')} />
      )}
    </div>
  );
}
