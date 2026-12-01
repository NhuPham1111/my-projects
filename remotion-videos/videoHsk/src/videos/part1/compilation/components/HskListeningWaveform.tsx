import { useCurrentFrame } from "remotion";
import type { HskTheme } from "../../../../themes/theme.types";

export const HskListeningWaveform: React.FC<{
  vertical: boolean;
  theme: HskTheme;
}> = ({ vertical, theme }) => {
  const frame = useCurrentFrame();
  const layout = theme.layout[vertical ? "vertical" : "landscape"];
  return (
    <div
      aria-label="Đang phát audio câu hỏi"
      style={{
        height: layout.waveformHeight,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: 7,
      }}
    >
      {Array.from({ length: 31 }, (_, index) => {
        // Sóng chuyển động theo frame, giữ kết quả render ổn định.
        const wave = Math.abs(
          Math.sin(frame / 4 + index * 0.7) *
            Math.cos(frame / 13 + index * 0.25),
        );
        return (
          <div
            key={index}
            style={{
              width: 8,
              height: 12 + wave * (layout.waveformHeight - 16),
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
