import {
  FPS,
  REVEAL_FRAMES,
  VOCABULARY_DURATION_FRAMES,
} from "../../../config/quizTiming.constants";
import { sharedAudio } from "../../../config/sharedAudio";
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { HskTheme } from "../../../themes/theme.types";
import type { HskQuizVideoProps } from "./quiz.types";
import type { HskQuestion } from "../../../types/hsk.types";
import { HskCountdownTimer } from "../../../components/HskCountdownTimer";
import { HskHeader } from "../../../components/HskHeader";
import { HskQuestionAndChoices } from "../../../components/HskQuestionAndChoices";
import { HskIntroSlide } from "../../../components/HskIntroSlide";
import { HskOutroSlide } from "../../../components/HskOutroSlide";
import { ListeningWaveform } from "../../../components/ListeningWaveform";
import { HskVocabularyList } from "./components/HskVocabularyList";
import { getHskPanelSurface } from "../../../styles/hskStyles";

export {
  FPS,
  REVEAL_SECONDS,
  REVEAL_FRAMES,
  VOCABULARY_DURATION_SECONDS,
  VOCABULARY_DURATION_FRAMES,
} from "../../../config/quizTiming.constants";
export const COUNTDOWN_AUDIO = sharedAudio.countdown;
export const CORRECT_AUDIO = sharedAudio.correct;
export const OUTRO_AUDIO = sharedAudio.outro;

type QuizPhase =
  | "preview"
  | "listening"
  | "thinking"
  | "replay"
  | "answer"
  | "vocabulary"
  | "outro";

/** Match question lines by their speaker labels in the transcript data. */
const isQuestionTranscriptLine = (chinese: string, vietnamese = "") =>
  /^(问|問題|问题)\s*[:：]/.test(chinese.trim()) ||
  /^(hỏi|câu hỏi)\s*[:：]/i.test(vietnamese.trim());

const PhasePanel: React.FC<{
  theme: HskTheme;
  phase: QuizPhase;
  question: HskQuestion;
  vertical: boolean;
  secondsLeft: number;
  frame: number;
  answerStartsAt: number;
}> = ({
  phase,
  question,
  vertical,
  secondsLeft,
  frame,
  answerStartsAt,
  theme,
}) => {
  const layout = vertical ? theme.layout.vertical : theme.layout.landscape;

  if (phase === "preview") {
    return (
      <div
        style={{
          color: theme.colors.gold,
          fontSize: layout.promptFontSize,
        }}
      >
        🎧 Chuẩn bị nghe câu hỏi
      </div>
    );
  }

  if (phase === "listening") {
    return null;
  }

  if (phase === "thinking") {
    return (
      <HskCountdownTimer
        secondsLeft={secondsLeft}
        frame={frame}
        vertical={vertical}
        color={theme.colors.countdownArrow}
      />
    );
  }

  if (phase === "replay") {
    return (
      <>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: layout.sectionGap,
          }}
        >
          {question.transcript.map((line, index) => (
            <div
              key={`transcript-${index}`}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 4,
              }}
            >
              <div
                style={{
                  fontSize: layout.transcriptFontSize,
                  lineHeight: 1.4,
                  letterSpacing: 2,
                  fontWeight: 600,
                  fontFamily: theme.fonts.chinese,
                  color: isQuestionTranscriptLine(
                    line,
                    question.vietnameseMeaning[index],
                  )
                    ? theme.colors.transcriptQuestion
                    : theme.colors.ink,
                }}
              >
                {line}
              </div>
              <div
                style={{
                  fontSize: layout.pinyinFontSize,
                  fontFamily: theme.fonts.pinyin,
                  lineHeight: 1.3,
                  color: theme.colors.muted,
                }}
              >
                {question.pinyin[index]}
              </div>
            </div>
          ))}
        </div>
      </>
    );
  }

  if (phase !== "answer") {
    return null;
  }

  return (
    <div
      style={{
        opacity: interpolate(
          frame,
          [answerStartsAt, answerStartsAt + 12],
          [0, 1],
          { extrapolateRight: "clamp" },
        ),
        display: "flex",
        flexDirection: "column",
        gap: vertical ? 12 : 10,
      }}
    >
      <div
        style={{
          color: theme.colors.answer,
          fontSize: layout.promptFontSize,
          fontWeight: 700,
        }}
      >
        ĐÁP ÁN: {question.answer}
      </div>
      {question.vietnameseMeaning.map((line, index) => (
        <div
          key={`meaning-${index}`}
          style={{
            // Vietnamese transcript translations are supporting study content,
            // so keep them large and bold enough to read on phone screens.
            fontSize: layout.answerTranslationFontSize,
            lineHeight: 1.4,
            fontWeight: 500,
            fontStyle: "italic",
            fontFamily: theme.fonts.vietnamese,
            color: isQuestionTranscriptLine(question.transcript[index], line)
              ? theme.colors.transcriptQuestion
              : theme.colors.ink,
          }}
        >
          {line}
        </div>
      ))}
    </div>
  );
};

