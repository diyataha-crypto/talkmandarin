import { useEffect, useState } from 'react';
import { DIALOGUES } from '../data/dialogues/dialogues';
import type { Dialogue, DialogueNode } from '../data/types';
import { AudioButton } from '../components/shared/AudioButton';
import { ScreenHeader } from '../components/shared/ScreenHeader';
import { Button } from '../components/shared/Button';
import { TONE_TEXT_CLASS, TONE_LABEL } from '../constants/toneColors';
import { usePlayAudio } from '../stubs/audio';
import { useProgress } from '../state/ProgressContext';
import { useLanguage } from '../i18n/LanguageContext';

interface ConversationScreenProps {
  onBack: () => void;
}

function PinyinRow({ pinyin }: { pinyin: { display: string; tone: 1 | 2 | 3 | 4 | 5 }[] }) {
  return (
    <div className="flex flex-wrap gap-x-1.5 gap-y-0.5 font-body text-sm font-extrabold">
      {pinyin.map((s, i) => (
        <span key={i} className={TONE_TEXT_CLASS[s.tone]} aria-label={`${s.display}, ${TONE_LABEL[s.tone]}`}>
          {s.display}
        </span>
      ))}
    </div>
  );
}

export function ConversationScreen({ onBack }: ConversationScreenProps) {
  const { t } = useLanguage();
  const playAudio = usePlayAudio();
  const { recordCardCompletion } = useProgress();
  const [selectedDialogue, setSelectedDialogue] = useState<Dialogue | null>(null);
  const [currentNodeId, setCurrentNodeId] = useState<string | null>(null);
  const [history, setHistory] = useState<DialogueNode[]>([]);
  const [done, setDone] = useState(false);

  const currentNode = selectedDialogue?.nodes.find((n) => n.id === currentNodeId) ?? null;

  useEffect(() => {
    if (currentNode) {
      playAudio(currentNode.npcLine.hanzi);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentNodeId]);

  const handleSelectDialogue = (dialogue: Dialogue) => {
    setSelectedDialogue(dialogue);
    setCurrentNodeId(dialogue.startNodeId);
    setHistory([]);
    setDone(false);
  };

  const handleChoice = (nextNodeId: string | null) => {
    if (!currentNode) return;
    setHistory((prev) => [...prev, currentNode]);
    if (!nextNodeId) {
      setDone(true);
      recordCardCompletion('attempted');
      return;
    }
    const nextNode = selectedDialogue?.nodes.find((n) => n.id === nextNodeId);
    if (!nextNode) {
      setDone(true);
      recordCardCompletion('attempted');
      return;
    }
    setCurrentNodeId(nextNodeId);
    if (nextNode.choices.length === 0) {
      setHistory((prev) => [...prev, currentNode, nextNode]);
      setDone(true);
      recordCardCompletion('attempted');
    }
  };

  const handleReset = () => {
    if (selectedDialogue) {
      setCurrentNodeId(selectedDialogue.startNodeId);
      setHistory([]);
      setDone(false);
    }
  };

  if (!selectedDialogue) {
    return (
      <main className="flex min-h-screen flex-col items-center gap-8 bg-tm-bg p-6">
        <ScreenHeader title={t('conversationTitle')} onBack={onBack} />
        <p className="text-center font-display text-tm-ink-soft">{t('conversationSubtitle')}</p>
        <section className="w-full max-w-2xl">
          <h2 className="mb-3 font-display text-lg font-bold text-tm-ink">{t('chooseDialogue')}</h2>
          <div className="flex flex-col gap-3">
            {DIALOGUES.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => handleSelectDialogue(d)}
                className="flex min-h-14 flex-col items-start gap-1 rounded-tm-md border-2 border-tm-line bg-tm-card p-4 text-left shadow-tm-line transition-[transform,box-shadow] duration-75 motion-reduce:transition-none focus-visible:outline focus-visible:outline-4 focus-visible:outline-tm-blue active:translate-y-1 active:shadow-none"
              >
                <span className="font-display text-xl font-bold text-tm-ink">{d.titleHanzi} · {d.title}</span>
                <span className="text-sm text-tm-ink-soft">{d.description}</span>
              </button>
            ))}
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center gap-8 bg-tm-bg p-6">
      <ScreenHeader title={`${selectedDialogue.titleHanzi} · ${selectedDialogue.title}`} onBack={() => setSelectedDialogue(null)} />

      <div className="flex w-full max-w-md flex-col gap-4">
        {history.map((node, i) => (
          <div key={i} className="flex flex-col gap-2">
            <div className="self-start rounded-tm-lg rounded-tl-none border-2 border-tm-line bg-tm-card p-3 text-left">
              <span className="font-cn text-xl text-tm-ink">{node.npcLine.hanzi}</span>
              <p className="mt-1 text-xs text-tm-ink-soft">{node.npcLine.meaning}</p>
            </div>
          </div>
        ))}

        {currentNode && !done && (
          <>
            <div className="flex items-start gap-2 self-start">
              <div className="self-start rounded-tm-lg rounded-tl-none border-2 border-tm-line bg-tm-card p-3">
                <span className="font-cn text-xl text-tm-ink">{currentNode.npcLine.hanzi}</span>
                <PinyinRow pinyin={currentNode.npcLine.pinyin} />
                <p className="mt-1 text-xs text-tm-ink-soft">{currentNode.npcLine.meaning}</p>
              </div>
              <AudioButton
                aria-label={`Play: ${currentNode.npcLine.meaning}`}
                onClick={() => playAudio(currentNode.npcLine.hanzi)}
                size="md"
              />
            </div>

            <div className="flex flex-col gap-2 self-end">
              {currentNode.choices.map((choice, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleChoice(choice.nextNodeId)}
                  className="self-end rounded-tm-lg rounded-tr-none border-2 border-tm-blue bg-tm-blue p-3 text-left text-white shadow-tm-blue transition-[transform,box-shadow] duration-75 focus-visible:outline focus-visible:outline-4 focus-visible:outline-tm-blue active:translate-y-1 active:shadow-none"
                >
                  <span className="font-cn text-lg">{choice.line.hanzi}</span>
                  <p className="mt-1 text-xs text-white/80">{choice.line.meaning}</p>
                </button>
              ))}
            </div>
          </>
        )}

        {done && (
          <div className="flex flex-col items-center gap-4 rounded-tm-lg border-2 border-tm-green bg-tm-card p-6 text-center">
            <p className="font-display text-2xl font-extrabold text-tm-green">🎉 {t('dialogueComplete')}</p>
            <div className="flex gap-3">
              <Button color="teal" onClick={handleReset}>{t('tryAgain')}</Button>
              <Button color="ghost" onClick={() => setSelectedDialogue(null)}>{t('back')}</Button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
