import type { CalculateMetadataFunction } from "remotion";
import type { ExamConfig } from "../../../exams/exam.types";
import type { HskQuizVideoProps } from "./quiz.types";
import { FPS, REVEAL_FRAMES } from "../../../config/quizTiming.constants";
import { sharedAudio } from "../../../config/sharedAudio";
import { getAudioDurationInFrames } from "../../../media/audioDuration";
import { validateQuizQuestion } from "../../../validation/validateQuestion";

export const createQuizMetadata =
  (exam: ExamConfig): CalculateMetadataFunction<HskQuizVideoProps> =>
  async ({ props }) => {
    const { question } = props;
    const introAudio = props.introAudio ?? exam.introAudio;
    validateQuizQuestion(question);

    const [
      intro1DurationInFrames,
      intro2DurationInFrames,
      audioDurationInFrames,
      countdownDurationInFrames,
      correctSoundDurationInFrames,
      outroAudioDurationInFrames,
    ] = await Promise.all([
      getAudioDurationInFrames(introAudio.intro1, "audio intro1", FPS),
      getAudioDurationInFrames(introAudio.intro2, "audio intro2", FPS),
      getAudioDurationInFrames(
        question.audio,
        `audio ${question.id}`,
        FPS,
        FPS * 30,
      ),
      getAudioDurationInFrames(
        sharedAudio.countdown,
        "audio countdown timer",
        FPS,
      ),
      getAudioDurationInFrames(sharedAudio.correct, "audio correct sound", FPS),
      getAudioDurationInFrames(
        sharedAudio.outro,
        "audio outro follow chime",
        FPS,
      ),
    ]);
    return {
      durationInFrames:
        intro1DurationInFrames +
        intro2DurationInFrames +
        audioDurationInFrames * 2 +
        countdownDurationInFrames +
        REVEAL_FRAMES +
        // Outro audio starts with vocabulary, so these phases overlap.
        // End at the audio's last frame instead of adding vocabulary twice.
        outroAudioDurationInFrames,
      props: {
        ...props,
        intro1DurationInFrames,
        intro2DurationInFrames,
        audioDurationInFrames,
        countdownDurationInFrames,
        correctSoundDurationInFrames,
        outroAudioDurationInFrames,
      },
    };
  };
