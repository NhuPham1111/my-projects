import type { CSSProperties } from "react";
import { DEFAULT_HSK_THEME } from "./defaultHskTheme";
import type { HskTheme } from "../themes/theme.types";

/** Reusable panel surface variants shared by the quiz timeline. */
export type HskPanelSurface = "preview" | "thinking" | "transcript";

type PanelSurfaceStyle = Pick<CSSProperties, "backgroundColor" | "border">;

/** Nhận theme của đề; các chỗ gọi cũ vẫn dùng theme mặc định. */
export const getHskPanelSurface = (
  surface: HskPanelSurface,
  theme: HskTheme = DEFAULT_HSK_THEME,
): PanelSurfaceStyle => {
  const panelSurfaces: Record<HskPanelSurface, PanelSurfaceStyle> = {
    preview: {
      backgroundColor: theme.colors.panel,
      border: `2px solid ${theme.colors.panelBorder}`,
    },
    thinking: {
      backgroundColor: "transparent",
      border: "none",
    },
    // Replay transcript and answer translation intentionally share one surface.
    transcript: {
      backgroundColor: theme.colors.transcriptPanel,
      border: `2px solid ${theme.colors.transcriptBorder}`,
    },
  };

  return panelSurfaces[surface];
};
