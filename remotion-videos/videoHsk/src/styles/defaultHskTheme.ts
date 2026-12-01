import { baseTheme } from "../themes/baseTheme";
import type { HskTheme } from "../themes/theme.types";

const beigeBackground = "#D8BFA3";

export const DEFAULT_HSK_THEME: HskTheme = {
  ...baseTheme,
  colors: {
    ...baseTheme.colors,
    page: beigeBackground,
    introPage: beigeBackground,
  },
};
