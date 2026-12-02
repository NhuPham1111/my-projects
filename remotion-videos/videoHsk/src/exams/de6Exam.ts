import { sharedAudio } from "../config/sharedAudio";
import type { CompilationConfig } from "../videos/part1/compilation/compilation.config.types";
import { hskQuestions } from "../data/de6";
import { ExamConfig } from "./exam.types";
import { defaultCompilationTiming } from "../config/defaultTiming";
import { de6QuizTheme, de6Theme } from "../themes/de6Theme";

const introAudio = {
  intro1: "audio/hsk/tinhgiangtinhluyenhsk5/de6/intro1.MP3",
  intro2: sharedAudio.intro2,
};

const de6CompilationConfig: CompilationConfig = {
  title: "Đề 6 · Part 1 (20 câu hỏi nghe HSK 5)",
  expectedQuestionCount: 20,
  ...defaultCompilationTiming,
  audio: {
    ...introAudio,
    outro: sharedAudio.outro,
    countdown: sharedAudio.countdown,
  },
};

export const de6Exam: ExamConfig = {
  id: "de6",
  part: 1,
  outputDirectory: "out",
  questions: hskQuestions,
  introAudio,
  themes: {
    quiz: de6QuizTheme,
    compilation: de6Theme,
  },
  compilation: de6CompilationConfig,
};
