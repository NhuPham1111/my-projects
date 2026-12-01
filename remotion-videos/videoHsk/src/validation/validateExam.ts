import type { ExamConfig } from "../exams/exam.types";
import type { HskQuestion } from "../types/hsk.types";

export const validateQuestionIds = (
  questions: readonly HskQuestion[],
  message: string,
) => {
  const ids = questions.map((question) => question.id);
  if (new Set(ids).size !== ids.length) throw new Error(message);
};

export const validateExam = (exam: Pick<ExamConfig, "id" | "questions">) => {
  validateQuestionIds(
    exam.questions,
    `Mỗi câu hỏi phải có một id duy nhất trong ${exam.id}.ts.`,
  );
};
