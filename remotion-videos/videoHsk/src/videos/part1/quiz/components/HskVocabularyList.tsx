import { interpolate, useCurrentFrame } from "remotion";
import type { CSSProperties } from "react";
import type { HskQuestion } from "../../../../types/hsk.types";
import type { HskTheme } from "../../../../themes/theme.types";

type HskVocabularyListProps = {
  theme: HskTheme;
  hideVocabulary?: boolean;
  question: HskQuestion;
  vertical: boolean;
  startFrame: number;
};

/** Maps each word to its pinyin and Vietnamese meaning in one reusable list. */
export const HskVocabularyList: React.FC<HskVocabularyListProps> = ({
  question,
  vertical,
  startFrame,
  theme,
  hideVocabulary = false,
}) => {
  const frame = useCurrentFrame();
  const layout = vertical ? theme.layout.vertical : theme.layout.landscape;
  const vocabularyCount = question.vocabs.length;
  const explanations = question.explanation ?? [];
  const landscape = !vertical;
  const countScale =
    vocabularyCount > 12 ? 0.62 : vocabularyCount > 8 ? 0.72 : 1;
  const fontScale = countScale * (landscape ? 0.75 : 0.93);
  const sectionGap = landscape ? 10 : layout.sectionGap;
  const panelPadding = landscape ? 12 : layout.panelPadding;
  const explanationFontSize = landscape
    ? layout.vocabularyMeaningFontSize * 0.78
    : layout.vocabularyMeaningFontSize * 0.85;
  const revealCount = vocabularyCount + explanations.length;
  const revealStep = Math.min(10, 90 / Math.max(1, revealCount - 1));
  const getRevealStyle = (index: number): CSSProperties => {
    const progress = interpolate(
      frame - startFrame,
      [index * revealStep, index * revealStep + 12],
      [0, 1],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
    );

    return {
      opacity: progress,
      transform: `translateY(${(1 - progress) * 14}px)`,
    };
  };
  return (
    <section
      aria-label="Vocabulary lesson"
      style={{
        width: "100%",
        boxSizing: "border-box",
        padding: panelPadding,
        border: `2px solid ${theme.colors.paperBorder}`,
        borderRadius: 24,
        backgroundColor: theme.colors.page,
        color: theme.colors.ink,
        display: "flex",
        flexDirection: "column",
        gap: sectionGap,
      }}
    >
      <header
        style={{
          display: hideVocabulary ? "none" : "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
          padding: `${panelPadding * 0.65}px ${panelPadding}px`,
          border: `2px solid ${theme.colors.explanationBorder}`,
          borderLeft: `10px solid ${theme.colors.explanationAccent}`,
          borderRadius: 16,
          backgroundColor: theme.colors.explanation,
          color: theme.colors.explanationAccent,
          fontSize: landscape
            ? layout.vocabularyTitleFontSize * 0.82
            : layout.vocabularyTitleFontSize,
          fontWeight: 800,
        }}
      >
        <span>Từ vựng</span>
        <span>{vocabularyCount} từ</span>
      </header>
      <div
        style={{
          display: hideVocabulary ? "none" : "grid",
          // Keep each word on its own row so the two learning columns stay readable.
          gridTemplateColumns: "minmax(0, 1fr)",
          gap: sectionGap,
        }}
      >
        {question.vocabs.map((word, index) => (
          <article
            key={`${question.id}-vocab-${index}`}
            style={{
              ...getRevealStyle(index),
              minWidth: 0,
              padding: panelPadding,
              border: `1px solid ${theme.colors.paperBorder}`,
              borderRadius: 16,
              backgroundColor: theme.colors.vocabularyCard,
              display: "grid",
              gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)",
              alignItems: "center",
              gap: sectionGap,
              textAlign: "left",
            }}
          >
            {/* Left column: Chinese word and its matching pinyin. */}
            <div
              style={{
                minWidth: 0,
                display: "flex",
                flexDirection: "column",
                gap: 4,
              }}
            >
              <div
                style={{
                  fontSize: layout.vocabularyWordFontSize * fontScale,
                  fontWeight: 600,
                  lineHeight: 1.15,
                  fontFamily: theme.fonts.chinese,
                }}
              >
                {index + 1}. {word}
              </div>
              <div
                style={{
                  fontSize: layout.vocabularyPinyinFontSize * fontScale,
                  fontFamily: theme.fonts.pinyin,
                  color: theme.colors.muted,
                  fontWeight: 300,
                  lineHeight: 1.15,
                }}
              >
                ({question.vocabsPinyin[index]})
              </div>
            </div>
            {/* Right column: Vietnamese meaning for the same array item. */}
            <div
              style={{
                minWidth: 0,
                color: theme.colors.ink,
                fontSize: layout.vocabularyMeaningFontSize * fontScale,
                lineHeight: 1.6,
                paddingLeft: layout.sectionGap,
                borderLeft: `1px solid ${theme.colors.paperBorder}`,
                fontWeight: 500,
                fontStyle: "italic",
                fontFamily: theme.fonts.vietnamese,
              }}
            >
              {question.vocabsMeaning[index]}
            </div>
          </article>
        ))}
      </div>
      {/* Show every grammar structure as a numbered, separate study card. */}
      {explanations.length > 0 ? (
        <section
          aria-label="Grammar explanations"
          style={{
            padding: panelPadding,
            border: `2px solid ${theme.colors.explanationBorder}`,
            borderLeft: `10px solid ${theme.colors.explanationAccent}`,
            borderRadius: 18,
            backgroundColor: theme.colors.explanation,
            display: "grid",
            gridTemplateColumns:
              landscape && explanations.length > 1
                ? "repeat(2, minmax(0, 1fr))"
                : "minmax(0, 1fr)",
            gap: sectionGap,
            color: theme.colors.ink,
          }}
        >
          <div
            style={{
              color: theme.colors.explanationAccent,
              fontSize: landscape
                ? layout.vocabularyTitleFontSize * 0.9
                : layout.vocabularyTitleFontSize,
              fontWeight: 800,
              gridColumn:
                landscape && explanations.length > 1 ? "1 / -1" : undefined,
            }}
          >
            Cấu trúc & Mẫu câu
          </div>
          {explanations.map((item, index) => (
            <article
              key={`${question.id}-explanation-${index}`}
              style={{
                ...getRevealStyle(vocabularyCount + index),
                padding: landscape ? 10 : layout.panelPadding * 0.75,
                border: `1px solid ${theme.colors.explanationBorder}`,
                borderRadius: 14,
                backgroundColor: theme.colors.vocabularyCard,
                display: "flex",
                flexDirection: "column",
                gap: landscape ? 5 : 8,
              }}
            >
              {/* <div
              style={{
                color: theme.colors.explanationAccent,
                fontSize: explanationFontSize,
                fontWeight: 800,
              }}
            >
              Cấu trúc {index + 1}
            </div> */}
              <div
                style={{
                  fontSize: explanationFontSize,
                  lineHeight: 1.6,
                  fontWeight: 600,
                  color: theme.colors.transcriptQuestion,
                }}
              >
                <strong> {index + 1}. </strong> {item.structure}
              </div>
              <div
                style={{
                  fontSize: layout.vocabularyMeaningFontSize,
                  lineHeight: 1.35,
                  fontWeight: 600,
                }}
              >
                <strong>Ví dụ:</strong> {item.example}
              </div>
              <div
                style={{
                  fontSize: landscape
                    ? layout.vocabularyPinyinFontSize * 0.58
                    : layout.vocabularyPinyinFontSize * 0.7,
                  fontFamily: theme.fonts.pinyin,
                  lineHeight: 1.3,
                  color: theme.colors.muted,
                  fontWeight: 400,
                }}
              >
                ({item.examplePinyin})
              </div>
              <div
                style={{
                  fontSize: explanationFontSize,
                  lineHeight: 1.3,
                  fontStyle: "italic",
                  fontWeight: 500,
                }}
              >
                {item.exampleMeaning}
              </div>
            </article>
          ))}
        </section>
      ) : null}
    </section>
  );
};
