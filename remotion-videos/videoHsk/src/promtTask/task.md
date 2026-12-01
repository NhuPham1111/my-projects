# Prompt xây dựng dự án videoHsk từ khởi tạo đến hoàn thiện

> Có thể dùng toàn bộ nội dung bên dưới làm yêu cầu cho một coding agent. Mục tiêu là tái tạo sản phẩm đã chốt, không phải diễn lại các phương án trung gian. Nếu repository đã có mã nguồn, đọc và tái sử dụng trước khi sửa; nếu chưa có, khởi tạo dự án phù hợp.

Cập nhật theo sản phẩm ngày **2026-11-10**: Part 1 đa đề, Đề 3 có 20 câu và Đề 4 hiện có 2 câu; 48 compositions. Bước refactor 1–6 đã hoàn thành, Đề 4 có intro1/audio/background riêng và intro2 chung. Đây là prompt tái tạo từ đầu; với repository hiện có không chạy lại các bước đã hoàn thành hoặc ghi đè dữ liệu người dùng. Chưa triển khai Part 2/3 và chưa có một đợt Bước 7 shared UI/hooks riêng.

## 1. Vai trò, mục tiêu và cách làm việc

Bạn là Senior React/TypeScript/Remotion Developer. Hãy xây dựng và kiểm tra một dự án tên **videoHsk** để tạo video luyện nghe HSK Trung–Việt từ dữ liệu thật. Code phải đơn giản, rõ ràng, phù hợp để Junior Developer đọc và bảo trì.

Thực hiện trọn quy trình: khảo sát đầu vào → khởi tạo hoặc tái sử dụng dự án → thiết kế dữ liệu/theme/timeline → triển khai → preview → kiểm thử/render mẫu → tài liệu → báo cáo bàn giao.

Trước khi sửa, trình bày ngắn kiến trúc và cách tính timeline. Khi dữ liệu/tài nguyên đã đủ và yêu cầu đã rõ, chủ động làm đến kết quả hoàn chỉnh; không bắt buộc dừng sau bước lập kế hoạch. Chỉ hỏi khi thiếu thông tin bắt buộc không thể suy ra từ repository hoặc đầu vào. Không tự thay nội dung HSK để giải quyết vấn đề giao diện.

## 2. Đầu vào cần kiểm tra và chuẩn bị

Đầu vào do tôi cung cấp hoặc đã có trong repository:

1. Nội dung bộ **Đề 3**, gồm 20 câu đúng thứ tự: số câu, bốn lựa chọn, pinyin/nghĩa từng lựa chọn, đáp án đúng, transcript Trung, pinyin, dịch Việt, từ vựng và cấu trúc/mẫu câu.
   Hỗ trợ đồng thời **Đề 4 hiện có 2 câu** cùng schema. Số câu theo config/dữ liệu thật; không tạo đủ 20 câu bằng cách sao chép hoặc bịa nội dung.
2. Hai track intro, 20 audio câu hỏi, countdown, outro; audio phát được và đúng với câu tương ứng.
3. Logo kênh, ảnh nền landscape/portrait, tên thương hiệu và nội dung intro/outro.
4. Ảnh tham chiếu nếu có; sử dụng để thống nhất màu sắc, tỷ lệ, typography và bố cục.

Với tài nguyên Đề 3 của dự án hiện tại, đường dẫn thật là:

```text
public/audio/hsk/tinhgiangtinhluyenhsk5/de3/intro1.MP3
public/audio/hsk/tinhgiangtinhluyenhsk5/intro2.MP3
public/audio/hsk/tinhgiangtinhluyenhsk5/de3/1.01.MP3 … 1.20.MP3
public/audio/hsk/tinhgiangtinhluyenhsk5/de4/intro1.MP3
public/audio/hsk/tinhgiangtinhluyenhsk5/de4/1.01.MP3 … 1.02.MP3
public/audio/sfx/countdownTimer.MP3
public/audio/sfx/correctSound.MP3
public/audio/sfx/outro.MP3
public/background/bg3-landcape.jpg
public/background/bg3-vertical.jpg
public/background/bg4-landcape.jpg
public/background/bg4-vertical.jpg
public/logo/logo-circle.png
```

