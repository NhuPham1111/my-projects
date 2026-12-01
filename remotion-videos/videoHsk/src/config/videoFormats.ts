export const VIDEO_FPS = 30;

export type VideoFormat = "landscape" | "portrait";

export const VIDEO_FORMATS = [
  { id: "landscape", width: 1920, height: 1080 },
  { id: "portrait", width: 1080, height: 1920 },
] as const;
