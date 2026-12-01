# Cấu trúc và hướng dẫn videoHsk

Cập nhật **30/11/2026 (Asia/Saigon)**. VideoHSK tạo video luyện nghe HSK 5. Part 1 hiện có Đề 1, 2, 3 (20 câu mỗi đề) và Đề 4 (2 câu), tổng **132 composition**. Xem [plan.md](plan.md) để biết trạng thái và kết quả kiểm tra.

## Đọc nhanh dự án

VideoHSK dùng React và Remotion để tạo hai loại video luyện nghe HSK. **Quiz** dựng một câu. **Compilation** dựng phần nghe của cả đề, sau đó phát lại để chữa bài và ôn tập. Mỗi loại có bản ngang và dọc. Một **composition** là một video đã đăng ký với Remotion, có ID, kích thước, FPS và thời lượng.

```mermaid
flowchart LR
    D["Nội dung câu hỏi"] --> E["Cấu hình từng đề"]
    A["Đường dẫn audio và hình nền"] --> E
    T["Theme và thông số dùng chung"] --> E
    E --> R["Registry"]
    R --> S["Root đăng ký composition"]
    R --> C["CLI chọn đề và kiểm tra"]
    C --> P["Remotion render MP4"]
    S --> M["Metadata đo audio và tính thời lượng"]
    M --> V["Template quiz hoặc compilation"]
    V --> P
    V --> U["Xem trước trong Studio"]
```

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

Studio kiểm tra ID khi đăng ký composition. CLI dùng lại validator và có thêm bước kiểm tra tài nguyên trên đĩa. Nhờ vậy, lỗi như thiếu một dòng pinyin hoặc thiếu một câu trong đề có thể được phát hiện trước khi xuất MP4. Nếu bỏ các bước kiểm tra, dữ liệu hợp lệ vẫn có thể render, còn lỗi dữ liệu có thể xuất hiện muộn hoặc lọt vào video. Độ chính xác của bản dịch vẫn cần người duyệt.

### Các file video và phần có thể dùng chung

| Nơi đặt | Trách nhiệm |
| --- | --- |
| `quiz/HskQuizVideo.tsx` | Điều phối các cảnh, audio và hiệu ứng của một câu. `quiz/components/HskVocabularyList.tsx` hiện từ vựng và ngữ pháp theo hiệu ứng xuất hiện tuần tự. |
| `compilation/HskCompilation.tsx` | Ghép intro, lượt nghe, phần chữa bài và outro. `timeline.ts` tính mốc frame, còn `compilationConfig.ts` định nghĩa kiểu cấu hình. |
| `compilation/components/` | `HskCompilationQuestion` dựng một câu theo lượt nghe hoặc chữa bài. `HskListeningWaveform` hiển thị sóng âm, `HskReviewIntro` mở phần chữa bài, `HskStudyPanel` hiển thị transcript và bản dịch, `HskVocabularyAndGrammarPanel` hiển thị từ vựng và ngữ pháp. |
| `metadata.ts` và `*.types.ts` trong mỗi loại video | Metadata đọc thời lượng audio và cấp số frame trước khi render. Trong compilation, metadata còn truyền timeline sang template. Types mô tả dữ liệu template nhận. |
| `src/components/` | Cả hai loại video đã dùng chung `HskHeader`, `HskIntroSlide`, `HskOutroSlide` và `HskQuestionAndChoices`. |

Compilation có thêm lượt nghe và chữa bài nên có nhiều component riêng. Quiz vẫn chứa nhiều JSX và logic thời gian trong một file lớn. Khi sửa phần ôn tập, có thể cân nhắc tách **hàng từ vựng hoặc thẻ mẫu câu** sang `videos/part1/components/` nếu cả hai video có thể dùng cùng cấu trúc hiển thị. Mỗi video giữ bố cục, animation và mốc frame của mình. Các component dùng được cho nhiều Part có thể đặt ở `src/components/`.

### Theme và style

