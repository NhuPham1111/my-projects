# Architecture Diagram

The project builds HSK quiz and compilation videos from typed exam data, per-exam themes, and local media. Remotion Studio and the render CLI share the same exam registry and composition IDs.

## Application Architecture

<!-- mermaid-checked: no \n, no em-dash/en-dash, no {} in labels, subgraphs are id["label"], arrows are -->|"label"|, all subgraphs closed by end, ids unique -->
```mermaid
flowchart TD
    subgraph Inputs["Source Inputs"]
        Data["Typed question data"]
        Registry["Exam registry and configuration"]
        Themes["Per exam themes and backgrounds"]
        Assets["Public audio and image assets"]
    end
    subgraph Runtime["Remotion Application"]
        Studio["Remotion Studio"]
        Entry["React TypeScript entry"]
        Root["Composition registration"]
        Templates["Quiz and compilation templates"]
        Metadata["Metadata callbacks"]
        Timeline["Compilation timeline"]
    end
    subgraph Tooling["Validation and Rendering"]
        Cli["Node render and validate scripts"]
        Checks["Data and asset validation"]
        Renderer["Remotion renderer"]
        Output["MP4 output"]
    end
    subgraph External["External Runtime Resources"]
        Fonts["Google Fonts"]
        Probe["FFprobe executable"]
    end

    Studio --> Root
    Entry --> Root
    Root --> Registry
    Registry --> Data
    Registry --> Themes
    Registry --> Assets
    Root --> Templates
    Root --> Metadata
    Metadata --> Assets
    Metadata --> Timeline
    Timeline --> Templates
    Templates --> Fonts
    Cli --> Checks
    Checks --> Registry
    Checks --> Assets
    Checks --> Probe
    Cli --> Renderer
    Renderer --> Templates
    Renderer --> Output
```

### Technology Stack Summary

| Layer | Technology | Version | Purpose |
|---|---|---|---|
| UI and video | React and Remotion | React 19.2.3, Remotion 4.0.540 | Studio compositions and video templates |
| Language | TypeScript | 5.9.3 | Typed exam, theme, and component contracts |
| Build and CLI | Node.js | 20.19 or newer supported by package engines | Validation, dry-run, and rendering scripts |
| Fonts | @remotion/google-fonts | 4.0.540 | Load Noto Serif SC and Lora before rendering |
| Media probing | FFprobe | Installed with or available to Remotion | Read audio duration for metadata and validation |

### Data Storage and External Services

The project has no database. Exam content and configuration are TypeScript modules under `src`; audio, backgrounds, and other visual assets are stored under `public`. Google Fonts is the external font source. FFprobe is a local executable used to inspect media, not a hosted service.

### Key Architectural Decisions

- The exam registry is the source of truth for Studio compositions and CLI exam selection.
- Quiz and compilation templates are shared across exams; each exam supplies its own data, media paths, colors, and backgrounds.
- CLI scripts load the same TypeScript registry, validators, and composition-ID helpers used by the Remotion application.

## Component Relationships

<!-- mermaid-checked: no \n, no em-dash/en-dash, no {} in labels, subgraphs are id["label"], arrows are -->|"label"|, all subgraphs closed by end, ids unique -->
```mermaid
flowchart LR
    subgraph Registration["Registration and Exam Configuration"]
        cEntry["index.ts"]
        cRoot["Root.tsx"]
        cRegistry["examRegistry"]
        cExam["ExamConfig"]
        cData["data deN"]
        cMedia["deNMedia"]
        cThemes["Per exam themes"]
        cIds["Composition IDs"]
        cValidation["Exam validation"]
    end
    subgraph Templates["Video Templates and UI"]
        cQuiz["HskQuizVideo"]
        cCompilation["HskCompilation"]
        cShared["Shared components"]
        cQuizParts["Quiz components"]
        cCompilationParts["Compilation components"]
    end
    subgraph Timing["Metadata and Timing"]
        cQuizMeta["Quiz metadata"]
        cCompilationMeta["Compilation metadata"]
        cAudio["Audio duration adapter"]
        cTimeline["Compilation timeline"]
    end
    subgraph Tooling["CLI"]
        cCli["Render and validate scripts"]
        cLoader["TypeScript source loader"]
        cRenderer["Remotion renderer"]
    end

    cEntry --> cRoot
    cRoot --> cRegistry
    cRegistry --> cExam
    cExam --> cData
    cExam --> cMedia
    cExam --> cThemes
    cRoot --> cIds
    cRoot --> cValidation
    cRoot --> cQuiz
    cRoot --> cCompilation
    cQuiz --> cShared
    cQuiz --> cQuizParts
    cCompilation --> cShared
    cCompilation --> cCompilationParts
    cRoot --> cQuizMeta
    cRoot --> cCompilationMeta
    cQuizMeta --> cAudio
    cCompilationMeta --> cAudio
    cCompilationMeta --> cTimeline
    cCli --> cLoader
    cLoader --> cRegistry
    cLoader --> cValidation
    cLoader --> cIds
    cCli --> cRenderer
```

### Component Inventory

| Component | Layer | Type | Responsibility |
|---|---|---|---|
| `Root.tsx` | Registration | Remotion root | Groups exams by part and registers quiz and compilation compositions |
| `examRegistry` and `ExamConfig` | Configuration | Typed registry | Connect question data, media, themes, and compilation config |
| `HskQuizVideo` | Presentation | Quiz template | Renders one question through the quiz phases |
| `HskCompilation` | Presentation | Compilation template | Renders intro, listening, review, study, and outro sequences |
| `src/components` | Presentation | Shared React components | Reuses headers, intro/outro slides, and question-choice UI |
| Quiz and compilation `components` | Presentation | Template-local components | Holds UI specific to a single video type |
| Metadata callbacks | Timing | Remotion callbacks | Validate props, read audio durations, and calculate frame counts |
| `scripts/lib` | Tooling | Node modules | Loads TypeScript project data and creates validated render jobs |
