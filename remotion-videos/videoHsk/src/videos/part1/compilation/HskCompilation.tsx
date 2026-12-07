import type { HskCompilationProps } from "./compilation.types";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Img,
  Sequence,
  staticFile,
  useVideoConfig,
} from "remotion";
import { HskIntroSlide } from "../../../components/HskIntroSlide";
import { HskOutroSlide } from "../../../components/HskOutroSlide";
import { HskCompilationQuestion } from "./components/HskCompilationQuestion";
import { HskReviewIntro } from "./components/HskReviewIntro";

export const HskCompilation: React.FC<HskCompilationProps> = ({
  questions,
  theme,
  config,
  timeline,
}) => {
  const { fps, width, height } = useVideoConfig();
  const vertical = height > width;
  const layout = theme.layout[vertical ? "vertical" : "landscape"];
  const background = theme.backgrounds?.[vertical ? "vertical" : "landscape"];
  if (!timeline)
    throw new Error(
      "Cần calculateCompilationMetadata để tính timeline trước khi render.",
    );
  return (
    <AbsoluteFill
      style={{
        color: theme.colors.ink,
        fontFamily: theme.fonts.body,
        backgroundColor: theme.colors.introPage,
        fontWeight: 500,
      }}
    >
      {background ? (
        <Img
          src={staticFile(background)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            position: "absolute",
          }}
        />
      ) : null}
      <Sequence
        name="Compilation intro"
        durationInFrames={timeline.intro}
        premountFor={fps}
      >
        <HskIntroSlide
          question={questions[0]}
          theme={theme}
          compilationTitle={config.title}
        />
        <Sequence
          name="Intro 1"
          durationInFrames={timeline.intro1}
          premountFor={fps}
        >
          <Audio src={staticFile(config.audio.intro1)} premountFor={fps} />
        </Sequence>
        <Sequence
          name="Intro 2"
          from={timeline.intro1}
          durationInFrames={timeline.intro2}
          premountFor={fps}
        >
          <Audio src={staticFile(config.audio.intro2)} premountFor={fps} />
        </Sequence>
      </Sequence>
      <Sequence
        name="ĐÁP ÁN + TRANSCRIPT"
        from={timeline.reviewIntroFrom}
        durationInFrames={timeline.reviewIntroDurationInFrames}
        premountFor={fps}
      >
        <HskReviewIntro theme={theme} questions={questions} />
      </Sequence>
      {(["listening", "review", "study"] as const).map((round) =>
        questions.map((question, index) => {
          const timing = timeline.questions[index];
          return (
            <Sequence
              key={`${round}-${question.id}`}
              name={`${round}: Câu ${question.prompt}`}
              from={timing[round].from}
              durationInFrames={timing[round].durationInFrames}
              premountFor={fps}
            >
              <AbsoluteFill
                style={{
                  padding: layout.safeAreaPadding,
                  boxSizing: "border-box",
                  justifyContent: "center",
                  backgroundColor: theme.colors.pageOverlay,
                }}
              >
                <HskCompilationQuestion
                  round={round}
                  question={question}
                  timing={timing}
                  config={config}
                  theme={theme}
                  countdownPlaybackRate={timeline.countdownPlaybackRate}
                />
              </AbsoluteFill>
            </Sequence>
          );
        }),
      )}
      <Sequence
        name="Compilation outro"
        from={timeline.outroFrom}
        durationInFrames={timeline.outro}
        premountFor={fps}
      >
        {/* Sequence dùng frame cục bộ, nên animation outro bắt đầu từ frame 0. */}
        <HskOutroSlide startFrame={0} theme={theme} />
      </Sequence>
      <Sequence
        name="Compilation outro audio"
        from={timeline.outroAudioFrom}
        durationInFrames={timeline.outroAudioDurationInFrames}
        premountFor={fps}
      >
        <Audio
          src={staticFile(config.audio.outro)}
          volume={0.38}
          premountFor={fps}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
