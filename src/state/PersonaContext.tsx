import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type Persona = 'young-child' | 'parent-copilot' | 'teen-adult';

export interface PersonaSettings {
  /** Drives the size of the primary hanzi/pinyin display in cards. */
  fontSizeScale: 'lg' | 'md';
  /** Whether cards show their text instructions, or rely on icons/audio. */
  simplifiedInstructions: boolean;
  /** Whether prompt audio plays automatically when a card appears. */
  autoPlayAudio: boolean;
}

export const PERSONA_SETTINGS: Record<Persona, PersonaSettings> = {
  'young-child': { fontSizeScale: 'lg', simplifiedInstructions: true, autoPlayAudio: true },
  'parent-copilot': { fontSizeScale: 'md', simplifiedInstructions: false, autoPlayAudio: false },
  'teen-adult': { fontSizeScale: 'md', simplifiedInstructions: false, autoPlayAudio: false },
};

export const PERSONA_LABELS: Record<Persona, string> = {
  'young-child': 'Young Learner',
  'parent-copilot': 'Parent & Child',
  'teen-adult': 'Teen / Adult',
};

interface PersonaContextValue {
  persona: Persona;
  setPersona: (persona: Persona) => void;
  settings: PersonaSettings;
}

const STORAGE_KEY = 'talkmandarin.persona';
const DEFAULT_PERSONA: Persona = 'parent-copilot';

const PersonaContext = createContext<PersonaContextValue | undefined>(undefined);

function loadPersona(): Persona {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored && stored in PERSONA_SETTINGS ? (stored as Persona) : DEFAULT_PERSONA;
}

export function PersonaProvider({ children }: { children: ReactNode }) {
  const [persona, setPersonaState] = useState<Persona>(loadPersona);

  const setPersona = useCallback((next: Persona) => {
    setPersonaState(next);
    localStorage.setItem(STORAGE_KEY, next);
  }, []);

  const value = useMemo<PersonaContextValue>(
    () => ({ persona, setPersona, settings: PERSONA_SETTINGS[persona] }),
    [persona, setPersona],
  );

  return <PersonaContext.Provider value={value}>{children}</PersonaContext.Provider>;
}

export function usePersona(): PersonaContextValue {
  const ctx = useContext(PersonaContext);
  if (!ctx) throw new Error('usePersona must be used within a PersonaProvider');
  return ctx;
}
