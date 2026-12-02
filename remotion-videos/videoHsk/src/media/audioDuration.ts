import { getAudioDurationInSeconds as readAudioDuration } from "@remotion/media-utils";
import { staticFile } from "remotion";

export const getAudioDurationInSeconds = (audioPath: string) =>
  readAudioDuration(staticFile(audioPath)); //Wrapper Function — hàm bao bọc một function khác để đơn giản hóa cách sử dụng.

export const getAudioDurationInFrames = async (
  audioPath: string,
  label: string,
  fps: number,
  fallbackDurationInFrames?: number,
) => {
  try {
    const durationInSeconds = await getAudioDurationInSeconds(audioPath);
    return Math.ceil(durationInSeconds * fps); //Math.ceil làm tròn lên, tránh cắt mất frame cuối
  } catch {
    if (fallbackDurationInFrames !== undefined) {
      console.warn(
        `Missing ${label} at public/${audioPath}; using a temporary duration so other compositions can load. Add the file before rendering this question.`,
      );
      return fallbackDurationInFrames;
    }

    throw new Error(
      `Không đọc được ${label}. Hãy kiểm tra file public/${audioPath}.`,
    );
  }
};
