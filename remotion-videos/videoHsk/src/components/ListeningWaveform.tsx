import { useCurrentFrame } from "remotion";
import type { HskTheme } from "../themes/theme.types";

export const ListeningWaveform: React.FC<{ vertical: boolean; theme: HskTheme }> = ({
  vertical,
  theme,
}) => {
  const frame = useCurrentFrame();
  const barCount = vertical ? 23 : 35;
  const layout = vertical ? theme.layout.vertical : theme.layout.landscape;

  return (
    <div
      aria-label="Audio đang phát"
      style={{
        height: layout.waveformHeight,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: vertical ? 8 : 6,
      }}
    >
      {Array.from({ length: barCount }, (_, index) => {
        const wave = Math.abs(Math.sin(frame / 4 + index * 0.72));

        return (
          <div
            key={index}
            style={{
              width: vertical ? 7 : 8,
              height: 16 + wave * (vertical ? 40 : 44),
              borderRadius: 8,
              backgroundColor: theme.colors.wave,
              opacity: 0.45 + wave * 0.55,
            }}
          />
        );
      })}
    </div>
  );
};
