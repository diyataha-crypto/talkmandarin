import { topicDailyLife } from './topic-daily-life';
import { topicWork } from './topic-work';
import { topicTravel } from './topic-travel';
import type { VocabTopic, VocabItem } from '../types';

export const ALL_TOPICS: VocabTopic[] = [topicDailyLife, topicWork, topicTravel];

export const getTopicById = (id: string): VocabTopic | undefined =>
  ALL_TOPICS.find((topic) => topic.id === id);

export const ALL_TOPIC_VOCAB: VocabItem[] = ALL_TOPICS.flatMap((topic) => topic.vocab);
