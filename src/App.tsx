import { useState } from 'react';
import type { Lesson, SessionCard } from './data/types';
import type { CardResult } from './components/cards/CardProps';
import { AuthProvider } from './stubs/auth';
import { PersonaProvider } from './state/PersonaContext';
import { SettingsProvider, useSettings } from './state/SettingsContext';
import { LanguageProvider } from './i18n/LanguageContext';
import { ProgressProvider, useProgress } from './state/ProgressContext';
import { VocabListProvider } from './state/VocabListContext';
import { SrsProvider } from './state/SrsContext';
import { HomeScreen } from './screens/HomeScreen';
import { SessionScreen } from './screens/SessionScreen';
import { CompletionScreen } from './screens/CompletionScreen';
import { ParentAreaScreen } from './screens/ParentAreaScreen';
import { FlashcardsScreen } from './screens/FlashcardsScreen';
import { GrammarScreen } from './screens/GrammarScreen';
import { ReadingScreen } from './screens/ReadingScreen';
import { WritingScreen } from './screens/WritingScreen';
import { ConversationScreen } from './screens/ConversationScreen';
import { ProgressScreen } from './screens/ProgressScreen';
import { MyWordsScreen } from './screens/MyWordsScreen';

type View =
  | 'home'
  | 'session'
  | 'completion'
  | 'parent-area'
  | 'flashcards'
  | 'grammar'
  | 'reading'
  | 'writing'
  | 'conversation'
  | 'progress'
  | 'my-words';

interface SessionResult {
  cards: SessionCard[];
  results: Record<string, CardResult>;
}

function AppContent() {
  const [view, setView] = useState<View>('home');
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [sessionResult, setSessionResult] = useState<SessionResult | null>(null);
  const { settings } = useSettings();
  const { recordCardCompletion } = useProgress();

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
        onCardComplete={recordCardCompletion}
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

  if (view === 'parent-area') return <ParentAreaScreen onBackToHome={handleBackToHome} />;
  if (view === 'flashcards') return <FlashcardsScreen onBack={() => setView('home')} />;
  if (view === 'grammar') return <GrammarScreen onBack={() => setView('home')} />;
  if (view === 'reading') return <ReadingScreen onBack={() => setView('home')} />;
  if (view === 'writing') return <WritingScreen onBack={() => setView('home')} />;
  if (view === 'conversation') return <ConversationScreen onBack={() => setView('home')} />;
  if (view === 'progress') return <ProgressScreen onBack={() => setView('home')} />;
  if (view === 'my-words') return <MyWordsScreen onBack={() => setView('home')} />;

  return (
    <HomeScreen
      onSelectLesson={handleSelectLesson}
      onOpenParentArea={() => setView('parent-area')}
      onNavigate={(v) => setView(v as View)}
    />
  );
}

function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <SettingsProvider>
          <PersonaProvider>
            <ProgressProvider>
              <VocabListProvider>
                <SrsProvider>
                  <AppContent />
                </SrsProvider>
              </VocabListProvider>
            </ProgressProvider>
          </PersonaProvider>
        </SettingsProvider>
      </LanguageProvider>
    </AuthProvider>
  );
}

export default App;