Phải kiểm tra file thật, kể cả chữ hoa/thường và extension; `bg3-landcape.jpg` là tên hiện có, không tự đoán thành landscape. Nếu khởi tạo ở môi trường khác, lấy đường dẫn theo asset thực tế và cấu hình, không tạo file giả để lấp chỗ thiếu.

Intro1/audio câu thuộc từng đề; intro2/correct/countdown/outro dùng chung. Không để Đề 4 trỏ nhầm data/audio/bg3. Theme Đề 4 dùng bg4 theo tỷ lệ, có thể kế thừa bảng màu/font/layout mặc định; chỉ đổi màu khi có yêu cầu.

Nếu thiếu câu, audio, transcript, pinyin, nghĩa hoặc hình bắt buộc: liệt kê chính xác mục/đường dẫn thiếu, tiếp tục phần độc lập và báo phần chưa thể xác minh. Không bịa dữ liệu HSK, không âm thầm thay audio bằng im lặng, không coi thời lượng fallback là thời lượng thật.

## 3. Khởi tạo và công nghệ

- React + TypeScript strict + Remotion; quản lý bằng npm và có lockfile.
- Kiểm tra Node/npm, package.json, lockfile, config và các hướng dẫn repository trước khi cài đặt.
- Nếu project đã tồn tại, giữ package manager/phiên bản đang dùng; không scaffold đè hoặc tự nâng cấp dependency.
- Với phiên bản cần tái tạo hiện tại: React 19.2.3, TypeScript 5.9.3, Remotion và các package @remotion cùng phiên bản 4.0.540; Node đáp ứng engines trong package.json.
- Dùng API đo audio của @remotion/media-utils; Audio của @remotion/media cho compilation; asset nội bộ dùng staticFile.
- Cung cấp scripts dev, lint, build, render một câu và render batch. Lint bao gồm ESLint và kiểm tra TypeScript.
- Không cần CSS framework; ưu tiên style objects, theme tokens và component nhỏ.
- Hoạt ảnh dựa vào frame và useVideoConfig; không CSS animation theo đồng hồ thực, không Math.random gây khác biệt giữa các lần render.
- Giữ dependency Remotion đồng bộ phiên bản; không thêm thư viện nếu chức năng sẵn có đáp ứng.
- build/ và out/ là output sinh ra, không đưa vào version control.

## 4. Hai loại video cần hỗ trợ

| Loại           | Composition ID           | Kích thước  | FPS |
| -------------- | ------------------------ | ----------- | --- |
| Tổng hợp ngang | HskCompilation-Landscape | 1920 × 1080 | 30  |
| Tổng hợp dọc   | HskCompilation-Portrait  | 1080 × 1920 | 30  |
| Từng câu ngang | HSK-Qxx-Landscape        | 1920 × 1080 | 30  |
| Từng câu dọc   | HSK-Qxx-Vertical         | 1080 × 1920 | 30  |

Với 20 câu, đăng ký 42 compositions, không copy/paste 20 component. Giữ đúng sự khác nhau giữa Portrait và Vertical trong IDs để render scripts tương thích.

Bảng trên là ID legacy Đề 3. Đề mới mặc định có examId: HskCompilation-de4-Landscape/Portrait và HSS-de4-Q01-Landscape/Vertical. Root duyệt registry để đăng ký mọi đề; Đề 4 với 2 câu có 6 compositions, tổng hiện tại 48. ID chung do một module tạo và kiểm tra trùng; không sửa Root mỗi lần thêm đề.

Ưu tiên sản phẩm tổng hợp dưới đây. Nếu đã có video đơn lẻ, bảo toàn hành vi và ID. Nếu tạo mới cả hai, video đơn lẻ dùng chung dữ liệu/UI theo phần 10.

## 5. Timeline tổng hợp bắt buộc

Sơ đồ 20 câu dưới đây minh họa Đề 3. Thuật toán dùng N câu theo exam config, không hardcode 20; Đề 4 hiện kết thúc lượt nghe ở Q02 rồi chuyển divider/review/study hai câu tương ứng.

