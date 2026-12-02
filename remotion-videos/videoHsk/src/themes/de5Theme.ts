import { createExamThemes } from "./createExamThemes";

// Seafoam, pale sand, and deep teal.
const de5Themes = createExamThemes({
  backgrounds: {
    landscape: "background/bg5-landcape.jpg",
    vertical: "background/bg5-vertical.jpg",
  },
  palette: {
    canvas: "#E8F2EE",
    overlay: "rgba(244, 250, 244, 0.34)",
    surface: "#F9FFFC",
    softSurface: "#E3F1ED",
    ink: "#173135",
    muted: "#405B5C",
    brand: "#134C53",
    accent: "#17616A",
    highlight: "#F8DBAB",
    border: "#80B6B5",
    question: "#9A3934",
  },
});

export const de5QuizTheme = de5Themes.quiz;
export const de5Theme = de5Themes.compilation;