`themes/` định nghĩa màu, font, kích thước và ảnh nền theo đề. `styles/hskStyles.ts` dùng các giá trị đó để tạo style cụ thể, ví dụ lấy màu theme rồi áp dụng viền `2px solid` cho panel transcript của quiz. `styles/defaultHskTheme.ts` tạo theme dự phòng từ baseTheme, dùng nền nâu beige #D8BFA3 ở cả hai khổ khi không truyền theme. Có thể đặt theme dưới `styles/themes/` nếu muốn gom thư mục giao diện. Hai trách nhiệm vẫn hữu ích khi cần phân biệt sửa màu của một đề với sửa cách vẽ panel.

### Hướng cải thiện khi mở rộng

1. Khi đăng ký thêm đề, chạy validate, dry-run và render mẫu ở cả hai tỉ lệ. Dùng lệnh `render` và `validate` trong mục 8 làm tài liệu chính cho nhiều đề. README hiện còn mô tả lệnh cũ cho Đề 3.
2. Khi thay đổi timing hoặc giao diện, ưu tiên kiểm tra các mốc chuyển cảnh, clip mẫu và trường hợp nội dung dài. Có thể đưa lint, test CLI và kiểm tra nhẹ vào GitHub Actions ở gốc repo nếu cần kiểm tra mỗi lần thay đổi.
3. Khi thêm Part 2/3, giữ template và timeline theo từng Part. Đưa component lên thư mục chung khi đã có cách dùng thứ hai. Nếu dữ liệu đến từ Sheet hoặc JSON, kiểm tra cấu trúc tại bước nhập rồi chuyển về kiểu dữ liệu của dự án.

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
  types/hsk.types.ts
  utils/chineseNumbers.ts
  data/de1.ts, de2.ts, de3.ts, de4.ts
  exams/
    exam.types.ts
    examRegistry.ts
    compositionIds.ts
    de1Exam.ts, de2Exam.ts, de3Exam.ts, de4Exam.ts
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
    de3Theme.ts, de4Theme.ts
  styles/defaultHskTheme.ts, hskStyles.ts
  media/audioDuration.ts
  validation/
    validateQuestion.ts
    validateExam.ts
    validateCompilation.ts
    validateCompositionIds.ts
  components/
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
      compilation.types.ts, compilationConfig.ts, timeline.ts, metadata.ts
      components/
        HskCompilationQuestion.tsx
        HskListeningWaveform.tsx
        HskReviewIntro.tsx
        HskStudyPanel.tsx
        HskVocabularyAndGrammarPanel.tsx
  promtTask/task.md, task2.md, task3.md
  plan.md, cautruc.md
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
    de4/intro1.MP3, 1.01.MP3, 1.02.MP3
  audio/sfx/
    countdownTimer.MP3, correctSound.MP3, outro.MP3
    tick-tock.wav, outro-follow-chime.wav
  background/
    bg1-landcape.jpg, bg1-vertical.jpg
    bg2-landcape.jpg, bg2-vertical.jpg
    bg3-landcape.jpg, bg3-vertical.jpg
    bg4-landcape.jpg, bg4-vertical.jpg
  logo/logo-circle.png
  elements/
```

Ở gốc dự án có package.json/lockfile, remotion.config.ts, tsconfig.json và eslint.config.mjs. build/ và out/ là output bị ignore. Giữ đúng chữ hoa .MP3 và tên `landcape` của các file thật.

## 3. Data flow và Separation of Concerns

Tên file giúp tìm đúng trách nhiệm. Dùng `*.types.ts` cho kiểu dữ liệu, `*Config.ts` cho cấu hình cần tên rõ, `*.constants.ts` cho nhóm hằng số, `*Registry.ts` cho registry, `create*.ts` cho factory và `PascalCase.tsx` cho component React. Nếu sau này cần custom hook, dùng tên `use*.ts`. Các tên rõ trong ngữ cảnh như `metadata.ts`, `timeline.ts` và `videoFormats.ts` vẫn dễ tra cứu.

```text
Root → registry → ExamConfig → data + media + theme + config
  → Composition + metadata → audio durations → timeline → template
