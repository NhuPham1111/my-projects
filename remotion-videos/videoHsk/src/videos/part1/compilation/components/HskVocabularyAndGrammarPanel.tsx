import type { CSSProperties } from "react";
import type { HskQuestion } from "../../../../types/hsk.types";
import type { HskTheme } from "../../../../themes/theme.types";

export const HskVocabularyAndGrammarPanel: React.FC<{
  question: HskQuestion;
  theme: HskTheme;
  vertical: boolean;
}> = ({ question, theme, vertical }) => {
  const explanations = question.explanation ?? [];
  const card: CSSProperties = {
    backgroundColor: theme.colors.vocabularyCard,
    border: `1px solid ${theme.colors.paperBorder}`,
    borderRadius: 14,
    padding: vertical ? 14 : 18,
    minWidth: 0,
  };
  const heading: CSSProperties = {
    margin: "0 0 14px",
    fontSize: 32,
    fontWeight: 700,
    color: theme.colors.explanationAccent,
  };
  return (
    <section
      style={{
        display: "grid",
        gridTemplateColumns:
          vertical || !explanations.length
            ? "minmax(0, 1fr)"
            : "minmax(0, 0.95fr) minmax(0, 1.05fr)",
        gap: 20,
        padding: 22,
        borderRadius: 24,
        border: `2px solid ${theme.colors.transcriptBorder}`,
        backgroundColor: theme.colors.transcriptPanel,
        color: theme.colors.ink,
        fontFamily: theme.fonts.vietnamese,
      }}
    >
      <div style={{ minWidth: 0 }}>
        <h2 style={heading}>Từ vựng · {question.vocabs.length} từ</h2>
        <div style={{ display: "grid", gap: 10 }}>
          {question.vocabs.map((word, index) => (
            <article
              key={`${question.id}-word-${index}`}
              style={{
                ...card,
                display: "grid",
                gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)",
                alignItems: "center",
                gap: 14,
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: theme.fonts.chinese,
                    fontSize: vertical ? 34 : 32,
                    lineHeight: 1.3,
                    fontWeight: 500,
                  }}
                >
                  {index + 1}. {word}
                </div>
                <div
                  style={{
                    fontSize: 24,
                    fontFamily: theme.fonts.pinyin,
                    lineHeight: 1.35,
                    marginTop: 4,
                    color: theme.colors.muted,
                  }}
                >
                  {question.vocabsPinyin[index]}
                </div>
              </div>
              <div
                style={{
                  fontSize: 28,
                  lineHeight: 1.4,
                  borderLeft: `1px solid ${theme.colors.paperBorder}`,
                  paddingLeft: 14,
                }}
              >
                {question.vocabsMeaning[index]}
              </div>
            </article>
          ))}
        </div>
      </div>
      {explanations.length > 0 && (
        <div style={{ minWidth: 0 }}>
          <h2 style={heading}>Cấu trúc &amp; Mẫu câu</h2>
          <div style={{ display: "grid", gap: 12 }}>
            {explanations.map((item, index) => (
              <article
                key={`${question.id}-grammar-${index}`}
                style={{ ...card, display: "grid", gap: 8 }}
              >
                <div
                  style={{
                    fontSize: 27,
                    lineHeight: 1.4,
                    fontWeight: 600,
                    color: theme.colors.transcriptQuestion,
                  }}
                >
                  {index + 1}. {item.structure}
                </div>
                <div
                  style={{
                    fontFamily: theme.fonts.chinese,
                    fontSize: 30,
                    lineHeight: 1.4,
                    fontWeight: 500,
                  }}
                >
                  VD: {item.example}
                </div>
                <div
                  style={{
                    fontSize: 23,
                    fontFamily: theme.fonts.pinyin,
                    lineHeight: 1.4,
                    color: theme.colors.muted,
                  }}
                >
                  {item.examplePinyin}
                </div>
                <div style={{ fontSize: 27, lineHeight: 1.4 }}>
                  {item.exampleMeaning}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
