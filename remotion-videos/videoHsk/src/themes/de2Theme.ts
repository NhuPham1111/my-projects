import { createExamThemes } from "./createExamThemes";
import type { HskColors } from "./theme.types";

// Tông nâu caramel, kem giấy và vàng nhạt theo ảnh tham chiếu Đề 2.
// Giữ xanh lá cho đáp án đúng, đỏ gạch cho câu hỏi trong transcript.
const de2ColorOverrides: Partial<HskColors> = {
  page: "#F1DEC1",
  pageOverlay: "rgba(248, 237, 217, 0.18)",
  introPage: "#F1DEC1",
  introBand: "#854F26",
  introText: "#FFFAF0",
  introGold: "#F5E3AA",
  header: "#854F26",
  textLight: "#58361F",
  textDark: "#FFFAF0",
  card: "rgba(255, 250, 240, 0.96)",
  cardBorder: "#BC945C",
  cardText: "#4B2E20",
  cardLabel: "#854F26",
  panel: "#854F26",
  panelBorder: "#D8BE82",
  paper: "rgba(255, 248, 233, 0.96)",
  vocabularyCard: "#FFFAF0",
  explanation: "#F5E8D3",
  explanationBorder: "#BC945C",
  explanationAccent: "#854F26",
  paperBorder: "#D8BE82",
  gold: "#E8D49D",
  goldStrong: "#D8BE82",
  white: "#FFFAF0",
  ink: "#4B2E20",
  muted: "#65503D",
  wave: "#854F26",
  countdownArrow: "#854F26",
  paleText: "#58361F",
  prompt: "#58361F",
  success: "#367746",
  successBorder: "#669F70",
  successText: "#FFFAF0",
  successAccent: "#245431",
  answer: "#245431",
  transcriptPanel: "rgba(255, 250, 240, 0.97)",
  transcriptBorder: "#C7AB7F",
  transcriptQuestion: "#A33224",
};

const de2Themes = createExamThemes({
  backgrounds: {
    landscape: "background/bg2-landcape.jpg",
    vertical: "background/bg2-vertical.jpg",
  },
  colorOverrides: de2ColorOverrides,
});

export const de2QuizTheme = de2Themes.quiz;
export const de2Theme = de2Themes.compilation;