```text
INTRO (một lần)
  Intro slide + intro1 → intro2

LƯỢT NGHE: ĐỦ 20 CÂU TRƯỚC KHI CÔNG BỐ ĐÁP ÁN
  Câu 1: số câu + A/B/C/D + audio Trung → countdown 5s
  Câu 2: số câu + A/B/C/D + audio Trung → countdown 5s
  …
  Câu 20: số câu + A/B/C/D + audio Trung → countdown 5s

SLIDE CHUYỂN
  ĐÁP ÁN + TRANSCRIPT: 2s = 60 frame

LƯỢT ÔN TẬP THEO TỪNG CÂU
  Câu 1: đáp án + transcript/pinyin/dịch Việt + phát lại audio
  Ngay sau đó: từ vựng và mẫu câu của câu 1 cùng một màn
  Câu 2: đáp án + transcript/pinyin/dịch Việt + phát lại audio
  Ngay sau đó: từ vựng và mẫu câu của câu 2 cùng một màn
  …
  Câu 20: đáp án + transcript/pinyin/dịch Việt + phát lại audio
  Ngay sau đó: từ vựng và mẫu câu của câu 20 cùng một màn

OUTRO (một lần)
  Outro slide + toàn bộ outro audio
```

Không đưa review hoặc từ vựng xen giữa các câu trong lượt nghe. Không đợi công bố xong mọi đáp án rồi mới gom từ vựng về cuối. Không lặp intro/outro ở mỗi câu.

### 5.1. Intro và lượt nghe

- Intro thể hiện thương hiệu, HSK level, bộ đề và tiêu đề video tổng hợp. Intro slide được giữ xuyên cả intro1 và intro2; hai track nối tiếp, không chồng nhau.
- Từng câu hiện số theo dữ liệu, ví dụ Câu 1.1, Câu 1.16; không dùng nhãn suy ra sai từ index.
- Hiển thị đủ A/B/C/D, chưa tô đáp án đúng và chưa hiện transcript/dịch nghĩa.
- Audio tương ứng phát một lần, đúng tốc độ; thời lượng nghe lấy từ file thật, làm tròn lên theo frame.
- Khi audio chạy, hiển thị waveform chuyển động thay cho dòng “Nghe câu hỏi”. Có thể dùng hoạt ảnh thanh sóng xác định theo frame; không cần phân tích biên độ và không mô tả nó là biên độ thật.
- Audio kết thúc mới bắt đầu countdown đúng 150 frame, hiển thị 5 → 4 → 3 → 2 → 1 và hoạt ảnh nhẹ. Waveform ẩn khi countdown.
- Phát countdown SFX trong khoảng countdown, không đè lên audio câu hỏi. Track ngắn hơn 5s kết thúc tự nhiên; track dài hơn được điều chỉnh playbackRate riêng để phát hết trong phase. Không tăng tốc audio câu hỏi.
- Hết countdown chuyển thẳng sang câu tiếp theo. Sau câu cuối của đề mới hiện slide chuyển (Đề 3 là câu 20).

### 5.2. Slide chuyển

Một slide nền cùng hệ thiết kế, chữ chính xác **ĐÁP ÁN + TRANSCRIPT**, thời lượng mặc định 2 giây/60 frame. Slide này chỉ xuất hiện một lần, không lặp trước mỗi đáp án. Không tự thêm audio chưa được cung cấp vào slide.

### 5.3. Màn đáp án + transcript của từng câu

Trong cùng một màn hình phải có:

1. Header thương hiệu và số câu lấy từ prompt.
2. Đủ bốn lựa chọn; đáp án đúng tô xanh lá toàn ô, chữ có tương phản rõ.
3. Trong **từng ô lựa chọn**, cột trái là chữ Trung và pinyin bên dưới; cột phải là nghĩa Việt tương ứng. Dùng cùng index trong choices/choicePinyin/choiceMeaning.
4. Một panel chứa transcript Trung, pinyin đúng từng dòng và dịch Việt.
5. Phát lại đúng audio Trung của câu đó một lần từ đầu màn, tốc độ gốc. Không countdown trong review, không tự loop audio.

Bố cục:

