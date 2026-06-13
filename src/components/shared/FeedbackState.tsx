import { CheckIcon, MicIcon, XIcon } from './icons';
import { useSettings } from '../../state/SettingsContext';

export type FeedbackStatus = 'idle' | 'correct' | 'incorrect' | 'speaking';

interface FeedbackStateProps {
  status: FeedbackStatus;
  message?: string;
  className?: string;
}

const DEFAULT_MESSAGE: Record<FeedbackStatus, string> = {
  idle: '',
  correct: 'Great job!',
  incorrect: 'Try again!',
  speaking: 'Listening...',
};

const STATUS_CLASS: Record<FeedbackStatus, string> = {
  idle: '',
  correct: 'bg-green-100 text-green-800',
  incorrect: 'bg-red-100 text-red-800',
  speaking: 'bg-sky-100 text-sky-800',
};

/**
 * Visual + accessible feedback banner shared across check cards and the
 * speaking flow. role="status" + aria-live announces the result to
 * screen readers as soon as it changes.
 */
export function FeedbackState({ status, message, className = '' }: FeedbackStateProps) {
  const { settings } = useSettings();

  if (status === 'idle') return null;

  const text = message ?? DEFAULT_MESSAGE[status];

  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex items-center justify-center gap-2 rounded-full px-4 py-2 text-lg font-semibold ${STATUS_CLASS[status]} ${className}`}
    >
      {status === 'correct' && <CheckIcon className="h-6 w-6" />}
      {status === 'incorrect' && <XIcon className="h-6 w-6" />}
      {status === 'speaking' && (
        <MicIcon className={`h-6 w-6 ${settings.reducedMotion ? '' : 'motion-safe:animate-pulse'}`} />
      )}
      <span>{text}</span>
    </div>
  );
}
