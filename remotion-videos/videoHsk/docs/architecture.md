# VideoHSK Architecture & Code Flow

Cập nhật **02/12/2026 (Asia/Saigon)**. Registry Part 1 có **Đề 1–8**, mỗi đề 20 câu và 42 composition, tổng **160 câu và 336 composition**. Xem [plan.md](../src/plan.md) để tra lịch sử thay đổi và kết quả kiểm tra.

## Mục lục sơ đồ

1. [Kiến trúc tổng thể](#diagram-overview)
2. [Phụ thuộc module runtime](#diagram-runtime)
3. [Phụ thuộc module CLI](#diagram-cli)
4. [Quan hệ kiểu dữ liệu](#diagram-types)
5. [Luồng dữ liệu](#diagram-data)
6. [Luồng theme và cấu hình](#diagram-theme)
7. [Luồng video từng câu](#diagram-quiz)
8. [Luồng video tổng hợp](#diagram-compilation)
9. [Trình tự thực thi](#diagram-sequence)
10. [Tích hợp đề mới](#diagram-new-exam)

## Đọc nhanh dự án

VideoHSK dùng React và Remotion để tạo hai loại video luyện nghe HSK. **Quiz** dựng một câu. **Compilation** dựng phần nghe của cả đề, sau đó phát lại để chữa bài và ôn tập. Mỗi loại có bản ngang và dọc. Một **composition** là một video đã đăng ký với Remotion, có ID, kích thước, FPS và thời lượng.

Mermaid là cú pháp vẽ sơ đồ trong Markdown. Dòng đầu của mỗi khối khai báo dạng sơ đồ. `flowchart LR` đi từ trái sang phải, `flowchart TD` đi từ trên xuống dưới, `sequenceDiagram` sắp xếp lời gọi theo thời gian và `classDiagram` biểu diễn quan hệ giữa các kiểu dữ liệu trong tài liệu này.

<a id="diagram-overview"></a>

### Sơ đồ kiến trúc tổng thể (Overall Architecture Diagram)

**Mermaid Flowchart (`flowchart LR`).** Dùng khi mới vào dự án để xác định các khối chính và xem Studio với CLI dùng chung những phần nào.

- **Nguồn đầu vào.** Data chứa nội dung từng câu. Theme chứa màu, layout và đường dẫn nền. Config chứa timing và audio dùng chung. `deNExam.ts` ghép chúng thành một đề hoàn chỉnh cho registry.
- **Hai cách chạy.** Studio vào qua `index.ts` và `Root.tsx`. Lệnh render kiểm tra đề và asset trước rồi mới gọi Remotion CLI. Hai đường gặp nhau ở bước đăng ký composition và sử dụng cùng template.
- **Ví dụ.** Muốn tìm nơi sửa câu Q01 của Đề 4, bắt đầu ở `data/de4.ts`. Muốn tìm nơi quyết định câu đó hiện lúc nào, theo nhánh metadata → template.

```mermaid
flowchart LR
    D["data/deN.ts · HskQuestion"] --> E["deNExam.ts · ExamConfig"]
    T["themes/ · HskTheme"] --> E
    K["config/ · timing và audio"] --> E
    E --> R["examRegistry.ts"]
    I["index.ts"] --> S["Root.tsx · Composition"]
    R --> S
    R --> C["scripts/render.mjs và validate.mjs"]
    C --> X["CLI validation · asset, thêm FFprobe khi validate"]
    X -->|"render sau preflight"| P["Remotion CLI"]
    P --> I
    S --> M["metadata.ts · quiz và compilation"]
    A["public/ · Audio và assets"] --> M
    M --> V["HskQuizVideo và HskCompilation"]
    A --> V
    V --> U["Shared UI và template-local UI"]
    U --> O["Studio preview hoặc MP4"]
```

Sơ đồ mô tả các lớp của hệ thống. Registry dùng chung giữa Node CLI và Remotion. Source chứa data và cấu hình dưới dạng TypeScript. Media nằm trong `public/` và font tải qua `@remotion/google-fonts`. Dự án lưu nội dung trong file và chạy FFprobe cục bộ cho CLI validation. Runtime metadata đọc audio qua `@remotion/media-utils`.

| Khi cần | Mở ở đâu |
| --- | --- |
| Sửa câu hỏi, đáp án, pinyin, bản dịch | `src/data/deN.ts`. Cấu trúc dữ liệu nằm trong `src/types/hsk.types.ts`. |
| Sửa nghĩa tiếng Việt của các lựa chọn A–D | Tìm `choiceMeaning` trong `src/data/deN.ts`. Giữ thứ tự tương ứng với `choices`. |
| Chỉnh chữ ở cột nghĩa bên phải | Mở `src/components/HskQuestionAndChoices.tsx`, tìm `question.choiceMeaning[index]` và phần style bao quanh. |
| Sửa intro hoặc tìm đề đang dùng theme nào | `src/exams/deNExam.ts`. `examRegistry.ts` liệt kê các đề Studio và CLI có thể dùng. |
| Sửa thời gian mặc định, audio chung hoặc định dạng ngang/dọc | `src/config/`. Một đề có thể đặt thông số compilation riêng trong cấu hình đề. |
| Đổi màu hoặc hình nền một đề | `src/themes/deNTheme.ts`. `public/` chứa ảnh và audio thật. |
| Tìm hàm đo audio hoặc đổi số sang chữ Trung | `src/media/audioDuration.ts` và `src/utils/chineseNumbers.ts`. |
| Tìm yêu cầu để tham khảo khi phát triển | `src/promtTask/` và `src/plan.md`. |

### Validation và cách đọc lỗi

| File | Kiểm tra |
| --- | --- |
| `validateQuestion.ts` | Các mảng tiếng Trung, pinyin và bản dịch có khớp số dòng, từ vựng có đủ dữ liệu, đáp án có nằm trong lựa chọn. Compilation kiểm tra thêm trường rỗng và đúng 4 lựa chọn. |
| `validateExam.ts` | ID câu hỏi duy nhất trong từng đề. Hai đề khác nhau có thể cùng có `Q01`. |
| `validateCompilation.ts` | Số câu khớp cấu hình, thông số thời gian hợp lệ và các câu đủ dữ liệu để dựng video tổng hợp. |
| `validateCompositionIds.ts` | Mã đề và ID video đúng định dạng, ID video duy nhất trong toàn bộ registry. |

Root kiểm tra ID câu hỏi và composition khi đăng ký. Metadata kiểm tra nội dung theo template khi Remotion resolve props của composition. CLI dùng lại validator và kiểm tra tài nguyên trên đĩa. Độ chính xác của bản dịch vẫn cần người duyệt.

### Các file video và phần có thể dùng chung

| Nơi đặt | Trách nhiệm |
| --- | --- |
| `quiz/HskQuizVideo.tsx` | Điều phối các cảnh, audio và hiệu ứng của một câu. `quiz/components/HskVocabularyList.tsx` hiện từ vựng và ngữ pháp theo hiệu ứng xuất hiện tuần tự. |
| `compilation/HskCompilation.tsx` | Ghép intro, lượt nghe, phần chữa bài và outro. `timeline.ts` tính mốc frame, còn `compilation.config.types.ts` định nghĩa kiểu cấu hình. |
| `compilation/components/` | `HskCompilationQuestion` dựng một câu theo lượt nghe hoặc chữa bài. `HskReviewIntro` mở phần chữa bài với bảng đáp án toàn đề. `HskStudyPanel` hiển thị transcript và bản dịch, `HskVocabularyAndGrammarPanel` hiển thị từ vựng và ngữ pháp. |
| `metadata.ts` và `*.types.ts` trong mỗi loại video | Metadata đọc thời lượng audio và cấp số frame trước khi render. Trong compilation, metadata còn truyền timeline sang template. Types mô tả dữ liệu template nhận. |
| `src/components/` | Cả hai loại video dùng chung header, intro, outro, khối lựa chọn, đồng hồ `HskCountdownTimer` và hoạt ảnh `ListeningWaveform`. |

**Đồng hồ đếm ngược.** [HskCountdownTimer.tsx](../src/components/HskCountdownTimer.tsx) vẽ vòng mũi tên và số ở giữa. Props gồm `secondsLeft` để hiện số, `frame` để xoay vòng, `vertical` để chọn kích thước, và `color` để tô viền, mũi tên và chữ. Quiz truyền frame hiện tại để giữ góc xoay như trước. Compilation truyền frame tính từ đầu đoạn đếm. Cả hai lấy màu từ `theme.colors.countdownArrow`, nên có thể đổi màu riêng cho từng đề trong `deNTheme.ts`.

Thời gian và audio vẫn do template quản lý. Quiz dựa vào độ dài audio đếm ngược. Compilation dựa vào timeline của câu, mặc định 5 giây. Nếu một Part sau cần kiểu đồng hồ tương tự, chỉ cần truyền các props trên từ timeline của Part đó.

**Waveform lúc nghe.** [ListeningWaveform.tsx](../src/components/ListeningWaveform.tsx) nhận `vertical` và `theme`. Nó vẽ 23 thanh ở khổ dọc hoặc 35 thanh ở khổ ngang, lấy màu từ `theme.colors.wave` và chiều cao khung từ layout. Các thanh chuyển động theo frame để minh họa trạng thái đang nghe. Quiz và compilation tự quyết định lúc hiện waveform và phát audio.

Compilation có thêm lượt nghe và chữa bài nên có nhiều component riêng. Quiz vẫn chứa nhiều JSX và logic thời gian trong một file lớn. Khi sửa phần ôn tập, có thể cân nhắc tách **hàng từ vựng hoặc thẻ mẫu câu** sang `videos/part1/components/` nếu cả hai video có thể dùng cùng cấu trúc hiển thị. Mỗi video giữ bố cục, animation và mốc frame của mình. Các component dùng được cho nhiều Part có thể đặt ở `src/components/`.

### Theme và style

`themes/` định nghĩa màu, font, kích thước và ảnh nền theo đề. `styles/hskStyles.ts` dùng các giá trị đó để tạo style cụ thể, ví dụ lấy màu theme rồi áp dụng viền `2px solid` cho panel transcript của quiz. `styles/defaultHskTheme.ts` tạo theme dự phòng từ baseTheme, dùng nền nâu beige #D8BFA3 ở cả hai khổ khi không truyền theme. Có thể đặt theme dưới `styles/themes/` nếu muốn gom thư mục giao diện. Hai trách nhiệm vẫn hữu ích khi cần phân biệt sửa màu của một đề với sửa cách vẽ panel.

## 1. Công nghệ và chạy dự án

React 19.2.3, TypeScript 5.9.3 strict, Remotion và các package @remotion 4.0.540. Node đáp ứng engines: ^20.19.0 hoặc ^22.13.0 hoặc >=24. Không dùng CSS framework. Lint bao gồm ESLint và TypeScript.

Chạy trong `my-projects/remotion-videos/videoHsk`:

```powershell
npm.cmd ci
npm.cmd run dev -- --no-open
```

Dùng npm ci khi cần cài theo lockfile, không chạy lại nếu dependencies đã sẵn sàng. macOS/Linux dùng npm/npx thay npm.cmd/npx.cmd. Mở URL Studio in ra trong terminal; ví dụ `http://localhost:3000`.

## 2. Cây thư mục chính

```text
src/
  index.ts, Root.tsx
  fonts/loadVideoFonts.ts
  types/hsk.types.ts
  utils/chineseNumbers.ts
  data/de1.ts … de8.ts
  exams/
    exam.types.ts
    examRegistry.ts
    compositionIds.ts
    de1Exam.ts … de8Exam.ts
  config/
    sharedAudio.ts
    defaultTiming.ts
    quizTiming.constants.ts
    videoFormats.ts
  themes/
    theme.types.ts
    baseTheme.ts
    baseCompilationTheme.ts
    createExamThemes.ts
    de1Theme.ts, de2Theme.ts
    de3Theme.ts … de8Theme.ts
  styles/defaultHskTheme.ts, hskStyles.ts
  media/audioDuration.ts
  validation/
    validateQuestion.ts
    validateExam.ts
    validateCompilation.ts
    validateCompositionIds.ts
  components/
    HskCountdownTimer.tsx
    ListeningWaveform.tsx
    HskHeader.tsx
    HskIntroSlide.tsx
    HskOutroSlide.tsx
    HskQuestionAndChoices.tsx
  videos/part1/
    quiz/
      HskQuizVideo.tsx
      quiz.types.ts, metadata.ts
      components/HskVocabularyList.tsx
    compilation/
      HskCompilation.tsx
      compilation.types.ts, compilation.config.types.ts, timeline.ts, metadata.ts
      components/
        HskCompilationQuestion.tsx
        HskReviewIntro.tsx
        HskStudyPanel.tsx
        HskVocabularyAndGrammarPanel.tsx
  promtTask/task.md, task2.md, task3.md, task4.md
  plan.md
docs/
  architecture.md
scripts/
  render.mjs, validate.mjs
  render-hsk.mjs, validate-hsk-compilation.mjs
  lib/
    load-source.mjs, project.mjs
    cli-options.mjs
    exam-validation.mjs
    render-jobs.mjs
  tests/cli.test.mjs
  generate-outro-chime.mjs, generate-tick-wav.mjs
public/
  audio/hsk/tinhgiangtinhluyenhsk5/
    intro2.MP3
    de1/intro1.MP3, 1.01.MP3 … 1.20.MP3
    de2/intro1.MP3, 1.01.MP3 … 1.20.MP3
    de3/intro1.MP3, 1.01.MP3 … 1.20.MP3
    de4/intro1.MP3, 1.01.MP3 … 1.20.MP3
    de5/ … de8/
  audio/sfx/
    countdownTimer.MP3, correctSound.MP3, outro.MP3
    tick-tock.wav, outro-follow-chime.wav
  background/
    bg1-landcape.jpg, bg1-vertical.jpg
    bg2-landcape.jpg, bg2-vertical.jpg
    bg3-landcape.jpg, bg3-vertical.jpg
    bg4-landcape.jpg, bg4-vertical.jpg
    bg5-landcape.jpg … bg8-landcape.jpg và các bản vertical
  logo/logo-circle.png
  elements/
```

Ở gốc dự án có package.json/lockfile, remotion.config.ts, tsconfig.json và eslint.config.mjs. build/ và out/ là output bị ignore. Giữ đúng chữ hoa .MP3 và tên `landcape` của các file thật.

## 3. Data flow và Separation of Concerns

Tên file giúp tìm đúng trách nhiệm. Dùng `*.types.ts` cho kiểu dữ liệu, `*Config.ts` cho cấu hình cần tên rõ, `*.constants.ts` cho nhóm hằng số, `*Registry.ts` cho registry, `create*.ts` cho factory và `PascalCase.tsx` cho component React. Nếu sau này cần custom hook, dùng tên `use*.ts`. Các tên rõ trong ngữ cảnh như `metadata.ts`, `timeline.ts` và `videoFormats.ts` vẫn dễ tra cứu.

<a id="diagram-runtime"></a>

### Sơ đồ phụ thuộc module runtime (Module Dependency Diagram)

**Mermaid Flowchart (`flowchart LR`).** Dùng khi review thay đổi ở registry, helper ID hoặc metadata để biết module nào bị ảnh hưởng.

- **Đọc nhãn trên mũi tên.** `deNExam.ts` có mũi tên `imports` trỏ tới file data vì nó import file đó. Mũi tên `provides data` đi chiều ngược lại vì data chảy từ file câu hỏi vào cấu hình đề.
- **Ví dụ.** Một ID bị trùng sẽ bị phát hiện ở bước `validateCompositionIds` khi Root chạy. Nếu ID hợp lệ mà metadata vẫn báo lỗi, theo nhánh composition → metadata → audio để tìm file liên quan.

```mermaid
flowchart LR
    Entry["index.ts"] -->|"imports"| Root["Root.tsx"]
    Root -->|"imports"| Registry["examRegistry.ts"]
    Registry -->|"imports"| Exam["deNExam.ts"]
    Exam -->|"imports"| Data["data/deN.ts"]
    Exam -->|"imports"| Themes["deNTheme.ts"]
    Exam -->|"uses configuration"| Config["defaultTiming.ts và sharedAudio.ts"]
    Root -->|"calls"| Validate["validateExam và validateCompositionIds"]
    Root -->|"calls"| Id["compositionIds.ts"]
    Root -->|"registers"| Comp["Remotion Composition"]
    Comp -->|"calls"| Meta["Quiz metadata / Compilation metadata"]
    Meta -->|"calls"| Audio["audioDuration.ts"]
    Audio -->|"returns result"| Meta
    Meta -->|"calls · compilation"| Timeline["buildCompilationTimeline"]
    Comp -->|"passes props"| Video["HskQuizVideo / HskCompilation"]
    Data -->|"provides data"| Exam
    Video -->|"passes props"| UI["Shared UI / template-local UI"]
```

Đọc mũi tên theo nhãn. `imports` trỏ từ module phụ thuộc đến module được import. `provides data`, `passes props` và `returns result` đi theo chiều dữ liệu. `compositionIds.ts` dùng `VIDEO_FORMATS` để liệt kê ID. `validateCompositionIds` gọi lại helper này. Cả hai callback metadata import validation tương ứng.

<a id="diagram-cli"></a>

### Sơ đồ phụ thuộc module CLI (Module Dependency Diagram)

**Mermaid Flowchart (`flowchart LR`).** Dùng để tìm bước parse, validation hoặc render khi lệnh CLI báo lỗi.

- **Lệnh render.** `render.mjs` chuyển đối số cho `runRender`. Module này tra đề, tạo job rồi kiểm tra data và đường dẫn. Dry-run dừng ở danh sách job. Render thật tiếp tục gọi Remotion CLI.
- **Lệnh validate.** `validateExamProject` kiểm tra asset, dùng FFprobe lấy thời lượng audio, rồi xây timeline để kiểm tra các mốc frame. Nếu dry-run thành công nhưng validate không đọc được thời lượng, bắt đầu kiểm tra từ bước FFprobe.

```mermaid
flowchart LR
    Run["render.mjs"] -->|"calls"| Jobs["runRender · render-jobs.mjs"]
    Check["validate.mjs"] -->|"calls"| V["validateExamProject · exam-validation.mjs"]
    Jobs -->|"calls"| Asset["validateRenderAssets"]
    V -->|"calls"| Asset
    V -->|"calls"| Probe["probeAudio · FFprobe"]
    V -->|"calls"| Project["project.mjs · buildCompilationTimeline"]
    Jobs -->|"imports"| Project
    Asset -->|"imports"| Project
    Project -->|"calls"| Loader["loadSource · load-source.mjs"]
    Loader -->|"returns result"| Project
    Jobs -->|"calls · khi render thật"| Remotion["Remotion CLI cục bộ"]
```

`project.mjs` cho Node truy cập registry, helper ID, config, validators và timeline TypeScript. `loadSource` transpile và cache module. Remotion CLI đi qua entry của ứng dụng để dựng hình.

- **data**: nội dung câu hỏi, không chứa giao diện hoặc công thức thời gian.
- **media** · `exams/deNExam.ts` khai báo một object `introAudio` cho cả quiz và compilation. `media/audioDuration.ts` đọc thời lượng audio.
- **config** · Thông số thời gian, audio và định dạng. `compilation.config.types.ts` định nghĩa kiểu, còn `exams/deNExam.ts` ghép giá trị theo đề.
- **metadata**: callback Remotion đọc audio, tính duration và bổ sung props trước preview/render. Quiz và compilation tách riêng vì luồng/timing khác nhau; cùng dùng adapter đo audio.
- **timeline**: hàm thuần nhận câu hỏi/config/durations/FPS, trả mốc phase; không import renderer hoặc dữ liệu Đề 3.
- **template**: JSX hiển thị và Sequence/audio theo props; component riêng ở cạnh template, UI thực sự dùng chung ở components/.
- **Root**: map registry và định dạng, tạo ID, truyền props và callback metadata. Không chứa nội dung đề hoặc công thức timeline.

Đặt quiz và compilation cùng cấp dưới videos/part1 vì chúng là hai sản phẩm của Part 1. Không để file video chung cấp với data/config ở gốc src. Chưa có Part 2/3 hoặc registry riêng theo part.

## 4. Types và dữ liệu

<a id="diagram-types"></a>

### Sơ đồ quan hệ kiểu dữ liệu (Class Diagram)

**Mermaid Class Diagram (`classDiagram`).** Dùng khi thêm hoặc sửa field để xem type nào chứa hoặc tham chiếu đến field đó.

- **Đọc mũi tên như một trường dữ liệu.** `ExamConfig → HskQuestion` qua `questions` nghĩa là cấu hình đề chứa danh sách câu. `HskQuestion → HskExplanation` qua `explanation` nghĩa là câu có thể chứa danh sách ví dụ ngữ pháp.
- **Hai hợp đồng props.** Quiz nhận một `HskQuestion` và các duration. Compilation nhận danh sách câu, config và timeline. Mỗi `QuestionTiming` chứa mốc nghe, chữa bài và ôn tập của một câu, theo cùng thứ tự như danh sách đầu vào.

```mermaid
classDiagram
    class HskQuestion {
        string id
        string audio
        string answer
        string[] transcript
    }
    class HskExplanation
    class ExamConfig
    class HskTheme
    class CompilationConfig
    class HskQuizVideoProps
    class HskCompilationProps
    class CompilationTimeline
    class QuestionTiming
    HskQuestion --> HskExplanation : explanation tùy chọn
    ExamConfig --> HskQuestion : questions
    ExamConfig --> HskTheme : themes.quiz và themes.compilation
    ExamConfig --> CompilationConfig : compilation
    HskQuizVideoProps --> HskQuestion : question
    HskQuizVideoProps --> HskTheme : theme
    HskCompilationProps --> HskQuestion : questions
    HskCompilationProps --> HskTheme : theme
    HskCompilationProps --> CompilationConfig : config
    HskCompilationProps --> CompilationTimeline : timeline hoặc null
    CompilationTimeline --> QuestionTiming : questions
```

Sơ đồ biểu diễn quan hệ giữa các type TypeScript. Các mảng phục vụ UI được giữ theo index, còn timeline giữ timing riêng cho từng câu theo thứ tự `questions`.

<a id="diagram-data"></a>

### Sơ đồ luồng dữ liệu (Data Flow Diagram)

**Mermaid Flowchart (`flowchart TD`).** Dùng để lần theo đường đi của dữ liệu từ file đề qua composition và metadata tới props hiển thị.

- **Ví dụ với nghĩa lựa chọn A của Q01.** `choiceMeaning[0]` đi từ câu hỏi trong `data/de4.ts` qua exam config và registry. Root đưa nguyên câu vào props quiz. Metadata bổ sung duration, còn template truyền câu xuống `HskQuestionAndChoices`.
- **Dữ liệu có thể chỉ hiện trong một phase.** Quiz truyền `showMeanings` khi hiện đáp án. Compilation truyền cờ này trong round `review`. Khi nghĩa bị thiếu trên màn hình, kiểm tra cả giá trị trong data lẫn cờ hiển thị ở frame đang xem.

```mermaid
flowchart TD
    Data["data/deN.ts · hskQuestions"] --> Exam["deNExam.ts · ExamConfig"]
    Exam --> Registry["examRegistry · ReadonlyMap"]
    Registry --> Root["RemotionRoot"]
    Root --> Quiz["Quiz defaultProps · question, theme, introAudio, frame tạm"]
    Root --> Comp["Compilation defaultProps · questions, theme, config, timeline null"]
    Quiz --> QMeta["createQuizMetadata callback · ghi 6 duration theo frame"]
    Comp --> CMeta["calculateCompilationMetadata · gắn CompilationTimeline"]
    QMeta --> Q["HskQuizVideo · chọn phase bằng current frame"]
    CMeta --> C["HskCompilation · đặt Sequence theo timeline"]
    Q --> UI["UI · câu hỏi, theme, vertical và trạng thái hiển thị"]
    C --> CQ["HskCompilationQuestion · round, question, timing, config, theme, rate"]
    CQ --> UI
    UI --> Out["Frame hình ảnh"]
    Q --> Audio["Audio Sequence do template đặt"]
    CQ --> Audio
```

Mỗi composition quiz nhận một `question`. Compilation nhận toàn bộ mảng và config. Metadata giữ các props gốc qua `...props` rồi thêm thời lượng hoặc timeline. Template chọn UI theo frame và truyền cờ như `revealAnswer` và `showMeanings` xuống `HskQuestionAndChoices`.

`types/hsk.types.ts` định nghĩa `HskLevel`, `HskExplanation` và `HskQuestion`. Mỗi câu có `id`, `test`, `level`, `audio`, `prompt` và ba tuple bốn phần tử `choices`, `choicePinyin`, `choiceMeaning`. `answer` là nội dung lựa chọn đúng. Các nhóm `transcript/pinyin/vietnameseMeaning` và `vocabs/vocabsPinyin/vocabsMeaning` ghép theo index. `explanation` là mảng tùy chọn với `structure`, `example`, `examplePinyin` và `exampleMeaning`.

Các mảng tương ứng phải khớp độ dài/index, ID duy nhất trong đề. Cùng Q01 có thể tồn tại ở nhiều đề vì ID composition chứa examId cho đề mới. data/de3 và de4 giữ compatibility exports helper/type; code mới import types/helper trực tiếp từ module riêng.

`ExamConfig` ghép id, part, questions, introAudio, themes.quiz/compilation và compilation config. compositionPrefixes/outputDirectory là tùy chọn để giữ tương thích tên cũ. `getExam` báo lỗi với mã không có, không tự fallback sang Đề 3.

## 5. Themes và audio dùng chung

<a id="diagram-theme"></a>

### Sơ đồ luồng theme và cấu hình (Theme & Configuration Flow)

**Mermaid Flowchart (`flowchart LR`).** Dùng để xác định nơi cần đổi màu, ảnh nền hoặc layout theo khổ, đồng thời xem thứ tự áp dụng override.

- **Lần theo màu.** Với Đề 4, `de4Theme.ts` đưa palette hồng mận vào factory. Factory chuyển palette thành token màu cho cả quiz và compilation. Root chọn theme theo loại video, rồi template truyền theme xuống UI.
- **Lần theo khổ video.** Composition portrait cao hơn rộng, nên template đọc nhánh `vertical` trong layout và background. Nếu ảnh sai ở một khổ, kiểm tra đường dẫn ảnh theo nhánh đó trước.

```mermaid
flowchart LR
    Base["baseTheme.ts"] -->|"layout và màu gốc"| CompBase["baseCompilationTheme.ts"]
    Base -->|"quiz base"| Factory["createExamThemes.ts"]
    CompBase -->|"compilation base"| Factory
    PerExam["deNTheme.ts · backgrounds và palette"] -->|"factory input"| Factory
    Factory -->|"hai HskTheme"| Exam["deNExam.ts"]
    Exam -->|"theme theo loại video"| Video["Video template"]
    Format["videoFormats.ts · width, height, FPS"] --> Root["RemotionRoot"]
    Root -->|"useVideoConfig"| Video
    Video -->|"theme và vertical"| UI["UI và hskStyles.ts"]
    Base -->|"màu beige mặc định"| Fallback["DEFAULT_HSK_THEME"]
    Fallback -->|"khi prop theme tùy chọn bị bỏ qua"| UI
```

Compilation base ghi đè một phần màu và layout từ base. Factory lấy base tương ứng, gắn `backgrounds`, sau đó áp dụng palette và các `colorOverrides` tùy chọn. Template xác định `vertical` khi `height > width`. Khóa theme là `vertical`, định dạng CLI tương ứng là `portrait`. Landscape là 1920×1080, portrait là 1080×1920, cùng 30 FPS. Exam config cũng spread `defaultCompilationTiming`, nên field đặt sau spread thắng giá trị mặc định. Quiz lấy hằng timing riêng.

- baseTheme cung cấp màu và layout mặc định, dùng Noto Serif SC cho tiếng Trung, Lora cho tiếng Việt và Noto Sans cho pinyin.
- baseCompilationTheme: kế thừa baseTheme, override panel/layout phù hợp transcript song ngữ; không giữ background hoặc import đề cụ thể.
- createExamThemes: tạo quiz/compilation theme từ base tương ứng, background riêng và các màu override tùy chọn.
- `de1Theme.ts` đến `de8Theme.ts` khai báo cặp ảnh nền và palette riêng. Factory chuyển palette thành màu cho header, nhãn, thẻ, countdown và transcript. Thứ tự ưu tiên là base → palette → `colorOverrides`. Xanh lá cho đáp án đúng được dùng chung giữa các palette.
- Cả tám cấu hình đề đã dùng palette tương ứng từ `src/themes/`.

| Đề | Chi tiết ảnh nền | Màu nhận diện |
| --- | --- | --- |
| 1 | Kem ngà và cành khô | Espresso |
| 2 | Nền cát ấm và nhánh hoa nâu đỏ | Đỏ đất nung |
| 3 | Hoa trắng và cành ô liu | Xanh ô liu |
| 4 | Hoa anh đào trên nền kem | Hồng mận |
| 5 | Bờ cát, bọt sóng và biển | Xanh teal |
| 6 | Rừng thông trong sương | Xanh thông pha xám |
| 7 | Tử đằng và núi mờ | Tím cà |
| 8 | Ánh sáng phản chiếu trên mặt nước | Xanh navy trên nền xanh băng |
- styles/defaultHskTheme.ts cung cấp DEFAULT_HSK_THEME cho component không nhận theme riêng; Root luôn truyền theme của exam cho template và component theo đề.
- intro1/audio câu riêng theo đề; intro2 chung ngoài thư mục de3/de4; correct/countdown/outro chung trong audio/sfx.

`index.ts` gọi `loadVideoFonts` khi khởi động Remotion. Lora nạp cả normal và italic với subset tiếng Việt. Noto Sans nạp `latin` và `latin-ext` để hiển thị các dấu như `ǒ`, `ǐ` và `ǔ`. Quiz intro/outro dùng nền ảnh ở canvas cha. `HskIntroSlide` chỉ đặt thêm ảnh nền của riêng slide khi nhận `compilationTitle` và đường dẫn ảnh.

### Khi thiếu ảnh nền hoặc theme

| Trường hợp | Video hiển thị |
| --- | --- |
| Component hỗ trợ fallback và bên gọi bỏ prop `theme` | Component dùng `DEFAULT_HSK_THEME`, được tạo từ `baseTheme` với `page` và `introPage` màu beige `#D8BFA3`. |
| Quiz đã nhận theme đề nhưng đường dẫn ảnh của khổ đang xem là `""` | Quiz bỏ ảnh và dùng `theme.colors.page`. Lớp phủ của quiz vẫn xuất hiện theo phase. |
| Compilation đã nhận theme đề nhưng thiếu ảnh cho khổ đang xem | Canvas dùng `theme.colors.introPage`. Các cảnh vẫn có thể phủ thêm màu theo theme. |
| Intro hoặc outro thiếu ảnh | Intro lấy `theme.colors.introPage`. Outro lấy `DEFAULT_HSK_THEME.colors.page` cho khổ thiếu ảnh. |

`createExamThemes()` hiện yêu cầu object `backgrounds` có hai đường dẫn. Có thể thử một khổ bằng cách đặt đường dẫn tương ứng thành `""`. CLI bỏ qua chuỗi rỗng và vẫn kiểm tra file khi có đường dẫn. Đề 3 và Đề 4 hiện đều trỏ đến ảnh nền riêng trên đĩa.

## 6. Metadata, timeline và frame

<a id="diagram-quiz"></a>

### Sơ đồ luồng video từng câu (Quiz Video Flow)

**Mermaid Flowchart (`flowchart TD`).** Dùng khi kiểm tra thứ tự nghe, đếm ngược, replay, hiện đáp án và outro của một câu.

- **Tính mốc từ audio.** Metadata trả số frame của các track. Template cộng dồn để xác định điểm bắt đầu của mỗi phase. Ví dụ, nếu hai intro dài tổng 90 frame và audio câu dài 300 frame, lượt nghe đầu bắt đầu ở frame 90 và đếm ngược bắt đầu ở frame 390.
- **Đọc các phần sau countdown.** Replay phát lại audio cùng transcript và pinyin. Phase đáp án hiện bản dịch và highlight lựa chọn đúng. Sau đó, vocabulary xuất hiện cùng lúc outro audio bắt đầu. Slide outro chỉ xuất hiện nếu composition còn frame sau vocabulary.

```mermaid
flowchart TD
    Q["HskQuestion và introAudio"] --> M["createQuizMetadata · validateQuizQuestion"]
    M --> A["getAudioDurationInFrames · 6 track"]
    A --> V["HskQuizVideo · tính mốc và QuizPhase"]
    V --> I["Intro 1 · HskIntroSlide"]
    I --> P["Intro 2 · câu, lựa chọn và preview"]
    P --> L["Nghe lần 1 · question.audio và waveform"]
    L --> C["Thinking · countdown audio và HskCountdownTimer"]
    C --> R["Replay · audio lần 2 và transcript Trung + pinyin"]
    R --> D["Answer · highlight đáp án, nghĩa lựa chọn và bản dịch transcript"]
    D --> S["Vocabulary · HskVocabularyList và bắt đầu outro audio"]
    S --> O["Outro slide · nếu còn frame trong outro audio"]
```

`createQuizMetadata(exam)` tạo callback khi Root duyệt đề. Callback kiểm tra câu hỏi, đọc song song 2 intro, audio câu, countdown, correct và outro. `getAudioDurationInFrames` làm tròn lên ở 30 FPS. Riêng audio câu có fallback 900 frame khi đọc lỗi. Các track còn lại làm metadata báo lỗi nếu đọc thất bại.

Tổng frame quiz = intro1 + intro2 + 2 × audio câu + countdown + 120 frame reveal + outro audio. Correct SFX bắt đầu tại reveal. Outro audio bắt đầu cùng vocabulary. Sau 150 frame vocabulary, `HskOutroSlide` xuất hiện nếu composition còn frame. `PhasePanel` hiện transcript Trung/pinyin ở replay và bản dịch ở reveal. `HskQuizVideo` dùng frame toàn cục để chọn phase, còn `Sequence` đặt audio tại các mốc tương ứng.

<a id="diagram-compilation"></a>

### Sơ đồ luồng video tổng hợp (Compilation Video Flow)

**Mermaid Flowchart (`flowchart TD`).** Dùng khi kiểm tra ranh giới hai lượt nghe và chữa bài, hoặc khi một `Sequence` xuất hiện sai mốc frame.

- **Theo hai lượt.** Sau intro, video lần lượt phát audio và countdown cho từng câu. Sau slide chuyển sang chữa bài, mỗi câu có review rồi study trước khi sang câu kế tiếp.
- **Phân biệt hai hệ mốc.** Ví dụ, một đoạn nghe đặt ở `from = 1000` với audio dài 300 frame thì countdown bắt đầu ở frame 1300 của video, tương ứng frame 300 bên trong `Sequence`. Khi kiểm tra điều kiện trong `HskCompilationQuestion`, đọc theo frame cục bộ.

```mermaid
flowchart TD
    M["calculateCompilationMetadata · validateCompilation"] --> A["Đo giây theo path audio duy nhất"]
    A --> T["buildCompilationTimeline · tích lũy cursor"]
    T --> I["Intro · HskIntroSlide và audio intro1 rồi intro2"]
    I --> L["Listening từng câu · lựa chọn và audio"]
    L --> C["Countdown ngay sau audio câu"]
    C -->|"còn câu"| L
    C -->|"hết lượt nghe"| D["HskReviewIntro · bảng đáp án toàn đề"]
    D --> R["Review từng câu · replay, đáp án, transcript và bản dịch"]
    R --> S["Study · HskVocabularyAndGrammarPanel"]
    S -->|"còn câu"| R
    S -->|"hết lượt chữa"| O["Outro · HskOutroSlide và config.audio.outro"]
```

Hai lượt dùng cùng thứ tự câu hỏi. `HskCompilation` tạo `Sequence` theo từng round trong JSX. Khi phát, `from` làm review và study xen kẽ theo từng câu. `HskCompilationQuestion` nhận frame cục bộ của Sequence, nên countdown bắt đầu tại `timing.listening.countdown` và study hiện vocabulary từ frame 0. Countdown còn xuất hiện sau câu cuối, trước divider.

`HskCompilation` đặt `HskReviewIntro` tại `timeline.reviewIntroFrom` trong `timeline.reviewIntroDurationInFrames` (mặc định 2 giây) và truyền `questions` cùng `theme`. Component lấy số thứ tự trong mảng làm số câu, tìm `question.answer` trong `question.choices` rồi đổi vị trí thành chữ A–D. Bảng đọc từ trái sang phải, có 5 cột và tự xếp đủ 4 hàng với đề 20 câu.

Compilation defaultProps đặt timeline = null. Metadata đo từng path audio duy nhất rồi gọi buildCompilationTimeline và truyền timeline đã tính vào template. Template báo lỗi nếu thiếu timeline hợp lệ.

Với F(s) = ceil(s × FPS):

```text
intro = F(intro1) + F(intro2)
listening_i = F(audio_i) + F(countdownSeconds)
divider = F(reviewIntroSeconds)
review_i = max(F(answerSeconds)+F(transcriptSeconds)+F(translationSeconds), F(audio_i))
study_i = F(vocabularySeconds)
outro = max(F(outroMinimumSeconds), F(outroAudio))
study_last = min(F(vocabularySeconds), F(outroAudio) - F(outroMinimumSeconds)) nếu audio dài hơn outro tối thiểu
outro = max(F(outroMinimumSeconds), F(outroAudio) - study_last)
total = intro + sum(listening_i) + divider + sum(review_i + study_i) + outro
```

Các field answer/transcript/translation cộng thành thời gian tối thiểu của một màn review chung, không phải ba màn riêng. Countdown playbackRate = max(1, durationCountdownAudio/countdownSeconds) để track dài không lấn phase. Mặc định countdown 5s, divider 2s, review tối thiểu 19s và study 10s. Audio outro bắt đầu cùng phần từ vựng của câu cuối. Phần từ vựng cuối được rút ngắn khi cần để dành tối thiểu 7,5s audio cho màn “Cảm ơn”. Khi track dài tối đa bằng thời lượng slide tối thiểu, phần từ vựng cuối dùng thời lượng study mặc định và slide vẫn hiện đủ thời lượng tối thiểu.

Sequence con nhận frame cục bộ từ 0; chỉ dùng from tuyệt đối để đặt Sequence ở cấp tương ứng, không trừ mốc tuyệt đối hai lần. Quiz giữ phase logic legacy bên trong component, metadata riêng tính tổng tương ứng; không ép dùng timeline compilation.

## 7. Composition IDs, Studio và output

| Đề  | Compilation                           | Quiz                                | Output mặc định |
| --- | ------------------------------------- | ----------------------------------- | --------------- |
| de1 | HskCompilation-de1-Landscape/Portrait | HSK-de1-Q01-Landscape/Vertical … Q20 | out/de1/        |
| de2 | HskCompilation-de2-Landscape/Portrait | HSK-de2-Q01-Landscape/Vertical … Q20 | out/de2/        |
| de3 | HskCompilation-de3-Landscape/Portrait | HSK-de3-Q01-Landscape/Vertical … Q20 | out/            |
| de4 | HskCompilation-de4-Landscape/Portrait | HSK-de4-Q01-Landscape/Vertical … Q20 | out/de4/        |
| de5 | HskCompilation-de5-Landscape/Portrait | HSK-de5-Q01-Landscape/Vertical … Q20 | out/            |
| de6 | HskCompilation-de6-Landscape/Portrait | HSK-de6-Q01-Landscape/Vertical … Q20 | out/            |
| de7 | HskCompilation-de7-Landscape/Portrait | HSK-de7-Q01-Landscape/Vertical … Q20 | out/de7/        |
| de8 | HskCompilation-de8-Landscape/Portrait | HSK-de8-Q01-Landscape/Vertical … Q20 | out/de8/        |

Quiz output chia `landscape/vertical`, tên file theo quiz base ID. Ví dụ `out/vertical/HSK-de3-Q01.mp4` và `out/de4/vertical/HSK-de4-Q01.mp4`. Compilation dùng ID đầy đủ làm tên file. `getQuizBaseId` dùng prefix tùy chọn hoặc `HSK-${exam.id}`. Hai helper ID ghép hậu tố theo format. Đề 3 dùng ID mặc định và cấu hình output `out`.

Root và CLI dùng cùng `compositionIds.ts` và `VIDEO_FORMATS`. Trong Studio, mở `HSK-TinhGiangTinhLuyen/Part1`, rồi chọn `HSK-Compilation/<examId>` hoặc `HSK-Quiz/<examId>`. Mỗi đề có 2 compilation và 40 quiz compositions.

### Thumbnail YouTube

Các ảnh JPG được xuất từ frame `0` của Intro 1 trong composition tương ứng.

| Loại ảnh | Đường dẫn theo đề | Kích thước |
| --- | --- | --- |
| Compilation | `thumbnails/landscape/deN-compilation.jpg` | 1920 × 1080 |
| Bìa Quiz cấp đề, lấy từ câu 01 | `thumbnails/vertical/deN-quiz.jpg` | 1080 × 1920 |
| Quiz theo câu, từ Q01 đến Q20 | `thumbnails/vertical/deN/HSK-deN-Qxx.jpg` | 1080 × 1920 |

Đã đối chiếu tên, vị trí và kích thước của cả 160 ảnh Quiz theo câu. Mỗi đề từ `de1` đến `de8` có đúng 20 ảnh trong thư mục riêng.

<a id="diagram-sequence"></a>

### Sơ đồ tuần tự thực thi (Code Execution Sequence Diagram)

**Mermaid Sequence Diagram (`sequenceDiagram`).** Dùng khi debug theo thứ tự gọi hàm, từ lúc Remotion nạp entry đến khi template nhận props cuối để dựng video.

- **Đọc từ trên xuống.** Mỗi cột là một thành phần. Mũi tên liền biểu thị lời gọi hoặc bước chuyển quyền xử lý. Mũi tên nét đứt biểu thị kết quả trả về. Khung `opt Compilation` chỉ áp dụng cho video tổng hợp.
- **Chọn nơi debug theo dấu hiệu.** Nếu composition chưa xuất hiện, kiểm tra entry, registry và ID ở phần đầu sơ đồ. Nếu composition xuất hiện nhưng báo lỗi khi mở, xem callback metadata và đường dẫn audio. Nếu metadata thành công nhưng cảnh hiển thị sai, kiểm tra props và frame ở template.

```mermaid
sequenceDiagram
    participant R as Remotion Studio hoặc render CLI
    participant E as index.ts
    participant F as loadVideoFonts
    participant T as RemotionRoot
    participant G as examRegistry
    participant I as compositionIds.ts
    participant M as metadata.ts
    participant A as audioDuration.ts
    participant V as Video template
    R->>E: Nạp entry và các import tĩnh
    E->>F: loadVideoFonts()
    F-->>E: Promise của các font loader
    E->>R: registerRoot(RemotionRoot)
    R->>T: Render root để lấy danh sách composition
    T->>G: examRegistry.values()
    G-->>T: Các ExamConfig
    Note over T: validateExam, validateCompositionIds và groupExamsByPart
    T->>I: getQuizCompositionId hoặc getCompilationCompositionId
    I-->>T: ID theo format
    T-->>R: Composition với defaultProps và calculateMetadata
    R->>M: Callback của composition nhận props đã resolve
    M->>A: Đọc các đường dẫn audio
    A-->>M: Quiz nhận frame, compilation nhận giây
    opt Compilation
        Note over M: buildCompilationTimeline nhận questions, config, fps, durations
    end
    M-->>R: durationInFrames và props đã bổ sung
    R->>V: Render các frame với props cuối
    V-->>R: Hình ảnh và audio để preview hoặc xuất MP4
```

`index.ts` khởi động việc nạp font rồi gọi `registerRoot` ngay. Các import tĩnh, trong đó có registry, được đánh giá trước thân entry. Root tạo callback quiz bằng `createQuizMetadata(exam)` và đăng ký `calculateCompilationMetadata` trực tiếp. Metadata chạy khi Remotion cần resolve composition cho preview hoặc render. `HskQuizVideo` và `HskCompilation` là hai component dựng kết quả cuối.

## 8. CLI và kiểm tra

```powershell
npm.cmd run lint
npm.cmd run build
npm.cmd run test:cli
npm.cmd run validate -- --exam de3
npm.cmd run validate -- --exam de4
npm.cmd run render -- --exam de4 --type compilation --format both --dry-run
npm.cmd run render -- --exam de4 --type quiz --all-questions --format both --dry-run
npm.cmd run render -- --exam de4 --type compilation --format landscape
npm.cmd run render -- --exam de4 --type quiz --question Q01 --format portrait
npm.cmd run render -- --help
```

Mặc định exam = DEFAULT_EXAM_ID (de3), type = compilation, format = landscape. vertical là alias portrait. Quiz chọn đúng một trong --question hoặc --all-questions. --output=file.mp4 chỉ dành cho một job. --frames=0-29 giới hạn mẫu, Remotion kiểm tra phạm vi frame thực tế; --concurrency=2 đặt số renderer song song.

Dry-run kiểm tra input/data/asset rồi in JSON jobs, không probe audio/bundle/tạo MP4. Validate kiểm tra cả quiz/compilation, explanation, asset/logo/background/audio thật và các bất biến timeline; số câu/timing theo config, không hardcode 20. Báo cáo ID/duration từ config/timeline, không phải renderer metadata. Trên Windows dùng ffprobe kèm Remotion; hệ khác dùng PATH, có thể override bằng HSK_FFPROBE.

`runRender(args)` gọi `parseRenderOptions`, tra đề qua `getExam`, gọi `createRenderJobs` lấy `jobs` và `questions`, rồi đưa tập câu đã chọn vào `validateRenderAssets`. Khi render thật, `runRender` chạy lần lượt từng job bằng `spawnSync` với composition ID, output và các cờ đã chọn. Hai generator WAV là script tạo asset riêng. Các template hiện dùng các path MP3 của `sharedAudio`.

scripts/lib/project.mjs nối source TypeScript với CLI. load-source.mjs transpile các config/data/hàm thuần bằng TypeScript đã có, cache modules; không regex trích dữ liệu, không nạp React UI để render trong Node. render-jobs.mjs gọi CLI cục bộ bằng mảng tham số, không ghép shell command. Không thêm dependency.

Lệnh cũ vẫn chạy: render:hsk:one -- Q01 landscape|vertical, render:hsk:landscape, render:hsk:vertical, render:hsk:all và node scripts/validate-hsk-compilation.mjs. Hai script cũ là adapter, không giữ một bản logic riêng.

## 9. Quy trình thêm đề và render

Đề 1–8 đã đăng ký. Dùng `de7Exam.ts` hoặc `de8Exam.ts` làm ví dụ cho cấu hình một đề đủ 20 câu và dùng `data/de4.ts` để xem câu có mục giải thích ngữ pháp.

<a id="diagram-new-exam"></a>

### Sơ đồ tích hợp đề mới (New Exam Integration Flow)

**Mermaid Flowchart (`flowchart TD`).** Dùng như checklist khi nối một đề vào registry, kiểm tra asset, xem preview và render.

- **Ví dụ Đề 7.** `de7Exam.ts` ghép câu hỏi từ `src/data/de7.ts`, hai theme từ `de7Theme.ts`, intro và timing mặc định. Khi thêm cấu hình vào registry, Root tạo 40 quiz và 2 compilation. CLI dùng output mặc định `out/de7`.
- **Kiểm tra theo thứ tự.** Dùng validate để phát hiện vấn đề ở dữ liệu, asset hoặc timing. Dùng dry-run để xem ID và đường dẫn output. Mở cả hai khổ trong Studio để xem bố cục và chuyển cảnh trước khi render.

```mermaid
flowchart TD
    Start["Chọn mã đề mới deN"]
    Data["src/data/deN.ts"]
    Audio["Đối chiếu audio câu và intro1 trong public/"]
    Media["Đường dẫn introAudio trong cấu hình đề"]
    Background["Đối chiếu ảnh nền hai khổ"]
    Theme["Tạo src/themes/deNTheme.ts bằng createExamThemes"]
    Config["src/exams/deNExam.ts"]
    Registry["Import và thêm ExamConfig vào examRegistry"]
    Root["Root tự đăng ký hai khổ cho quiz và compilation"]
    Validate["validate · câu hỏi, asset, ID, FFprobe và timeline"]
    Checks["Lint, build và dry-run hai loại video"]
    Preview["Preview hai khổ trong Remotion Studio"]
    Render["Render quiz và compilation"]

    Start --> Data
    Start --> Audio
    Start --> Background
    Data --> Config
    Audio --> Media
    Media --> Config
    Background --> Theme
    Theme --> Config
    Config --> Registry
    Registry --> Root
    Registry --> Validate
    Validate --> Checks
    Checks --> Preview
    Root --> Preview
    Preview --> Render
```

Kiểm tra đường dẫn và nội dung trước khi nối một đề mới vào registry. Đề 7–8 tái sử dụng Root, metadata, timeline, UI và render script hiện có. Mỗi đề bổ sung riêng cấu hình, data, audio và theme.

### Các bước cụ thể

1. **Data**: tạo hoặc kiểm tra `src/data/deN.ts`, export `hskQuestions: readonly HskQuestion[]`; mỗi question id duy nhất trong đề, đủ bốn lựa chọn và các mảng transcript/pinyin/nghĩa/vocabulary khớp index.
2. **Media** · Xác nhận audio câu hỏi tồn tại tại đường dẫn đã khai báo. Khai báo `introAudio` trong `src/exams/deNExam.ts` với intro1 riêng và `sharedAudio.intro2` dùng chung.
3. **Background/theme**: đặt landscape và vertical trong `public/background/` với đúng tên/casing. Dùng `createExamThemes` trong `src/themes/deNTheme.ts`, truyền hai ảnh và palette riêng. Import đúng cặp theme trong cấu hình đề.
4. **Exam config** · Ghép data, `introAudio`, theme và timing trong `deNExam.ts`. Dùng mã đề duy nhất. CLI mặc định xuất vào `out/deN`.
5. **Registry** · Import exam và thêm `[deNExam.id, deNExam]` vào `src/exams/examRegistry.ts`. Root đăng ký video ngang/dọc và tạo folder theo mã đề.
6. **Kiểm tra trước render**: chạy lint, CLI tests, validate, build và dry-run cho cả compilation/quiz.
7. **Preview/render**: xem compilation và quiz ở landscape lẫn portrait trong Studio; sau khi kiểm tra nội dung/audio, render MP4.

Ví dụ với Đề 1 đã đăng ký:

```powershell
npm.cmd run lint
npm.cmd run test:cli
npm.cmd run validate -- --exam de1
npm.cmd run build
npm.cmd run render -- --exam de1 --type compilation --format both --dry-run
npm.cmd run render -- --exam de1 --type quiz --all-questions --format both --dry-run
npm.cmd run render -- --exam de1 --type compilation --format both
npm.cmd run render -- --exam de1 --type quiz --all-questions --format both
```

Thay `de1` bằng mã đề cần kiểm tra hoặc render.

Khi bổ sung câu, cập nhật data/audio tương ứng. Đề 1–3 và 5–8 đặt `expectedQuestionCount: 20`. Đề 4 lấy `hskQuestions.length`. Với đề cần đủ 20 câu, đặt 20 trong config để validator bắt được trường hợp thiếu câu.

## 10. Mở rộng Part 2 và Part 3

Root đã có bước nhóm đề theo `part`, còn template, validator và CLI hiện phục vụ Part 1. Khi có dữ liệu thật của phần mới, hãy viết một video mẫu với kiểu câu hỏi và timeline riêng trong `videos/part2/` hoặc `videos/part3/`. Sau đó cập nhật kiểu cấu hình, Root và CLI để chọn đúng template và kiểm tra ID. Dùng lại header, intro, outro hoặc theme khi phù hợp. Chờ đến khi hai phần có cùng nhu cầu cụ thể mới tách thêm module dùng chung.

## 11. Lịch sử refactor ngày 10/11/2026

Bước 1–6 đã tách types/helper, registry, themes/config, metadata/validation, folders Part 1 và scripts đa đề. Đề 3 giữ nguyên 42 IDs/timing; Đề 4 nối 2 câu, intro1/audio riêng, intro2 chung và background riêng. baseCompilationTheme giúp không sao chép font/layout giữa các đề. Không thêm hook/dependency hoặc tách component chỉ để bọc vài dòng.

Các kiểm tra trước lần đổi background: 7 nhóm test CLI; validate cả hai đề; renderer 48 compositions; 12 PNG/DOM/layout snapshots và audio PCM trước/sau Bước 6; MP4 mẫu từ CLI mới/adapter cũ. Lần background đối chiếu metadata trước/sau và still riêng dưới out/validation/de4-background/. Xem [plan.md](../src/plan.md) để biết kết quả lịch sử và lần kiểm tra ngày 30/11/2026.

Các số liệu của đợt refactor là kết quả lịch sử. Source hiện đã dùng chung `HskCountdownTimer` và `ListeningWaveform`. Part 2/3 vẫn chờ triển khai.

## 12. Bảng tra cứu module và function

Trong bảng, đường dẫn ngắn của template và component cùng thư mục được tính từ `src/videos/part1/`. Validator trả về `void` khi hợp lệ và throw khi có lỗi.

| Module / File | Function / Component | Responsibility | Input | Output | Dependencies | Used By |
| --- | --- | --- | --- | --- | --- | --- |
| `src/index.ts` | `registerRoot(RemotionRoot)` | Khởi động font và đăng ký root | React root component | Root đã đăng ký | Remotion, `loadVideoFonts` | Studio, bundle và render CLI |
| `fonts/loadVideoFonts.ts` | `loadVideoFonts` | Yêu cầu các font normal/italic và subset cần cho HSK | Không có tham số | Promise từ `waitUntilDone` của các font | `@remotion/google-fonts` | `index.ts` |
| `Root.tsx` | `RemotionRoot`, `groupExamsByPart` | Kiểm tra ID, nhóm đề rồi tạo folder và composition theo format | Registry và `VIDEO_FORMATS` | React tree với `defaultProps` và callback | Registry, validators, ID helpers, templates, metadata | Remotion |
| `data/deN.ts`, `types/hsk.types.ts` | `hskQuestions`, `HskQuestion`, `HskExplanation` | Mô tả câu hỏi, đáp án, đường dẫn audio và nội dung học | Nội dung khai báo theo đề | `readonly HskQuestion[]` | TypeScript types | Các `deNExam.ts` đã đăng ký |
| `exams/deNExam.ts`, `exam.types.ts` | `deNExam`, `ExamConfig` | Ghép data, intro, theme, part, timing và định danh đề | Data, theme, audio paths và timing mặc định | `ExamConfig` | `data/`, `themes/`, `config/`, `CompilationConfig` | Registry |
| `exams/examRegistry.ts` | `examRegistry`, `getExam` | Lưu các đề đã nối và tra chính xác theo ID | Mã đề khi tra | `ExamConfig` hoặc lỗi mã chưa đăng ký | Các module đề | Root qua `values()`, CLI qua `getExam` |
| `exams/compositionIds.ts` | `getQuizBaseId`, `getQuizCompositionId`, `getCompilationCompositionId`, `getExamCompositionIds` | Tạo ID nhất quán và liệt kê toàn bộ ID một đề | Exam, question ID cho quiz, format cho ID đầy đủ | Chuỗi ID hoặc mảng ID | `VIDEO_FORMATS`, `ExamConfig` | Root, validators, CLI jobs |
| `config/` | `VIDEO_FORMATS`, `VIDEO_FPS`, `defaultCompilationTiming`, `sharedAudio`, quiz timing | Định nghĩa kích thước, FPS, giây mặc định và đường dẫn SFX | Hằng khai báo | Giá trị cấu hình | Quiz timing dùng `VIDEO_FPS` | Root, exam configs, templates, metadata và CLI |
| `themes/` | `baseTheme`, `baseCompilationTheme`, `createExamThemes` | Tạo cặp theme theo đề từ base và màu override | Hai background path, tùy chọn `Partial<HskColors>` | Hai `HskTheme` | Base themes, `theme.types.ts` | `deNTheme.ts` |
| `styles/` | `DEFAULT_HSK_THEME`, `getHskPanelSurface` | Cấp theme beige khi thiếu theme và tạo style panel theo loại | Loại panel và theme tùy chọn | Theme mặc định hoặc `CSSProperties` | `baseTheme`, `HskTheme` | Quiz và shared UI có fallback |
| `validation/validateExam.ts` | `validateExam`, `validateQuestionIds` | Bắt question ID trùng trong phạm vi đề | Exam hoặc mảng câu và thông báo | `void` hoặc lỗi | Các type exam/question | Root, CLI, `validateCompilation` |
| `validation/validateCompositionIds.ts` | `validateCompositionIds` | Bắt mã đề/ID sai định dạng và composition ID trùng toàn registry | Mảng exam | `void` hoặc lỗi | `getExamCompositionIds` | Root, CLI |
| `validation/validateQuestion.ts` | `validateQuizQuestion`, `validateCompilationQuestion` | Kiểm tra lựa chọn và độ khớp các nhóm nội dung | `HskQuestion` | `void` hoặc lỗi | `HskQuestion` | Quiz metadata, compilation validator, CLI |
| `validation/validateCompilation.ts` | `validateCompilation` | Kiểm tra số câu, ID, timing dương và nội dung từng câu | Questions, `CompilationConfig` | `void` hoặc lỗi | Question validators | Compilation metadata, timeline, CLI |
| `media/audioDuration.ts` | `getAudioDurationInSeconds`, `getAudioDurationInFrames` | Resolve asset audio, đo giây và đổi sang frame nếu yêu cầu | Path, thêm label/FPS/fallback cho bản frame | Promise giây hoặc frame, hoặc lỗi | `staticFile`, `@remotion/media-utils` | Hai metadata callback |
| `quiz/metadata.ts` | `createQuizMetadata` | Đóng gói exam trong callback, đo audio và tính tổng frame | `ExamConfig`, sau đó Remotion truyền props | Callback trả duration và `HskQuizVideoProps` đã bổ sung | Validator quiz, audio adapter, timing và SFX | Root tạo callback, Remotion gọi callback |
| `quiz/HskQuizVideo.tsx` | `HskQuizVideo`, `PhasePanel` | Tính phase, đặt audio, dựng intro/listening/replay/reveal/study/outro | `HskQuizVideoProps`, current frame, video config | React tree theo frame | Shared UI, `HskVocabularyList`, style, timing | Quiz Composition |
| `quiz/components/HskVocabularyList.tsx` | `HskVocabularyList` | Hiện từ vựng và mẫu câu với animation theo frame | Question, theme, vertical, startFrame | Danh sách và thẻ JSX | React, `interpolate`, `useCurrentFrame` | Quiz vocabulary |
| `compilation/metadata.ts` | `calculateCompilationMetadata` | Kiểm tra props, đo các path khác nhau và gắn timeline | Remotion input chứa `HskCompilationProps` | FPS, duration và props với timeline | Validator, audio adapter, `buildCompilationTimeline` | Remotion Compilation |
| `compilation/timeline.ts` | `buildCompilationTimeline` | Tích lũy mốc Sequence, tính rate countdown | Questions, config, FPS, map path → giây | `CompilationTimeline` | `validateCompilation` | Metadata compilation và CLI validate |
| `compilation/HskCompilation.tsx` | `HskCompilation` | Bố trí nền và gắn Sequence vào các mốc timeline | Questions, config, theme, timeline | React tree với intro, rounds, divider, outro | Remotion, shared slides, compilation components | Compilation Composition |
| `compilation/components/HskCompilationQuestion.tsx` | `HskCompilationQuestion` | Dựng UI và audio của một câu theo round | Round, question, timing, config, theme, rate | JSX theo frame cục bộ | Shared UI, study/vocabulary panels | `HskCompilation` |
| `compilation/components/` | `HskReviewIntro`, `HskStudyPanel`, `HskVocabularyAndGrammarPanel` | Dựng bảng đáp án toàn đề, transcript/bản dịch và nội dung ôn tập | `theme` và `questions` cho slide chuyển phần, `question` và `vertical` theo từng panel | JSX từng phần | Theme, question types, Remotion cho slide chuyển phần | `HskCompilation`, `HskCompilationQuestion` |
| `src/components/` | `HskHeader`, `HskQuestionAndChoices`, `HskIntroSlide`, `HskOutroSlide` | Dựng nhận diện, đề bài, lựa chọn và hai slide dùng chung | Question/theme/layout, cờ reveal/meanings, title hoặc start frame theo component | JSX | Remotion, theme, helper chữ số tùy component | Hai template và compilation round |
| `src/components/` | `HskCountdownTimer`, `ListeningWaveform` | Dựng vòng đếm ngược và minh họa đang nghe | Timer nhận số giây/frame/vertical/màu, waveform nhận theme/vertical | JSX có animation theo frame | Theme, Remotion cho waveform | Quiz và `HskCompilationQuestion` |
| `utils/chineseNumbers.ts` | `convertChineseNumber` | Chuyển question ID sang số hiển thị bằng chữ Trung | Question ID | Chuỗi hiển thị | Map `chineseNumbers` | `HskQuestionAndChoices`, re-export data đề 3–4 |
| `scripts/lib/project.mjs`, `load-source.mjs` | `loadSource` | Nạp và cache các module TypeScript cần cho Node | Đường dẫn module | Module exports | TypeScript, Node fs/module | CLI validation và jobs |
| `scripts/lib/exam-validation.mjs` | `requireAsset`, `validateRenderAssets`, `validateExamProject` | Kiểm tra file dưới public, xác minh audio và bất biến timeline | Asset path hoặc exam/type/questions | Đường dẫn, danh sách assets hoặc báo cáo kiểm tra | Registry, validators, FFprobe và timeline | `validate.mjs`, `runRender`, CLI tests |
| `scripts/lib/render-jobs.mjs` | `parseRenderOptions`, `createRenderJobs`, `runRender` | Parse cờ, chọn câu/format, lập job và gọi renderer | CLI args, exam/options tại bước lập job | Options, jobs, JSON dry-run hoặc MP4 qua subprocess | `cli-options.mjs`, project helpers, asset validation, Remotion CLI | `render.mjs`, adapter và tests |
| `scripts/render-hsk.mjs`, `scripts/validate-hsk-compilation.mjs` | Lệnh tương thích | Chuyển thao tác cũ sang luồng hiện tại | CLI args cũ | Kết quả render hoặc validation | Render/validate helpers | Scripts npm cũ |
| `remotion.config.ts` | `Config.setRspack`, `setVideoImageFormat`, `setOverwriteOutput` | Cấu hình bundler, ảnh trung gian JPEG và cho phép overwrite | Cấu hình khai báo | Tùy chọn Remotion CLI | `@remotion/cli/config` | Studio/bundle/render qua CLI |

## 13. Architecture Issues & Recommendations

| Phát hiện | Tác động | Hướng xử lý |
| --- | --- | --- |
| Quiz chia quy tắc thời gian giữa metadata và template. Outro audio bắt đầu ở vocabulary và quyết định điểm kết thúc. | Khi thay audio hoặc thời lượng vocabulary, slide outro có thể ngắn đi hoặc không xuất hiện. | Khi có thay đổi timing, kiểm tra frame chuyển phase và cân nhắc đưa công thức về một hàm thuần dùng chung. |
| Quiz có fallback 900 frame cho lỗi đọc audio câu, trong khi compilation metadata báo lỗi. Dry-run dựa vào sự tồn tại của file. | Kết quả duyệt qua Studio, dry-run và validate có thể khác nhau khi audio thiếu hoặc hỏng. | Dùng validate đầy đủ khi tích hợp đề và cân nhắc chuẩn hóa thông báo lỗi giữa các entry point. |
| Đề 4 dùng độ dài mảng hiện tại làm expected count. | Xóa nhầm cả một câu vẫn có thể vượt kiểm tra số câu. | Dùng số đích cố định với đề có yêu cầu đủ 20 câu. |
| `part` chỉ dùng để nhóm folder. Root/CLI chọn template Part 1 cho toàn registry. | Gắn exam có `part: 2` sẽ đổi folder nhưng vẫn dùng format nội dung Part 1. | Bổ sung điều phối template/validator theo part cùng đề mẫu đầu tiên của Part 2/3. |
| Phần vocabulary và nhóm ngữ pháp có JSX riêng giữa quiz và compilation. | Khi đổi cách trình bày nội dung học, cần đối chiếu cả hai template. | Cân nhắc dùng chung phần hiển thị ổn định khi hai template có cùng yêu cầu, giữ animation và layout ở từng template. |

### Kết quả đối chiếu ngày 02/12/2026

- Lint, TypeScript và CLI validate đạt cho cấu hình hiện tại. CLI lập được 336 job có ID và output riêng. Tổng frame compilation Đề 7 là 31.112 và Đề 8 là 35.937 ở 30 FPS.
- Đã render và xem bốn PNG ở frame 400, gồm quiz dọc và compilation ngang Đề 7, quiz ngang và compilation dọc Đề 8. Sau khi bỏ prefix riêng của Đề 3, CLI tests kiểm tra ID mặc định và output đã cấu hình.
- Cả 10 sơ đồ qua Mermaid parser. Kiểm tra MP4 toàn thời lượng, cảnh có nội dung dài và chất lượng tiếng Trung/pinyin/Việt vẫn cần thực hiện trước khi xuất batch.

### Ưu tiên sửa theo quy tắc thiết kế

- **P1 · Tương thích đầu ra.** Coi composition ID, output và lệnh CLI là hợp đồng. Lệnh gọi Remotion trực tiếp cần dùng ID mới của Đề 3. Đưa source và asset cần thiết vào cùng thay đổi để một checkout mới chạy được.
- **P2 · Trách nhiệm rõ ràng.** Giữ giá trị theo đề ở `exams/`, type `CompilationConfig` cạnh template dùng nó, và công thức timeline trong hàm thuần. Khi sửa timing quiz, dùng một nguồn tính mốc cho metadata và template. Đặt số câu đích độc lập với mảng dữ liệu nếu đặc tả yêu cầu đủ 20 câu.
- **P3 · Tránh trừu tượng hóa sớm.** Tiếp tục dùng chung theme factory, validators và UI đã ổn định. Chỉ thêm điều phối theo Part khi có template và dữ liệu Part 2. Đo chi phí tải font trước khi chỉnh subset.
