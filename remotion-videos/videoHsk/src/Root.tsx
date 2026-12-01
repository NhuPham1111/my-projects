import { Fragment } from "react";
import { Composition, Folder } from "remotion";
import { examRegistry } from "./exams/examRegistry";
import type { ExamConfig } from "./exams/exam.types";
import {
  getCompilationCompositionId,
  getQuizCompositionId,
} from "./exams/compositionIds";
import { HskCompilation } from "./videos/part1/compilation/HskCompilation";
import { calculateCompilationMetadata } from "./videos/part1/compilation/metadata";
import { HskQuizVideo } from "./videos/part1/quiz/HskQuizVideo";
import { VIDEO_FPS as FPS, VIDEO_FORMATS } from "./config/videoFormats";
import { createQuizMetadata } from "./videos/part1/quiz/metadata";
import { validateExam } from "./validation/validateExam";
import { validateCompositionIds } from "./validation/validateCompositionIds";

const DEFAULT_DURATIONS = {
  intro1DurationInFrames: FPS,
  intro2DurationInFrames: FPS,
  audioDurationInFrames: FPS,
  countdownDurationInFrames: FPS,
  correctSoundDurationInFrames: FPS,
  outroAudioDurationInFrames: FPS,
};

const groupExamsByPart = (exams: readonly ExamConfig[]) => {
  const groups = new Map<number, ExamConfig[]>();

  for (const exam of exams) {
    const partExams = groups.get(exam.part);
    if (partExams) {
      partExams.push(exam);
    } else {
      groups.set(exam.part, [exam]);
    }
  }

  return [...groups.entries()];
};

export const RemotionRoot: React.FC = () => {
  const exams = [...examRegistry.values()];
  exams.forEach(validateExam);
  validateCompositionIds(exams);

  return (
    <Folder name="HSK-TinhGiangTinhLuyen">
      {groupExamsByPart(exams).map(([part, partExams]) => (
        <Folder key={`Part${part}`} name={`Part${part}`}>
          <Folder name="HSK-Compilation">
            {partExams.map((exam) => (
              <Folder key={exam.id} name={exam.id}>
                {VIDEO_FORMATS.map((format) => {
                  const id = getCompilationCompositionId(exam, format.id);
                  return (
                    <Composition
                      key={id}
                      id={id}
                      component={HskCompilation}
                      width={format.width}
                      height={format.height}
                      fps={FPS}
                      durationInFrames={FPS}
                      defaultProps={{
                        questions: exam.questions,
                        theme: exam.themes.compilation,
                        config: exam.compilation,
                        timeline: null,
                      }}
                      calculateMetadata={calculateCompilationMetadata}
                    />
                  );
                })}
              </Folder>
            ))}
          </Folder>
          <Folder name="HSK-Quiz">
            {partExams.map((exam) => {
              const calculateQuizMetadata = createQuizMetadata(exam);
              return (
                <Folder key={exam.id} name={exam.id}>
                  {exam.questions.map((question) => (
                    <Fragment key={question.id}>
                      {VIDEO_FORMATS.map((format) => {
                        const id = getQuizCompositionId(
                          exam,
                          question.id,
                          format.id,
                        );
                        return (
                          <Composition
                            key={id}
                            id={id}
                            component={HskQuizVideo}
                            width={format.width}
                            height={format.height}
                            fps={FPS}
                            durationInFrames={FPS * 30}
                            defaultProps={{
                              question,
                              theme: exam.themes.quiz,
                              introAudio: exam.introAudio,
                              ...DEFAULT_DURATIONS,
                            }}
                            calculateMetadata={calculateQuizMetadata}
                          />
                        );
                      })}
                    </Fragment>
                  ))}
                </Folder>
              );
            })}
          </Folder>
        </Folder>
      ))}
    </Folder>
  );
};