| Nội dung               | Landscape                             | Portrait                                |
| ---------------------- | ------------------------------------- | --------------------------------------- |
| Bốn lựa chọn           | Grid 2 cột × 2 hàng                   | 4 hàng                                  |
| Bên trong mỗi lựa chọn | Trung + pinyin trái, nghĩa Việt phải  | Trung + pinyin trái, nghĩa Việt phải    |
| Panel transcript/dịch  | Hai cột: Trung/pinyin trái, Việt phải | Một khung: Trung/pinyin trên, Việt dưới |

Transcript không chỉ hiện chữ Trung: luôn có pinyin và bản dịch cùng màn. Giữ thứ tự dòng; nhấn đỏ dòng hỏi Trung và dòng Việt tương ứng dựa trên nhãn speaker/dữ liệu, không dựa vào một index hardcode cho mọi câu.

Thời lượng mặc định của màn này là **max(19 giây, thời lượng audio câu)**. 19 giây là tổng cấu hình 3 + 8 + 8 để tính một màn gộp, không được tách thành ba màn hoặc chỉ hiện đáp án 3 giây. Nếu audio ngắn, kết thúc tự nhiên và giữ màn cho người học đọc; nếu dài, kéo dài màn để không cắt lời hoặc chồng sang câu sau.

### 5.4. Màn từ vựng và cấu trúc/mẫu câu

Xuất hiện **ngay sau review của cùng câu**, trước review câu tiếp theo. Số câu phải còn nhìn thấy.

- Toàn bộ từ vựng và mẫu câu nằm cùng một panel/màn hình, không phân thành nhiều trang và không lần lượt ẩn phần này để thay phần kia.
- Mỗi từ: chữ Trung + pinyin bên trái, nghĩa Việt bên phải.
- Mỗi cấu trúc: nội dung cấu trúc, ví dụ Trung, pinyin của ví dụ, nghĩa Việt. Hiển thị mọi phần tử explanation đã có, không chỉ lấy phần tử đầu.
- Landscape: từ vựng bên trái, cấu trúc/mẫu câu bên phải. Portrait: từ vựng trên, cấu trúc/mẫu câu dưới.
- Nếu không có explanation, bỏ section đó và tận dụng chiều rộng; không tạo cấu trúc giả.
- Mặc định 10 giây cho toàn màn, cấu hình tập trung, không nhân theo số trang vì không có pagination.
- Không phát lại question audio trên màn này. Audio review phải hoàn tất trước khi chuyển study.

### 5.5. Outro

Một end card cảm ơn và mời theo dõi, logo/hoạt ảnh nhẹ theo frame. Audio outro bắt đầu cùng slide. Thời lượng max(6 giây, audio outro thật); không cắt tiếng hoặc hình trước khi kết thúc.

## 6. Cấu hình và công thức tính frame

Tạo CompilationConfig với title, expectedQuestionCount, countdownSeconds=5, reviewIntroSeconds=2, answerSeconds=3, transcriptSeconds=8, translationSeconds=8, vocabularySeconds=10, outroMinimumSeconds=6 và các audio paths.

Tạo một hàm thuần dựng timeline và dùng nó từ calculateMetadata; không để metadata và UI tự tính hai bộ mốc khác nhau.

```text
F(s) = ceil(s × fps)
A_i = F(duration audio câu i)
intro = F(intro1) + F(intro2)
listen_i = A_i + F(countdownSeconds)
divider = F(reviewIntroSeconds)
review_i = max(F(answerSeconds) + F(transcriptSeconds) + F(translationSeconds), A_i)
study_i = F(vocabularySeconds)
outro = max(F(outroMinimumSeconds), F(outroAudio))
total = intro + Σ(listen_i) + divider + Σ(review_i + study_i) + outro
```

Tạo typed timeline cho từng câu với from/duration của listening, review và study. Tính toàn bộ lượt nghe trước; sau divider mới tính lần lượt review_i → study_i. Cung cấp thêm mốc intro/divider/outro và countdownPlaybackRate nếu cần.

Sequence dùng frame cục bộ; không trừ mốc tuyệt đối hai lần. Duration Composition do metadata trả về, không đoán/hardcode theo tổng hiện tại. Không khoảng đen, không audio overlap ngoài ý muốn; hoàn thành study câu cuối rồi mới outro.

