import type { HskQuestion } from "../../../types/hsk.types";
import type { HskTheme } from "../../../themes/theme.types";

export type HskQuizVideoProps = {
  readonly question: HskQuestion;
  readonly theme: HskTheme;
  readonly introAudio: { readonly intro1: string; readonly intro2: string };
  readonly intro1DurationInFrames: number;
  readonly intro2DurationInFrames: number;
  readonly audioDurationInFrames: number;
  readonly countdownDurationInFrames: number;
  readonly correctSoundDurationInFrames: number;
  readonly outroAudioDurationInFrames: number;
};
