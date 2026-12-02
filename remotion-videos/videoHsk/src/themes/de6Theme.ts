import { createExamThemes } from "./createExamThemes";

// Fog, pine shadows, and graphite ink.
const de6Themes = createExamThemes({
  backgrounds: {
    landscape: "background/bg6-landcape.jpg",
    vertical: "background/bg6-vertical.jpg",
  },
  palette: {
    canvas: "#F4F4E8",
    overlay: "rgba(249, 249, 234, 0.44)",
    surface: "#FCFCF4",
    softSurface: "#E8EEE6",
    ink: "#212D28",
    muted: "#485B52",
    brand: "#293D35",
    accent: "#405D4E",
    highlight: "#DCE8CF",
    border: "#99AD9D",
    question: "#893C37",
  },
});

export const de6QuizTheme = de6Themes.quiz;
export const de6Theme = de6Themes.compilation;
