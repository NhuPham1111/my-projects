import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, statSync } from "node:fs";
import path from "node:path";
import {
  projectRoot,
  examRegistry,
  sharedAudio,
  VIDEO_FPS,
  validateExam,
  validateQuizQuestion,
  validateCompilationQuestion,
  validateCompilation,
  validateCompositionIds,
  buildCompilationTimeline,
  getExamCompositionIds,
} from "./project.mjs";

export const requireAsset = (asset) => {
  if (typeof asset !== "string" || !asset.trim())
    throw new Error("Đường dẫn asset bị thiếu.");
  const publicRoot = path.join(projectRoot, "public");
  const absolute = path.resolve(publicRoot, asset);
  const relative = path.relative(publicRoot, absolute);
  if (
    path.isAbsolute(asset) ||
    relative === ".." ||
    relative.startsWith(`..${path.sep}`) ||
    path.isAbsolute(relative)
  ) {
    throw new Error(`Asset phải nằm trong public/: ${asset}.`);
  }
  if (!existsSync(absolute)) throw new Error(`Thiếu asset: public/${asset}.`);
  if (!statSync(absolute).isFile())
    throw new Error(`Asset không phải file: public/${asset}.`);
  return absolute;
};

export const validateRenderAssets = (
  exam,
  type,
  questions = exam.questions,
) => {
  validateExam(exam);
  validateCompositionIds([...examRegistry.values()]);
  if (type === "compilation")
    validateCompilation(exam.questions, exam.compilation);
  else questions.forEach(validateQuizQuestion);
  const audio =
    type === "compilation"
      ? Object.values(exam.compilation.audio)
      : [
          exam.introAudio.intro1,
          exam.introAudio.intro2,
          sharedAudio.countdown,
          sharedAudio.correct,
          sharedAudio.outro,
        ];
  const theme = exam.themes[type];
  const assets = [
    ...new Set([
      ...audio,
      ...questions.map((question) => question.audio),
      ...Object.values(theme.backgrounds ?? {}).filter((path) => path !== ""),
      "logo/logo-circle.png",
    ]),
  ];
  assets.forEach(requireAsset);
  return assets;
};

const probeAudio = (audio) => {
  const executable =
    process.env.HSK_FFPROBE ??
    (process.platform === "win32"
      ? path.join(
          projectRoot,
          "node_modules/@remotion/compositor-win32-x64-msvc/ffprobe.exe",
        )
      : "ffprobe");
  try {
    const result = execFileSync(
      executable,
      [
        "-v",
        "error",
        "-show_entries",
        "format=duration",
        "-of",
        "default=noprint_wrappers=1:nokey=1",
        requireAsset(audio),
      ],
      { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] },
    );
    const duration = Number(result.trim());
    if (!Number.isFinite(duration) || duration <= 0)
      throw new Error("duration không hợp lệ");
    return duration;
  } catch (error) {
    throw new Error(
      `Không đọc được audio public/${audio}: ${error.message}. Kiểm tra HSK_FFPROBE hoặc ffprobe trên máy.`,
    );
  }
};

