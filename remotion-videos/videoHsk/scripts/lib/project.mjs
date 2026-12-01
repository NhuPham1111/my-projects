import { loadSource } from "./load-source.mjs";

export { projectRoot, loadSource } from "./load-source.mjs";
export const { examRegistry, DEFAULT_EXAM_ID, getExam } = loadSource(
  "src/exams/examRegistry.ts",
);
export const {
  getQuizBaseId,
  getQuizCompositionId,
  getCompilationCompositionId,
  getExamCompositionIds,
} = loadSource("src/exams/compositionIds.ts");
export const { VIDEO_FPS, VIDEO_FORMATS } = loadSource(
  "src/config/videoFormats.ts",
);
export const { sharedAudio } = loadSource("src/config/sharedAudio.ts");
export const { validateExam } = loadSource("src/validation/validateExam.ts");
export const { validateQuizQuestion, validateCompilationQuestion } = loadSource(
  "src/validation/validateQuestion.ts",
);
export const { validateCompilation } = loadSource(
  "src/validation/validateCompilation.ts",
);
export const { validateCompositionIds } = loadSource(
  "src/validation/validateCompositionIds.ts",
);
export const { buildCompilationTimeline } = loadSource(
  "src/videos/part1/compilation/timeline.ts",
);
