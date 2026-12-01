import { de1Exam } from "./de1Exam";
import { de2Exam } from "./de2Exam";
import { de3Exam } from "./de3Exam";
import { de4Exam } from "./de4Exam";
import type { ExamConfig } from "./exam.types";

export const DEFAULT_EXAM_ID = de3Exam.id;

// Thêm đề thật tại đây khi dữ liệu, theme và media đã sẵn sàng.
export const examRegistry: ReadonlyMap<string, ExamConfig> = new Map([
  [de1Exam.id, de1Exam],
  [de2Exam.id, de2Exam],
  [de3Exam.id, de3Exam],
  [de4Exam.id, de4Exam],
]);

export const getExam = (examId: string): ExamConfig => {
  const exam = examRegistry.get(examId);
  if (!exam) {
    throw new Error(
      `Không tìm thấy đề "${examId}". Các đề đã đăng ký: ${[...examRegistry.keys()].join(", ")}.`,
    );
  }
  return exam;
};
