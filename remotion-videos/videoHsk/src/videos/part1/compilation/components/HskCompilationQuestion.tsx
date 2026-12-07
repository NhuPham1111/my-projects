import { Audio } from "@remotion/media";
import { useLayoutEffect, useRef, useState } from "react";
import {
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { HskCountdownTimer } from "../../../../components/HskCountdownTimer";
import { HskHeader } from "../../../../components/HskHeader";
import { HskQuestionAndChoices } from "../../../../components/HskQuestionAndChoices";
import { ListeningWaveform } from "../../../../components/ListeningWaveform";
import { HskVocabularyAndGrammarPanel } from "./HskVocabularyAndGrammarPanel";
import type { HskQuestion } from "../../../../types/hsk.types";
import type { HskTheme } from "../../../../themes/theme.types";
import type { CompilationConfig } from "../compilation.config.types";
import type { QuestionTiming } from "../timeline";
import { HskStudyPanel } from "./HskStudyPanel";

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
  const availableArea = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const area = availableArea.current;
    const scene = content.current;
    if (!area || !scene) return;

    // Layout dimensions stay in composition pixels even when Studio zooms.
    const fit = () => {
      if (!area.clientWidth || !area.clientHeight || !scene.scrollHeight)
        return;
      setScale(
        Math.min(
          1,
          area.clientWidth / scene.scrollWidth,
          area.clientHeight / scene.scrollHeight,
        ),
      );
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(area);
    observer.observe(scene);
    return () => observer.disconnect();
  }, [thinking, vocabulary]);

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
        ref={availableArea}
        style={{
          flex: 1,
          minHeight: 0,
          display: "grid",
          gridTemplateColumns: "minmax(0, 1fr)",
          gridTemplateRows: "minmax(0, 1fr)",
          alignItems: "center",
        }}
      >
        <div
          ref={content}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: layout.sectionGap,
            minWidth: 0,
            overflowWrap: "anywhere",
            transform: `scale(${scale})`,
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
            <ListeningWaveform vertical={vertical} theme={theme} />
          )}
          {thinking && (
            <div style={{ alignSelf: "center" }}>
              <HskCountdownTimer
                secondsLeft={secondsLeft}
                frame={frame - timing.listening.countdown}
                vertical={vertical}
                color={theme.colors.countdownArrow}
              />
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
      </div>
    </>
  );
};
