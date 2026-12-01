import { createExamThemes } from "./createExamThemes";
import type { HskColors } from "./theme.types";

// Hoa anh đào trên nền kem: đỏ mận #92003A, kem ngà và hồng phấn.
//Cách 2: Tách thành object riêng
const de4ColorOverrides: Partial<HskColors> = {
  page: "#F3E3CD",
  pageOverlay: "rgba(251, 241, 226, 0.18)",
  introPage: "#F3E3CD",
  introBand: "#92003A",
  introText: "#FFFAF1",
  introGold: "#F3DDB0",
  header: "#92003A",
  textLight: "#603D43",
  textDark: "#FFFAF1",
  card: "rgba(255, 250, 243, 0.96)",
  cardBorder: "#C5A0A0",
  cardText: "#503438",
  cardLabel: "#92003A",
  panel: "#92003A",
  panelBorder: "#D9B6AB",
  paper: "rgba(255, 247, 237, 0.96)",
  vocabularyCard: "#FFFAF3",
  explanation: "#F8EBE7",
  explanationBorder: "#C5A0A0",
  explanationAccent: "#92003A",
  paperBorder: "#DBC0AF",
  gold: "#EAD2A5",
  goldStrong: "#D8BC94",
  white: "#FFFAF1",
  ink: "#503438",
  muted: "#705558",
  wave: "#92003A",
  countdownArrow: "#92003A",
  paleText: "#603D43",
  prompt: "#603D43",
  success: "#3D704B",
  successBorder: "#739B78",
  successText: "#FFFAF1",
  successAccent: "#2B5235",
  answer: "#2B5235",
  transcriptPanel: "rgba(255, 248, 243, 0.97)",
  transcriptBorder: "#CDA9A2",
  transcriptQuestion: "#A32E3C",
};

const de4Themes = createExamThemes({
  backgrounds: {
    landscape: "background/bg4-landcape.jpg",
    vertical: "background/bg4-vertical.jpg",
  },
  colorOverrides: de4ColorOverrides,
});

export const de4QuizTheme = de4Themes.quiz;
export const de4Theme = de4Themes.compilation;
