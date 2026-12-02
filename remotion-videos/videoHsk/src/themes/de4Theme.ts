import { createExamThemes } from "./createExamThemes";

// Cherry blossoms, plum, and blush.
const de4Themes = createExamThemes({
  backgrounds: {
    landscape: "background/bg4-landcape.jpg",
    vertical: "background/bg4-vertical.jpg",
  },
  palette: {
    canvas: "#F4E3D9",
    overlay: "rgba(250, 235, 230, 0.32)",
    surface: "#FFF9F7",
    softSurface: "#F6E6EC",
    ink: "#38232D",
    muted: "#694957",
    brand: "#701D41",
    accent: "#812748",
    highlight: "#F9D8DD",
    border: "#C697AA",
    question: "#942E45",
  },
});

export const de4QuizTheme = de4Themes.quiz;
export const de4Theme = de4Themes.compilation;
