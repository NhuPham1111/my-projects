import { VIDEO_FORMATS, type VideoFormat } from "../config/videoFormats";
import type { ExamConfig } from "./exam.types";

export const getQuizBaseId = (exam: ExamConfig, questionId: string): string =>
  `${exam.compositionPrefixes?.quiz ?? `HSS-${exam.id}`}-${questionId}`;

export const getQuizCompositionId = (
  exam: ExamConfig,
  questionId: string,
  format: VideoFormat,
): string =>
  `${getQuizBaseId(exam, questionId)}-${format === "portrait" ? "Vertical" : "Landscape"}`;

export const getCompilationCompositionId = (
  exam: ExamConfig,
  format: VideoFormat,
): string =>
  `${exam.compositionPrefixes?.compilation ?? `HskCompilation-${exam.id}`}-${format === "portrait" ? "Portrait" : "Landscape"}`;

export const getExamCompositionIds = (exam: ExamConfig): string[] => [
  ...VIDEO_FORMATS.map((format) =>
    getCompilationCompositionId(exam, format.id),
  ),
  ...exam.questions.flatMap((question) =>
    VIDEO_FORMATS.map((format) =>
      getQuizCompositionId(exam, question.id, format.id),
    ),
  ),
];
