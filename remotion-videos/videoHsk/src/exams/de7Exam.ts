import { defaultCompilationTiming } from "../config/defaultTiming";
import { sharedAudio } from "../config/sharedAudio";
import { hskQuestions } from "../data/de7";
import { de7QuizTheme, de7Theme } from "../themes/de7Theme";
import type { CompilationConfig } from "../videos/part1/compilation/compilation.config.types";
import type { ExamConfig } from "./exam.types";

const introAudio = {
  intro1: "audio/hsk/tinhgiangtinhluyenhsk5/de7/intro1.MP3",
  intro2: sharedAudio.intro2,
};

const de7CompilationConfig: CompilationConfig = {
  title: "Đề 7 · Part 1 (20 câu hỏi nghe HSK 5)",
  expectedQuestionCount: 20,
  ...defaultCompilationTiming,
  audio: {
    ...introAudio,
    countdown: sharedAudio.countdown,
    outro: sharedAudio.outro,
  },
};

export const de7Exam: ExamConfig = {
  id: "de7",
  part: 1,
  questions: hskQuestions,
  introAudio,
  themes: { quiz: de7QuizTheme, compilation: de7Theme },
  compilation: de7CompilationConfig,
};
