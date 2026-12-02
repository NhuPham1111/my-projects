import { sharedAudio } from "../config/sharedAudio";
import { ExamConfig } from "./exam.types";
import { defaultCompilationTiming } from "../config/defaultTiming";
import type { CompilationConfig } from "../videos/part1/compilation/compilation.config.types";
import { hskQuestions } from "../data/de5";
import { de5QuizTheme, de5Theme } from "../themes/de5Theme";

const introAudio = {
  intro1: "audio/hsk/tinhgiangtinhluyenhsk5/de5/intro1.MP3",
  intro2: sharedAudio.intro2,
};

const de5CompilationConfig: CompilationConfig = {
  title: "Đề 5 · Part 1 (20 câu hỏi nghe HSK 5)",
  expectedQuestionCount: 20,
  ...defaultCompilationTiming,
  audio: {
    ...introAudio,
    outro: sharedAudio.outro,
    countdown: sharedAudio.countdown,
  },
};

export const de5Exam: ExamConfig = {
  id: "de5",
  part: 1,
  outputDirectory: "out",
  questions: hskQuestions,
  introAudio,
  themes: {
    quiz: de5QuizTheme,
    compilation: de5Theme,
  },
  compilation: de5CompilationConfig,
};
