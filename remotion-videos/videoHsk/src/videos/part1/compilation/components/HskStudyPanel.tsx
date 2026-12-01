import type { HskQuestion } from "../../../../types/hsk.types";
import type { HskTheme } from "../../../../themes/theme.types";

export const HskStudyPanel: React.FC<{
  question: HskQuestion;
  theme: HskTheme;
  vertical: boolean;
}> = ({ question, theme, vertical }) => {
  const layout = theme.layout[vertical ? "vertical" : "landscape"];
  // Đoạn dài dùng cỡ chữ gọn hơn để giữ đủ nội dung trong khung dọc.
  const contentLength = [
    ...question.transcript,
    ...question.pinyin,
    ...question.vietnameseMeaning,
  ].join("").length;
  const compact = vertical && contentLength > 600;
  const fontScale = compact ? 0.9 : 1;
  const paragraphGap = compact ? 12 : 16;
  return (
    <section
      style={{
        backgroundColor: theme.colors.transcriptPanel,
        border: `2px solid ${theme.colors.transcriptBorder}`,
        borderRadius: 24,
        padding: layout.panelPadding + 6,
        textAlign: "left",
        display: "grid",
        gridTemplateColumns: vertical
          ? "minmax(0, 1fr)"
          : "repeat(2, minmax(0, 1fr))",
        gap: layout.sectionGap + 8,
      }}
    >
      <div style={{ minWidth: 0 }}>
        <h2
          style={{
            margin: "0 0 16px",
            fontSize: layout.transcriptFontSize,
            fontFamily: theme.fonts.vietnamese,
            fontWeight: 700,
            lineHeight: 1.3,
          }}
        >
          Transcript tiếng Trung
        </h2>
        {question.transcript.map((line, index) => (
          <div
            key={`${question.id}-${index}`}
            style={{
              lineHeight: compact ? 1.4 : 1.45,
              marginBottom:
                index === question.transcript.length - 1 ? 0 : paragraphGap,
              color: /^(问|問題|问题)\s*[:：]/.test(line.trim())
                ? theme.colors.transcriptQuestion
                : theme.colors.ink,
            }}
          >
            <div
              style={{
                fontSize: layout.transcriptFontSize * fontScale,
                fontFamily: theme.fonts.chinese,
                fontWeight: 500,
              }}
            >
              {line}
            </div>
            <div
              style={{
                fontSize: layout.pinyinFontSize * fontScale,
                fontFamily: theme.fonts.vietnamese,
                fontWeight: 400,
                lineHeight: compact ? 1.35 : 1.45,
                marginTop: 5,
                color: theme.colors.muted,
              }}
            >
              {question.pinyin[index]}
            </div>
          </div>
        ))}
      </div>
      <div
        style={{
          minWidth: 0,
          borderLeft: vertical
            ? undefined
            : `1px solid ${theme.colors.transcriptBorder}`,
          borderTop: vertical
            ? `1px solid ${theme.colors.transcriptBorder}`
            : undefined,
          paddingLeft: vertical ? 0 : layout.sectionGap + 8,
          paddingTop: vertical ? 20 : 0,
        }}
      >
        <h2
          style={{
            margin: "0 0 16px",
            fontSize: layout.transcriptFontSize,
            fontFamily: theme.fonts.vietnamese,
            fontWeight: 700,
            lineHeight: 1.3,
          }}
        >
          Dịch nghĩa tiếng Việt
        </h2>
        {question.vietnameseMeaning.map((line, index) => (
          <div
            key={`${question.id}-meaning-${index}`}
            style={{
              fontFamily: theme.fonts.vietnamese,
              fontSize: layout.answerTranslationFontSize * fontScale,
              lineHeight: compact ? 1.4 : 1.5,
              fontWeight: 600,
              fontStyle: "italic",
              marginBottom:
                index === question.vietnameseMeaning.length - 1
                  ? 0
                  : paragraphGap,
              color: /^(问|問題|问题)\s*[:：]/.test(
                question.transcript[index].trim(),
              )
                ? theme.colors.transcriptQuestion
                : theme.colors.ink,
            }}
          >
            {line}
          </div>
        ))}
      </div>
    </section>
  );
};
