import { getAudioDurationInSeconds } from "@remotion/media-utils";
import { Fragment } from "react";
import { Composition, Folder, staticFile } from "remotion";
import { hskIntroAudio, hskQuestions } from "./data/de3";
import { HskCompilation } from "./HskCompilation";
import { de3CompilationConfig } from "./compilation/config";
import { calculateCompilationMetadata } from "./compilation/timeline";
import { de3Theme } from "./themes/de3Theme";
//1. Import các thành phần cần dùng
import {
  FPS,
  COUNTDOWN_AUDIO,
  CORRECT_AUDIO,
  OUTRO_AUDIO,
  HskQuizVideo,
  REVEAL_FRAMES,
  type HskQuizVideoProps,
} from "./HskQuizVideo";

//2. Khai báo hai định dạng video
const FORMATS = [
  { name: "Landscape", width: 1920, height: 1080 },
  { name: "Vertical", width: 1080, height: 1920 },
] as const;

// 3. Thời lượng mặc định ban đầu ~ 1s
const DEFAULT_DURATIONS = {
  intro1DurationInFrames: FPS,
  intro2DurationInFrames: FPS,
  audioDurationInFrames: FPS,
  countdownDurationInFrames: FPS,
  correctSoundDurationInFrames: FPS,
  outroAudioDurationInFrames: FPS,
};

//4. Kiểm tra dữ liệu câu hỏi
// Transcript tiếng Trung, pinyin và bản dịch tiếng Việt phải cùng số dòng.
// Từ vựng, pinyin từ vựng và nghĩa phải cùng số lượng; cần ít nhất một từ.
// Các lựa chọn phải có đủ pinyin và nghĩa tương ứng.
// Đáp án đúng phải có trong danh sách lựa chọn.
// Nếu dữ liệu sai, hàm báo lỗi kèm ID câu hỏi để dễ tìm và sửa trong file dữ liệu

const validateQuestion = (question: HskQuizVideoProps["question"]) => {
  if (
    question.transcript.length !== question.pinyin.length ||
    question.transcript.length !== question.vietnameseMeaning.length
  ) {
    throw new Error(
      `${question.id} cần cùng số dòng transcript, pinyin và bản dịch tiếng Việt.`,
    );
  }

  if (
    question.vocabs.length === 0 ||
    question.vocabs.length !== question.vocabsPinyin.length ||
    question.vocabs.length !== question.vocabsMeaning.length
  ) {
    throw new Error(
      `${question.id} cần ít nhất một từ vựng và số dòng từ vựng, pinyin, nghĩa phải khớp nhau.`,
    );
  }

  if (
    question.choicePinyin.length !== question.choices.length ||
    question.choiceMeaning.length !== question.choices.length ||
    !question.choices.includes(question.answer)
  ) {
    throw new Error(
      `${question.id} cần đủ nghĩa cho bốn lựa chọn và đáp án phải nằm trong danh sách lựa chọn.`,
    );
  }
};

// 5. Đo độ dài audio
const getAudioDurationInFrames = async (
  audioPath: string,
  label: string,
  fallbackDurationInFrames?: number,
) => {
  try {
    const durationInSeconds = await getAudioDurationInSeconds(
      staticFile(audioPath),
    );
    return Math.ceil(durationInSeconds * FPS); //Math.ceil làm tròn lên, tránh cắt mất frame cuối
  } catch {
    if (fallbackDurationInFrames !== undefined) {
      console.warn(
        `Missing ${label} at public/${audioPath}; using a temporary duration so other compositions can load. Add the file before rendering this question.`,
      );
      return fallbackDurationInFrames;
    }

    throw new Error(
      `Không đọc được ${label}. Hãy kiểm tra file public/${audioPath}.`,
    );
  }
};

//6. Tính metadata và tổng thời lượng
const getHskMetadata = async ({ props }: { props: HskQuizVideoProps }) => {
  const { question } = props;
  validateQuestion(question);

  const [
    intro1DurationInFrames,
    intro2DurationInFrames,
    audioDurationInFrames,
    countdownDurationInFrames,
    correctSoundDurationInFrames,
    outroAudioDurationInFrames,
  ] = await Promise.all([
    getAudioDurationInFrames(hskIntroAudio.intro1, "audio intro1"),
    getAudioDurationInFrames(hskIntroAudio.intro2, "audio intro2"),
    getAudioDurationInFrames(question.audio, `audio ${question.id}`, FPS * 30),
    getAudioDurationInFrames(COUNTDOWN_AUDIO, "audio countdown timer"),
    getAudioDurationInFrames(CORRECT_AUDIO, "audio correct sound"),
    getAudioDurationInFrames(OUTRO_AUDIO, "audio outro follow chime"),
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

export const RemotionRoot: React.FC = () => {
  const questionIds = hskQuestions.map((question) => question.id);
  if (new Set(questionIds).size !== questionIds.length) {
    throw new Error("Mỗi câu hỏi phải có một id duy nhất trong de3.ts.");
  }

  return (
    <>
      <Folder name="HSK-Compilation">
        <Composition
          id="HskCompilation-Landscape"
          component={HskCompilation}
          width={1920}
          height={1080}
          fps={30}
          durationInFrames={30}
          defaultProps={{
            questions: hskQuestions,
            theme: de3Theme,
            config: de3CompilationConfig,
            timeline: null,
          }}
          calculateMetadata={calculateCompilationMetadata}
        />
        <Composition
          id="HskCompilation-Portrait"
          component={HskCompilation}
          width={1080}
          height={1920}
          fps={30}
          durationInFrames={30}
          defaultProps={{
            questions: hskQuestions,
            theme: de3Theme,
            config: de3CompilationConfig,
            timeline: null,
          }}
          calculateMetadata={calculateCompilationMetadata}
        />
      </Folder>
      <Folder name="HSK-Listening-Quiz">
        {hskQuestions.map((question) => (
          <Fragment key={question.id}>
            {FORMATS.map((format) => {
              const compositionId = `HSK-${question.id}-${format.name}`;

              return (
                <Composition
                  key={compositionId}
                  id={compositionId}
                  component={HskQuizVideo}
                  durationInFrames={FPS * 30}
                  fps={FPS}
                  width={format.width}
                  height={format.height}
                  defaultProps={{
                    question,
                    ...DEFAULT_DURATIONS,
                  }}
                  calculateMetadata={getHskMetadata}
                />
              );
            })}
          </Fragment>
        ))}
      </Folder>
    </>
  );
};
