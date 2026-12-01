import { defaultCompilationTiming } from "../config/defaultTiming";
import { sharedAudio } from "../config/sharedAudio";
import { hskQuestions } from "../data/de4";
import { de4QuizTheme, de4Theme } from "../themes/de4Theme";
import type { CompilationConfig } from "../videos/part1/compilation/compilationConfig";
import type { ExamConfig } from "./exam.types";

const introAudio = {
  intro1: "audio/hsk/tinhgiangtinhluyenhsk5/de4/intro1.MP3",
  intro2: sharedAudio.intro2,
};

const de4CompilationConfig: CompilationConfig = {
  title: `Đề 4 · Part 1 (${hskQuestions.length} câu hỏi nghe HSK 5)`,
  expectedQuestionCount: hskQuestions.length,
  ...defaultCompilationTiming,
  audio: {
    ...introAudio,
    countdown: sharedAudio.countdown,
    outro: sharedAudio.outro,
  },
};

export const de4Exam: ExamConfig = {
  id: "de4",
  part: 1,
  questions: hskQuestions,
  introAudio,
  themes: { quiz: de4QuizTheme, compilation: de4Theme },
  compilation: de4CompilationConfig,
};