CLI → cùng registry/validator/timeline → render jobs → Remotion CLI
```

- **data**: nội dung câu hỏi, không chứa giao diện hoặc công thức thời gian.
- **media** · `exams/deNExam.ts` khai báo một object `introAudio` cho cả quiz và compilation. `media/audioDuration.ts` đọc thời lượng audio.
- **config** · Thông số thời gian, audio và định dạng. `compilationConfig.ts` định nghĩa kiểu, còn `exams/deNExam.ts` ghép giá trị theo đề.
- **metadata**: callback Remotion đọc audio, tính duration và bổ sung props trước preview/render. Quiz và compilation tách riêng vì luồng/timing khác nhau; cùng dùng adapter đo audio.
- **timeline**: hàm thuần nhận câu hỏi/config/durations/FPS, trả mốc phase; không import renderer hoặc dữ liệu Đề 3.
- **template**: JSX hiển thị và Sequence/audio theo props; component riêng ở cạnh template, UI thực sự dùng chung ở components/.
- **Root**: map registry và định dạng, tạo ID, truyền props và callback metadata. Không chứa nội dung đề hoặc công thức timeline.

Đặt quiz và compilation cùng cấp dưới videos/part1 vì chúng là hai sản phẩm của Part 1. Không để file video chung cấp với data/config ở gốc src. Chưa có Part 2/3 hoặc registry riêng theo part.

## 4. Types và dữ liệu

`types/hsk.types.ts` định nghĩa HskLevel/HskExplanation/HskQuestion. Mỗi câu có id, test, level, audio, prompt; 4 choices/choicePinyin/choiceMeaning; answer là nội dung lựa chọn đúng; transcript/pinyin/vietnameseMeaning; vocabs/vocabsPinyin/vocabsMeaning; explanation gồm structure/example/examplePinyin/exampleMeaning.

Các mảng tương ứng phải khớp độ dài/index, ID duy nhất trong đề. Cùng Q01 có thể tồn tại ở nhiều đề vì ID composition chứa examId cho đề mới. data/de3 và de4 giữ compatibility exports helper/type; code mới import types/helper trực tiếp từ module riêng.

`ExamConfig` ghép id, part, questions, introAudio, themes.quiz/compilation và compilation config. compositionPrefixes/outputDirectory là tùy chọn để giữ tương thích tên cũ. `getExam` báo lỗi với mã không có, không tự fallback sang Đề 3.

## 5. Themes và audio dùng chung

- baseTheme: màu/font/layout mặc định của quiz, dùng Noto Serif SC cho Trung và Lora cho Việt/pinyin; không giữ background đề cụ thể.
- baseCompilationTheme: kế thừa baseTheme, override panel/layout phù hợp transcript song ngữ; không giữ background hoặc import đề cụ thể.
- createExamThemes: tạo quiz/compilation theme từ base tương ứng, background riêng và các màu override tùy chọn.
- de3Theme/de4Theme: khai báo background và màu riêng qua createExamThemes; thêm đề mới không sửa theme của đề cũ.
- Đề 4 dùng bg4-landcape.jpg cho landscape, bg4-vertical.jpg cho portrait. Theme riêng cập nhật 2026-11-11: hồng mận trầm #92003A, kem ngà, hồng phấn và viền vàng champagne, phối theo hoa anh đào trên nền. Giữ font/layout mặc định, xanh lá cho đáp án đúng và đỏ cho câu hỏi transcript. Override nằm trong de4Theme.ts, dùng chung cho quiz/compilation.
- styles/defaultHskTheme.ts cung cấp DEFAULT_HSK_THEME cho component không nhận theme riêng; Root luôn truyền theme của exam cho template và component theo đề.
- intro1/audio câu riêng theo đề; intro2 chung ngoài thư mục de3/de4; correct/countdown/outro chung trong audio/sfx.

index.ts nạp Noto Serif SC và Lora qua @remotion/google-fonts trước khi render. Cần mạng để tải font; fallback serif vẫn được khai báo trong theme. Intro/outro quiz còn style background legacy cần xử lý riêng nếu được yêu cầu.

### Khi thiếu ảnh nền hoặc theme

| Trường hợp | Video hiển thị |
| --- | --- |
| Component hỗ trợ fallback và bên gọi bỏ prop `theme` | Component dùng `DEFAULT_HSK_THEME`, được tạo từ `baseTheme` với `page` và `introPage` màu beige `#D8BFA3`. |
| Quiz đã nhận theme đề nhưng đường dẫn ảnh của khổ đang xem là `""` | Quiz bỏ ảnh và dùng `theme.colors.page`. Lớp phủ của quiz vẫn xuất hiện theo phase. |
| Compilation đã nhận theme đề nhưng thiếu ảnh cho khổ đang xem | Canvas dùng `theme.colors.introPage`. Các cảnh vẫn có thể phủ thêm màu theo theme. |
| Intro hoặc outro thiếu ảnh | Intro lấy `theme.colors.introPage`. Outro lấy `DEFAULT_HSK_THEME.colors.page` cho khổ thiếu ảnh. |

