# HSK Video Project Plan

This file is the project source of truth for future changes. Before implementing
a feature or fixing a bug, check the relevant rules here. Update this plan and
add a dated Change log entry whenever code, data, assets, timing, layout, or
render workflow changes.

## Project purpose

Render one Chinese HSK listening question per video in both landscape and
vertical formats. Keep question content in one data source and reuse the same
typed video template and visual components for every question and format.

## Source structure

```text
src/
├── index.ts                    # Registers RemotionRoot
├── Root.tsx                    # Creates compositions and calculates audio timing
├── HskQuizVideo.tsx             # Shared timeline, audio sequences, and phases
├── data/
│   └── de3.ts                  # Types, shared intro paths, helpers, and De 3 data
├── components/
│   ├── HskIntroSlide.tsx       # Intro title card
│   ├── HskHeader.tsx           # Shared brand and vocabulary header
│   ├── HskQuestionAndChoices.tsx # Prompt, choices, and answer display
│   ├── HskVocabularyList.tsx   # Vocabulary cards and grammar explanation
│   └── HskOutroSlide.tsx       # Shared closing card
└── styles/
    ├── hskTheme.ts             # Shared colors, fonts, and layout tokens
    └── hskStyles.ts            # Reusable panel and surface styles

public/
├── audio/                      # Intro, question, countdown, and effects
├── background/                 # Landscape and vertical backgrounds
└── logo/                       # Shared logo

scripts/
└── render-hsk.mjs              # Single-question and batch rendering
```

The current data source contains questions Q01-Q20. Add and maintain question
content only in `src/data/de3.ts`; do not copy question records into `Root.tsx`
or other components.

## Architecture and ownership

- `de3.ts` owns the question type, question content, shared intro audio paths,
  and Chinese-number helper. Keep related arrays in each question aligned.
- `Root.tsx` maps every question to the two supported formats. It owns
  composition IDs, dimensions, question validation, audio-duration lookup, and
  the overall duration calculation. Keep question-specific content out of it.
- `HskQuizVideo.tsx` owns the frame timeline, phase selection, and audio
  playback. It should use the measured durations supplied by `Root.tsx`.
- Components under `components/` own reusable visual responsibilities. Pass
  typed props instead of duplicating markup for another question or layout.
- `hskTheme.ts` is the shared source for colors, fonts, spacing, and format
  layout tokens. Put repeated panel surfaces in `hskStyles.ts`.
- `render-hsk.mjs` discovers question IDs and audio paths from `de3.ts`.
  Composition IDs must remain `HSK-Qxx-Landscape` and `HSK-Qxx-Vertical` so
  existing render commands continue to work.

## Video timing

At 30 FPS, `Root.tsx` measures the two intro tracks, question track, countdown,
correct-answer sound, and outro track. The question plays twice. The shared
template uses the exported three-second answer reveal and five-second
vocabulary phase constants; the outro lasts at least six seconds or the outro
audio duration, whichever is longer.

When changing timing, update the shared timeline constants and duration
calculation together. Never replace measured audio duration with a guessed
value unless a clearly reported fallback is necessary to let Studio load.

## Adding a question

1. Add the question audio under `public/audio/` and use its relative path in
   `src/data/de3.ts`.
2. Add one record to `hskQuestions` with a unique ID such as `Q21`.
3. Keep the four `choices`, `choicePinyin`, and `choiceMeaning` entries aligned.
   The answer must exactly match a choice.
4. Keep `transcript`, `pinyin`, and `vietnameseMeaning` the same length and in
   the same order.
5. Keep `vocabs`, `vocabsPinyin`, and `vocabsMeaning` the same length and in
   the same order. Add optional grammar examples through `explanation`.
6. Preview the question in both formats before batch rendering. No changes to
   `Root.tsx` should be needed for a normal data-only addition.

## Code quality rules

- Prefer straightforward TypeScript and React patterns that are easy for a
  junior developer to follow. Use descriptive names, narrow functions, and
  explicit prop types.
- Keep each piece of data in one source and each shared visual behavior in one
  component/helper. Do not copy a question, composition block, or component
  just to change its format or content.
- Preserve existing Vietnamese copy, Chinese text, audio paths, composition
  IDs, and render outputs unless the task explicitly changes them.
- Validate the data shape and surface actionable errors; do not silently hide
  missing required audio or invalid question data.
- Keep animation values frame-driven and deterministic for Remotion.
- Update this plan when these rules, architecture, timing, or commands change.

## Commands

Run commands from the `videoHsk` project directory:

```powershell
npm.cmd run dev
npm.cmd run lint
npm.cmd run build
npm.cmd run render:hsk:one -- Q01 landscape
npm.cmd run render:hsk:one -- Q01 vertical
npm.cmd run render:hsk:landscape
npm.cmd run render:hsk:vertical
npm.cmd run render:hsk:all
```

Single-question render commands require an existing question ID and its audio.
Rendered files are written to `out/landscape/` and `out/vertical/`.

## Change checklist

- Read this plan and inspect affected code/data/assets before editing.
- Make the smallest complete change; preserve unrelated work and existing
  behavior.
- Update all imports, render scripts, and documentation when renaming a source
  file.
- Run `npm.cmd run lint` after TypeScript/React changes.
- Run `npm.cmd run build` when changing composition registration or Remotion
  wiring.
- Render a sample when timing, audio, or visible output changes.
- Update the Change log in this file in the same change.

## Change log

- 2026-11-04: Renamed the question source to `data/de3.ts` and changed
  `Root.tsx` to generate both format compositions from the shared question
  records instead of repeating question data. Rewrote this plan as the
  maintenance source of truth; lint, TypeScript, bundle, and Q01 landscape
  render passed.
- 2026-10-29: Added this project plan, centralized phase-panel surfaces and
  shared font/transcript size tokens, and aligned the answer translation panel
  background with the replay transcript panel. Confirmed lint/typecheck and
  documented that a separate system FFmpeg installation is not required for
  standard Remotion renders.
- 2026-10-29: Reduced the landscape header logo to fit within the pill, added
  a staged Remotion-driven outro entrance, and replaced the generated end
  chime with a short major-key melody.
- 2026-10-29: Shortened the answer reveal to three seconds and set the
  vocabulary phase to five seconds.
- 2026-10-29: Disabled the general page darkening overlay during the outro and
  changed the shared page overlay to a softer warm olive tint.
- 2026-10-29: Expanded `.gitignore` to exclude generated renders, dependencies,
  local environment files, and agent tooling while keeping source media
  versioned.
