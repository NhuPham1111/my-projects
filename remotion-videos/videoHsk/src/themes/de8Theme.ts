import { createExamThemes } from "./createExamThemes";

// Water reflections, ice blue, and deep navy.
const de8Themes = createExamThemes({
  backgrounds: {
    landscape: "background/bg8-landcape.jpg",
    vertical: "background/bg8-vertical.jpg",
  },
  palette: {
    canvas: "#EAF4F8",
    overlay: "rgba(246, 252, 255, 0.28)",
    surface: "#F9FDFF",
    softSurface: "#E4F1F8",
    ink: "#172E43",
    muted: "#415B72",
    brand: "#23496A",
    accent: "#28597D",
    highlight: "#CBEAF8",
    border: "#91B5CA",
    question: "#923A4E",
  },
});

export const de8QuizTheme = de8Themes.quiz;
export const de8Theme = de8Themes.compilation;
