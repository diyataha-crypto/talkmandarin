import type { VocabTopic } from '../types';

export const topicTravel: VocabTopic = {
  id: 'topic-travel',
  title: 'Travel',
  titleHanzi: '旅行',
  description: 'Words for getting around and exploring.',
  vocab: [
    {
      id: 'v-tr-feiji',
      hanzi: '飞机',
      pinyin: [
        { text: 'fei', display: 'fēi', tone: 1 },
        { text: 'ji', display: 'jī', tone: 1 },
      ],
      meaning: 'airplane',
      category: 'travel',
      audio: { id: 'audio-feiji', label: 'fei ji - airplane' },
    },
    {
      id: 'v-tr-huoche',
      hanzi: '火车',
      pinyin: [
        { text: 'huo', display: 'huǒ', tone: 3 },
        { text: 'che', display: 'chē', tone: 1 },
      ],
      meaning: 'train',
      category: 'travel',
      audio: { id: 'audio-huoche', label: 'huo che - train' },
      culturalNote: "China's high-speed rail network (高铁, gāotiě) connects most major cities and is a popular way to travel.",
    },
    {
      id: 'v-tr-huzhao',
      hanzi: '护照',
      pinyin: [
        { text: 'hu', display: 'hù', tone: 4 },
        { text: 'zhao', display: 'zhào', tone: 4 },
      ],
      meaning: 'passport',
      category: 'travel',
      audio: { id: 'audio-huzhao', label: 'hu zhao - passport' },
    },
    {
      id: 'v-tr-jiudian',
      hanzi: '酒店',
      pinyin: [
        { text: 'jiu', display: 'jiǔ', tone: 3 },
        { text: 'dian', display: 'diàn', tone: 4 },
      ],
      meaning: 'hotel',
      category: 'travel',
      audio: { id: 'audio-jiudian', label: 'jiu dian - hotel' },
    },
    {
      id: 'v-tr-xingli',
      hanzi: '行李',
      pinyin: [
        { text: 'xing', display: 'xíng', tone: 2 },
        { text: 'li', display: 'lǐ', tone: 3 },
      ],
      meaning: 'luggage',
      category: 'travel',
      audio: { id: 'audio-xingli', label: 'xing li - luggage' },
    },
    {
      id: 'v-tr-ditu',
      hanzi: '地图',
      pinyin: [
        { text: 'di', display: 'dì', tone: 4 },
        { text: 'tu', display: 'tú', tone: 2 },
      ],
      meaning: 'map',
      category: 'travel',
      audio: { id: 'audio-ditu', label: 'di tu - map' },
    },
  ],
};
