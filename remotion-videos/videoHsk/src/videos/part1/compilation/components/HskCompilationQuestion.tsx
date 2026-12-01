import { Audio } from "@remotion/media";
import {
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { HskHeader } from "../../../../components/HskHeader";
import { HskQuestionAndChoices } from "../../../../components/HskQuestionAndChoices";
import { HskVocabularyAndGrammarPanel } from "./HskVocabularyAndGrammarPanel";
import type { HskQuestion } from "../../../../types/hsk.types";
import type { HskTheme } from "../../../../themes/theme.types";
import type { CompilationConfig } from "../compilationConfig";
import type { QuestionTiming } from "../timeline";
import { HskStudyPanel } from "./HskStudyPanel";
import { HskListeningWaveform } from "./HskListeningWaveform";

export const HskCompilationQuestion: React.FC<{
  round: "listening" | "review" | "study";
  question: HskQuestion;
  timing: QuestionTiming;
  config: CompilationConfig;
  theme: HskTheme;
  countdownPlaybackRate: number;
}> = ({ round, question, timing, config, theme, countdownPlaybackRate }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const vertical = height > width;
  const layout = theme.layout[vertical ? "vertical" : "landscape"];
  const thinking = round === "listening" && frame >= timing.listening.countdown;
  const answerTranscript = round === "review";
  const vocabulary = round === "study" && frame >= timing.study.vocabulary;
  const secondsLeft = Math.ceil(
    (timing.listening.durationInFrames - frame) / fps,
  );
  return (
    <>
      {round === "review" && (
        <Sequence
          name="Replay Chinese audio with answer and transcript"
          durationInFrames={timing.listening.countdown}
          premountFor={fps}
        >
          <Audio src={staticFile(question.audio)} premountFor={fps} />
        </Sequence>
      )}
      {round === "listening" && (
        <>
          <Sequence
            name="Chinese audio"
            durationInFrames={timing.listening.countdown}
            premountFor={fps}
          >
            <Audio src={staticFile(question.audio)} premountFor={fps} />
          </Sequence>
          <Sequence
            name="Five-second countdown"
            from={timing.listening.countdown}
            durationInFrames={
              timing.listening.durationInFrames - timing.listening.countdown
            }
            premountFor={fps}
          >
            <Audio
              src={staticFile(config.audio.countdown)}
              volume={0.25}
              playbackRate={countdownPlaybackRate}
              premountFor={fps}
            />
          </Sequence>
        </>
      )}
      <div
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: layout.sectionGap,
        }}
      >
        <HskHeader
          question={question}
          vertical={vertical}
          theme={theme}
          variant={vocabulary ? "vocabulary" : "brand"}
        />
        {vocabulary && (
          <div style={{ fontSize: layout.promptFontSize, fontWeight: 700 }}>
            Câu {question.prompt}
          </div>
        )}
        {round === "listening" && (
          <HskQuestionAndChoices
            question={question}
            vertical={vertical}
            revealAnswer={false}
            showMeanings={false}
            theme={theme}
          />
        )}
        {round === "listening" && frame < timing.listening.countdown && (
          <HskListeningWaveform vertical={vertical} theme={theme} />
        )}
        {thinking && (
          <div
            style={{
              textAlign: "center",
              color: theme.colors.countdownArrow,
              fontSize: vertical ? 100 : 80,
              fontWeight: 800,
              scale:
                1 +
                Math.sin(
                  (((frame - timing.listening.countdown) % fps) / fps) *
                    Math.PI,
                ) *
                  0.06,
            }}
          >
            {secondsLeft}
          </div>
        )}
        {answerTranscript && (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: layout.sectionGap,
              opacity: interpolate(frame, [0, 12], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <HskQuestionAndChoices
              question={question}
              vertical={vertical}
              revealAnswer
              showMeanings
              compactStudyLayout
              showExamTitle={false}
              theme={theme}
            />
            <HskStudyPanel
              question={question}
              theme={theme}
              vertical={vertical}
            />
          </div>
        )}
        {vocabulary && (
          <HskVocabularyAndGrammarPanel
            question={question}
            vertical={vertical}
            theme={theme}
          />
        )}
      </div>
    </>
  );
};
