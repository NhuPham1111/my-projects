import { HSK_THEME } from "../styles/hskTheme";
import type { HskTheme } from "./baseTheme";

export const de3Theme: HskTheme = {
  ...HSK_THEME,
  fonts: {
    ...HSK_THEME.fonts,
    chinese: '"Noto Sans SC", "Microsoft YaHei", SimHei, sans-serif',
    vietnamese: '"Segoe UI", Arial, sans-serif',
    body: '"Segoe UI", "Noto Sans SC", "Microsoft YaHei", Arial, sans-serif',
  },
  colors: {
    ...HSK_THEME.colors,
    transcriptPanel: "rgba(245, 250, 239, 0.96)",
  },
  layout: {
    vertical: {
      ...HSK_THEME.layout.vertical,
      transcriptFontSize: 34,
      pinyinFontSize: 25,
      answerTranslationFontSize: 30,
    },
    landscape: {
      ...HSK_THEME.layout.landscape,
      transcriptFontSize: 34,
      pinyinFontSize: 24,
      answerTranslationFontSize: 30,
    },
  },
};
