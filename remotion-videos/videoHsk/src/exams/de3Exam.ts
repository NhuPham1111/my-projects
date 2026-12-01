import type { CompilationConfig } from "../videos/part1/compilation/compilationConfig";
import { sharedAudio } from "../config/sharedAudio";
import { defaultCompilationTiming } from "../config/defaultTiming";
import { hskQuestions } from "../data/de3";
import { de3QuizTheme, de3Theme } from "../themes/de3Theme";
import type { ExamConfig } from "./exam.types";

const introAudio = {
  intro1: "audio/hsk/tinhgiangtinhluyenhsk5/de3/intro1.MP3",
  intro2: sharedAudio.intro2,
};

const de3CompilationConfig: CompilationConfig = {
  title: "Đề 3 · Part 1 (20 câu hỏi nghe HSK 5)",
  expectedQuestionCount: 20,
  ...defaultCompilationTiming,
  audio: {
    ...introAudio,
    countdown: sharedAudio.countdown,
    outro: sharedAudio.outro,
  },
};

// Ghép cấu hình hiện có, không tạo bản sao dữ liệu hoặc thay đổi theme.
export const de3Exam: ExamConfig = {
  id: "de3",
  part: 1,
  // Giữ ID và đường dẫn output của các lệnh Đề 3 cũ.
  compositionPrefixes: { quiz: "HSK", compilation: "HskCompilation" },
  outputDirectory: "out",
  questions: hskQuestions,
  introAudio,
  themes: {
    quiz: de3QuizTheme,
    compilation: de3Theme,
  },
  compilation: de3CompilationConfig,
};
