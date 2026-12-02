import { defaultCompilationTiming } from "../config/defaultTiming";
import { sharedAudio } from "../config/sharedAudio";
import { hskQuestions } from "../data/de8";
import { de8QuizTheme, de8Theme } from "../themes/de8Theme";
import type { CompilationConfig } from "../videos/part1/compilation/compilation.config.types";
import type { ExamConfig } from "./exam.types";

const introAudio = {
  intro1: "audio/hsk/tinhgiangtinhluyenhsk5/de8/intro1.MP3",
  intro2: sharedAudio.intro2,
};

const de8CompilationConfig: CompilationConfig = {
  title: "Đề 8 · Part 1 (20 câu hỏi nghe HSK 5)",
  expectedQuestionCount: 20,
  ...defaultCompilationTiming,
  audio: {
    ...introAudio,
    countdown: sharedAudio.countdown,
    outro: sharedAudio.outro,
  },
};

export const de8Exam: ExamConfig = {
  id: "de8",
  part: 1,
  questions: hskQuestions,
  introAudio,
  themes: { quiz: de8QuizTheme, compilation: de8Theme },
  compilation: de8CompilationConfig,
};
