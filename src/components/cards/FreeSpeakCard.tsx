import { useMemo } from 'react';
import type { FreeSpeakCard as FreeSpeakCardData } from '../../data/types';
import { getVocabById } from '../../data';
import { PinyinDisplay } from '../shared/PinyinDisplay';
import { MicButton, type MicButtonState } from '../shared/MicButton';
import { FeedbackState, type FeedbackStatus } from '../shared/FeedbackState';
import { ContinueButton } from '../shared/ContinueButton';
import { useSpeechRecognition } from '../../stubs/speechRecognition';
import { usePersona } from '../../state/PersonaContext';
import { ATTEMPTED_MESSAGES, UNSUPPORTED_MESSAGE, pickRandom } from '../../constants/feedbackMessages';
import type { CardComponentProps } from './CardProps';

export function FreeSpeakCard({
  card,
  lesson,
  onComplete,
}: CardComponentProps<FreeSpeakCardData>) {
  const recognition = useSpeechRecognition();
  const { settings } = usePersona();
  const relatedVocab = card.relatedVocabIds
    .map((id) => getVocabById(lesson, id))
    .filter((v) => v !== undefined);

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

  const message = useMemo(() => {
    if (!recognition.result) return undefined;
    return pickRandom(ATTEMPTED_MESSAGES);
  }, [recognition.result]);

  return (
    <div className="flex flex-col items-center gap-6">
      {!settings.simplifiedInstructions && (
        <p className="font-display text-lg font-semibold text-tm-ink-soft">Free Speak</p>
      )}
      <p className="max-w-md text-center text-xl text-tm-ink">{card.prompt}</p>
      {relatedVocab.length > 0 && (
        <div className="flex flex-wrap justify-center gap-4">
          {relatedVocab.map((v) => (
            <PinyinDisplay
              key={v.id}
              hanzi={v.hanzi}
              pinyin={v.pinyin}
              meaning={v.meaning}
              size="sm"
            />
          ))}
        </div>
      )}
      {recognition.supported ? (
        <MicButton
          state={micState}
          onHoldStart={recognition.start}
          onHoldEnd={recognition.stop}
          aria-label="Hold to speak freely"
          size="xl"
        />
      ) : (
        <p className="max-w-sm text-center text-sm text-tm-ink-soft">{UNSUPPORTED_MESSAGE}</p>
      )}
      <FeedbackState status={feedbackStatus} message={message} />
      {(recognition.state === 'done' || !recognition.supported) && (
        <ContinueButton onClick={() => onComplete('attempted')} />
      )}
    </div>
  );
}
