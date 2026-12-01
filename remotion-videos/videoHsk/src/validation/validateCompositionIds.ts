import { getExamCompositionIds } from "../exams/compositionIds";
import type { ExamConfig } from "../exams/exam.types";

export const validateCompositionIds = (exams: readonly ExamConfig[]) => {
  const seen = new Set<string>();
  for (const exam of exams) {
    if (!/^[a-zA-Z0-9-]+$/.test(exam.id)) {
      throw new Error(`Mã đề không hợp lệ: "${exam.id}".`);
    }
    for (const id of getExamCompositionIds(exam)) {
      if (!/^[a-zA-Z0-9-]+$/.test(id)) {
        throw new Error(`Composition ID không hợp lệ: "${id}".`);
      }
      if (seen.has(id)) throw new Error(`Composition ID bị trùng: "${id}".`);
      seen.add(id);
    }
  }
};
