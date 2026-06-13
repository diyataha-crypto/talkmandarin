import { StubLink } from '../components/shared/StubLink';
import { Button } from '../components/shared/Button';
import { LockIcon } from '../components/shared/icons';
import { useAuth } from '../stubs/auth';
import { RESOURCE_LINKS } from '../stubs/links';
import { usePersona, PERSONA_LABELS, type Persona } from '../state/PersonaContext';
import { useSettings, SESSION_LENGTH_OPTIONS } from '../state/SettingsContext';

const PERSONA_ORDER: Persona[] = ['young-child', 'parent-copilot', 'teen-adult'];

interface ParentAreaScreenProps {
  onBackToHome: () => void;
}

export function ParentAreaScreen({ onBackToHome }: ParentAreaScreenProps) {
  const { persona, setPersona } = usePersona();
  const { settings, setSessionLength, setSoundEnabled, setReducedMotion } = useSettings();
  const { user } = useAuth();

  return (
    <main className="flex min-h-screen flex-col items-center gap-8 bg-tm-bg p-6">
      <div className="flex w-full max-w-2xl items-center justify-between">
        <h1 className="font-display text-2xl font-extrabold text-tm-ink">Parent Area</h1>
        <Button color="ghost" onClick={onBackToHome}>
          Back to Home
        </Button>
      </div>

      <section className="w-full max-w-2xl rounded-tm-lg border-2 border-tm-line bg-tm-card p-6">
        <h2 className="mb-3 font-display text-lg font-bold text-tm-ink">Session length</h2>
        <p className="mb-3 text-sm text-tm-ink-soft">How many cards make up one practice session.</p>
        <div className="flex flex-wrap gap-3">
          {SESSION_LENGTH_OPTIONS.map((option) => {
            const isSelected = settings.sessionLength === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => setSessionLength(option.value)}
                aria-pressed={isSelected}
                className={`min-h-12 rounded-tm-md border-2 px-5 py-2 font-display font-bold transition-[transform,box-shadow] duration-75 motion-reduce:transition-none focus-visible:outline focus-visible:outline-4 focus-visible:outline-tm-blue active:translate-y-1 active:shadow-none ${
                  isSelected
                    ? 'translate-y-1 border-tm-teal bg-tm-teal text-white shadow-none'
                    : 'border-tm-line bg-tm-card text-tm-ink shadow-tm-line'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </section>

      <section className="w-full max-w-2xl rounded-tm-lg border-2 border-tm-line bg-tm-card p-6">
        <h2 className="mb-3 font-display text-lg font-bold text-tm-ink">Audio &amp; motion</h2>
        <div className="flex flex-col gap-3">
          <label className="flex min-h-12 items-center justify-between gap-3 rounded-tm-md border-2 border-tm-line bg-tm-bg px-4 py-3">
            <span className="font-display font-bold text-tm-ink">Sound effects &amp; audio</span>
            <input
              type="checkbox"
              checked={settings.soundEnabled}
              onChange={(e) => setSoundEnabled(e.target.checked)}
              className="h-6 w-6 accent-tm-teal"
              aria-label="Toggle sound effects and audio"
            />
          </label>
          <label className="flex min-h-12 items-center justify-between gap-3 rounded-tm-md border-2 border-tm-line bg-tm-bg px-4 py-3">
            <span className="font-display font-bold text-tm-ink">Reduce motion</span>
            <input
              type="checkbox"
              checked={settings.reducedMotion}
              onChange={(e) => setReducedMotion(e.target.checked)}
              className="h-6 w-6 accent-tm-teal"
              aria-label="Toggle reduced motion"
            />
          </label>
        </div>
      </section>

      <section className="w-full max-w-2xl rounded-tm-lg border-2 border-tm-line bg-tm-card p-6">
        <h2 className="mb-3 font-display text-lg font-bold text-tm-ink">Persona</h2>
        <p className="mb-3 text-sm text-tm-ink-soft">Quick-switch the active learner profile.</p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {PERSONA_ORDER.map((option) => {
            const isSelected = option === persona;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setPersona(option)}
                aria-pressed={isSelected}
                className={`min-h-12 rounded-tm-md border-2 px-4 py-3 font-display font-bold transition-[transform,box-shadow] duration-75 motion-reduce:transition-none focus-visible:outline focus-visible:outline-4 focus-visible:outline-tm-blue active:translate-y-1 active:shadow-none ${
                  isSelected
                    ? 'translate-y-1 border-tm-teal bg-tm-teal text-white shadow-none'
                    : 'border-tm-line bg-tm-card text-tm-ink shadow-tm-line'
                }`}
              >
                {PERSONA_LABELS[option]}
              </button>
            );
          })}
        </div>
      </section>

      <section className="w-full max-w-2xl rounded-tm-lg border-2 border-tm-line bg-tm-card p-6">
        <h2 className="mb-3 font-display text-lg font-bold text-tm-ink">Account</h2>
        <p className="mb-3 text-sm text-tm-ink-soft">
          Signed in as <span className="font-display font-bold text-tm-ink">{user?.displayName ?? 'Guest'}</span>
        </p>
        <StubLink
          label="Manage Account"
          description="Account management, sync, and family profiles are coming in a future update."
          icon={<LockIcon className="h-4 w-4" />}
        />
      </section>

      <section className="w-full max-w-2xl rounded-tm-lg border-2 border-tm-line bg-tm-card p-6">
        <h2 className="mb-3 font-display text-lg font-bold text-tm-ink">More resources</h2>
        <div className="flex flex-col gap-3">
          {RESOURCE_LINKS.map((link) => (
            <StubLink key={link.id} label={link.label} description={link.description} />
          ))}
        </div>
      </section>
    </main>
  );
}
