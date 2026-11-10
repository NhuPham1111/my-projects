import { hskIntroAudio } from "../data/de3";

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

export const de3CompilationConfig: CompilationConfig = {
  title: "Đề 3 · Part 1 (20 câu hỏi nghe HSK 5)",
  expectedQuestionCount: 20,
  countdownSeconds: 5,
  reviewIntroSeconds: 2,
  answerSeconds: 3,
  transcriptSeconds: 8,
  translationSeconds: 8,
  vocabularySeconds: 10,
  outroMinimumSeconds: 6,
  audio: {
    ...hskIntroAudio,
    countdown: "audio/sfx/countdownTimer.MP3",
    outro: "audio/sfx/outro.MP3",
  },
};
