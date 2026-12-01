import { runRender } from "./lib/render-jobs.mjs";

// Giữ cú pháp cũ; việc chọn đề, assets và render dùng chung với CLI mới.
const [mode, ...args] = process.argv.slice(2);
const usage =
  "Dùng: render:hsk:one -- Q01 landscape|vertical hoặc render:hsk:landscape|vertical|all.";
try {
  let translated;
  if (mode === "one") {
    const [question, format, ...options] = args;
    if (
      !/^Q\d{2}$/i.test(question ?? "") ||
      !["landscape", "vertical"].includes(format?.toLowerCase())
    )
      throw new Error(usage);
    translated = [
      "--type",
      "quiz",
      "--question",
      question.toUpperCase(),
      "--format",
      format.toLowerCase(),
      ...options,
    ];
  } else {
    const formats = {
      landscape: "landscape",
      vertical: "portrait",
      all: "both",
    };
    if (!Object.hasOwn(formats, mode)) throw new Error(usage);
    translated = [
      "--type",
      "quiz",
      "--all-questions",
      "--format",
      formats[mode],
      ...args,
    ];
  }
  await runRender(translated);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
