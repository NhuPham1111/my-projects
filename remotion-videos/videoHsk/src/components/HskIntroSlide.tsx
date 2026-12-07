import { AbsoluteFill, Img, staticFile, useVideoConfig } from "remotion";
import type { HskQuestion } from "../types/hsk.types";
import { DEFAULT_HSK_THEME } from "../styles/defaultHskTheme";
import type { HskTheme } from "../themes/theme.types";

export const HskIntroSlide: React.FC<{
  question: HskQuestion;
  theme?: HskTheme;
  compilationTitle?: string;
}> = ({ question, theme = DEFAULT_HSK_THEME, compilationTitle }) => {
  const { width, height } = useVideoConfig();
  const vertical = height > width;
  const background = theme.backgrounds?.[vertical ? "vertical" : "landscape"];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: background ? undefined : theme.colors.introPage,
        backgroundImage: compilationTitle && background
          ? `url("${staticFile(background)}")`
          : undefined,
        backgroundSize: "cover",
        fontFamily: theme.fonts.intro,
        color: theme.colors.introText,
      }}
    >
      {/* Intro area: the central brown title band. */}
      <div
        style={{
          position: "absolute",
          top: vertical ? "18.2%" : "15%",
          left: 0,
          width: "100%",
          height: vertical ? "49.2%" : "70%",
          backgroundColor: theme.colors.introBand,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* Header: logo and bilingual brand name */}
          <div
            style={{
              position: "absolute",
              // Keep the title block away from the screen edges in TikTok's
              // vertical layout, where interface buttons can cover the sides.
              left: vertical ? "8%" : "18%",
              top: vertical ? "9.5%" : "10%",
              width: vertical ? "85%" : "64%",
              height: vertical ? "21%" : "23%",
              border: `${vertical ? 3 : 2}px solid ${theme.colors.gold}`,
              borderRadius: 999,
              display: "flex",
              alignItems: "center",
              boxSizing: "border-box",
              padding: vertical ? "0 1.5%" : "0 2%",
            }}
          >
            <Img
              src={staticFile("logo/logo-circle.png")}
              alt="Learn and Chill with Ami"
              style={{
                width: vertical ? "19%" : "15%",
                height: "auto",
                translate: vertical ? "-10px 0.2px" : "-40px 0.2px",
                scale: vertical ? 0.98 : 0.95,
              }}
            />
            <div style={{ flex: 1, textAlign: "center", padding: "0 1%" }}>
              <div
                style={{
                  fontSize: vertical ? 68 : 64,
                  fontWeight: 700,
                  letterSpacing: vertical ? 7 : 8,
                  whiteSpace: "nowrap",
                }}
              >
                精讲精练 HSK
                <span style={{ fontFamily: "ui-sans-serif" }}>
                  {question.level}
                </span>
              </div>
              <div
                style={{
                  marginTop: vertical ? 4 : 2,
                  fontSize: vertical ? 36 : 38,
                  fontWeight: 700,
                  whiteSpace: "nowrap",
                  lineHeight: "1.8",
                }}
              >
                TINH GIẢNG TINH LUYỆN HSK
                <span style={{ fontFamily: "ui-sans-serif" }}>
                  {question.level}
                </span>
              </div>
            </div>
          </div>

          {/* Main: mock-test title and listening section */}
          <div
            style={{
              position: "absolute",
              top: vertical ? "36.5%" : "40%",
              width: "100%",
              textAlign: "center",
              color: theme.colors.introGold,
              fontSize: vertical ? 86 : 64,
              fontWeight: 700,
              letterSpacing: vertical ? 14 : 8,
            }}
          >
            模拟试卷
            <span style={{ fontFamily: "ui-sans-serif" }}>{question.test}</span>
          </div>
          <div
            style={{
              position: "absolute",
              top: vertical ? "46%" : "50%",
              width: "100%",
              textAlign: "center",
              fontSize: vertical ? 48 : 38,
              fontWeight: 700,
              letterSpacing: vertical ? 5 : 3,
              lineHeight: "1.8",
            }}
          >
            （第一部分～听力）
          </div>
          <div
            style={{
              position: "absolute",
              top: vertical ? "62%" : "64%",
              width: "100%",
              textAlign: "center",
              color: theme.colors.introGold,
              fontSize: vertical ? 56 : 44,
              fontWeight: 700,
              fontFamily: theme.fonts.vietnamese,
            }}
          >
            ĐỀ THI MÔ PHỎNG{" "}
            <span style={{ fontFamily: "ui-sans-serif" }}>{question.test}</span>
          </div>
          <div
            style={{
              position: "absolute",
              top: vertical ? "72%" : "74%",
              width: "100%",
              textAlign: "center",
              fontSize: vertical ? 48 : 38,
              fontWeight: 700,
              letterSpacing: 2,
            }}
          >
            <span style={{ fontFamily: "ui-sans-serif" }}>Phần 01 ~ Nghe</span>
          </div>
        </div>
      </div>

      {/* Show the question number or compilation title below the intro band. */}
      <div
        style={{
          position: "absolute",
          // Center the question badge on the same canvas axis as the header.
          left: "50%",
          width: compilationTitle ? "max-content" : undefined,
          maxWidth: compilationTitle ? "88%" : undefined,
          boxSizing: compilationTitle ? "border-box" : undefined,
          textAlign: "center",
          transform: "translateX(-50%)",
          bottom: vertical ? "26%" : "7%",
          padding: compilationTitle
            ? vertical ? "16px 32px" : "12px 32px"
            : vertical ? "10px 22px" : "8px 18px",
          border: `2px solid ${theme.colors.gold}`,
          borderRadius: compilationTitle ? 16 : 999,
          background: compilationTitle
            ? "linear-gradient(180deg, #fffaf0, #f3e6cd)"
            : theme.colors.introBand,
          color: compilationTitle ? theme.colors.introBand : theme.colors.introText,
          fontSize: vertical ? 42 : 30,
          fontWeight: 700,
          fontFamily: theme.fonts.vietnamese,
          lineHeight: compilationTitle ? 1.3 : 1.2,
          boxShadow: "0 4px 14px rgba(56, 39, 29, 0.2)",
        }}
      >
        {compilationTitle ?? `Câu ${question.prompt}`}
      </div>
    </AbsoluteFill>
  );
};
