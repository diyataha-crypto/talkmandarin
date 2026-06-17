import type { VocabTopic } from '../types';

export const topicWork: VocabTopic = {
  id: 'topic-work',
  title: 'Work',
  titleHanzi: '工作',
  description: 'Vocabulary for the office and workplace.',
  vocab: [
    {
      id: 'v-wk-gongzuo',
      hanzi: '工作',
      pinyin: [
        { text: 'gong', display: 'gōng', tone: 1 },
        { text: 'zuo', display: 'zuò', tone: 4 },
      ],
      meaning: 'work / job',
      category: 'work',
      audio: { id: 'audio-gongzuo', label: 'gong zuo - work' },
    },
    {
      id: 'v-wk-gongsi',
      hanzi: '公司',
      pinyin: [
        { text: 'gong', display: 'gōng', tone: 1 },
        { text: 'si', display: 'sī', tone: 1 },
      ],
      meaning: 'company',
      category: 'work',
      audio: { id: 'audio-gongsi', label: 'gong si - company' },
    },
    {
      id: 'v-wk-tongshi',
      hanzi: '同事',
      pinyin: [
        { text: 'tong', display: 'tóng', tone: 2 },
        { text: 'shi', display: 'shì', tone: 4 },
      ],
      meaning: 'colleague',
      category: 'work',
      audio: { id: 'audio-tongshi', label: 'tong shi - colleague' },
    },
    {
      id: 'v-wk-laoban',
      hanzi: '老板',
      pinyin: [
        { text: 'lao', display: 'lǎo', tone: 3 },
        { text: 'ban', display: 'bǎn', tone: 3 },
      ],
      meaning: 'boss',
      category: 'work',
      audio: { id: 'audio-laoban', label: 'lao ban - boss' },
      culturalNote: 'Addressing your boss directly by name can feel too casual - many use a title instead, like 王总 (Manager Wang).',
    },
    {
      id: 'v-wk-kaihui',
      hanzi: '开会',
      pinyin: [
        { text: 'kai', display: 'kāi', tone: 1 },
        { text: 'hui', display: 'huì', tone: 4 },
      ],
      meaning: 'to have a meeting',
      category: 'work',
      audio: { id: 'audio-kaihui', label: 'kai hui - meeting' },
    },
    {
      id: 'v-wk-diannao',
      hanzi: '电脑',
      pinyin: [
        { text: 'dian', display: 'diàn', tone: 4 },
        { text: 'nao', display: 'nǎo', tone: 3 },
      ],
      meaning: 'computer',
      category: 'work',
      audio: { id: 'audio-diannao', label: 'dian nao - computer' },
    },
  ],
};
