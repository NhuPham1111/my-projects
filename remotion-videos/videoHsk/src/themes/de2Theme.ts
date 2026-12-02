import { createExamThemes } from "./createExamThemes";

// Sand, terracotta branches, and warm clay.
const de2Themes = createExamThemes({
  backgrounds: {
    landscape: "background/bg2-landcape.jpg",
    vertical: "background/bg2-vertical.jpg",
  },
  palette: {
    canvas: "#F4E1CA",
    overlay: "rgba(250, 235, 218, 0.28)",
    surface: "#FFFAF3",
    softSurface: "#F8E8DB",
    ink: "#36251E",
    muted: "#684D42",
    brand: "#713C2B",
    accent: "#823E2D",
    highlight: "#FFD9B8",
    border: "#C49880",
    question: "#982F3C",
  },
});

export const de2QuizTheme = de2Themes.quiz;
export const de2Theme = de2Themes.compilation;
