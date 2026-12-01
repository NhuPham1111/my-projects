import { parseOptions } from "./lib/cli-options.mjs";
import { DEFAULT_EXAM_ID, getExam } from "./lib/project.mjs";
import { validateExamProject } from "./lib/exam-validation.mjs";

try {
  const options = parseOptions(process.argv.slice(2), ["exam"], ["help"]);
  if (options.help)
    console.log(
      "Cách dùng: npm run validate -- --exam <mã đề>. Không render MP4.",
    );
  else {
    const report = validateExamProject(
      getExam(options.exam ?? DEFAULT_EXAM_ID),
    );
    console.log(
      `PASS: ${report.examId}, ${report.questions} câu, ${report.compositionIds.length} composition IDs, dữ liệu/assets/audio và timeline.`,
    );
    console.log(
      `Duration: ${report.durationInFrames} frames (${report.seconds.toFixed(3)} seconds) @ ${report.fps} FPS.`,
    );
    console.log(
      "IDs và duration được kiểm tra từ cấu hình/timeline; metadata renderer được đối chiếu riêng khi kiểm thử render.",
    );
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
