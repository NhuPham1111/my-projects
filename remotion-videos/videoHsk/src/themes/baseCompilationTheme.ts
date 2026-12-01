import { baseTheme } from "./baseTheme";
import type { HskTheme } from "./theme.types";

// Typography and panel defaults shared by compilation videos.
export const baseCompilationTheme: Omit<HskTheme, "backgrounds"> = {
  ...baseTheme,
  fonts: {
    ...baseTheme.fonts,
  },
  colors: {
    ...baseTheme.colors,
    transcriptPanel: "rgba(245, 250, 239, 0.96)",
  },
  layout: {
    vertical: {
      ...baseTheme.layout.vertical,
      transcriptFontSize: 34,
      pinyinFontSize: 25,
      answerTranslationFontSize: 30,
    },
    landscape: {
      ...baseTheme.layout.landscape,
      transcriptFontSize: 34,
      pinyinFontSize: 24,
      answerTranslationFontSize: 30,
    },
  },
};
