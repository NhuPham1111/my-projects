import type { HskQuestion } from "../../../types/hsk.types";
import type { HskTheme } from "../../../themes/theme.types";
import type { CompilationConfig } from "./compilation.config.types";
import type { CompilationTimeline } from "./timeline";

export type HskCompilationProps = {
  questions: readonly HskQuestion[];
  theme: HskTheme;
  config: CompilationConfig;
  timeline: CompilationTimeline | null;
};
