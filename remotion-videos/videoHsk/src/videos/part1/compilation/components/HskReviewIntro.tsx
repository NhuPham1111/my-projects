import { AbsoluteFill } from "remotion";
import type { HskTheme } from "../../../../themes/theme.types";
import type { HskQuestion } from "../../../../types/hsk.types";

export const HskReviewIntro: React.FC<{
  theme: HskTheme;
  questions: readonly HskQuestion[];
}> = ({ theme, questions }) => (
  <AbsoluteFill
    style={{
      alignItems: "center",
      justifyContent: "center",
      gap: 28,
      padding: "8%",
      boxSizing: "border-box",
      backgroundColor: theme.colors.pageOverlay,
    }}
  >
    <div
      style={{
        width: "100%",
        textAlign: "center",
        padding: "34px 20px",
        boxSizing: "border-box",
        borderRadius: 28,
        backgroundColor: theme.colors.panel,
        color: theme.colors.white,
        border: `2px solid ${theme.colors.gold}`,
        fontFamily: theme.fonts.vietnamese,
        fontSize: "clamp(28px, 4.6vw, 64px)",
        fontWeight: 800,
      }}
    >
      ĐÁP ÁN + TRANSCRIPT
    </div>
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
        gap: 12,
        width: "100%",
        maxWidth: 880,
        textAlign: "center",
        fontFamily: theme.fonts.vietnamese,
        fontSize: "clamp(22px, 3.3vw, 40px)",
        fontWeight: 700,
        fontVariantNumeric: "tabular-nums",
      }}
    >
      {questions.map((question, index) => (
        <div
          key={question.id}
          style={{
            padding: "10px 4px",
            border: `1px solid ${theme.colors.gold}`,
            borderRadius: 12,
            backgroundColor: theme.colors.paper,
            color: theme.colors.ink,
          }}
        >
          {index + 1}{"ABCD"[question.choices.indexOf(question.answer)]}
        </div>
      ))}
    </div>
  </AbsoluteFill>
);
