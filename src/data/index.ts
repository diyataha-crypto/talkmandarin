import { lessonGreetings } from './lessons/lesson-greetings';
import { lessonNumbersAnimals } from './lessons/lesson-numbers-animals';
import type { Lesson } from './types';

export const ALL_LESSONS: Lesson[] = [lessonGreetings, lessonNumbersAnimals];

export const getLessonById = (id: string): Lesson | undefined =>
  ALL_LESSONS.find((lesson) => lesson.id === id);

export const getVocabById = (lesson: Lesson, vocabId: string) =>
  lesson.vocab.find((v) => v.id === vocabId);

export * from './types';
