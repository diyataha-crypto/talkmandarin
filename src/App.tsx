import { useState } from 'react';
import type { Lesson, SessionCard } from './data/types';
import type { CardResult } from './components/cards/CardProps';
import { AuthProvider } from './stubs/auth';
import { PersonaProvider } from './state/PersonaContext';
import { SettingsProvider, useSettings } from './state/SettingsContext';
import { HomeScreen } from './screens/HomeScreen';
import { SessionScreen } from './screens/SessionScreen';
import { CompletionScreen } from './screens/CompletionScreen';
import { ParentAreaScreen } from './screens/ParentAreaScreen';

type View = 'home' | 'session' | 'completion' | 'parent-area';

interface SessionResult {
  cards: SessionCard[];
  results: Record<string, CardResult>;
}

function AppContent() {
  const [view, setView] = useState<View>('home');
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [sessionResult, setSessionResult] = useState<SessionResult | null>(null);
  const { settings } = useSettings();

  const handleSelectLesson = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    setSessionResult(null);
    setView('session');
  };

  const handleSessionComplete = (cards: SessionCard[], results: Record<string, CardResult>) => {
    setSessionResult({ cards, results });
    setView('completion');
  };

  const handleBackToHome = () => {
    setSelectedLesson(null);
    setSessionResult(null);
    setView('home');
  };

  const handleTryAgain = () => {
    setSessionResult(null);
    setView('session');
  };

  if (view === 'session' && selectedLesson) {
    return (
      <SessionScreen
        lesson={selectedLesson}
        sessionLength={settings.sessionLength}
        onExit={handleBackToHome}
        onComplete={handleSessionComplete}
      />
    );
  }

  if (view === 'completion' && selectedLesson && sessionResult) {
    return (
      <CompletionScreen
        lesson={selectedLesson}
        cards={sessionResult.cards}
        results={sessionResult.results}
        onTryAgain={handleTryAgain}
        onBackToHome={handleBackToHome}
      />
    );
  }

  if (view === 'parent-area') {
    return <ParentAreaScreen onBackToHome={handleBackToHome} />;
  }

  return <HomeScreen onSelectLesson={handleSelectLesson} onOpenParentArea={() => setView('parent-area')} />;
}

function App() {
  return (
    <AuthProvider>
      <SettingsProvider>
        <PersonaProvider>
          <AppContent />
        </PersonaProvider>
      </SettingsProvider>
    </AuthProvider>
  );
}

export default App;
