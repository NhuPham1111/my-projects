import { createExamThemes } from "./createExamThemes";

// Warm ivory, dried stems, and espresso.
const de1Themes = createExamThemes({
  backgrounds: {
    landscape: "background/bg1-landcape.jpg",
    vertical: "background/bg1-vertical.jpg",
  },
  palette: {
    canvas: "#F3E8D1",
    overlay: "rgba(250, 243, 224, 0.22)",
    surface: "#FFFDF6",
    softSurface: "#F5EBD6",
    ink: "#30241A",
    muted: "#625141",
    brand: "#3B291D",
    accent: "#65472C",
    highlight: "#EAD39A",
    border: "#BDA474",
    question: "#903E2F",
  },
});

export const de1QuizTheme = de1Themes.quiz;
export const de1Theme = de1Themes.compilation;
