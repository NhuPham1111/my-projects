import type { CompilationConfig } from "../videos/part1/compilation/compilation.config.types";
import type { HskTheme } from "../themes/theme.types";
import type { HskQuestion } from "../types/hsk.types";

export type ExamConfig = {
  readonly id: string;
  readonly part: number;
  readonly compositionPrefixes?: {
    readonly quiz: string;
    readonly compilation: string;
  };
  readonly outputDirectory?: string;
  readonly questions: readonly HskQuestion[];
  readonly introAudio: {
    readonly intro1: string;
    readonly intro2: string;
  };
  readonly themes: {
    readonly quiz: HskTheme;
    readonly compilation: HskTheme;
  };
  readonly compilation: CompilationConfig;
};
