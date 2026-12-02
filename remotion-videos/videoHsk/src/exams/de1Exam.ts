import { sharedAudio } from "../config/sharedAudio";
import { defaultCompilationTiming } from "../config/defaultTiming";
import type { CompilationConfig } from "../videos/part1/compilation/compilation.config.types";
import type { ExamConfig } from "./exam.types";
import { hskQuestions } from "../data/de1";
import { de1QuizTheme, de1Theme } from "../themes/de1Theme";

const introAudio = {
  intro1: "audio/hsk/tinhgiangtinhluyenhsk5/de1/intro1.MP3",
  intro2: sharedAudio.intro2,
};

const de1CompilationConfig: CompilationConfig = {
  title: "Đề 1 · Part 1 (20 câu hỏi nghe HSK 5)",
  expectedQuestionCount: 20,
  ...defaultCompilationTiming,
  audio: {
    ...introAudio,
    countdown: sharedAudio.countdown,
    outro: sharedAudio.outro,
  },
};

export const de1Exam: ExamConfig = {
  id: "de1",
  part: 1,
  questions: hskQuestions,
  introAudio,
  themes: {
    quiz: de1QuizTheme,
    compilation: de1Theme,
  },
  compilation: de1CompilationConfig,
};
