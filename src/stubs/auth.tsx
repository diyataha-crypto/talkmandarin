import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

export interface StubUser {
  id: string;
  displayName: string;
  isParent: boolean;
}

interface AuthContextValue {
  user: StubUser | null;
  isAuthenticated: boolean;
  /** Stub sign-in: instantly sets a canned user. No real backend. */
  signIn: () => void;
  /** Stub sign-out: clears the canned user. No real backend. */
  signOut: () => void;
}

const GUEST_USER: StubUser = {
  id: 'guest-family',
  displayName: 'Guest Family',
  isParent: true,
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

/**
 * Stub auth provider. The app starts signed in as a canned "Guest
 * Family" user so it's fully usable without any login flow. Sign-in/out
 * exist for future wiring and have no real backend effect.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<StubUser | null>(GUEST_USER);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: user !== null,
      signIn: () => setUser(GUEST_USER),
      signOut: () => setUser(null),
    }),
    [user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}
