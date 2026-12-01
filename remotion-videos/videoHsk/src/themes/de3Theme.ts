import { createExamThemes } from "./createExamThemes";
//Cách 1: Khai báo trực tiếp
const de3Themes = createExamThemes({
  backgrounds: {
    vertical: "background/bg3-vertical.jpg",
    landscape: "background/bg3-landcape.jpg",
  },
  colorOverrides: {
    transcriptPanel: "#FFFFFF96",
    transcriptBorder: "#637216",
    cardBorder: "#637216",
    card: "#FFFFFF96",
  },
});

export const de3QuizTheme = de3Themes.quiz;
export const de3Theme = de3Themes.compilation;
