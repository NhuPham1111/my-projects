import type { HSK_THEME } from "../styles/hskTheme";

// Cho phép bộ đề mới thay đổi màu sắc, font và kích thước.
type Layout = {
  [Key in keyof typeof HSK_THEME.layout.vertical]: (typeof HSK_THEME.layout.vertical)[Key] extends number
    ? number
    : string;
};
export type HskTheme = {
  backgrounds: { landscape: string; vertical: string };
  fonts: { [Key in keyof typeof HSK_THEME.fonts]: string };
  colors: { [Key in keyof typeof HSK_THEME.colors]: string };
  layout: { landscape: Layout; vertical: Layout };
};
