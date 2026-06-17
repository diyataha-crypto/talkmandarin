import type { PinyinSyllable } from '../types';

export interface PracticeCharacter {
  hanzi: string;
  pinyin: PinyinSyllable;
  meaning: string;
  group: string;
}

export const PRACTICE_CHARACTERS: PracticeCharacter[] = [
  // Numbers
  { hanzi: '一', pinyin: { text: 'yi', display: 'yī', tone: 1 }, meaning: 'one', group: 'Numbers 数字' },
  { hanzi: '二', pinyin: { text: 'er', display: 'èr', tone: 4 }, meaning: 'two', group: 'Numbers 数字' },
  { hanzi: '三', pinyin: { text: 'san', display: 'sān', tone: 1 }, meaning: 'three', group: 'Numbers 数字' },
  { hanzi: '四', pinyin: { text: 'si', display: 'sì', tone: 4 }, meaning: 'four', group: 'Numbers 数字' },
  { hanzi: '五', pinyin: { text: 'wu', display: 'wǔ', tone: 3 }, meaning: 'five', group: 'Numbers 数字' },
  { hanzi: '六', pinyin: { text: 'liu', display: 'liù', tone: 4 }, meaning: 'six', group: 'Numbers 数字' },
  { hanzi: '七', pinyin: { text: 'qi', display: 'qī', tone: 1 }, meaning: 'seven', group: 'Numbers 数字' },
  { hanzi: '八', pinyin: { text: 'ba', display: 'bā', tone: 1 }, meaning: 'eight', group: 'Numbers 数字' },
  { hanzi: '九', pinyin: { text: 'jiu', display: 'jiǔ', tone: 3 }, meaning: 'nine', group: 'Numbers 数字' },
  { hanzi: '十', pinyin: { text: 'shi', display: 'shí', tone: 2 }, meaning: 'ten', group: 'Numbers 数字' },
  // Common words
  { hanzi: '你', pinyin: { text: 'ni', display: 'nǐ', tone: 3 }, meaning: 'you', group: 'Common 常用字' },
  { hanzi: '好', pinyin: { text: 'hao', display: 'hǎo', tone: 3 }, meaning: 'good / hello', group: 'Common 常用字' },
  { hanzi: '我', pinyin: { text: 'wo', display: 'wǒ', tone: 3 }, meaning: 'I / me', group: 'Common 常用字' },
  { hanzi: '他', pinyin: { text: 'ta', display: 'tā', tone: 1 }, meaning: 'he / him', group: 'Common 常用字' },
  { hanzi: '她', pinyin: { text: 'ta', display: 'tā', tone: 1 }, meaning: 'she / her', group: 'Common 常用字' },
  { hanzi: '们', pinyin: { text: 'men', display: 'men', tone: 5 }, meaning: 'plural suffix', group: 'Common 常用字' },
  { hanzi: '是', pinyin: { text: 'shi', display: 'shì', tone: 4 }, meaning: 'to be / is', group: 'Common 常用字' },
  { hanzi: '不', pinyin: { text: 'bu', display: 'bù', tone: 4 }, meaning: 'not / no', group: 'Common 常用字' },
  { hanzi: '了', pinyin: { text: 'le', display: 'le', tone: 5 }, meaning: 'particle (completed)', group: 'Common 常用字' },
  { hanzi: '在', pinyin: { text: 'zai', display: 'zài', tone: 4 }, meaning: 'at / in / on', group: 'Common 常用字' },
  // Lesson vocab
  { hanzi: '猫', pinyin: { text: 'mao', display: 'māo', tone: 1 }, meaning: 'cat', group: 'Lesson Vocab 课程词' },
  { hanzi: '狗', pinyin: { text: 'gou', display: 'gǒu', tone: 3 }, meaning: 'dog', group: 'Lesson Vocab 课程词' },
  { hanzi: '熊', pinyin: { text: 'xiong', display: 'xióng', tone: 2 }, meaning: 'bear', group: 'Lesson Vocab 课程词' },
  { hanzi: '鸟', pinyin: { text: 'niao', display: 'niǎo', tone: 3 }, meaning: 'bird', group: 'Lesson Vocab 课程词' },
  { hanzi: '谢', pinyin: { text: 'xie', display: 'xiè', tone: 4 }, meaning: 'thank', group: 'Lesson Vocab 课程词' },
  { hanzi: '请', pinyin: { text: 'qing', display: 'qǐng', tone: 3 }, meaning: 'please', group: 'Lesson Vocab 课程词' },
  { hanzi: '再', pinyin: { text: 'zai', display: 'zài', tone: 4 }, meaning: 'again', group: 'Lesson Vocab 课程词' },
  { hanzi: '见', pinyin: { text: 'jian', display: 'jiàn', tone: 4 }, meaning: 'see / meet', group: 'Lesson Vocab 课程词' },
  { hanzi: '叫', pinyin: { text: 'jiao', display: 'jiào', tone: 4 }, meaning: 'to call / named', group: 'Lesson Vocab 课程词' },
  { hanzi: '学', pinyin: { text: 'xue', display: 'xué', tone: 2 }, meaning: 'to study / learn', group: 'Lesson Vocab 课程词' },
];

export const PRACTICE_GROUPS = [...new Set(PRACTICE_CHARACTERS.map((c) => c.group))];