## 7. Dữ liệu và validation

Dùng schema tương thích:

```ts
type HskExplanation = {
  readonly structure: string;
  readonly example: string;
  readonly examplePinyin: string;
  readonly exampleMeaning: string;
};

type HskQuestion = {
  readonly id: string;
  readonly test: number;
  readonly level: 4 | 5;
  readonly audio: string;
  readonly prompt: string;
  readonly choices: readonly [string, string, string, string];
  readonly choicePinyin: readonly [string, string, string, string];
  readonly choiceMeaning: readonly [string, string, string, string];
  readonly answer: string;
  readonly transcript: string[];
  readonly pinyin: string[];
  readonly vietnameseMeaning: string[];
  readonly vocabs: readonly string[];
  readonly vocabsPinyin: readonly string[];
  readonly vocabsMeaning: readonly string[];
  readonly explanation?: readonly HskExplanation[];
};
```

Dữ liệu nằm trong data/de3.ts, không copy nội dung câu hỏi vào Root/component. Tối thiểu phải kiểm tra:

- Đủ expectedQuestionCount, ID không trùng, giữ đúng thứ tự dữ liệu.
- Với Đề 3 hiện tại: Q01–Q20, prompt 1.1–1.20.
- Bốn lựa chọn, pinyin/nghĩa khớp; answer phải thuộc choices.
- Transcript/pinyin/dịch Việt cùng số dòng, không thiếu chuỗi bắt buộc.
- Vocabs/pinyin/nghĩa cùng số từ, ít nhất một từ.
- Explanation tùy chọn nhưng nếu có phải đủ các trường nội dung cần render.
- Duration cấu hình và audio đo được là số hữu hạn, dương.
- Audio path không đọc được phải báo lỗi kèm đường dẫn; không che lỗi bằng dữ liệu giả.

## 8. Hệ thiết kế và khả năng đọc

- Hệ màu kem, nâu và xanh olive/green theo asset/tham chiếu; panel song ngữ đủ đục để nền không gây nhiễu.
- Màu đúng/sai, border, countdown, panel, fonts và responsive layout quản lý qua typed theme objects. Không hardcode màu theo từng câu.
- Chữ Trung dùng Noto Serif SC, Việt/pinyin dùng Lora; cả hai được nạp tại entry bằng @remotion/google-fonts và có fallback serif. Kiểm tra dấu tiếng Việt và thanh điệu pinyin trong render.
- Weight tham chiếu: body Trung 500, Việt/pinyin 400, tiêu đề 700. Không làm mọi nội dung cùng quá đậm.
- Size transcript tham chiếu 34px, pinyin 24px ngang/25px dọc, Việt 30px ở kích thước video gốc; lựa chọn và study dùng size gọn tương thích.
- Giãn dòng/đoạn rõ ràng, căn trái, có đường chia hai ngôn ngữ. Đáp án xanh vẫn đọc được cả pinyin và nghĩa.
- Portrait giữ safe area rộng cho giao diện mạng xã hội; không tràn nội dung ra khỏi khung.
- Với transcript dài, có thể dùng compact typography theo độ dài (ví dụ >600 ký tự gộp, scale 0.9), nhưng phải render kiểm tra. Không cắt nội dung, không bỏ pinyin/nghĩa để vừa màn.
- Đặc biệt kiểm tra Q09 (hội thoại dài), Q18 (lựa chọn dài), Q19 (dịch dài), Q01 (nhiều mẫu câu), Q16/Q17 (study).

## 9. Kiến trúc dễ mở rộng

Tách các trách nhiệm sau; có thể dùng đúng cấu trúc này hoặc tương đương rõ ràng:

