import { useMemo, useState } from 'react';
import { ALL_TOPICS, ALL_VOCAB, getVocabByIdGlobal } from '../data';
import type { VocabTopic } from '../data/types';
import { Flashcard } from '../components/flashcards/Flashcard';
import { ScreenHeader } from '../components/shared/ScreenHeader';
import { ProgressBar } from '../components/shared/ProgressBar';
import { useSrs } from '../state/SrsContext';
import { useProgress } from '../state/ProgressContext';
import { useLanguage } from '../i18n/LanguageContext';
import type { SrsGrade } from '../state/srs';

interface FlashcardsScreenProps {
  onBack: () => void;
}

const ALL_VOCAB_TOPIC: VocabTopic = {
  id: 'topic-all',
  title: 'All Vocabulary',
  titleHanzi: '全部词汇',
  description: 'Every word from every lesson and topic.',
  vocab: [],
};

const GRADE_RESULT: Record<SrsGrade, 'correct' | 'incorrect' | 'attempted'> = {
  again: 'incorrect',
  hard: 'attempted',
  good: 'correct',
  easy: 'correct',
};

export function FlashcardsScreen({ onBack }: FlashcardsScreenProps) {
  const { t } = useLanguage();
  const { getDueIds, reviewCard } = useSrs();
  const { recordCardCompletion } = useProgress();
  const [selectedTopic, setSelectedTopic] = useState<VocabTopic | null>(null);
  const [queue, setQueue] = useState<string[] | null>(null);
  const [index, setIndex] = useState(0);

  const topics = useMemo(() => [...ALL_TOPICS, { ...ALL_VOCAB_TOPIC, vocab: ALL_VOCAB }], []);

  const handleSelectTopic = (topic: VocabTopic) => {
    setSelectedTopic(topic);
    setQueue(getDueIds(topic.vocab.map((v) => v.id)));
    setIndex(0);
  };

  const handleGrade = (vocabId: string, grade: SrsGrade) => {
    reviewCard(vocabId, grade);
    recordCardCompletion(GRADE_RESULT[grade]);
    setIndex((i) => i + 1);
  };

  const handleBackToTopics = () => {
    setSelectedTopic(null);
    setQueue(null);
    setIndex(0);
  };

  if (!selectedTopic || !queue) {
    return (
      <main className="flex min-h-screen flex-col items-center gap-8 bg-tm-bg p-6">
        <ScreenHeader title={t('flashcardsTitle')} onBack={onBack} />
        <p className="text-center font-display text-tm-ink-soft">{t('flashcardsSubtitle')}</p>
        <section className="w-full max-w-2xl">
          <h2 className="mb-3 font-display text-lg font-bold text-tm-ink">{t('chooseTopic')}</h2>
          <div className="flex flex-col gap-3">
            {topics.map((topic) => {
              const due = getDueIds(topic.vocab.map((v) => v.id)).length;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => handleSelectTopic(topic)}
                  className="flex min-h-14 items-center justify-between gap-3 rounded-tm-md border-2 border-tm-line bg-tm-card p-4 text-left shadow-tm-line transition-[transform,box-shadow] duration-75 motion-reduce:transition-none focus-visible:outline focus-visible:outline-4 focus-visible:outline-tm-blue active:translate-y-1 active:shadow-none"
                >
                  <span className="flex flex-col gap-1">
                    <span className="font-display text-xl font-bold text-tm-ink">
                      {topic.titleHanzi} · {topic.title}
                    </span>
                    <span className="text-sm text-tm-ink-soft">{topic.description}</span>
                  </span>
                  <span className="shrink-0 rounded-full bg-tm-teal px-3 py-1 font-display text-sm font-bold text-white">
                    {due}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </main>
    );
  }

  const vocabId = queue[index];
  const vocab = vocabId ? getVocabByIdGlobal(vocabId) : undefined;

  return (
    <main className="flex min-h-screen flex-col items-center gap-8 bg-tm-bg p-6">
      <ScreenHeader title={`${selectedTopic.titleHanzi} · ${selectedTopic.title}`} onBack={handleBackToTopics} />
      {vocab ? (
        <>
          <ProgressBar current={index} total={queue.length} />
          <Flashcard key={vocab.id} vocab={vocab} onGrade={(grade) => handleGrade(vocab.id, grade)} />
        </>
      ) : (
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="font-display text-2xl font-bold text-tm-ink">🎉 {t('allCaughtUp')}</p>
        </div>
      )}
    </main>
  );
}
