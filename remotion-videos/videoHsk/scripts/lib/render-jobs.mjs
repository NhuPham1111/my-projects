import { createServer } from "node:net";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { parseOptions } from "./cli-options.mjs";
import { validateRenderAssets } from "./exam-validation.mjs";
import {
  projectRoot,
  DEFAULT_EXAM_ID,
  getExam,
  VIDEO_FORMATS,
  getQuizBaseId,
  getQuizCompositionId,
  getCompilationCompositionId,
} from "./project.mjs";

export const renderHelp = `Cách dùng:
  npm run render -- --exam <mã đề> --type compilation --format landscape|portrait|both
  npm run render -- --exam <mã đề> --type quiz --question Q01 --format portrait
  npm run render -- --exam <mã đề> --type quiz --all-questions --format both
Tùy chọn: --dry-run, --frames=0-59, --concurrency=2, --output=<file.mp4>.
Mặc định: đề đã cấu hình trong registry, compilation, landscape. vertical là alias của portrait.`;

export const parseRenderOptions = (args) => {
  const options = parseOptions(
    args,
    ["exam", "type", "format", "question", "frames", "concurrency", "output"],
    ["dry-run", "all-questions", "help"],
  );
  if (options.help) return options;
  options.exam ??= DEFAULT_EXAM_ID;
  options.type ??= "compilation";
  options.format ??= "landscape";
  if (options.format === "vertical") options.format = "portrait";
  if (!["quiz", "compilation"].includes(options.type))
    throw new Error("--type phải là quiz hoặc compilation.");
  if (!["landscape", "portrait", "both"].includes(options.format))
    throw new Error("--format phải là landscape, portrait hoặc both.");
  if (
    options.type === "compilation" &&
    (options.question || options["all-questions"])
  )
    throw new Error("Compilation không nhận --question/--all-questions.");
  if (
    options.type === "quiz" &&
    Boolean(options.question) === Boolean(options["all-questions"])
  )
    throw new Error(
      "Quiz cần đúng một lựa chọn: --question hoặc --all-questions.",
    );
  if (options.frames) {
    if (!/^\d+(?:-\d+)?$/.test(options.frames))
      throw new Error("--frames phải có dạng 0-59 hoặc một frame không âm.");
    const [from, to = from] = options.frames.split("-").map(Number);
    if (!Number.isSafeInteger(from) || !Number.isSafeInteger(to) || from > to)
      throw new Error("Khoảng --frames không hợp lệ.");
  }
  if (
    options.concurrency &&
    (!Number.isSafeInteger(Number(options.concurrency)) ||
      Number(options.concurrency) < 1)
  )
    throw new Error("--concurrency phải là số nguyên dương.");
  return options;
};

export const createRenderJobs = (exam, options) => {
  const formats = VIDEO_FORMATS.filter(
    (format) => options.format === "both" || format.id === options.format,
  );
  const outputRoot = exam.outputDirectory ?? `out/${exam.id}`;
  const questions =
    options.type === "quiz"
      ? options["all-questions"]
        ? exam.questions
        : exam.questions.filter((question) => question.id === options.question)
      : exam.questions;
  if (!questions.length)
    throw new Error(
      `Không tìm thấy câu "${options.question}" trong đề "${exam.id}".`,
    );
  const jobs =
    options.type === "compilation"
      ? formats.map((format) => {
          const id = getCompilationCompositionId(exam, format.id);
          return {
            id,
            format: format.id,
            width: format.width,
            height: format.height,
            output: path.join(outputRoot, `${id}.mp4`),
          };
        })
      : questions.flatMap((question) =>
          formats.map((format) => ({
            id: getQuizCompositionId(exam, question.id, format.id),
            questionId: question.id,
            format: format.id,
            width: format.width,
            height: format.height,
            output: path.join(
              outputRoot,
              format.id === "portrait" ? "vertical" : "landscape",
              `${getQuizBaseId(exam, question.id)}.mp4`,
            ),
          })),
        );
  if (options.output) {
    if (jobs.length !== 1)
      throw new Error("--output chỉ dùng khi render một video.");
    if (!options.output.toLowerCase().endsWith(".mp4"))
      throw new Error("--output phải là đường dẫn file .mp4.");
    jobs[0].output = options.output;
  }
  return { jobs, questions };
};

const getAvailablePort = () =>
  new Promise((resolve, reject) => {
    const server = createServer();
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      if (!address || typeof address === "string") {
        server.close(() => reject(new Error("Không tìm được port render.")));
        return;
      }
      server.close((error) => (error ? reject(error) : resolve(address.port)));
    });
  });

export const runRender = async (args) => {
  const options = parseRenderOptions(args);
  if (options.help) {
    console.log(renderHelp);
    return;
  }
  const exam = getExam(options.exam);
  const { jobs, questions } = createRenderJobs(exam, options);
  validateRenderAssets(exam, options.type, questions);
  if (options["dry-run"]) {
    console.log(
      JSON.stringify(
        {
          exam: exam.id,
          type: options.type,
          dryRun: true,
          frames: options.frames ?? null,
          jobs,
        },
        null,
        2,
      ),
    );
    return;
  }
  const cliPath = path.join(
    projectRoot,
    "node_modules/@remotion/cli/remotion-cli.js",
  );
  for (const job of jobs) {
    const command = [
      cliPath,
      "render",
      job.id,
      job.output,
      `--port=${await getAvailablePort()}`,
    ];
    if (options.frames) command.push(`--frames=${options.frames}`);
    if (options.concurrency)
      command.push(`--concurrency=${options.concurrency}`);
    console.log(`Rendering ${exam.id}: ${job.id} -> ${job.output}`);
    const result = spawnSync(process.execPath, command, {
      cwd: projectRoot,
      stdio: "inherit",
    });
    if (result.error) throw result.error;
    if (result.status !== 0)
      throw new Error(`Render ${job.id} thất bại (exit ${result.status}).`);
  }
};
