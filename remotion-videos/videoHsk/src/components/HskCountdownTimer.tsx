type HskCountdownTimerProps = {
  secondsLeft: number;
  frame: number;
  vertical: boolean;
  color: string;
};

export const HskCountdownTimer: React.FC<HskCountdownTimerProps> = ({
  secondsLeft,
  frame,
  vertical,
  color,
}) => (
  <div
    aria-label={`Còn ${secondsLeft} giây suy nghĩ`}
    style={{
      position: "relative",
      width: vertical ? 150 : 120,
      height: vertical ? 150 : 120,
      display: "grid",
      placeItems: "center",
    }}
  >
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      style={{
        position: "absolute",
        width: vertical ? 138 : 112,
        height: vertical ? 138 : 112,
        overflow: "visible",
        transform: `rotate(${(frame * 12) % 360}deg)`,
      }}
    >
      <path
        d="M72 84 A40 40 0 1 1 89 58"
        fill="none"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M79 56 L93 74 L99 52 Z" fill={color} />
    </svg>
    <span
      style={{
        position: "relative",
        color,
        fontSize: vertical ? 58 : 48,
        fontWeight: 800,
        textShadow: "0 1px 4px rgba(56, 39, 29, 0.55)",
      }}
    >
      {secondsLeft}
    </span>
  </div>
);
