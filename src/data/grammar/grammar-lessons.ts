import type { GrammarPoint } from '../types';

export const GRAMMAR_LESSONS: GrammarPoint[] = [
  {
    id: 'g-de',
    title: 'Possession & Description with 的',
    titleHanzi: '的',
    hskLevel: 1,
    explanation:
      '的 (de) connects a modifier to the noun it describes - similar to "\'s" or "that... " in English. Use it to show possession (我的 - "my") or to link a description to a noun.',
    examples: [
      {
        hanzi: '我的猫',
        pinyin: [
          { text: 'wo', display: 'wǒ', tone: 3 },
          { text: 'de', display: 'de', tone: 5 },
          { text: 'mao', display: 'māo', tone: 1 },
        ],
        meaning: 'my cat',
      },
      {
        hanzi: '红色的苹果',
        pinyin: [
          { text: 'hong', display: 'hóng', tone: 2 },
          { text: 'se', display: 'sè', tone: 4 },
          { text: 'de', display: 'de', tone: 5 },
          { text: 'ping', display: 'píng', tone: 2 },
          { text: 'guo', display: 'guǒ', tone: 3 },
        ],
        meaning: 'the red apple',
      },
    ],
  },
  {
    id: 'g-ma',
    title: 'Yes/No Questions with 吗',
    titleHanzi: '吗',
    hskLevel: 1,
    explanation:
      'Add 吗 (ma) to the end of a statement to turn it into a yes/no question, without changing the word order.',
    examples: [
      {
        hanzi: '你好吗？',
        pinyin: [
          { text: 'ni', display: 'nǐ', tone: 3 },
          { text: 'hao', display: 'hǎo', tone: 3 },
          { text: 'ma', display: 'ma', tone: 5 },
        ],
        meaning: 'How are you?',
      },
      {
        hanzi: '你是学生吗？',
        pinyin: [
          { text: 'ni', display: 'nǐ', tone: 3 },
          { text: 'shi', display: 'shì', tone: 4 },
          { text: 'xue', display: 'xué', tone: 2 },
          { text: 'sheng', display: 'shēng', tone: 1 },
          { text: 'ma', display: 'ma', tone: 5 },
        ],
        meaning: 'Are you a student?',
      },
    ],
  },
  {
    id: 'g-zai',
    title: 'Location & Ongoing Action with 在',
    titleHanzi: '在',
    hskLevel: 1,
    explanation:
      '在 (zài) means "at/in" before a place to show location. It can also go before a verb to show an action is happening right now, like "-ing" in English.',
    examples: [
      {
        hanzi: '我在家。',
        pinyin: [
          { text: 'wo', display: 'wǒ', tone: 3 },
          { text: 'zai', display: 'zài', tone: 4 },
          { text: 'jia', display: 'jiā', tone: 1 },
        ],
        meaning: 'I am at home.',
      },
      {
        hanzi: '他在吃饭。',
        pinyin: [
          { text: 'ta', display: 'tā', tone: 1 },
          { text: 'zai', display: 'zài', tone: 4 },
          { text: 'chi', display: 'chī', tone: 1 },
          { text: 'fan', display: 'fàn', tone: 4 },
        ],
        meaning: 'He is eating.',
      },
    ],
  },
  {
    id: 'g-le',
    title: 'Completed Actions with 了',
    titleHanzi: '了',
    hskLevel: 2,
    explanation:
      '了 (le) placed after a verb shows that an action is completed or that something has changed - similar to the past tense in English.',
    examples: [
      {
        hanzi: '我吃了。',
        pinyin: [
          { text: 'wo', display: 'wǒ', tone: 3 },
          { text: 'chi', display: 'chī', tone: 1 },
          { text: 'le', display: 'le', tone: 5 },
        ],
        meaning: 'I have eaten.',
      },
      {
        hanzi: '他去了北京。',
        pinyin: [
          { text: 'ta', display: 'tā', tone: 1 },
          { text: 'qu', display: 'qù', tone: 4 },
          { text: 'le', display: 'le', tone: 5 },
          { text: 'bei', display: 'běi', tone: 3 },
          { text: 'jing', display: 'jīng', tone: 1 },
        ],
        meaning: 'He went to Beijing.',
      },
    ],
  },
  {
    id: 'g-negation',
    title: 'Negation with 不 and 没',
    titleHanzi: '不 / 没',
    hskLevel: 2,
    explanation:
      '不 (bù) negates most verbs and adjectives - for habits, opinions, or the future. 没 (méi) negates 有 (yǒu, "to have") and says an action did not happen in the past.',
    examples: [
      {
        hanzi: '我不喜欢咖啡。',
        pinyin: [
          { text: 'wo', display: 'wǒ', tone: 3 },
          { text: 'bu', display: 'bù', tone: 4 },
          { text: 'xi', display: 'xǐ', tone: 3 },
          { text: 'huan', display: 'huān', tone: 1 },
          { text: 'ka', display: 'kā', tone: 1 },
          { text: 'fei', display: 'fēi', tone: 1 },
        ],
        meaning: "I don't like coffee.",
      },
      {
        hanzi: '我没去。',
        pinyin: [
          { text: 'wo', display: 'wǒ', tone: 3 },
          { text: 'mei', display: 'méi', tone: 2 },
          { text: 'qu', display: 'qù', tone: 4 },
        ],
        meaning: "I didn't go.",
      },
    ],
  },
  {
    id: 'g-measure-words',
    title: 'Counting with Measure Words',
    titleHanzi: '量词',
    hskLevel: 2,
    explanation:
      'Between a number and a noun, Chinese requires a measure word. 个 (gè) is the most common, used for people and many objects. 本 (běn) is used for bound items like books.',
    examples: [
      {
        hanzi: '一个人',
        pinyin: [
          { text: 'yi', display: 'yí', tone: 2 },
          { text: 'ge', display: 'gè', tone: 4 },
          { text: 'ren', display: 'rén', tone: 2 },
        ],
        meaning: 'one person',
      },
      {
        hanzi: '两本书',
        pinyin: [
          { text: 'liang', display: 'liǎng', tone: 3 },
          { text: 'ben', display: 'běn', tone: 3 },
          { text: 'shu', display: 'shū', tone: 1 },
        ],
        meaning: 'two books',
      },
    ],
  },
];