`createExamThemes()` hiện yêu cầu object `backgrounds` có hai đường dẫn. Có thể thử một khổ bằng cách đặt đường dẫn tương ứng thành `""`. CLI bỏ qua chuỗi rỗng và vẫn kiểm tra file khi có đường dẫn. Đề 3 và Đề 4 hiện đều trỏ đến ảnh nền riêng trên đĩa.

## 6. Metadata, timeline và frame

Compilation defaultProps đặt timeline = null. Metadata đo từng path audio duy nhất rồi gọi buildCompilationTimeline và truyền timeline đã tính vào template. Template báo lỗi nếu thiếu timeline hợp lệ.

Với F(s) = ceil(s × FPS):

```text
intro = F(intro1) + F(intro2)
listening_i = F(audio_i) + F(countdownSeconds)
divider = F(reviewIntroSeconds)
review_i = max(F(answerSeconds)+F(transcriptSeconds)+F(translationSeconds), F(audio_i))
study_i = F(vocabularySeconds)
outro = max(F(outroMinimumSeconds), F(outroAudio))
total = intro + sum(listening_i) + divider + sum(review_i + study_i) + outro
```

Các field answer/transcript/translation cộng thành thời gian tối thiểu của một màn review chung, không phải ba màn riêng. Countdown playbackRate = max(1, durationCountdownAudio/countdownSeconds) để track dài không lấn phase. Mặc định countdown 5s, divider 2s, review tối thiểu 19s, study 10s, outro tối thiểu 6s hoặc dài bằng audio.

Sequence con nhận frame cục bộ từ 0; chỉ dùng from tuyệt đối để đặt Sequence ở cấp tương ứng, không trừ mốc tuyệt đối hai lần. Quiz giữ phase logic legacy bên trong component, metadata riêng tính tổng tương ứng; không ép dùng timeline compilation.

## 7. Composition IDs, Studio và output

| Đề  | Compilation                           | Quiz                                | Output mặc định |
| --- | ------------------------------------- | ----------------------------------- | --------------- |
| de1 | HskCompilation-de1-Landscape/Portrait | HSS-de1-Q01-Landscape/Vertical … Q20 | out/de1/        |
| de2 | HskCompilation-de2-Landscape/Portrait | HSS-de2-Q01-Landscape/Vertical … Q20 | out/de2/        |
| de3 | HskCompilation-Landscape/Portrait     | HSK-Q01-Landscape/Vertical … Q20    | out/            |
| de4 | HskCompilation-de4-Landscape/Portrait | HSS-de4-Q01-Landscape/Vertical, Q02 | out/de4/        |

Quiz output chia landscape/vertical, tên file theo quiz base ID. Ví dụ out/vertical/HSK-Q01.mp4 và out/de4/vertical/HSS-de4-Q01.mp4. Compilation dùng ID đầy đủ làm tên file.

Root và CLI dùng cùng `compositionIds.ts` và `VIDEO_FORMATS`. Trong Studio, mở `HSK-TinhGiangTinhLuyen/Part1`, rồi chọn `HSK-Compilation/<examId>` hoặc `HSK-Listening-Quiz/<examId>`. Ví dụ, tìm `HskCompilation-de4-Landscape` trong folder `de4`.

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

scripts/lib/project.mjs nối source TypeScript với CLI. load-source.mjs transpile các config/data/hàm thuần bằng TypeScript đã có, cache modules; không regex trích dữ liệu, không nạp React UI để render trong Node. render-jobs.mjs gọi CLI cục bộ bằng mảng tham số, không ghép shell command. Không thêm dependency.

Lệnh cũ vẫn chạy: render:hsk:one -- Q01 landscape|vertical, render:hsk:landscape, render:hsk:vertical, render:hsk:all và node scripts/validate-hsk-compilation.mjs. Hai script cũ là adapter, không giữ một bản logic riêng.

