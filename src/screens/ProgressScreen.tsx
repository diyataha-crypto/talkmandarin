import { ScreenHeader } from '../components/shared/ScreenHeader';
import { StubLink } from '../components/shared/StubLink';
import { BADGES, useProgress } from '../state/ProgressContext';
import { useSettings } from '../state/SettingsContext';
import { useLanguage } from '../i18n/LanguageContext';

interface ProgressScreenProps {
  onBack: () => void;
}

const GOAL_STEP = 5;
const MIN_GOAL = 5;
const MAX_GOAL = 50;

const STEP_BUTTON_CLASS =
  'flex h-9 w-9 items-center justify-center rounded-tm-sm border-2 border-tm-line bg-tm-card font-display text-lg font-bold text-tm-ink shadow-tm-line transition-[transform,box-shadow] duration-75 motion-reduce:transition-none focus-visible:outline focus-visible:outline-4 focus-visible:outline-tm-blue active:translate-y-1 active:shadow-none disabled:cursor-not-allowed disabled:opacity-50';

export function ProgressScreen({ onBack }: ProgressScreenProps) {
  const { t, language } = useLanguage();
  const { state, setDailyGoal } = useProgress();
  const { settings, setDailyReminderEnabled } = useSettings();

  const handleReminderToggle = async (checked: boolean) => {
    if (checked && typeof window !== 'undefined' && 'Notification' in window) {
      const permission = await Notification.requestPermission();
      if (permission !== 'granted') return;
      new Notification('TalkMandarin', { body: "Don't forget today's practice! 加油!" });
    }
    setDailyReminderEnabled(checked);
  };

  const goalPercent = Math.min(100, (state.cardsToday / state.dailyGoal) * 100);

  return (
    <main className="flex min-h-screen flex-col items-center gap-8 bg-tm-bg p-6">
      <ScreenHeader title={t('progressTitle')} onBack={onBack} />
      <p className="text-center font-display text-tm-ink-soft">{t('progressSubtitle')}</p>

      <section className="grid w-full max-w-2xl grid-cols-2 gap-4">
        <div className="flex flex-col items-center gap-1 rounded-tm-lg border-2 border-tm-line bg-tm-card p-5">
          <span className="text-4xl" aria-hidden="true">🔥</span>
          <span className="font-display text-3xl font-extrabold text-tm-ink">{state.streak}</span>
          <span className="text-sm text-tm-ink-soft">{t('currentStreak')}</span>
        </div>
        <div className="flex flex-col items-center gap-1 rounded-tm-lg border-2 border-tm-line bg-tm-card p-5">
          <span className="text-4xl" aria-hidden="true">💎</span>
          <span className="font-display text-3xl font-extrabold text-tm-ink">{state.points}</span>
          <span className="text-sm text-tm-ink-soft">{t('totalPoints')}</span>
        </div>
      </section>

      <section className="w-full max-w-2xl rounded-tm-lg border-2 border-tm-line bg-tm-card p-6">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-tm-ink">{t('dailyGoal')}</h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Decrease daily goal"
              disabled={state.dailyGoal <= MIN_GOAL}
              onClick={() => setDailyGoal(Math.max(MIN_GOAL, state.dailyGoal - GOAL_STEP))}
              className={STEP_BUTTON_CLASS}
            >
              −
            </button>
            <span className="min-w-8 text-center font-display font-bold text-tm-ink">{state.dailyGoal}</span>
            <button
              type="button"
              aria-label="Increase daily goal"
              disabled={state.dailyGoal >= MAX_GOAL}
              onClick={() => setDailyGoal(Math.min(MAX_GOAL, state.dailyGoal + GOAL_STEP))}
              className={STEP_BUTTON_CLASS}
            >
              +
            </button>
          </div>
        </div>
        <div className="h-[18px] overflow-hidden rounded-full bg-tm-line">
          <div
            className="h-full rounded-full bg-tm-green transition-all motion-reduce:transition-none"
            style={{ width: `${goalPercent}%` }}
          />
        </div>
        <p className="mt-1 text-sm text-tm-ink-soft">
          {state.cardsToday} / {state.dailyGoal} {t('cardsToday')}
        </p>
      </section>

      <section className="w-full max-w-2xl rounded-tm-lg border-2 border-tm-line bg-tm-card p-6">
        <label className="flex min-h-12 items-center justify-between gap-3">
          <span className="font-display font-bold text-tm-ink">{t('dailyReminder')}</span>
          <input
            type="checkbox"
            checked={settings.dailyReminderEnabled}
            onChange={(e) => handleReminderToggle(e.target.checked)}
            className="h-6 w-6 accent-tm-teal"
            aria-label={t('dailyReminder')}
          />
        </label>
      </section>

      <section className="w-full max-w-2xl rounded-tm-lg border-2 border-tm-line bg-tm-card p-6">
        <h2 className="mb-3 font-display text-lg font-bold text-tm-ink">{t('yourBadges')}</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {BADGES.map((badge) => {
            const earned = state.earnedBadgeIds.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`flex flex-col items-center gap-1 rounded-tm-md border-2 p-3 text-center ${
                  earned ? 'border-tm-gold bg-tm-pink' : 'border-tm-line bg-tm-bg opacity-50'
                }`}
              >
                <span className="text-3xl" aria-hidden="true">{badge.icon}</span>
                <span className="font-display text-sm font-bold text-tm-ink">{badge.name[language]}</span>
                <span className="text-xs text-tm-ink-soft">{badge.description[language]}</span>
              </div>
            );
          })}
        </div>
      </section>

      <section className="w-full max-w-2xl">
        <StubLink label="Leaderboards & Friends" description={t('socialComingSoon')} />
      </section>
    </main>
  );
}
