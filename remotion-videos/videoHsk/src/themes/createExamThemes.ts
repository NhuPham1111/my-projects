import { baseCompilationTheme } from "./baseCompilationTheme";
import { baseTheme } from "./baseTheme";
import type { HskColors, HskTheme } from "./theme.types";

type ExamThemeOptions = {
  backgrounds: NonNullable<HskTheme["backgrounds"]>;
  colorOverrides?: Partial<HskColors>;
};

export const createExamThemes = ({
  backgrounds,
  colorOverrides = {},
}: ExamThemeOptions): { quiz: HskTheme; compilation: HskTheme } => ({
  quiz: {
    ...baseTheme,
    backgrounds,
    colors: { ...baseTheme.colors, ...colorOverrides },
  },
  compilation: {
    ...baseCompilationTheme,
    backgrounds,
    colors: { ...baseCompilationTheme.colors, ...colorOverrides },
  },
});
