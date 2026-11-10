import { getAudioDurationInSeconds } from "@remotion/media-utils";
import { staticFile, type CalculateMetadataFunction } from "remotion";
import type { HskQuestion } from "../data/de3";
import type { HskCompilationProps } from "../HskCompilation";
import type { CompilationConfig } from "./config";

export type QuestionTiming = {
  questionId: string;
  listening: { from: number; countdown: number; durationInFrames: number };
  review: { from: number; durationInFrames: number };
  study: { from: number; vocabulary: number; durationInFrames: number };
};

export type CompilationTimeline = {
  intro1: number;
  intro2: number;
  intro: number;
  questions: QuestionTiming[];
  reviewIntroFrom: number;
  reviewIntroDurationInFrames: number;
  outroFrom: number;
  outro: number;
  countdownPlaybackRate: number;
  durationInFrames: number;
};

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
  if (
    new Set(questions.map((question) => question.id)).size !== questions.length
  ) {
    throw new Error("ID câu hỏi bị trùng trong video tổng hợp.");
  }
  for (const [key, value] of Object.entries(config)) {
    if (
      key.endsWith("Seconds") &&
      (typeof value !== "number" || !Number.isFinite(value) || value <= 0)
    ) {
      throw new Error(`${key} phải là số giây lớn hơn 0.`);
    }
  }
  for (const question of questions) {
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
  }
};

// Một hàm tạo timeline dùng chung cho metadata và kiểm tra biên của từng phase.
export const buildCompilationTimeline = (
  questions: readonly HskQuestion[],
  config: CompilationConfig,
  fps: number,
  durations: Readonly<Record<string, number>>,
): CompilationTimeline => {
  validateCompilation(questions, config);
  const frames = (seconds: number) => Math.ceil(seconds * fps);
  const audioSeconds = (path: string) => {
    const duration = durations[path];
    if (!Number.isFinite(duration) || duration <= 0)
      throw new Error(`Không đọc được audio: public/${path}`);
    return duration;
  };
  const intro1 = frames(audioSeconds(config.audio.intro1));
  const intro2 = frames(audioSeconds(config.audio.intro2));
  let cursor = intro1 + intro2;
  // Lượt 1: nghe hết các câu; chưa hiện đáp án hay transcript.
  const timings = questions.map((question): QuestionTiming => {
    const countdown = frames(audioSeconds(question.audio));
    const durationInFrames = countdown + frames(config.countdownSeconds);
    const listening = { from: cursor, countdown, durationInFrames };
    cursor += durationInFrames;
    return {
      questionId: question.id,
      listening,
      review: { from: 0, durationInFrames: 0 },
      study: { from: 0, vocabulary: 0, durationInFrames: 0 },
    };
  });
  const reviewIntroFrom = cursor;
  const reviewIntroDurationInFrames = frames(config.reviewIntroSeconds);
  cursor += reviewIntroDurationInFrames;
  // Lượt 2: chỉ bắt đầu ôn tập sau slide giới thiệu đáp án.
  timings.forEach((timing) => {
    // Gộp thời gian dịch vào màn song ngữ, tránh lặp lại bản dịch ở màn riêng.
    const minimumReviewFrames =
      frames(config.answerSeconds) +
      frames(config.transcriptSeconds) +
      frames(config.translationSeconds);
    // Giữ màn đáp án ít nhất bằng độ dài audio để không cắt mất lời thoại.
    const durationInFrames = Math.max(
      minimumReviewFrames,
      timing.listening.countdown,
    );
    timing.review = { from: cursor, durationInFrames };
    cursor += durationInFrames;
    const vocabulary = 0;
    const studyDurationInFrames = frames(config.vocabularySeconds);
    timing.study = {
      from: cursor,
      vocabulary,
      durationInFrames: studyDurationInFrames,
    };
    cursor += studyDurationInFrames;
  });
  const outro = Math.max(
    frames(config.outroMinimumSeconds),
    frames(audioSeconds(config.audio.outro)),
  );
  return {
    intro1,
    intro2,
    intro: intro1 + intro2,
    questions: timings,
    reviewIntroFrom,
    reviewIntroDurationInFrames,
    outroFrom: cursor,
    outro,
    durationInFrames: cursor + outro,
    // Audio dài hơn phase sẽ tăng tốc để phát đủ; audio ngắn giữ tốc độ gốc.
    countdownPlaybackRate: Math.max(
      1,
      audioSeconds(config.audio.countdown) / config.countdownSeconds,
    ),
  };
};

export const calculateCompilationMetadata: CalculateMetadataFunction<
  HskCompilationProps
> = async ({ props }) => {
  validateCompilation(props.questions, props.config);
  const paths = [
    ...new Set([
      ...Object.values(props.config.audio),
      ...props.questions.map((question) => question.audio),
    ]),
  ];
  const entries = await Promise.all(
    paths.map(async (path) => {
      try {
        const duration = await getAudioDurationInSeconds(staticFile(path));
        return [path, duration] as const;
      } catch {
        throw new Error(
          `Không đọc được audio: public/${path}. Kiểm tra tên file và extension.`,
        );
      }
    }),
  );
  const timeline = buildCompilationTimeline(
    props.questions,
    props.config,
    30,
    Object.fromEntries(entries),
  );
  return {
    fps: 30,
    durationInFrames: timeline.durationInFrames,
    props: { ...props, timeline },
  };
};