## 9. Quy trình thêm đề và render

Đề 1 và Đề 2 đã đăng ký. Dùng `de1Exam.ts` làm ví dụ cho một đề đủ 20 câu hoặc `de4Exam.ts` cho đề đang bổ sung nội dung.

### Flow thêm đề

<!-- mermaid-checked: no \n, no em-dash/en-dash, no {} in labels, subgraphs are id["label"], arrows are -->|"label"|, all subgraphs closed by end, ids unique -->
```mermaid
flowchart TD
    Start["Prepare exam deN"]
    Data["src/data/deN.ts"]
    Audio["public audio for deN"]
    Media["Đường dẫn introAudio trong cấu hình đề"]
    Background["public/background images for both formats"]
    Theme["src/themes/deNTheme.ts with createExamThemes"]
    Config["src/exams/deNExam.ts"]
    Registry["Add deN to examRegistry"]
    Root["Root creates compositions and Studio folders"]
    Validate["Validate data and asset paths"]
    Checks["Lint build and render dry-run"]
    Preview["Preview both formats in Remotion Studio"]
    Render["Render quiz and compilation"]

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
    Root --> Validate
    Validate --> Checks
    Checks --> Preview
    Preview --> Render
```

### Các bước cụ thể

1. **Data**: tạo hoặc kiểm tra `src/data/deN.ts`, export `hskQuestions: readonly HskQuestion[]`; mỗi question id duy nhất trong đề, đủ bốn lựa chọn và các mảng transcript/pinyin/nghĩa/vocabulary khớp index.
2. **Media** · Xác nhận audio câu hỏi tồn tại tại đường dẫn đã khai báo. Khai báo `introAudio` trong `src/exams/deNExam.ts` với intro1 riêng và `sharedAudio.intro2` dùng chung.
3. **Background/theme**: đặt landscape và vertical trong `public/background/` với đúng tên/casing. Dùng `createExamThemes` trong `src/themes/deNTheme.ts`, truyền hai ảnh và color overrides riêng để theme đề khác không bị đổi.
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

Khi bổ sung câu cho đề đã đăng ký, cập nhật data/audio tương ứng; config dùng `questions.length` để tính số câu thực tế. Nếu đề phải đủ 20 câu, đặt `expectedQuestionCount = 20` sau khi dữ liệu hoàn tất.

## 10. Mở rộng Part 2 và Part 3

Root đã có bước nhóm đề theo `part`, còn template, validator và CLI hiện phục vụ Part 1. Khi có dữ liệu thật của phần mới, hãy viết một video mẫu với kiểu câu hỏi và timeline riêng trong `videos/part2/` hoặc `videos/part3/`. Sau đó cập nhật kiểu cấu hình, Root và CLI để chọn đúng template và kiểm tra ID. Dùng lại header, intro, outro hoặc theme khi phù hợp. Chờ đến khi hai phần có cùng nhu cầu cụ thể mới tách thêm module dùng chung.

## 11. Lịch sử refactor ngày 10/11/2026

Bước 1–6 đã tách types/helper, registry, themes/config, metadata/validation, folders Part 1 và scripts đa đề. Đề 3 giữ nguyên 42 IDs/timing; Đề 4 nối 2 câu, intro1/audio riêng, intro2 chung và background riêng. baseCompilationTheme giúp không sao chép font/layout giữa các đề. Không thêm hook/dependency hoặc tách component chỉ để bọc vài dòng.

Các kiểm tra trước lần đổi background: 7 nhóm test CLI; validate cả hai đề; renderer 48 compositions; 12 PNG/DOM/layout snapshots và audio PCM trước/sau Bước 6; MP4 mẫu từ CLI mới/adapter cũ. Lần background đối chiếu metadata trước/sau và still riêng dưới out/validation/de4-background/. Xem [plan.md](plan.md) để biết kết quả lịch sử và lần kiểm tra ngày 30/11/2026.

Chưa render full-length/batch toàn bộ; chưa kiểm duyệt chuyên môn ngôn ngữ toàn bộ dữ liệu. Bước 7 shared UI/hooks và Part 2/3 chưa triển khai. Không dùng các sample kỹ thuật làm bằng chứng nội dung HSK hoàn toàn chính xác.
