import { baseCompilationTheme } from "./baseCompilationTheme";
import { baseTheme } from "./baseTheme";
import type { HskColors, HskTheme } from "./theme.types";

type ExamPalette = {
  canvas: string;
  overlay: string;
  surface: string;
  softSurface: string;
  ink: string;
  muted: string;
  brand: string;
  accent: string;
  highlight: string;
  border: string;
  question: string;
};

type ExamThemeOptions = {
  backgrounds: NonNullable<HskTheme["backgrounds"]>;
  palette?: ExamPalette;
  colorOverrides?: Partial<HskColors>;
};

const createPaletteColors = (palette: ExamPalette): HskColors => ({
  page: palette.canvas,
  pageOverlay: palette.overlay,
  introPage: palette.canvas,
  introBand: palette.brand,
  introText: palette.surface,
  introGold: palette.highlight,
  header: palette.brand,
  textLight: palette.ink,
  textDark: palette.surface,
  card: palette.surface,
  cardBorder: palette.border,
  cardText: palette.ink,
  cardLabel: palette.accent,
  panel: palette.brand,
  panelBorder: palette.border,
  paper: palette.softSurface,
  vocabularyCard: palette.surface,
  explanation: palette.softSurface,
  explanationBorder: palette.border,
  explanationAccent: palette.accent,
  paperBorder: palette.border,
  gold: palette.highlight,
  goldStrong: palette.highlight,
  white: palette.surface,
  ink: palette.ink,
  muted: palette.muted,
  wave: palette.accent,
  countdownArrow: palette.accent,
  paleText: palette.ink,
  prompt: palette.ink,
  success: "#25543A",
  successBorder: "#608C70",
  successText: "#F4FFF7",
  successAccent: "#204C33",
  answer: "#204C33",
  transcriptPanel: palette.surface,
  transcriptBorder: palette.border,
  transcriptQuestion: palette.question,
});

export const createExamThemes = ({
  backgrounds,
  palette,
  colorOverrides = {},
}: ExamThemeOptions): { quiz: HskTheme; compilation: HskTheme } => {
  const paletteColors = palette ? createPaletteColors(palette) : {};

  return {
    quiz: {
      ...baseTheme,
      backgrounds,
      colors: { ...baseTheme.colors, ...paletteColors, ...colorOverrides },
    },
    compilation: {
      ...baseCompilationTheme,
      backgrounds,
      colors: {
        ...baseCompilationTheme.colors,
        ...paletteColors,
        ...colorOverrides,
      },
    },
  };
};