export const validateExamProject = (exam) => {
  validateRenderAssets(exam, "compilation");
  validateRenderAssets(exam, "quiz");
  exam.questions.forEach((question) => {
    validateCompilationQuestion(question);
    if (
      question.explanation !== undefined &&
      (!Array.isArray(question.explanation) ||
        question.explanation.some(
          (item) =>
            !item ||
            ["structure", "example", "examplePinyin", "exampleMeaning"].some(
              (key) => typeof item[key] !== "string" || !item[key].trim(),
            ),
        ))
    )
      throw new Error(`${question.id}: dữ liệu cấu trúc/mẫu câu không hợp lệ.`);
  });
  const config = exam.compilation;
  assert.equal(
    config.audio.intro1,
    exam.introAudio.intro1,
    "Intro1 giữa quiz/compilation phải cùng đề",
  );
  assert.equal(
    exam.introAudio.intro2,
    sharedAudio.intro2,
    "Intro2 phải dùng track chung",
  );
  assert.equal(config.audio.intro2, sharedAudio.intro2);
  assert.equal(config.audio.countdown, sharedAudio.countdown);
  assert.equal(config.audio.outro, sharedAudio.outro);
  const audioPaths = [
    ...new Set([
      ...Object.values(config.audio),
      ...Object.values(exam.introAudio),
      sharedAudio.correct,
      ...exam.questions.map((question) => question.audio),
    ]),
  ];
  const durations = Object.fromEntries(
    audioPaths.map((audio) => [audio, probeAudio(audio)]),
  );
  const frames = (seconds) => Math.ceil(seconds * VIDEO_FPS);
  const timeline = buildCompilationTimeline(
    exam.questions,
    config,
    VIDEO_FPS,
    durations,
  );
  let cursor =
    frames(durations[config.audio.intro1]) +
    frames(durations[config.audio.intro2]);
  assert.equal(timeline.intro, cursor);
  for (const [index, timing] of timeline.questions.entries()) {
    assert.equal(timing.questionId, exam.questions[index].id);
    assert.equal(timing.listening.from, cursor);
    assert.equal(
      timing.listening.countdown,
      frames(durations[exam.questions[index].audio]),
    );
    assert.equal(
      timing.listening.durationInFrames - timing.listening.countdown,
      frames(config.countdownSeconds),
    );
    cursor += timing.listening.durationInFrames;
  }
  assert.equal(timeline.reviewIntroFrom, cursor);
  assert.equal(
    timeline.reviewIntroDurationInFrames,
    frames(config.reviewIntroSeconds),
  );
  cursor += timeline.reviewIntroDurationInFrames;
  const minimumReview =
    frames(config.answerSeconds) +
    frames(config.transcriptSeconds) +
    frames(config.translationSeconds);
  const studyFrames = frames(config.vocabularySeconds);
  const audioFrames = frames(durations[config.audio.outro]);
  const minimumOutroFrames = frames(config.outroMinimumSeconds);
  for (const [index, timing] of timeline.questions.entries()) {
    assert.equal(timing.review.from, cursor);
    assert.equal(
      timing.review.durationInFrames,
      Math.max(minimumReview, timing.listening.countdown),
    );
    cursor += timing.review.durationInFrames;
    assert.equal(timing.study.from, cursor);
    assert.equal(timing.study.vocabulary, 0);
    const sharesOutroAudio = index === timeline.questions.length - 1 &&
      audioFrames > minimumOutroFrames;
    assert.equal(timing.study.durationInFrames, sharesOutroAudio
      ? Math.min(studyFrames, audioFrames - minimumOutroFrames)
      : studyFrames);
    cursor += timing.study.durationInFrames;
  }
  assert.equal(timeline.outroFrom, cursor);
  const lastStudy = timeline.questions.at(-1).study;
  assert.equal(timeline.outroAudioFrom, lastStudy.from);
  assert.equal(
    timeline.outroAudioDurationInFrames,
    frames(durations[config.audio.outro]),
  );
  assert.equal(
    timeline.outro,
    Math.max(
      frames(config.outroMinimumSeconds),
      timeline.outroAudioDurationInFrames - lastStudy.durationInFrames,
    ),
  );
  assert.equal(timeline.durationInFrames, cursor + timeline.outro);
  assert.equal(
    timeline.countdownPlaybackRate,
    Math.max(1, durations[config.audio.countdown] / config.countdownSeconds),
  );
  return {
    examId: exam.id,
    questions: exam.questions.length,
    compositionIds: getExamCompositionIds(exam),
    fps: VIDEO_FPS,
    durationInFrames: timeline.durationInFrames,
    seconds: timeline.durationInFrames / VIDEO_FPS,
  };
};
