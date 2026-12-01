export type HskLevel = 4 | 5;

export type HskExplanation = {
  readonly structure: string;
  readonly example: string;
  readonly examplePinyin: string;
  readonly exampleMeaning: string;
};

export type HskQuestion = {
  readonly id: string;
  readonly test: number;
  readonly level: HskLevel;
  readonly audio: string;
  readonly prompt: string;
  readonly choices: readonly [string, string, string, string];
  readonly choicePinyin: readonly [string, string, string, string];
  readonly choiceMeaning: readonly [string, string, string, string];
  readonly answer: string;
  readonly transcript: string[];
  readonly pinyin: string[];
  readonly vietnameseMeaning: string[];
  readonly vocabs: readonly string[];
  readonly vocabsPinyin: readonly string[];
  readonly vocabsMeaning: readonly string[];
  readonly explanation?: readonly HskExplanation[];
};