```text
src/
  index.ts
  Root.tsx
  types/hsk.ts
  utils/chineseNumbers.ts
  data/de3.ts, de4.ts
  exams/
    types.ts, registry.ts, compositionIds.ts
    de3.ts, de3Media.ts
    de4.ts, de4Media.ts
  config/sharedAudio.ts, defaultTiming.ts, quizTiming.ts, videoFormats.ts
  media/audioDuration.ts
  validation/validateQuestion.ts, validateExam.ts, validateCompilation.ts, validateCompositionIds.ts
  videos/part1/
    quiz/
      HskQuizVideo.tsx
      types.ts, metadata.ts
      components/HskVocabularyList.tsx
    compilation/
      HskCompilation.tsx
      types.ts, config.ts, metadata.ts, timeline.ts
      components/
        HskCompilationQuestion.tsx
        HskListeningWaveform.tsx
        HskReviewIntro.tsx
        HskStudyPanel.tsx
        HskVocabularyAndGrammarPanel.tsx
  components/
    HskIntroSlide.tsx
    HskHeader.tsx
    HskQuestionAndChoices.tsx
    HskOutroSlide.tsx
  styles/hskTheme.ts
  styles/hskStyles.ts
  themes/baseTheme.ts
  themes/baseCompilationTheme.ts
  themes/types.ts
  themes/de3Theme.ts
  themes/de4Theme.ts
  plan.md
  cautruc.md
  promtTask/task.md, task2.md
scripts/
  render.mjs, validate.mjs
  render-hsk.mjs
  validate-hsk-compilation.mjs
  lib/load-source.mjs, project.mjs, cli-options.mjs, exam-validation.mjs, render-jobs.mjs
  tests/cli.test.mjs
```

API mục tiêu: HskCompilation nhận questions, theme, config và timeline đã tính qua metadata. Theme hỗ trợ màu/font/background/layout riêng cho de3/de4/de5. Thêm bộ đề không cần sửa thuật toán timeline.

HskQuizVideo nhận question/theme/introAudio và durations đã tính. ExamConfig ghép data/media/themes/config, registry quản lý đề. Dùng baseTheme và baseCompilationTheme cho defaults; từng theme đề chỉ ghép background/override riêng, không import theme đề khác. Metadata quiz/compilation tách vì timing khác nhau, cùng dùng adapter duration. CLI đọc registry/data/hàm thuần TypeScript bằng dependency có sẵn, không regex trích data hoặc duplicate registry. Giữ code thẳng, tên rõ nghĩa, tránh factory/hook tổng quát khi object spread đủ dùng.

Tái sử dụng header/intro/outro/choices khi phù hợp, thêm props tùy chọn có default để bảo toàn video cũ. Không tạo custom hook/abstraction chỉ để bọc vài dòng, không `any`, không `@ts-ignore`, không tắt lint.

## 10. Video đơn lẻ và khả năng tương thích

Giữ hoặc xây dựng template một câu dùng chung data và components. Với hành vi hiện tại cần bảo toàn:

```text
intro1 → intro2/preview → nghe audio → countdown theo SFX
→ replay với Trung/pinyin → đáp án + nghĩa Việt 4s
→ từ vựng 5s → outro
```

Metadata đo audio thật. Outro audio hiện bắt đầu cùng từ vựng và composition kết thúc theo audio đó; đây là hành vi legacy riêng, không áp dụng cho compilation. Nếu repo có implementation cũ, không tự thay đổi timing, ID hoặc render output để làm compilation chạy. Nếu phát hiện lỗi legacy, báo riêng với vị trí/hướng sửa, không coi đó là yêu cầu tái cấu trúc toàn bộ dự án.

Cung cấp render script: một câu theo ID/format, batch ngang, batch dọc, batch cả hai. Kiểm tra asset trước render, báo ID không hợp lệ rõ ràng, output theo out/landscape và out/vertical. Không nhầm batch video từng câu với compilation.

Các output trên dành cho Đề 3 legacy. Đề mới mặc định out/<examId>/, quiz chia landscape/vertical. CLI nhận --exam, --type quiz|compilation, --format landscape|portrait|both; quiz chọn --question hoặc --all-questions; vertical alias portrait. --dry-run kiểm tra asset/in jobs không tạo MP4; --frames/--concurrency hỗ trợ mẫu; --output chỉ một job. Giữ adapter cho các lệnh cũ. Validate đo audio thật bằng ffprobe, chặn asset thiếu và trả exit code khác 0 khi lỗi; HSK_FFPROBE cho phép chọn executable. Phân biệt báo cáo duration từ timeline với metadata renderer được đối chiếu riêng.

## 11. Kiểm thử và tiêu chí nghiệm thu

