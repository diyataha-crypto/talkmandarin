import { useState, type ReactNode } from 'react';
import { LockIcon } from './icons';

interface StubLinkProps {
  label: string;
  description?: string;
  icon?: ReactNode;
  className?: string;
}

/**
 * Visually-styled placeholder for a future external resource link.
 * Rendered as a disabled button (not an <a>, to avoid implying
 * navigation) - clicking shows an inline "coming soon" notice instead
 * of navigating anywhere.
 */
export function StubLink({ label, description, icon, className = '' }: StubLinkProps) {
  const [showHint, setShowHint] = useState(false);

  return (
    <div className={`rounded-tm-md border-2 border-tm-line bg-tm-bg p-4 ${className}`}>
      <button
        type="button"
        role="button"
        aria-disabled="true"
        onClick={() => setShowHint(true)}
        className="flex w-full min-h-11 items-center justify-between gap-3 rounded-tm-sm border-2 border-tm-line bg-tm-card px-4 py-3 text-left font-display text-tm-ink-soft shadow-tm-line focus-visible:outline focus-visible:outline-4 focus-visible:outline-tm-blue"
      >
        <span className="flex items-center gap-2 font-bold">
          {icon}
          {label}
        </span>
        <span className="flex items-center gap-1 rounded-full bg-tm-line px-2 py-1 text-xs font-medium text-tm-ink-soft">
          <LockIcon className="h-3.5 w-3.5" />
          Coming soon
        </span>
      </button>
      {description && <p className="mt-2 text-sm text-tm-ink-soft">{description}</p>}
      {showHint && (
        <p role="status" aria-live="polite" className="mt-2 text-sm text-tm-blue">
          This will link to "{label}" in a future update.
        </p>
      )}
    </div>
  );
}
