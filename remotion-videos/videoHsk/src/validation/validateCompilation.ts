import type { HskQuestion } from "../types/hsk.types";
import type { CompilationConfig } from "../videos/part1/compilation/compilation.config.types";
import { validateQuestionIds } from "./validateExam";
import { validateCompilationQuestion } from "./validateQuestion";

export const validateCompilation = (
  questions: readonly HskQuestion[],
  config: CompilationConfig,
) => {
  if (
    !Number.isInteger(config.expectedQuestionCount) ||
    config.expectedQuestionCount < 1 ||
    questions.length !== config.expectedQuestionCount
  ) {
    throw new Error(
      `Cần ${config.expectedQuestionCount} câu hỏi; nhận được ${questions.length}.`,
    );
  }
  validateQuestionIds(questions, "ID câu hỏi bị trùng trong video tổng hợp.");
  for (const [key, value] of Object.entries(config)) {
    if (
      key.endsWith("Seconds") &&
      (typeof value !== "number" || !Number.isFinite(value) || value <= 0)
    ) {
      throw new Error(`${key} phải là số giây lớn hơn 0.`);
    }
  }
  questions.forEach(validateCompilationQuestion);
};
