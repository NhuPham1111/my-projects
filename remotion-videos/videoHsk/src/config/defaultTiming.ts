//chứa thời gian mặc định cho video tổng hợp, ví dụ thời lượng đếm ngược.

export const defaultCompilationTiming = {
  countdownSeconds: 5,
  reviewIntroSeconds: 2,
  answerSeconds: 3,
  transcriptSeconds: 8,
  translationSeconds: 8,
  vocabularySeconds: 10,
  outroMinimumSeconds: 7.5,
} as const;
