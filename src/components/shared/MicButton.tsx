import type { PointerEvent } from 'react';
import { MicIcon, SpinnerIcon } from './icons';
import { useSettings } from '../../state/SettingsContext';

export type MicButtonState = 'idle' | 'recording' | 'processing';
export type MicButtonSize = 'md' | 'lg' | 'xl';

interface MicButtonProps {
  state: MicButtonState;
  onHoldStart: () => void;
  onHoldEnd: () => void;
  size?: MicButtonSize;
  'aria-label': string;
}

const SIZE_CLASS: Record<MicButtonSize, string> = {
  md: 'h-14 w-14', // 56px
  lg: 'h-16 w-16', // 64px
  xl: 'h-20 w-20', // 80px
};

const ICON_SIZE: Record<MicButtonSize, string> = {
  md: 'h-7 w-7',
  lg: 'h-8 w-8',
  xl: 'h-10 w-10',
};

const STATE_CLASS: Record<MicButtonState, string> = {
  idle: 'bg-tm-red text-white shadow-tm-red hover:brightness-105 active:translate-y-1.5 active:shadow-none',
  recording: 'bg-tm-red text-white shadow-tm-red motion-safe:animate-pulse active:translate-y-1.5 active:shadow-none',
  processing: 'bg-tm-ink-soft text-white shadow-tm-line cursor-wait',
};

/**
 * Hold-to-speak microphone button - the core speaking interaction.
 * Press and hold to record, release to send for (stubbed) recognition.
 */
export function MicButton({
  state,
  onHoldStart,
  onHoldEnd,
  size = 'lg',
  'aria-label': ariaLabel,
}: MicButtonProps) {
  const { settings } = useSettings();
  const disabled = state === 'processing';
  const stateClass =
    state === 'recording' && settings.reducedMotion
      ? STATE_CLASS.recording.replace('motion-safe:animate-pulse', '')
      : STATE_CLASS[state];

  const handlePointerDown = (e: PointerEvent<HTMLButtonElement>) => {
    if (disabled) return;
    e.preventDefault();
    onHoldStart();
  };

  const handlePointerUp = (e: PointerEvent<HTMLButtonElement>) => {
    if (disabled) return;
    e.preventDefault();
    if (state === 'recording') onHoldEnd();
  };

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      aria-pressed={state === 'recording'}
      disabled={disabled}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`relative flex select-none items-center justify-center rounded-full transition-[transform,box-shadow] duration-75 motion-reduce:transition-none focus-visible:outline focus-visible:outline-4 focus-visible:outline-tm-blue ${SIZE_CLASS[size]} ${stateClass}`}
    >
      {state === 'processing' ? (
        <SpinnerIcon className={ICON_SIZE[size]} />
      ) : (
        <MicIcon className={ICON_SIZE[size]} />
      )}
    </button>
  );
}
