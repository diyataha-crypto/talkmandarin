export type Language = 'en' | 'zh';

export const LANGUAGE_LABELS: Record<Language, string> = {
  en: 'English',
  zh: '中文',
};

export const TRANSLATIONS = {
  appName: { en: 'TalkMandarin', zh: 'TalkMandarin' },
  tagline: { en: 'Speak Mandarin from day one.', zh: '从第一天就开始说中文。' },
  whoLearning: { en: "Who's learning today?", zh: '今天谁来学习？' },
  chooseLesson: { en: 'Choose a lesson', zh: '选择课程' },
  practiceHub: { en: 'Practice Hub', zh: '练习中心' },
  parentArea: { en: 'Parent Area', zh: '家长专区' },
  backToHome: { en: 'Back to Home', zh: '返回主页' },
  back: { en: 'Back', zh: '返回' },
  exit: { en: 'Exit', zh: '退出' },
  continue: { en: 'Continue', zh: '继续' },
  tryAgain: { en: 'Try Again', zh: '再试一次' },
  language: { en: 'Language', zh: '语言' },

  navFlashcards: { en: 'Flashcards', zh: '单词卡' },
  navGrammar: { en: 'Grammar', zh: '语法' },
  navReading: { en: 'Reading & Listening', zh: '阅读与听力' },
  navWriting: { en: 'Writing Practice', zh: '写字练习' },
  navConversation: { en: 'Conversation', zh: '对话练习' },
  navProgress: { en: 'My Progress', zh: '我的进度' },
  navMyWords: { en: 'My Words', zh: '我的单词' },

  flashcardsTitle: { en: 'Flashcards', zh: '单词卡' },
  flashcardsSubtitle: { en: 'Review vocabulary with spaced repetition.', zh: '通过间隔重复复习词汇。' },
  reviewDue: { en: 'cards due for review', zh: '张卡片待复习' },
  allCaughtUp: { en: "You're all caught up!", zh: '太棒了，全部复习完啦！' },
  chooseTopic: { en: 'Choose a topic', zh: '选择主题' },
  showAnswer: { en: 'Show Answer', zh: '显示答案' },
  again: { en: 'Again', zh: '再来' },
  hard: { en: 'Hard', zh: '较难' },
  good: { en: 'Good', zh: '不错' },
  easy: { en: 'Easy', zh: '简单' },

  grammarTitle: { en: 'Grammar Lessons', zh: '语法课程' },
  grammarSubtitle: { en: 'Learn sentence patterns with examples.', zh: '通过例句学习句型。' },
  examples: { en: 'Examples', zh: '例句' },

  readingTitle: { en: 'Reading & Listening', zh: '阅读与听力' },
  readingSubtitle: { en: 'Graded passages with adjustable playback speed.', zh: '分级阅读，可调节播放速度。' },
  showPinyin: { en: 'Show pinyin', zh: '显示拼音' },
  showTranslation: { en: 'Show translation', zh: '显示翻译' },
  playbackSpeed: { en: 'Playback speed', zh: '播放速度' },
  playAll: { en: 'Play passage', zh: '播放全文' },
  comprehensionCheck: { en: 'Comprehension Check', zh: '理解检测' },
  submit: { en: 'Submit', zh: '提交' },

  writingTitle: { en: 'Writing Practice', zh: '写字练习' },
  writingSubtitle: { en: 'Watch and trace the stroke order of each character.', zh: '观看并临摹每个汉字的笔顺。' },
  animate: { en: 'Show stroke order', zh: '演示笔顺' },
  practice: { en: 'Practice writing', zh: '练习写字' },
  reset: { en: 'Reset', zh: '重置' },

  conversationTitle: { en: 'Conversation Practice', zh: '对话练习' },
  conversationSubtitle: { en: 'Choose how to respond and keep the conversation going.', zh: '选择回应方式，继续对话。' },
  dialogueComplete: { en: 'Dialogue complete!', zh: '对话完成！' },
  chooseDialogue: { en: 'Choose a conversation', zh: '选择一段对话' },

  progressTitle: { en: 'My Progress', zh: '我的进度' },
  progressSubtitle: { en: 'Streaks, points, and badges.', zh: '连续天数、积分和徽章。' },
  currentStreak: { en: 'Day streak', zh: '连续天数' },
  totalPoints: { en: 'Total points', zh: '总积分' },
  dailyGoal: { en: 'Daily goal', zh: '每日目标' },
  cardsToday: { en: 'cards practiced today', zh: '今日已练习卡片数' },
  yourBadges: { en: 'Your badges', zh: '我的徽章' },
  setGoal: { en: 'Set daily goal', zh: '设置每日目标' },
  dailyReminder: { en: 'Daily reminder', zh: '每日提醒' },
  socialComingSoon: {
    en: 'Leaderboards and friend challenges need an online account system - coming in a future update.',
    zh: '排行榜和好友挑战需要在线账户系统，将在未来版本推出。',
  },

  myWordsTitle: { en: 'My Words', zh: '我的单词' },
  myWordsSubtitle: { en: 'Words you have bookmarked for extra practice.', zh: '你收藏的单词，方便额外练习。' },
  myWordsEmpty: {
    en: 'No saved words yet. Tap the star on any word card to save it here.',
    zh: '还没有收藏的单词。点击单词卡上的星标即可保存到这里。',
  },
  saveWord: { en: 'Save to My Words', zh: '保存到我的单词' },
  savedWord: { en: 'Saved!', zh: '已保存！' },

  culturalNote: { en: 'Cultural note', zh: '文化小贴士' },
  offlineReady: { en: 'This app works offline once loaded.', zh: '加载后此应用可离线使用。' },
} as const satisfies Record<string, Record<Language, string>>;

export type TranslationKey = keyof typeof TRANSLATIONS;
