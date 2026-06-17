import type { VocabTopic } from '../types';

export const topicDailyLife: VocabTopic = {
  id: 'topic-daily-life',
  title: 'Daily Life',
  titleHanzi: '日常生活',
  description: 'Everyday routines from morning to night.',
  vocab: [
    {
      id: 'v-dl-qichuang',
      hanzi: '起床',
      pinyin: [
        { text: 'qi', display: 'qǐ', tone: 3 },
        { text: 'chuang', display: 'chuáng', tone: 2 },
      ],
      meaning: 'to get up / wake up',
      category: 'daily-life',
      audio: { id: 'audio-qichuang', label: 'qi chuang - get up' },
      culturalNote: 'Many families in China start the day early, often before 7am, especially for school and work.',
    },
    {
      id: 'v-dl-chifan',
      hanzi: '吃饭',
      pinyin: [
        { text: 'chi', display: 'chī', tone: 1 },
        { text: 'fan', display: 'fàn', tone: 4 },
      ],
      meaning: 'to eat a meal',
      category: 'daily-life',
      audio: { id: 'audio-chifan', label: 'chi fan - eat a meal' },
      culturalNote: 'Meals are often shared family-style from communal dishes placed in the center of the table.',
    },
    {
      id: 'v-dl-shuajia',
      hanzi: '刷牙',
      pinyin: [
        { text: 'shua', display: 'shuā', tone: 1 },
        { text: 'ya', display: 'yá', tone: 2 },
      ],
      meaning: 'to brush teeth',
      category: 'daily-life',
      audio: { id: 'audio-shuaya', label: 'shua ya - brush teeth' },
    },
    {
      id: 'v-dl-xizao',
      hanzi: '洗澡',
      pinyin: [
        { text: 'xi', display: 'xǐ', tone: 3 },
        { text: 'zao', display: 'zǎo', tone: 3 },
      ],
      meaning: 'to take a shower/bath',
      category: 'daily-life',
      audio: { id: 'audio-xizao', label: 'xi zao - shower' },
    },
    {
      id: 'v-dl-shangban',
      hanzi: '上班',
      pinyin: [
        { text: 'shang', display: 'shàng', tone: 4 },
        { text: 'ban', display: 'bān', tone: 1 },
      ],
      meaning: 'to go to work',
      category: 'daily-life',
      audio: { id: 'audio-shangban', label: 'shang ban - go to work' },
    },
    {
      id: 'v-dl-shuijiao',
      hanzi: '睡觉',
      pinyin: [
        { text: 'shui', display: 'shuì', tone: 4 },
        { text: 'jiao', display: 'jiào', tone: 4 },
      ],
      meaning: 'to sleep',
      category: 'daily-life',
      audio: { id: 'audio-shuijiao', label: 'shui jiao - sleep' },
      culturalNote: "A short afternoon nap (午睡, wǔshuì) after lunch is common in many Chinese households and schools.",
    },
  ],
};
