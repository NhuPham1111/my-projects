import { VIDEO_FPS } from "./videoFormats";

//chứa thông số thời gian cho video từng câu.
export const FPS = VIDEO_FPS;
export const REVEAL_SECONDS = 4; // Hiển thị đáp án trong 4 giây.
export const REVEAL_FRAMES = REVEAL_SECONDS * FPS; // Đổi sang số frame 4x30 = 120 frame
export const VOCABULARY_DURATION_SECONDS = 5;
export const VOCABULARY_DURATION_FRAMES = VOCABULARY_DURATION_SECONDS * FPS;