export const HskQuizVideo: React.FC<HskQuizVideoProps> = ({
  question,
  theme,
  introAudio,
  intro1DurationInFrames,
  intro2DurationInFrames,
  audioDurationInFrames,
  countdownDurationInFrames,
  correctSoundDurationInFrames,
  outroAudioDurationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const vertical = height > width;

  // Each start frame is calculated from the real duration of the sound before it.
  const intro2StartsAt = intro1DurationInFrames;
  const questionStartsAt = intro1DurationInFrames + intro2DurationInFrames;
  const thinkingStartsAt = questionStartsAt + audioDurationInFrames;
  const replayStartsAt = thinkingStartsAt + countdownDurationInFrames;
  const answerStartsAt = replayStartsAt + audioDurationInFrames;
  const vocabularyStartsAt = answerStartsAt + REVEAL_FRAMES;
  const outroAudioStartsAt = vocabularyStartsAt;
  const outroStartsAt = vocabularyStartsAt + VOCABULARY_DURATION_FRAMES;

  // One shared phase value controls both what learners see and when it appears.
  const phase: QuizPhase =
    frame < questionStartsAt
      ? "preview"
      : frame < thinkingStartsAt
        ? "listening"
        : frame < replayStartsAt
          ? "thinking"
          : frame < answerStartsAt
            ? "replay"
            : frame < vocabularyStartsAt
              ? "answer"
              : frame < outroStartsAt
                ? "vocabulary"
                : "outro";
  const countdownSeconds = Math.round(countdownDurationInFrames / FPS);
  const secondsLeft = Math.min(
    countdownSeconds,
    Math.ceil(Math.max(0, replayStartsAt - frame) / FPS),
  );
  const showAnswer = phase === "answer";
  const layout = vertical ? theme.layout.vertical : theme.layout.landscape;

  const background = theme.backgrounds?.[vertical ? "vertical" : "landscape"];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.colors.page,
        color: theme.colors.textLight,
        fontFamily: theme.fonts.body,

        // TikTok overlays cover screen edges; vertical content stays inside
        // this generous safe area, with extra room below for the app controls.
        padding: layout.safeAreaPadding,

        boxSizing: "border-box",
      }}
    >
      {/* Use the matching artwork behind all non-intro phases. */}
      {background ? (
        <Img
          src={staticFile(background)}
          alt=""
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            zIndex: 0,
          }}
        />
      ) : null}
      {/* Darken the light artwork slightly so white text stays readable. */}
      {frame >= intro1DurationInFrames && phase !== "outro" ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: theme.colors.pageOverlay,
            zIndex: 1,
          }}
        />
      ) : null}

      {/* Audio timeline: shared intros, first listen, timed pause, and replay. */}
      <Sequence durationInFrames={intro1DurationInFrames}>
        <Audio src={staticFile(introAudio.intro1)} />
      </Sequence>
      <Sequence from={intro2StartsAt} durationInFrames={intro2DurationInFrames}>
        <Audio src={staticFile(introAudio.intro2)} />
      </Sequence>
      <Sequence
        from={questionStartsAt}
        durationInFrames={audioDurationInFrames}
      >
        <Audio src={staticFile(question.audio)} />
      </Sequence>
      <Sequence
        from={thinkingStartsAt}
        durationInFrames={countdownDurationInFrames}
        name="Countdown thinking break"
      >
        <Audio src={staticFile(COUNTDOWN_AUDIO)} volume={0.25} />
      </Sequence>
      <Sequence
        from={replayStartsAt}
        durationInFrames={audioDurationInFrames}
        name="Replay audio with Chinese transcript"
      >
        <Audio src={staticFile(question.audio)} />
      </Sequence>
      <Sequence
        from={answerStartsAt}
        durationInFrames={correctSoundDurationInFrames}
        name="correct sound effect"
      >
        <Audio src={staticFile(CORRECT_AUDIO)} volume={0.25} />
      </Sequence>
      <Sequence
        from={outroAudioStartsAt}
        durationInFrames={outroAudioDurationInFrames}
        name="Thank you and follow Ami"
      >
        <Audio src={staticFile(OUTRO_AUDIO)} volume={0.38} />
      </Sequence>

      {/* Intro 1: show only the title slide while the first intro audio plays. */}
      {frame < intro1DurationInFrames ? (
        <HskIntroSlide theme={theme} question={question} />
      ) : phase === "outro" ? (
        <HskOutroSlide theme={theme} startFrame={outroStartsAt} />
      ) : (
        <div
          style={{
            position: "relative",
            zIndex: 2,
            width: "100%",
            height: "100%",
            minHeight: 0,
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: layout.sectionGap,
          }}
        >
          {/* Header: consistent identity and question number. */}
          <HskHeader
            theme={theme}
            question={question}
            vertical={vertical}
            variant={phase === "vocabulary" ? "vocabulary" : "brand"}
          />

          {phase === "vocabulary" ? (
            // The vocabulary phase keeps only the shared header and mapped list.
            <HskVocabularyList
              theme={theme}
              question={question}
              vertical={vertical}
              startFrame={vocabularyStartsAt}
            />
          ) : (
            <>
              {/* Main: question, choices, and the current learning phase. */}
              <main
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: layout.mainGap,
                  flexShrink: 0,
                }}
              >
                <HskQuestionAndChoices
                  theme={theme}
                  question={question}
                  vertical={vertical}
                  revealAnswer={showAnswer}
                  showMeanings={showAnswer}
                />

                {phase === "listening" || phase === "replay" ? (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      textAlign: "center",
                    }}
                  >
                    <div
                      style={{
                        color: theme.colors.textDark,
                        fontSize: vertical ? 32 : 28,
                        paddingBottom: layout.mainGap,
                        fontWeight: 600,
                        backgroundColor: theme.colors.cardLabel,
                        borderRadius: "20px",
                        padding: "10px",
                        fontFamily: theme.fonts.vietnamese,
                      }}
                    >
                      {phase === "listening"
                        ? "🔊 Nghe lần 1"
                        : "🔊 Nghe lần 2"}
                    </div>
                    <ListeningWaveform theme={theme} vertical={vertical} />
                  </div>
                ) : null}

                {/* Phase panel: preview, countdown, transcript, or answer. */}
                {phase !== "listening" && (
                  <section
                    style={{
                      ...getHskPanelSurface(
                        phase === "thinking"
                          ? "thinking"
                          : phase === "replay" || phase === "answer"
                            ? "transcript"
                            : "preview",
                        theme,
                      ),
                      minHeight:
                        phase === "preview"
                          ? layout.previewPanelMinHeight
                          : phase === "thinking"
                            ? layout.countdownPanelMinHeight
                            : undefined,
                      borderRadius: 20,
                      padding: phase === "thinking" ? 0 : layout.panelPadding,
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      alignItems: phase === "thinking" ? "center" : undefined,
                      textAlign:
                        phase === "replay" || phase === "answer"
                          ? "left"
                          : "center",
                    }}
                  >
                    <PhasePanel
                      theme={theme}
                      phase={phase}
                      question={question}
                      vertical={vertical}
                      secondsLeft={secondsLeft}
                      frame={frame}
                      answerStartsAt={answerStartsAt}
                    />
                  </section>
                )}
              </main>

              {/* Green footer reminder is hidden during the vocabulary-only phase. */}
              <footer
                style={{
                  color: theme.colors.successAccent,
                  fontSize: layout.footerFontSize,
                  textAlign: "center",
                  flexShrink: 0,
                  paddingTop: "15px",
                  fontWeight: 600,
                  fontFamily: theme.fonts.vietnamese,
                }}
              >
                ✅ Nghe → Đáp án → Transcript → Từ vựng
              </footer>
            </>
          )}
        </div>
      )}
    </AbsoluteFill>
  );
};