Chạy kiểm tra phù hợp với package.json thực tế:

```powershell
npm.cmd run lint
npx.cmd tsc --noEmit
node scripts/validate-hsk-compilation.mjs
npm.cmd run validate -- --exam de4
npm.cmd run test:cli
npm.cmd run build
npx.cmd remotion compositions
```

Validator phải dùng độ dài audio thật (ffprobe hoặc API tương ứng), kiểm tra câu/mảng/asset và các bất biến:

1. Intro một lần, N câu listening liên tiếp theo cấu hình; mặc định mỗi countdown 150 frame ở 30 FPS.
2. Không review trước khi nghe hết N câu và divider; mặc định divider 60 frame.
3. Review câu i có đủ thời lượng phát audio i, không replay nhầm track.
4. Study câu i bắt đầu đúng frame review i kết thúc.
5. Review câu i+1 bắt đầu khi study i kết thúc; không có lượt từ vựng gom cuối.
6. Mỗi study là một màn có cả từ vựng và mẫu câu, thời lượng cấu hình 10s mặc định.
7. Outro không bị cắt; tổng duration bằng tổng phase theo công thức.
8. Báo lỗi với số câu sai, ID trùng, mảng lệch, config không hợp lệ hoặc audio thiếu.

Dùng Remotion Studio để preview. Render thử MP4/still cả landscape và portrait trước khi xuất toàn bộ:

- Lượt nghe: waveform chạy, biến mất khi countdown; chuyển Q01 → Q02 đúng.
- Câu cuối countdown → divider 60 frame → review Q01 (Đề 3 Q20, Đề 4 hiện Q02).
- Lựa chọn có đủ Trung/pinyin/nghĩa, đúng ô xanh.
- Transcript Trung/pinyin và Việt cùng panel đúng hai bố cục.
- Review có audio thực sự phát; khi có thể, kiểm tra track sample với nguồn, không chỉ dựa vào việc file MP4 có audio stream.
- Review audio dài không cắt hoặc chồng; review → study → review kế tiếp đúng.
- Study Q01/Q16/Q17 có đủ từ vựng/mẫu câu cùng một màn, không tràn.
- Câu dài Q09/Q18/Q19 hiển thị đủ, font/dấu đúng, không crop.
- Video đơn lẻ vẫn load/render mẫu; các ID và scripts cũ vẫn chạy.
- Kiểm tra riêng Đề 4 dùng data/audio/bg4, intro2 chung; mọi đề xuất hiện tự động trong Studio qua registry. Trước/sau thay background giữ ID/FPS/resolution/duration, dữ liệu và audio; chỉ props background Đề 4 được đổi.

Không ghi PASS cho kiểm tra chưa chạy. Nếu môi trường không render được, báo nguyên nhân và việc chưa xác minh. Mặc định dùng render mẫu để tiết kiệm tài nguyên; chỉ xuất full-length MP4 khi được yêu cầu. Không xem build thành công là bằng chứng đã render MP4.

## 12. Tài liệu và bàn giao

Sau khi triển khai, cập nhật:

- plan.md: mục tiêu, tính năng đã chốt, timeline/config hiện tại, phân chia trách nhiệm, checklist hoàn thành, kết quả kiểm tra thực tế, hạn chế và kế hoạch mở rộng.
- cautruc.md: cây thư mục đúng thực tế, vai trò từng file, data flow, local/global frames, công thức duration, schema dữ liệu, asset/font, cách thêm đề, lệnh preview/render/regression.
- task.md: giữ prompt thống nhất với sản phẩm cuối; không để các luồng cũ mâu thuẫn thành yêu cầu đồng thời.

Báo cáo cuối: file tạo/sửa, chức năng hoàn thành, vấn đề còn lại, PASS/FAIL/NOT RUN, link preview/sample, lệnh xuất MP4 cả hai format và cách thêm de4/de5. Phân biệt rõ những gì đã kiểm tra trong lần làm hiện tại với sample cũ và những gì chưa render toàn bộ.

Kết quả mong muốn là dự án có thể đọc hiểu, preview, render và bảo trì; không chỉ một bản kế hoạch hoặc một video demo có dữ liệu giả.
