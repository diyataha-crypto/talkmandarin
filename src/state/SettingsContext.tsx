import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export interface AppSettings {
  sessionLength: number;
  soundEnabled: boolean;
  reducedMotion: boolean;
  dailyReminderEnabled: boolean;
}

/** Sentinel session length representing "all cards in the lesson". */
export const ALL_CARDS_LENGTH = 999;

export const SESSION_LENGTH_OPTIONS: { label: string; value: number }[] = [
  { label: '5 cards', value: 5 },
  { label: '8 cards', value: 8 },
  { label: '12 cards', value: 12 },
  { label: '15 cards', value: 15 },
  { label: 'All cards', value: ALL_CARDS_LENGTH },
];

const DEFAULT_SETTINGS: AppSettings = {
  sessionLength: 8,
  soundEnabled: true,
  reducedMotion: false,
  dailyReminderEnabled: false,
};

const STORAGE_KEY = 'talkmandarin.settings';

interface SettingsContextValue {
  settings: AppSettings;
  setSessionLength: (value: number) => void;
  setSoundEnabled: (value: boolean) => void;
  setReducedMotion: (value: boolean) => void;
  setDailyReminderEnabled: (value: boolean) => void;
}

const SettingsContext = createContext<SettingsContextValue | undefined>(undefined);

function loadSettings(): AppSettings {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return DEFAULT_SETTINGS;
  try {
    return { ...DEFAULT_SETTINGS, ...JSON.parse(stored) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<AppSettings>(loadSettings);

  const update = useCallback((partial: Partial<AppSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...partial };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const setSessionLength = useCallback((value: number) => update({ sessionLength: value }), [update]);
  const setSoundEnabled = useCallback((value: boolean) => update({ soundEnabled: value }), [update]);
  const setReducedMotion = useCallback((value: boolean) => update({ reducedMotion: value }), [update]);
  const setDailyReminderEnabled = useCallback((value: boolean) => update({ dailyReminderEnabled: value }), [update]);

  const value = useMemo<SettingsContextValue>(
    () => ({ settings, setSessionLength, setSoundEnabled, setReducedMotion, setDailyReminderEnabled }),
    [settings, setSessionLength, setSoundEnabled, setReducedMotion, setDailyReminderEnabled],
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings(): SettingsContextValue {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used within a SettingsProvider');
  return ctx;
}
