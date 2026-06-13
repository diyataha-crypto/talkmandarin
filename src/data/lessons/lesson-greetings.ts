import type { Lesson } from '../types';

export const lessonGreetings: Lesson = {
  id: 'lesson-greetings',
  title: 'Greetings',
  titleHanzi: '问候语',
  description: 'Learn how to say hello, goodbye, and introduce yourself.',
  vocab: [
    {
      id: 'v-nihao',
      hanzi: '你好',
      pinyin: [
        { text: 'ni', display: 'nǐ', tone: 3 },
        { text: 'hao', display: 'hǎo', tone: 3 },
      ],
      meaning: 'Hello',
      category: 'greetings',
      audio: { id: 'audio-nihao', label: 'ni hao - hello' },
      image: { id: 'img-wave', alt: 'A friendly person waving hello' },
    },
    {
      id: 'v-zaijian',
      hanzi: '再见',
      pinyin: [
        { text: 'zai', display: 'zài', tone: 4 },
        { text: 'jian', display: 'jiàn', tone: 4 },
      ],
      meaning: 'Goodbye',
      category: 'greetings',
      audio: { id: 'audio-zaijian', label: 'zai jian - goodbye' },
      image: { id: 'img-wave-goodbye', alt: 'A person waving goodbye' },
    },
    {
      id: 'v-xiexie',
      hanzi: '谢谢',
      pinyin: [
        { text: 'xie', display: 'xiè', tone: 4 },
        { text: 'xie', display: 'xie', tone: 5 },
      ],
      meaning: 'Thank you',
      category: 'greetings',
      audio: { id: 'audio-xiexie', label: 'xie xie - thank you' },
      image: { id: 'img-thanks', alt: 'A person with hands together saying thank you' },
    },
    {
      id: 'v-wojiao',
      hanzi: '我叫',
      pinyin: [
        { text: 'wo', display: 'wǒ', tone: 3 },
        { text: 'jiao', display: 'jiào', tone: 4 },
      ],
      meaning: 'My name is...',
      category: 'greetings',
      audio: { id: 'audio-wojiao', label: 'wo jiao - my name is' },
      example: {
        hanzi: '我叫小熊',
        pinyin: [
          { text: 'wo', display: 'wǒ', tone: 3 },
          { text: 'jiao', display: 'jiào', tone: 4 },
          { text: 'xiao', display: 'xiǎo', tone: 3 },
          { text: 'xiong', display: 'xióng', tone: 2 },
        ],
        meaning: 'My name is Xiaoxiong (Little Bear)',
      },
    },
    {
      id: 'v-qing',
      hanzi: '请',
      pinyin: [{ text: 'qing', display: 'qǐng', tone: 3 }],
      meaning: 'Please',
      category: 'greetings',
      audio: { id: 'audio-qing', label: 'qing - please' },
    },
  ],
  cards: [
    { id: 'c1', type: 'listen-repeat', vocabId: 'v-nihao' },
    { id: 'c2', type: 'listen-repeat', vocabId: 'v-zaijian' },
    { id: 'c3', type: 'speak-phrase', vocabId: 'v-nihao' },
    {
      id: 'c4',
      type: 'true-false',
      vocabId: 'v-xiexie',
      statement: {
        hanzi: '谢谢',
        pinyin: [
          { text: 'xie', display: 'xiè', tone: 4 },
          { text: 'xie', display: 'xie', tone: 5 },
        ],
        meaning: 'Goodbye',
        meaningShown: 'Goodbye',
      },
      isTrue: false,
    },
    {
      id: 'c5',
      type: 'multiple-choice-meaning',
      vocabId: 'v-wojiao',
      choiceVocabIds: ['v-wojiao', 'v-nihao', 'v-qing'],
      correctVocabId: 'v-wojiao',
    },
    { id: 'c6', type: 'speak-phrase', vocabId: 'v-xiexie' },
    {
      id: 'c7',
      type: 'free-speak',
      prompt: 'Introduce yourself! Try saying 你好 and 我叫...',
      relatedVocabIds: ['v-nihao', 'v-wojiao'],
    },
  ],
};
