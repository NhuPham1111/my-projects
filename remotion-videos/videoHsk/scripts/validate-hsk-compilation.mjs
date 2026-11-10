import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const projectRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const require = createRequire(import.meta.url);
const cache = new Map();

// Nạp các hàm TypeScript thuần để kiểm tra mà không thêm test framework.
const loadSource = (file) => {
  if (cache.has(file)) return cache.get(file);
  const output = ts.transpileModule(readFileSync(file, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  }).outputText;
  const exports = {};
  cache.set(file, exports);
  const localRequire = (specifier) =>
    specifier.startsWith(".")
      ? loadSource(path.resolve(path.dirname(file), `${specifier}.ts`))
      : require(specifier);
  new Function("exports", "require", output)(exports, localRequire);
  return exports;
};

const { hskQuestions } = loadSource(path.join(projectRoot, "src/data/de3.ts"));
const { de3CompilationConfig: config } = loadSource(
  path.join(projectRoot, "src/compilation/config.ts"),
);
const { buildCompilationTimeline, validateCompilation } = loadSource(
  path.join(projectRoot, "src/compilation/timeline.ts"),
);
const ffprobe =
  process.env.HSK_FFPROBE ??
  path.join(
    projectRoot,
    "node_modules/@remotion/compositor-win32-x64-msvc/ffprobe.exe",
  );
const paths = [
  ...new Set([
    ...Object.values(config.audio),
    ...hskQuestions.map((question) => question.audio),
  ]),
];
const durations = Object.fromEntries(
  paths.map((audio) => {
    const asset = path.join(projectRoot, "public", audio);
    assert.ok(existsSync(asset), `Missing audio: ${asset}`);
    const seconds = Number(
      execFileSync(
        ffprobe,
        [
          "-v",
          "error",
          "-show_entries",
          "format=duration",
          "-of",
          "default=noprint_wrappers=1:nokey=1",
          asset,
        ],
        { encoding: "utf8" },
      ).trim(),
    );
    assert.ok(Number.isFinite(seconds) && seconds > 0, audio);
    return [audio, seconds];
  }),
);
assert.deepEqual(
  hskQuestions.map((question) => question.id),
  Array.from(
    { length: 20 },
    (_, index) => `Q${String(index + 1).padStart(2, "0")}`,
  ),
);
assert.deepEqual(
  hskQuestions.map((question) => question.prompt),
  Array.from({ length: 20 }, (_, index) => `1.${index + 1}`),
);
const timeline = buildCompilationTimeline(hskQuestions, config, 30, durations);
let cursor = timeline.intro;
for (const [index, timing] of timeline.questions.entries()) {
  assert.equal(timing.questionId, hskQuestions[index].id);
  assert.equal(timing.listening.from, cursor);
  assert.equal(
    timing.listening.countdown,
    Math.ceil(durations[hskQuestions[index].audio] * 30),
  );
  assert.equal(
    timing.listening.durationInFrames - timing.listening.countdown,
    150,
  );
  cursor += timing.listening.durationInFrames;
}
const listeningEndsAt = cursor;
assert.equal(timeline.reviewIntroFrom, listeningEndsAt);
assert.equal(timeline.reviewIntroDurationInFrames, 60);
cursor += 60;
assert.equal(timeline.questions[0].review.from, cursor);
for (const timing of timeline.questions) {
  assert.equal(timing.review.from, cursor);
  assert.ok(timing.review.from >= listeningEndsAt + 60);
  assert.equal(
    timing.review.durationInFrames,
    Math.max(570, timing.listening.countdown),
  );
  cursor += timing.review.durationInFrames;
  assert.equal(
    timing.study.from,
    cursor,
    "Vocabulary/grammar immediately follows its own answer",
  );
  assert.equal(timing.study.vocabulary, 0);
  assert.equal(timing.study.durationInFrames, 300);
  cursor += timing.study.durationInFrames;
}
assert.deepEqual(
  [0, 30, 60, 90, 120].map((frame) => Math.ceil((150 - frame) / 30)),
  [5, 4, 3, 2, 1],
);
console.log(
  "PASS: all 20 listening/countdown sequences precede every answer/review sequence. Review starts at frame " +
    timeline.questions[0].review.from,
);
assert.equal(timeline.outroFrom, cursor);
assert.equal(
  timeline.outro,
  Math.max(180, Math.ceil(durations[config.audio.outro] * 30)),
);
assert.equal(timeline.durationInFrames, cursor + timeline.outro);
assert.throws(() => validateCompilation(hskQuestions.slice(1), config), /19/);
assert.throws(
  () =>
    validateCompilation(
      [hskQuestions[0], ...hskQuestions.slice(0, 19)],
      config,
    ),
  /trùng/,
);
assert.throws(
  () => validateCompilation(hskQuestions, { ...config, answerSeconds: 0 }),
  /answerSeconds/,
);
assert.throws(
  () =>
    validateCompilation(
      [{ ...hskQuestions[0], vietnameseMeaning: [] }, ...hskQuestions.slice(1)],
      config,
    ),
  /Q01/,
);
assert.throws(
  () => buildCompilationTimeline(hskQuestions, config, 30, {}),
  /audio/,
);
const longerCountdown = buildCompilationTimeline(hskQuestions, config, 30, {
  ...durations,
  [config.audio.countdown]: 6,
});
assert.equal(longerCountdown.countdownPlaybackRate, 1.2);
assert.equal(timeline.countdownPlaybackRate, 1);
console.log(
  `PASS: 20 ordered questions, all audio, contiguous answer-to-study pairs, countdown/answer boundaries, full outro, invalid-input errors.\nDuration: ${timeline.durationInFrames} frames (${(timeline.durationInFrames / 30).toFixed(3)} seconds).\nCountdown asset: ${durations[config.audio.countdown]} seconds.`,
);
