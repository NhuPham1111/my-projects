import { Img, staticFile } from "remotion";
import type { HskQuestion } from "../types/hsk.types";
import { DEFAULT_HSK_THEME } from "../styles/defaultHskTheme";
import type { HskTheme } from "../themes/theme.types";

type HskHeaderProps = {
  theme?: HskTheme;
  question: HskQuestion;
  vertical: boolean;
  /** Use the vocabulary title during the final learning phase. */
  variant?: "brand" | "vocabulary";
};

/** Keeps the Latin HSK label and its level number evenly aligned. */
const HskLevelLabel: React.FC<{
  level: HskQuestion["level"];
  theme: HskTheme;
}> = ({ level, theme }) => (
  <span
    style={{
      display: "inline-flex",
      alignItems: "baseline",
      gap: "0.2em",
      marginLeft: "0.12em",
      whiteSpace: "nowrap",
      fontFamily: theme.fonts.level,
      letterSpacing: "0.02em",
    }}
  >
    <span>HSK</span>
    <span
      style={{
        fontVariantNumeric: "lining-nums tabular-nums",
        fontWeight: 700,
        lineHeight: 1,
      }}
    >
      {level}
    </span>
  </span>
);

/** Shared logo header with a brand and a vocabulary lesson title variant. */
export const HskHeader: React.FC<HskHeaderProps> = ({
  question,
  vertical,
  variant = "brand",
  theme = DEFAULT_HSK_THEME,
}) => {
  const layout = vertical ? theme.layout.vertical : theme.layout.landscape;
  const isVocabularyHeader = variant === "vocabulary";

  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: theme.colors.panel,
        fontFamily: theme.fonts.header,
        color: theme.colors.white,
        padding: layout.headerPadding,
        border: `2px solid ${theme.colors.goldStrong}`,
        borderRadius: 100,
        height: layout.headerHeight,
        boxSizing: "border-box",
      }}
    >
      <Img
        src={staticFile("logo/logo-circle.png")}
        alt="Learning channel logo"
        style={{
          width: layout.headerLogoSize,
          height: layout.headerLogoSize,
          objectFit: "contain",
          scale: layout.headerLogoScale,
          translate: vertical ? "16px 0px" : "-8px 0",
          flexShrink: 0,
        }}
      />
      <div
        style={{
          flex: 1,
          minWidth: 0,
          textAlign: "center",
          fontFamily: theme.fonts.header,
          padding: isVocabularyHeader ? "0 24px" : 0,
          color: theme.colors.white,
          fontSize: isVocabularyHeader ? (vertical ? 38 : 44) : undefined,
          fontWeight: isVocabularyHeader ? 800 : undefined,
          lineHeight: 1.25,
        }}
      >
        {isVocabularyHeader ? (
          <>
            <div
              style={{
                fontFamily: theme.fonts.chinese,
                fontSize: vertical ? 50 : 56,
                lineHeight: 1.2,
                letterSpacing: vertical ? 6 : 12,
                fontWeight: 500,
              }}
            >
              值得记忆的词汇与结构
            </div>
            <div
              style={{
                marginTop: 6,
                fontFamily: theme.fonts.vietnamese,
                fontSize: vertical ? 28 : 32,
                lineHeight: 1.2,
                letterSpacing: vertical ? 0.5 : 1,
                fontWeight: 600,
              }}
            >
              TỪ VỰNG VÀ CẤU TRÚC ĐÁNG NHỚ
            </div>
          </>
        ) : (
          <>
            <div
              style={{
                fontFamily: theme.fonts.chinese,
                fontSize: vertical ? 55 : 58,
                fontWeight: 500,
                letterSpacing: vertical ? 36 : 24,
              }}
            >
              精讲精练
              <HskLevelLabel theme={theme} level={question.level} />
            </div>
            <div
              style={{
                fontFamily: theme.fonts.vietnamese,
                fontSize: vertical ? 34 : 36,
                marginTop: 4,
                letterSpacing: vertical ? 0.5 : 2,
                lineHeight: 1.4,
                fontWeight: 500,
              }}
            >
              TINH GIẢNG TINH LUYỆN{" "}
              <HskLevelLabel theme={theme} level={question.level} />
            </div>
          </>
        )}
      </div>
    </header>
  );
};
