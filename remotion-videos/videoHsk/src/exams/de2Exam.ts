import { sharedAudio } from "../config/sharedAudio";
import { de2QuizTheme, de2Theme } from "../themes/de2Theme";
import type { CompilationConfig } from "../videos/part1/compilation/compilation.config.types";
import { defaultCompilationTiming } from "../config/defaultTiming";
import type { ExamConfig } from "./exam.types";
import { hskQuestions } from "../data/de2";

const introAudio = {
  intro1: "audio/hsk/tinhgiangtinhluyenhsk5/de2/intro1.MP3",
  intro2: sharedAudio.intro2,
};

const de2CompilationConfig: CompilationConfig = {
  title: "Đề 2 · Part 1 (20 câu hỏi nghe HSK 5)",
  expectedQuestionCount: 20,
  ...defaultCompilationTiming,
  audio: {
    ...introAudio,
    countdown: sharedAudio.countdown,
    outro: sharedAudio.outro,
  },
};

export const de2Exam: ExamConfig = {
  id: "de2",
  part: 1,
  questions: hskQuestions,
  introAudio,
  themes: {
    quiz: de2QuizTheme,
    compilation: de2Theme,
  },
  compilation: de2CompilationConfig,
};
