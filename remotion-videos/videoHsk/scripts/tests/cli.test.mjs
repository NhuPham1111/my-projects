import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";
import { parseRenderOptions, createRenderJobs } from "../lib/render-jobs.mjs";
import { validateRenderAssets, requireAsset } from "../lib/exam-validation.mjs";
import {
  projectRoot,
  getExam,
  examRegistry,
  getExamCompositionIds,
  validateCompositionIds,
} from "../lib/project.mjs";

const exam = getExam("de3");
const cli = (file, args, env = process.env) =>
  spawnSync(
    process.execPath,
    [path.join(projectRoot, "scripts", file), ...args],
    { cwd: projectRoot, env, encoding: "utf8" },
  );
const dryRun = (file, args) => {
  const result = cli(file, [...args, "--dry-run"]);
  assert.equal(result.status, 0, result.stderr);
  return JSON.parse(result.stdout);
};

test("render options reject ambiguous/bad arguments and accept documented aliases", () => {
  const options = parseRenderOptions([
    "--exam=de3",
    "--type",
    "quiz",
    "--question",
    "Q01",
    "--format",
    "vertical",
    "--frames=0-29",
  ]);
  assert.equal(options.format, "portrait");
  for (const args of [
    ["--exam"],
    ["--unknown"],
    ["--exam", "de3", "--exam", "de3"],
    ["--type", "quiz"],
    ["--type", "other"],
    ["--format", "square"],
    ["--question", "Q01"],
    ["--type", "quiz", "--question", "Q01", "--all-questions"],
    ["--frames=-1"],
    ["--frames=5-1"],
    ["--concurrency=0"],
    ["--dry-run=true"],
  ])
    assert.throws(() => parseRenderOptions(args));
});

test("de3 uses default composition IDs and the configured output directory", () => {
  assert.equal(getExamCompositionIds(exam).length, 42);
  const { jobs } = createRenderJobs(
    exam,
    parseRenderOptions([
      "--type",
      "quiz",
      "--question",
      "Q01",
      "--format",
      "portrait",
    ]),
  );
  assert.equal(jobs[0].id, "HSK-de3-Q01-Vertical");
  assert.equal(jobs[0].output, path.join("out", "vertical", "HSK-de3-Q01.mp4"));
  const batch = createRenderJobs(
    exam,
    parseRenderOptions([
      "--type",
      "quiz",
      "--all-questions",
      "--format",
      "both",
    ]),
  );
  assert.equal(batch.jobs.length, 40);
  assert.deepEqual(
    batch.jobs.slice(0, 2).map((job) => job.id),
    ["HSK-de3-Q01-Landscape", "HSK-de3-Q01-Vertical"],
  );
  const compilation = createRenderJobs(exam, parseRenderOptions([])).jobs[0];
  assert.equal(compilation.id, "HskCompilation-de3-Landscape");
  assert.equal(compilation.output, path.join("out", "HskCompilation-de3-Landscape.mp4"));
  assert.throws(() =>
    createRenderJobs(
      exam,
      parseRenderOptions(["--type", "quiz", "--question", "Q99"]),
    ),
  );
  assert.throws(() =>
    createRenderJobs(
      exam,
      parseRenderOptions(["--format", "both", "--output", "out/test.mp4"]),
    ),
  );
});

test("legacy command adapters produce the same plans as the new CLI", () => {
  const legacy = dryRun("render-hsk.mjs", ["one", "q01", "vertical"]);
  const modern = dryRun("render.mjs", [
    "--exam",
    "de3",
    "--type",
    "quiz",
    "--question",
    "Q01",
    "--format",
    "portrait",
  ]);
  assert.deepEqual(legacy, modern);
  for (const [mode, format, count] of [
    ["landscape", "landscape", 20],
    ["vertical", "portrait", 20],
    ["all", "both", 40],
  ]) {
    const plan = dryRun("render-hsk.mjs", [mode]);
    const expected = dryRun("render.mjs", [
      "--type",
      "quiz",
      "--all-questions",
      "--format",
      format,
    ]);
    assert.equal(plan.jobs.length, count);
    assert.deepEqual(plan, expected);
  }
});

