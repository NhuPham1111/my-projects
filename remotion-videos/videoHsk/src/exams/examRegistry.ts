import { de1Exam } from "./de1Exam";
import { de2Exam } from "./de2Exam";
import { de3Exam } from "./de3Exam";
import { de4Exam } from "./de4Exam";
import { de5Exam } from "./de5Exam";
import { de6Exam } from "./de6Exam";
import { de7Exam } from "./de7Exam";
import { de8Exam } from "./de8Exam";
import type { ExamConfig } from "./exam.types";

export const DEFAULT_EXAM_ID = de3Exam.id;

// Thêm đề thật tại đây khi dữ liệu, theme và media đã sẵn sàng.
export const examRegistry: ReadonlyMap<string, ExamConfig> = new Map([
  [de1Exam.id, de1Exam],
  [de2Exam.id, de2Exam],
  [de3Exam.id, de3Exam],
  [de4Exam.id, de4Exam],
  [de5Exam.id, de5Exam],
  [de6Exam.id, de6Exam],
  [de7Exam.id, de7Exam],
  [de8Exam.id, de8Exam],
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
