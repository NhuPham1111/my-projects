import { createExamThemes } from "./createExamThemes";
import type { HskColors } from "./theme.types";

// Nâu espresso đậm, kem ngà và vàng nhạt theo ảnh tham chiếu Đề 1.
// Màu xanh lá vẫn biểu thị đáp án đúng; đỏ gạch nhấn câu hỏi transcript.
const de1ColorOverrides: Partial<HskColors> = {
  page: "#F3E9D2",
  pageOverlay: "rgba(249, 243, 226, 0.16)",
  introPage: "#F3E9D2",
  introBand: "#3B2819",
  introText: "#FFFCF1",
  introGold: "#FAF3B4",
  header: "#3B2819",
  textLight: "#493322",
  textDark: "#FFFCF1",
  card: "rgba(255, 252, 241, 0.96)",
  cardBorder: "#BCA77C",
  cardText: "#3B2819",
  cardLabel: "#60452D",
  panel: "#3B2819",
  panelBorder: "#D8CCA0",
  paper: "rgba(253, 248, 233, 0.96)",
  vocabularyCard: "#FFFCF1",
  explanation: "#F2EBD7",
  explanationBorder: "#BCA77C",
  explanationAccent: "#60452D",
  paperBorder: "#D8CCA0",
  gold: "#EFE3A6",
  goldStrong: "#E1D49C",
  white: "#FFFCF1",
  ink: "#3B2819",
  muted: "#66543F",
  wave: "#60452D",
  countdownArrow: "#60452D",
  paleText: "#493322",
  prompt: "#493322",
  success: "#3D6B3D",
  successBorder: "#73976B",
  successText: "#FFFCF1",
  successAccent: "#2B4F2B",
  answer: "#2B4F2B",
  transcriptPanel: "rgba(255, 252, 241, 0.97)",
  transcriptBorder: "#C7B990",
  transcriptQuestion: "#A03427",
};

const de1Themes = createExamThemes({
  backgrounds: {
    landscape: "background/bg1-landcape.jpg",
    vertical: "background/bg1-vertical.jpg",
  },
  colorOverrides: de1ColorOverrides,
});

export const de1QuizTheme = de1Themes.quiz;
export const de1Theme = de1Themes.compilation;
