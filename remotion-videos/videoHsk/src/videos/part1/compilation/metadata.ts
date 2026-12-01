import type { CalculateMetadataFunction } from "remotion";
import type { HskCompilationProps } from "./compilation.types";
import { VIDEO_FPS } from "../../../config/videoFormats";
import { getAudioDurationInSeconds } from "../../../media/audioDuration";
import { validateCompilation } from "../../../validation/validateCompilation";
import { buildCompilationTimeline } from "./timeline";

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
        const duration = await getAudioDurationInSeconds(path);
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
    VIDEO_FPS,
    Object.fromEntries(entries),
  );
  return {
    fps: VIDEO_FPS,
    durationInFrames: timeline.durationInFrames,
    props: { ...props, timeline },
  };
};
