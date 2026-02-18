export const WORD_LIST = [
  'the', 'quick', 'brown', 'fox', 'jumps', 'over', 'lazy', 'dog', 'amazing', 'beautiful',
  'crystal', 'dancing', 'elegant', 'flowing', 'graceful', 'happy', 'incredible', 'journey', 'knowledge', 'legendary',
  'magnificent', 'nurture', 'optimistic', 'peaceful', 'quality', 'remarkable', 'stunning', 'triumph', 'unique', 'vibrant',
  'wonderful', 'xenial', 'young', 'zealous', 'adventure', 'brilliant', 'creative', 'determined', 'energetic', 'friendly',
  'generous', 'helpful', 'innovative', 'joyful', 'kind', 'lively', 'mindful', 'natural', 'optimism', 'passionate',
  'quiet', 'radiant', 'serene', 'thoughtful', 'understanding', 'valiant', 'warm', 'xeric', 'yearning', 'zestful',
  'able', 'bold', 'clever', 'daring', 'earnest', 'fearless', 'gutsy', 'honest', 'insightful', 'just',
  'keen', 'loyal', 'masterful', 'noble', 'outgoing', 'proud', 'quick', 'robust', 'spirited', 'tough',
  'upright', 'vivacious', 'wise', 'xenophobic', 'youthful', 'zany', 'aggressive', 'bold', 'calm', 'decisive',
  'elaborate', 'faithful', 'genuine', 'humble', 'impartial', 'judicious', 'keen', 'learned', 'mature', 'noble'
];

export const generateWords = (count: number): string[] => {
  const words: string[] = [];
  for (let i = 0; i < count; i++) {
    words.push(WORD_LIST[Math.floor(Math.random() * WORD_LIST.length)]);
  }
  return words;
};

export const calculateWPM = (wordCount: number, elapsedSeconds: number): number => {
  if (elapsedSeconds === 0) return 0;
  const minutes = elapsedSeconds / 60;
  return Math.round(wordCount / minutes);
};

export const calculateAccuracy = (correctWords: number, totalWords: number): number => {
  if (totalWords === 0) return 0;
  return Math.round((correctWords / totalWords) * 100);
};

export const calculateMistakes = (totalWords: number, correctWords: number): number => {
  return totalWords - correctWords;
};

export const parseTypedWords = (input: string): string[] => {
  return input
    .trim()
    .split(/\s+/)
    .filter(word => word.length > 0);
};
