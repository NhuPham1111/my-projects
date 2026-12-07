import type { HskQuestion } from "../../../types/hsk.types";
import type { CompilationConfig } from "./compilation.config.types";
import { validateCompilation } from "../../../validation/validateCompilation";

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
  outroAudioFrom: number;
  outroAudioDurationInFrames: number;
  countdownPlaybackRate: number;
  durationInFrames: number;
};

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
  const outroAudioDurationInFrames = frames(audioSeconds(config.audio.outro));
  const minimumOutroFrames = frames(config.outroMinimumSeconds);
  const studyFrames = frames(config.vocabularySeconds);
  const studyFramesBeforeOutro = outroAudioDurationInFrames - minimumOutroFrames;
  const finalStudyFrames = studyFramesBeforeOutro > 0
    ? Math.min(studyFrames, studyFramesBeforeOutro)
    : studyFrames;
  // Lượt 2: chỉ bắt đầu ôn tập sau slide giới thiệu đáp án.
  timings.forEach((timing, index) => {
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
    const studyDurationInFrames = index === timings.length - 1
      ? finalStudyFrames
      : studyFrames;
    timing.study = {
      from: cursor,
      vocabulary,
      durationInFrames: studyDurationInFrames,
    };
    cursor += studyDurationInFrames;
  });
  const outroAudioFrom = cursor - finalStudyFrames;
  const outro = Math.max(
    minimumOutroFrames,
    outroAudioFrom + outroAudioDurationInFrames - cursor,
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
    outroAudioFrom,
    outroAudioDurationInFrames,
    durationInFrames: cursor + outro,
    // Audio dài hơn phase sẽ tăng tốc để phát đủ; audio ngắn giữ tốc độ gốc.
    countdownPlaybackRate: Math.max(
      1,
      audioSeconds(config.audio.countdown) / config.countdownSeconds,
    ),
  };
};
