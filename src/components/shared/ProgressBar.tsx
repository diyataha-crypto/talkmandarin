import { useSettings } from '../../state/SettingsContext';
import { StarIcon } from './icons';

interface ProgressBarProps {
  current: number;
  total: number;
}

/** Session progress bar - shows how many cards remain in the lesson, plus reward stars. */
export function ProgressBar({ current, total }: ProgressBarProps) {
  const { settings } = useSettings();
  const percent = total > 0 ? Math.min(100, (current / total) * 100) : 0;
  const starsOn = total > 0 ? Math.min(3, Math.floor((current / total) * 3)) : 0;

  return (
    <div className="w-full max-w-md">
      <div className="flex items-center gap-3">
        <div
          role="progressbar"
          aria-valuenow={current}
          aria-valuemin={0}
          aria-valuemax={total}
          aria-label={`Card ${Math.min(current + 1, total)} of ${total}`}
          className="h-[18px] flex-1 overflow-hidden rounded-full bg-tm-line"
        >
          <div
            className={`h-full rounded-full bg-tm-green motion-reduce:transition-none ${settings.reducedMotion ? '' : 'transition-all'}`}
            style={{ width: `${percent}%` }}
          />
        </div>
        <div className="flex gap-1" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <StarIcon key={i} className={`h-5 w-5 ${i < starsOn ? 'text-tm-gold' : 'text-tm-line'}`} />
          ))}
        </div>
      </div>
      <p className="mt-1 text-center text-sm text-tm-ink-soft">
        {Math.min(current + 1, total)} / {total}
      </p>
    </div>
  );
}
