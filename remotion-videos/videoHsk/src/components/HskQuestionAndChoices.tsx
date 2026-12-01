import type { HskQuestion } from "../types/hsk.types";
import { convertChineseNumber } from "../utils/chineseNumbers";
import { DEFAULT_HSK_THEME } from "../styles/defaultHskTheme";
import type { HskTheme } from "../themes/theme.types";

/** Reusable question and four-choice area; highlights the answer only at reveal. */
export const HskQuestionAndChoices: React.FC<{
  theme?: HskTheme;
  showExamTitle?: boolean;
  compactStudyLayout?: boolean;
  question: HskQuestion;
  vertical: boolean;
  revealAnswer: boolean;
  showMeanings: boolean;
}> = ({
  question,
  vertical,
  revealAnswer,
  showMeanings,
  theme = DEFAULT_HSK_THEME,
  showExamTitle = true,
  compactStudyLayout = false,
}) => {
  const layout = vertical ? theme.layout.vertical : theme.layout.landscape;

  return (
    <>
      {showExamTitle && (
        <div style={{ paddingBottom: layout.mainGap }}>
          <h1
            style={{
              margin: 0,
              textAlign: "center",
              fontSize: layout.headingFontSize,
              fontFamily: theme.fonts.chinese,
              lineHeight: 1.6,
              color: theme.colors.textLight,
              letterSpacing: "8px",
            }}
          >
            模拟试卷{question.test}|第一部分|第
            {convertChineseNumber(question.id)}题
          </h1>
        </div>
      )}
      <p
        style={{
          margin: 0,
          textAlign: "left",
          fontSize: layout.promptFontSize,
          color: theme.colors.prompt,
          padding: "5px",
          fontWeight: 600,
        }}
      >
        Câu {question.prompt}
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: vertical ? "1fr" : "1fr 1fr",
          gap: layout.sectionGap,
        }}
      >
        {question.choices.map((choice, index) => {
          const correct = revealAnswer && choice === question.answer;

          return (
            <div
              key={choice}
              style={{
                minHeight: layout.choiceMinHeight,
                display: showMeanings ? "grid" : "flex",
                gridTemplateColumns: showMeanings
                  ? "minmax(0, 1.2fr) minmax(0, 1fr)"
                  : undefined,
                alignItems: "center",
                gap: compactStudyLayout ? 12 : 16,
                padding: compactStudyLayout
                  ? "6px 14px"
                  : vertical
                    ? "10px 18px"
                    : "10px 20px",
                borderRadius: 16,
                border: `2px solid ${correct ? theme.colors.successBorder : theme.colors.cardBorder}`,
                backgroundColor: correct
                  ? theme.colors.success
                  : theme.colors.card,
                boxSizing: "border-box",
                fontSize: compactStudyLayout
                  ? vertical
                    ? 34
                    : 30
                  : layout.choiceFontSize,
                lineHeight: compactStudyLayout ? 1.2 : undefined,
                fontFamily: theme.fonts.body,
                fontWeight: 500,
                letterSpacing: compactStudyLayout ? 0 : 2,
                color: correct
                  ? theme.colors.successText
                  : theme.colors.cardText,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: compactStudyLayout ? 12 : 18,
                  minWidth: 0,
                }}
              >
                <span
                  style={{
                    color: correct
                      ? theme.colors.successText
                      : theme.colors.cardLabel,
                    fontWeight: 700,
                    flexShrink: 0,
                  }}
                >
                  {String.fromCharCode(65 + index)}.
                </span>
                <span
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 4,
                    minWidth: 0,
                  }}
                >
                  <span
                    style={{
                      fontFamily: compactStudyLayout
                        ? theme.fonts.chinese
                        : undefined,
                      fontWeight: compactStudyLayout ? 500 : undefined,
                    }}
                  >
                    {choice}
                  </span>
                  {showMeanings && (
                    <span
                      style={{
                        color: correct
                          ? theme.colors.successText
                          : theme.colors.muted,
                        fontSize: compactStudyLayout
                          ? vertical
                            ? 24
                            : 22
                          : vertical
                            ? 26
                            : 20,
                        fontFamily: compactStudyLayout
                          ? theme.fonts.vietnamese
                          : undefined,
                        lineHeight: compactStudyLayout ? 1.25 : 1.2,
                      }}
                    >
                      ({question.choicePinyin[index]})
                    </span>
                  )}
                </span>
              </div>
              {showMeanings && (
                <div
                  style={{
                    minWidth: 0,
                    paddingLeft: vertical ? 16 : 20,
                    borderLeft: `1px solid ${correct ? theme.colors.successBorder : theme.colors.cardBorder}`,
                    color: correct
                      ? theme.colors.successText
                      : theme.colors.ink,
                    fontSize: compactStudyLayout
                      ? vertical
                        ? 28
                        : 26
                      : vertical
                        ? 32
                        : 30,
                    fontWeight: compactStudyLayout ? 400 : 600,
                    fontStyle: "italic",
                    fontFamily: theme.fonts.vietnamese,
                    lineHeight: 1.4,
                  }}
                >
                  {question.choiceMeaning[index]}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
};
