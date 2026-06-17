import { lessonGreetings } from './lessons/lesson-greetings';
import { lessonNumbersAnimals } from './lessons/lesson-numbers-animals';
import { ALL_TOPIC_VOCAB } from './topics';
import type { Lesson, VocabItem } from './types';

export const ALL_LESSONS: Lesson[] = [lessonGreetings, lessonNumbersAnimals];

export const getLessonById = (id: string): Lesson | undefined =>
  ALL_LESSONS.find((lesson) => lesson.id === id);

export const getVocabById = (lesson: Lesson, vocabId: string) =>
  lesson.vocab.find((v) => v.id === vocabId);

/** Every vocab item across all lessons and topics, deduplicated by id. */
export const ALL_VOCAB: VocabItem[] = (() => {
  const seen = new Map<string, VocabItem>();
  for (const item of [...ALL_LESSONS.flatMap((l) => l.vocab), ...ALL_TOPIC_VOCAB]) {
    if (!seen.has(item.id)) seen.set(item.id, item);
  }
  return [...seen.values()];
})();

export const getVocabByIdGlobal = (vocabId: string): VocabItem | undefined =>
  ALL_VOCAB.find((v) => v.id === vocabId);

export * from './topics';
export * from './types';
