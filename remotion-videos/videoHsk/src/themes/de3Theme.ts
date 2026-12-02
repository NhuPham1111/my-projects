import { createExamThemes } from "./createExamThemes";

// White blossoms, olive stems, and pale linen.
const de3Themes = createExamThemes({
  backgrounds: {
    landscape: "background/bg3-landcape.jpg",
    vertical: "background/bg3-vertical.jpg",
  },
  palette: {
    canvas: "#F1E5D1",
    overlay: "rgba(250, 244, 224, 0.27)",
    surface: "#FEFCF4",
    softSurface: "#F0F0E2",
    ink: "#282B20",
    muted: "#515442",
    brand: "#3C4B2C",
    accent: "#4C5B35",
    highlight: "#EFE1A9",
    border: "#A7AA82",
    question: "#8E3933",
  },
});

export const de3QuizTheme = de3Themes.quiz;
export const de3Theme = de3Themes.compilation;