test("dry-run does not create output and CLI errors return nonzero exit", () => {
  const output = `out/validation/dry-run-no-file-${process.pid}.mp4`;
  assert.equal(existsSync(path.join(projectRoot, output)), false);
  dryRun("render.mjs", ["--output", output]);
  assert.equal(existsSync(path.join(projectRoot, output)), false);
  for (const [file, args, message] of [
    ["render.mjs", ["--exam", "not-registered", "--dry-run"], "not-registered"],
    ["render.mjs", ["--type", "quiz", "--question", "Q99", "--dry-run"], "Q99"],
    ["validate.mjs", ["--exam", "__proto__"], "__proto__"],
    ["validate.mjs", ["--typo"], "--typo"],
    ["render-hsk.mjs", ["one", "invalid", "portrait"], "render:hsk:one"],
  ]) {
    const result = cli(file, args);
    assert.equal(result.status, 1);
    assert.ok(result.stderr.includes(message), result.stderr);
  }
});

test("missing or invalid assets are rejected before render", () => {
  assert.throws(() => requireAsset("../package.json"));
  assert.throws(() => requireAsset("background"));
  assert.throws(
    () =>
      validateRenderAssets(exam, "quiz", [
        { ...exam.questions[0], audio: "audio/missing-fixture.MP3" },
      ]),
    /missing-fixture/,
  );
  assert.throws(
    () =>
      validateRenderAssets(
        {
          ...exam,
          themes: {
            ...exam.themes,
            quiz: {
              ...exam.themes.quiz,
              backgrounds: {
                ...exam.themes.quiz.backgrounds,
                landscape: "background/missing-fixture.jpg",
              },
            },
          },
        },
        "quiz",
      ),
    /missing-fixture/,
  );
});

test("registry additions generate distinct jobs without template edits", () => {
  // Fixture tái sử dụng dữ liệu thật, chỉ tồn tại trong tiến trình kiểm thử.
  const fixture = {
    ...exam,
    id: "fixture-exam",
    compositionPrefixes: undefined,
    outputDirectory: undefined,
  };
  validateCompositionIds([exam, fixture]);
  const plan = createRenderJobs(
    fixture,
    parseRenderOptions(["--format", "both"]),
  );
  assert.deepEqual(
    plan.jobs.map((job) => job.id),
    [
      "HskCompilation-fixture-exam-Landscape",
      "HskCompilation-fixture-exam-Portrait",
    ],
  );
  assert.ok(
    plan.jobs.every((job) =>
      job.output.startsWith(path.join("out", "fixture-exam")),
    ),
  );
  assert.throws(
    () =>
      validateCompositionIds([
        exam,
        {
          ...fixture,
          compositionPrefixes: { quiz: "HSK-de3", compilation: "HskCompilation-de3" },
        },
      ]),
    /trùng/,
  );
  assert.throws(() =>
    validateCompositionIds([
      {
        ...exam,
        compositionPrefixes: { quiz: "bad prefix", compilation: "good" },
      },
    ]),
  );
  const registeredIds = () =>
    [...examRegistry.values()].flatMap(getExamCompositionIds);
  const originalIds = registeredIds();
  examRegistry.set(fixture.id, fixture);
  try {
    assert.equal(getExam(fixture.id), fixture);
    const ids = registeredIds();
    const expectedCount =
      originalIds.length + getExamCompositionIds(fixture).length;
    assert.equal(ids.length, expectedCount);
    assert.equal(new Set(ids).size, expectedCount);
    assert.deepEqual(
      ids.sort(),
      [...originalIds, ...getExamCompositionIds(fixture)].sort(),
    );
    assert.ok(plan.jobs.every((job) => ids.includes(job.id)));
  } finally {
    examRegistry.delete(fixture.id);
  }
});

test("ffprobe failure is actionable and does not report PASS", () => {
  const result = cli("validate.mjs", ["--exam", "de3"], {
    ...process.env,
    HSK_FFPROBE: path.join(projectRoot, "out", "missing-ffprobe"),
  });
  assert.equal(result.status, 1);
  assert.ok(result.stderr.includes("HSK_FFPROBE"));
  assert.ok(!result.stdout.includes("PASS"));
});
