import { AbsoluteFill } from "remotion";
import type { HskTheme } from "../../../../themes/theme.types";

export const HskReviewIntro: React.FC<{ theme: HskTheme }> = ({ theme }) => (
  <AbsoluteFill
    style={{
      alignItems: "center",
      justifyContent: "center",
      padding: "8%",
      boxSizing: "border-box",
      backgroundColor: theme.colors.pageOverlay,
    }}
  >
    <div
      style={{
        width: "100%",
        textAlign: "center",
        padding: "50px 20px",
        boxSizing: "border-box",
        borderRadius: 28,
        backgroundColor: theme.colors.panel,
        color: theme.colors.white,
        border: `2px solid ${theme.colors.gold}`,
        fontFamily: theme.fonts.vietnamese,
        fontSize: 64,
        fontWeight: 800,
      }}
    >
      ĐÁP ÁN + TRANSCRIPT
    </div>
  </AbsoluteFill>
);
