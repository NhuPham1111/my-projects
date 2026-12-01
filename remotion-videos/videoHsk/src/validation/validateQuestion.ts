import type { HskQuestion } from "../types/hsk.types";

// Giữ nguyên chính sách kiểm tra của template quiz đang hoạt động.
export const validateQuizQuestion = (question: HskQuestion) => {
  if (
    question.transcript.length !== question.pinyin.length ||
    question.transcript.length !== question.vietnameseMeaning.length
  ) {
    throw new Error(
      `${question.id} cần cùng số dòng transcript, pinyin và bản dịch tiếng Việt.`,
    );
  }

  if (
    question.vocabs.length === 0 ||
    question.vocabs.length !== question.vocabsPinyin.length ||
    question.vocabs.length !== question.vocabsMeaning.length
  ) {
    throw new Error(
      `${question.id} cần ít nhất một từ vựng và số dòng từ vựng, pinyin, nghĩa phải khớp nhau.`,
    );
  }

  if (
    question.choicePinyin.length !== question.choices.length ||
    question.choiceMeaning.length !== question.choices.length ||
    !question.choices.includes(question.answer)
  ) {
    throw new Error(
      `${question.id} cần đủ nghĩa cho bốn lựa chọn và đáp án phải nằm trong danh sách lựa chọn.`,
    );
  }
};

// Compilation giữ kiểm tra chuỗi rỗng và số lựa chọn chặt hơn quiz legacy.
export const validateCompilationQuestion = (question: HskQuestion) => {
  const required = [
    question.id,
    question.prompt,
    question.audio,
    question.answer,
  ];
  const groups = [
    [question.choices, question.choicePinyin, question.choiceMeaning],
    [question.transcript, question.pinyin, question.vietnameseMeaning],
    [question.vocabs, question.vocabsPinyin, question.vocabsMeaning],
  ];
  if (
    required.some((value) => !value.trim()) ||
    question.choices.length !== 4 ||
    !question.choices.includes(question.answer) ||
    groups.some(
      (group) =>
        !group[0].length ||
        group.some(
          (items) =>
            items.length !== group[0].length ||
            items.some((item) => !item.trim()),
        ),
    )
  ) {
    throw new Error(
      `${question.id}: thiếu dữ liệu hoặc các dòng nội dung không khớp.`,
    );
  }
};
