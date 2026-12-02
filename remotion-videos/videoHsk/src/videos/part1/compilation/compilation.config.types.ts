export type CompilationConfig = {
  title: string;
  expectedQuestionCount: number;
  countdownSeconds: number;
  reviewIntroSeconds: number;
  answerSeconds: number;
  transcriptSeconds: number;
  translationSeconds: number;
  vocabularySeconds: number;
  outroMinimumSeconds: number;
  audio: { intro1: string; intro2: string; countdown: string; outro: string };
};
