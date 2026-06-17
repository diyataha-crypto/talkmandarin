import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

const STORAGE_KEY = 'talkmandarin.myWords';

interface VocabListContextValue {
  bookmarkedIds: string[];
  isBookmarked: (vocabId: string) => boolean;
  toggleBookmark: (vocabId: string) => void;
}

const VocabListContext = createContext<VocabListContextValue | undefined>(undefined);

function loadBookmarks(): string[] {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return [];
  try {
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

export function VocabListProvider({ children }: { children: ReactNode }) {
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(loadBookmarks);

  const toggleBookmark = useCallback((vocabId: string) => {
    setBookmarkedIds((prev) => {
      const next = prev.includes(vocabId)
        ? prev.filter((id) => id !== vocabId)
        : [...prev, vocabId];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const isBookmarked = useCallback(
    (vocabId: string) => bookmarkedIds.includes(vocabId),
    [bookmarkedIds],
  );

  const value = useMemo<VocabListContextValue>(
    () => ({ bookmarkedIds, isBookmarked, toggleBookmark }),
    [bookmarkedIds, isBookmarked, toggleBookmark],
  );

  return <VocabListContext.Provider value={value}>{children}</VocabListContext.Provider>;
}

export function useVocabList(): VocabListContextValue {
  const ctx = useContext(VocabListContext);
  if (!ctx) throw new Error('useVocabList must be used within a VocabListProvider');
  return ctx;
}
