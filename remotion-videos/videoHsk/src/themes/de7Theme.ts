import { createExamThemes } from "./createExamThemes";

// Wisteria, mountain mist, and aubergine.
const de7Themes = createExamThemes({
  backgrounds: {
    landscape: "background/bg7-landcape.jpg",
    vertical: "background/bg7-vertical.jpg",
  },
  palette: {
    canvas: "#F1EDF2",
    overlay: "rgba(248, 246, 247, 0.32)",
    surface: "#FFFAFF",
    softSurface: "#EEE6F3",
    ink: "#32283A",
    muted: "#5C4F64",
    brand: "#4C365C",
    accent: "#644876",
    highlight: "#EDD8F6",
    border: "#B4A0BF",
    question: "#91404E",
  },
});

export const de7QuizTheme = de7Themes.quiz;
export const de7Theme = de7Themes.compilation;
