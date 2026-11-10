# Cấu trúc và hướng dẫn vận hành videoHsk

Cập nhật theo mã nguồn đã rà soát ngày **2026-11-10**. Đây là hướng dẫn của phiên bản hiện tại; mục tiêu/quy tắc bảo trì trong `plan.md`, prompt tái tạo dự án trong `task.md`.

## 1. Công nghệ và khởi chạy

- React 19.2.3, TypeScript 5.9.3, Remotion và các package @remotion cùng phiên bản 4.0.540.
- Node theo `package.json`: `^20.19.0 || ^22.13.0 || >=24`.
- TypeScript strict, `noEmit`, `noUnusedLocals`; script lint chạy cả ESLint và TypeScript.
- `remotion.config.ts`: Rspack, frame JPEG, cho ghi đè output. Cấu hình CLI không tự áp dụng khi gọi renderer bằng Node API.
- Không dùng CSS framework. Dữ liệu, styles và hoạt ảnh được viết bằng TypeScript/React.

Chạy trong thư mục `my-projects/remotion-videos/videoHsk`:

```powershell
npm.cmd ci
npm.cmd run dev -- --no-open
```

Dùng `npm.cmd ci` khi có lockfile; nếu khởi tạo mới chưa có lockfile, dùng `npm.cmd install`. Trên macOS/Linux dùng `npm`/`npx` thay `npm.cmd`/`npx.cmd`.

Studio in URL thực tế; port mặc định thường là 3000. Mở composition bằng URL như `http://localhost:3000/HskCompilation-Landscape`.

## 2. Cây thư mục hiện tại

```text
videoHsk/
├── package.json, package-lock.json
├── remotion.config.ts
├── tsconfig.json
├── eslint.config.mjs
├── .gitignore
├── src/
│   ├── index.ts
│   ├── Root.tsx
│   ├── HskQuizVideo.tsx
│   ├── HskCompilation.tsx
│   ├── data/de3.ts
│   ├── compilation/
│   │   ├── config.ts
│   │   ├── timeline.ts
│   │   ├── HskCompilationQuestion.tsx
│   │   ├── HskListeningWaveform.tsx
│   │   ├── HskReviewIntro.tsx
│   │   ├── HskStudyPanel.tsx
│   │   └── HskVocabularyAndGrammarPanel.tsx
│   ├── components/
│   │   ├── HskIntroSlide.tsx
│   │   ├── HskHeader.tsx
│   │   ├── HskQuestionAndChoices.tsx
│   │   ├── HskVocabularyList.tsx
│   │   └── HskOutroSlide.tsx
│   ├── styles/
│   │   ├── hskTheme.ts
│   │   └── hskStyles.ts
│   ├── themes/
│   │   ├── baseTheme.ts
│   │   └── de3Theme.ts
│   └── plan.md, cautruc.md, task.md
├── public/
│   ├── audio/hsk/tinhgiangtinhluyenhsk5/de3/
│   │   ├── intro1.MP3, intro2.MP3
│   │   └── 1.01.MP3 … 1.20.MP3
│   ├── audio/sfx/
│   │   ├── countdownTimer.MP3
│   │   ├── correctSound.MP3
│   │   ├── outro.MP3
│   │   ├── outro-follow-chime.wav
│   │   └── tick-tock.wav
│   ├── background/bg3-landcape.jpg, bg3-vertical.jpg
│   ├── logo/logo-circle.png
│   └── elements/                    # Chưa được component hiện tại sử dụng
├── scripts/
│   ├── render-hsk.mjs
│   ├── validate-hsk-compilation.mjs
│   ├── generate-outro-chime.mjs
│   └── generate-tick-wav.mjs
├── build/                          # Bundle sinh ra, bị ignore
└── out/                            # MP4/ảnh kiểm tra sinh ra, bị ignore
```

Giữ nguyên tên thật `bg3-landcape.jpg` và `.MP3` viết hoa; không tự sửa theo chính tả trong code mà quên đổi asset. `vocabularyPages.ts` đã bị bỏ vì compilation không phân trang study nữa.

## 3. Vai trò các file

| File/nhóm                          | Trách nhiệm                                                                                   |
| ---------------------------------- | --------------------------------------------------------------------------------------------- |
| `index.ts`                         | Gọi registerRoot với RemotionRoot                                                             |
| `Root.tsx`                         | 40 compositions từng câu + 2 compilation; metadata/validation của video đơn lẻ                |
| `HskQuizVideo.tsx`                 | Timeline cũ cho một câu; không dùng làm compilation bằng cách nối 20 video                    |
| `HskCompilation.tsx`               | Canvas/ảnh nền, intro, divider, các Sequence và outro; nhận questions/theme/config/timeline   |
| `compilation/config.ts`            | CompilationConfig và giá trị mặc định Đề 3                                                    |
| `compilation/timeline.ts`          | validateCompilation, buildCompilationTimeline, calculateCompilationMetadata                   |
| `HskCompilationQuestion.tsx`       | Ba mode listening/review/study; audio, countdown, header và panel tương ứng                   |
| `HskListeningWaveform.tsx`         | Các thanh sóng chạy theo frame; chỉ xuất hiện khi nghe lần đầu                                |
| `HskReviewIntro.tsx`               | Slide ĐÁP ÁN + TRANSCRIPT 60 frame theo config                                                |
| `HskStudyPanel.tsx`                | Transcript/pinyin/nghĩa Việt cùng panel, responsive và compact cho nội dung dọc dài           |
| `HskVocabularyAndGrammarPanel.tsx` | Hiển thị toàn bộ từ vựng và mẫu câu cùng màn                                                  |
| `HskQuestionAndChoices.tsx`        | Số câu/lựa chọn; props revealAnswer, showMeanings, showExamTitle, compactStudyLayout          |
| `HskHeader.tsx`                    | Header thương hiệu hoặc tiêu đề từ vựng                                                       |
| `HskIntroSlide.tsx`                | Intro; compilationTitle cho phép hiển thị tên video tổng hợp và test/level từ dữ liệu         |
| `HskOutroSlide.tsx`                | End card và hoạt ảnh theo frame                                                               |
| `HskVocabularyList.tsx`            | Danh sách/grammar của video đơn lẻ; compilation dùng panel mới                                |
| `hskTheme.ts`, `hskStyles.ts`      | Theme mặc định và helper bề mặt preview/thinking/transcript cho video đơn lẻ                  |
| `baseTheme.ts`, `de3Theme.ts`      | Kiểu HskTheme và các override font/màu/layout cho compilation                                 |
| `render-hsk.mjs`                   | Render một câu hoặc batch; đọc ID/audio Đề 3 bằng regex và kiểm tra asset trước render        |
| `validate-hsk-compilation.mjs`     | Load các hàm TS qua transpileModule; đo media bằng ffprobe, assert dữ liệu/timeline/lỗi input |
| `generate-outro-chime.mjs`         | Tạo WAV chime tùy chọn; không phải outro audio đang dùng                                      |
| `generate-tick-wav.mjs`            | Tạo tick-tock WAV tùy chọn; không phải countdown đang dùng                                    |

## 4. Dữ liệu và tài nguyên

`HskQuestion` hiện được export từ `data/de3.ts`, gồm:

| Nhóm      | Các trường                                                                                 |
| --------- | ------------------------------------------------------------------------------------------ |
| Định danh | id, test, level, prompt, audio                                                             |
| Lựa chọn  | choices, choicePinyin, choiceMeaning: tuple đúng 4 phần tử; answer là nội dung đáp án đúng |
| Hội thoại | transcript, pinyin, vietnameseMeaning: ba mảng cùng độ dài, cùng thứ tự                    |
| Từ vựng   | vocabs, vocabsPinyin, vocabsMeaning: cùng độ dài, ít nhất một từ                           |
| Mẫu câu   | explanation tùy chọn; mỗi phần tử có structure, example, examplePinyin, exampleMeaning     |

`prompt` là số hiển thị như `1.16`; `id` như Q16 là khóa định danh. Lấy nhãn câu từ prompt, không suy ra bằng index. Bộ hiện tại có Q01–Q20, prompt 1.1–1.20, test 3, level 5.

Media trong data/config là đường dẫn tương đối tính từ `public/`; dùng `staticFile(path)` khi render. Không thêm `public/` vào giá trị audio. Nội dung mẫu câu là object nên phải render từng trường string, không render trực tiếp object.

Runtime compilation kiểm tra số câu, ID trùng, trường chuỗi chính rỗng, bốn lựa chọn/answer, mảng nội dung khớp nhau và thời lượng config dương. Metadata báo lỗi khi audio không đọc được; không có fallback giả cho compilation. Kiểm tra sâu explanation và nguồn JSON ngoài chưa đầy đủ; xem mục review trong `plan.md`.

## 5. Data flow và frame cục bộ

```mermaid
flowchart TD
  Entry[index.ts] --> Root[Root.tsx]
  Data[data/de3.ts] --> Root
  Theme[de3Theme + config] --> Root
  Root --> Meta[calculateCompilationMetadata]
  Assets[public/audio] --> Meta
  Meta --> Timeline[buildCompilationTimeline]
  Timeline --> Video[HskCompilation]
  Video --> Listen[20 listening sequences]
  Video --> Divider[Slide chuyển 2s]
  Video --> Pair[review và study theo từng câu]
  Pair --> Answer[choices + bilingual transcript + replay]
  Pair --> Study[vocabulary + grammar cùng màn]
  Video --> Outro[Outro một lần]
```

Root đặt `timeline: null` trong defaultProps. calculateMetadata đo từng audio path duy nhất, tạo timeline rồi trả props mới và duration chính xác. Nếu render component trực tiếp mà không cấp timeline hợp lệ, component báo lỗi.

Mỗi QuestionTiming có `listening`, `review`, `study`; `from` là frame tuyệt đối trên compilation. Trong HskCompilationQuestion, useCurrentFrame là frame cục bộ của Sequence. `listening.countdown` là mốc bắt đầu countdown cục bộ, đồng thời bằng số frame audio đã đo. `study.vocabulary` hiện bằng 0 vì nội dung study xuất hiện ngay đầu màn.

HskCompilation tạo JSX bằng map theo round nhưng **thời điểm phát thực tế do from quyết định**. Timeline đặt study_i liền sau review_i, không tạo một lượt study chung ở cuối. Outro nằm trong Sequence cục bộ, nên HskOutroSlide nhận startFrame=0.

## 6. Công thức timeline compilation

Gọi F(s) = ceil(s × 30), A_i = F(độ dài audio câu i):

```text
intro = F(intro1) + F(intro2)
listening_i = A_i + F(countdownSeconds)
divider = F(reviewIntroSeconds)
review_min = F(answerSeconds) + F(transcriptSeconds) + F(translationSeconds)
review_i = max(review_min, A_i)
study_i = F(vocabularySeconds)
outro = max(F(outroMinimumSeconds), F(outroAudio))
total = intro + Σ(listening_i) + divider + Σ(review_i + study_i) + outro
```

Giá trị mặc định: countdown 5s, divider 2s, review tối thiểu 19s (3+8+8), study 10s, outro ít nhất 6s. Các 3/8/8 hiện là các phần cộng để tính **một màn song ngữ**, không phải phase hiển thị riêng.

Lượt nghe phát audio một lần rồi countdown. Review phát lại cùng track một lần từ local frame 0, đúng tốc độ, không countdown. Nếu track dài hơn 19s, màn review kéo dài; nếu ngắn hơn, audio kết thúc tự nhiên và màn còn lại để đọc. Study không phát lại audio. Outro audio bắt đầu cùng end card.

Countdown thật dài 4.96325s, nằm trong phase 5s; track dài hơn config sẽ tăng playbackRate để phát đủ. Không áp dụng tăng tốc này cho question/review audio.

Mốc hiện tại: divider bắt đầu 13,248; review đầu tiên 13,308; outro 30,844; total 31,207 frame (17:20.233). Các số này là kết quả kiểm tra, không phải hằng số cần gắn vào timeline.

## 7. Responsive, typography và theme

- Landscape transcript: hai cột bằng nhau, Trung/pinyin trái, dịch Việt phải.
- Portrait transcript: một cột, Trung/pinyin trên, dịch Việt dưới, có đường phân cách.
- Mỗi lựa chọn trong review có hai cột nội bộ: Trung + pinyin và nghĩa Việt. Grid toàn bộ lựa chọn là 2×2 trên ngang, 4 hàng trên dọc. Đáp án đúng tô xanh.
- Study ngang: từ vựng trái, cấu trúc/mẫu câu phải. Study dọc: từ vựng trên, mẫu câu dưới; toàn bộ cùng một màn, không pagination. Nếu không có explanation thì bỏ phần mẫu câu.
- de3Theme kế thừa HSK_THEME, đổi font Trung thành Noto Sans SC/Microsoft YaHei, Việt/pinyin thành Segoe UI/Arial và nền panel đục hơn. Font chưa nhúng vào public, nên máy khác cần font tương ứng hoặc sẽ dùng fallback.
- Body Trung 500, body Việt/pinyin 400, tiêu đề 700; size transcript 34, pinyin 25 dọc/24 ngang, nghĩa Việt 30. Choice và study có cỡ chữ gọn riêng trong component.
- Transcript dọc >600 ký tự gộp dùng scale 0.9; cần preview lại khi thêm nội dung dài hơn. Quy tắc này không tự đảm bảo mọi bộ đề tương lai đều vừa.
- Theme có layout.vertical/layout.landscape và safeAreaPadding. Một số spacing/size/weight vẫn là giá trị cục bộ; chưa có toàn bộ typography token hóa.
- Màu từ theme; đổi dữ liệu/theme không cần sửa timeline. hskStyles hiện vẫn dùng theme mặc định cho template đơn lẻ.

## 8. Video đơn lẻ: giữ hành vi hiện tại

Luồng riêng: intro1 → intro2/preview → nghe → countdown theo độ dài SFX → replay với transcript Trung/pinyin → đáp án và dịch Việt 4s → từ vựng 5s → outro.

Root đo intro/question/countdown/correct/outro audio. Outro audio bắt đầu cùng từ vựng, và composition kết thúc theo audio đó. Không có quy tắc 6s outro riêng như compilation. Question audio lỗi có thể fallback 30s với cảnh báo để Studio load, nhưng audio vẫn phải có trước render.

Không đồng nhất timeline legacy với compilation khi chưa có yêu cầu. Các lỗi CSS background và comment timing đã được ghi trong `plan.md`; review tài liệu không tự sửa chúng.

## 9. Lệnh kiểm tra và render

```powershell
npm.cmd run lint
npx.cmd tsc --noEmit
node scripts/validate-hsk-compilation.mjs
npm.cmd run build
npx.cmd remotion compositions
```

Validator mặc định dùng ffprobe đi kèm Remotion trên Windows. Trên máy khác đặt biến `HSK_FFPROBE` trỏ đến executable tương ứng. System FFmpeg không bắt buộc cho render Remotion thông thường; kiểm tra waveform/raw audio nâng cao có thể cần bản FFmpeg đủ tính năng.

Xuất compilation:

```powershell
npx.cmd remotion render HskCompilation-Landscape out/HskCompilation-Landscape.mp4
npx.cmd remotion render HskCompilation-Portrait out/HskCompilation-Portrait.mp4
```

Render mẫu quanh divider/đáp án đầu và quanh review → study câu 1:

```powershell
npx.cmd remotion render HskCompilation-Landscape out/validation/divider-landscape.mp4 --frames=13218-13367
npx.cmd remotion render HskCompilation-Portrait out/validation/answer-study-portrait.mp4 --frames=13848-13907
npx.cmd remotion still HskCompilation-Portrait out/validation/first-answer.png --frame=13338
```

Các frame mẫu chỉ đúng với media/config hiện tại; sau thay đổi phải lấy mốc mới từ metadata.

Video đơn lẻ và batch:

```powershell
npm.cmd run render:hsk:one -- Q01 landscape
npm.cmd run render:hsk:one -- Q01 vertical
npm.cmd run render:hsk:landscape
npm.cmd run render:hsk:vertical
npm.cmd run render:hsk:all
```

Script batch này render video đơn lẻ, không phải compilation. Output ở `out/landscape/HSK-Qxx.mp4` hoặc `out/vertical/HSK-Qxx.mp4`. `npm.cmd run build` chỉ tạo bundle trong build/.

Tiện ích tùy chọn: `npm.cmd run generate:outro-chime` hoặc `node scripts/generate-tick-wav.mjs`. Chúng tạo asset WAV, không tự thay audio path trong video.

## 10. Thêm câu hoặc bộ đề mới

1. Chuẩn bị nội dung và media thật; kiểm tra đường dẫn/đuôi file, logo, background và font.
2. Tạo `data/de4.ts` với records HskQuestion hoặc thêm record vào bộ hiện có. Giữ các mảng cùng index.
3. Tạo theme mới theo HskTheme; spread các object lồng nhau để chỉ override đúng token cần đổi.
4. Tạo CompilationConfig riêng với title, expectedQuestionCount, durations và audio paths; không dùng intro Đề 3 cho đề khác ngoài chủ ý.
5. Đăng ký composition IDs mới, truyền questions/theme/config và timeline:null; dùng lại calculateCompilationMetadata.
6. Nếu thêm video đơn lẻ cho đề mới, đăng ký chúng rõ ràng; script render-hsk hiện chỉ đọc de3.ts nên phải mở rộng riêng.
7. Điều chỉnh validator bộ đề: script hiện assert Q01–Q20 và prompt 1.1–1.20, không phải validator tổng quát cho mọi đề.
8. Kiểm tra asset/timeline, preview và render mẫu hai tỷ lệ, đặc biệt nội dung dài, rồi cập nhật tài liệu.

## 11. Giới hạn xác minh

Trong lần review tài liệu 2026-11-10: lint, TypeScript, validator, bundle và renderer metadata đều PASS. Metadata trả đúng 42 compositions và duration hai compilation. Các sample MP4/still của quá trình triển khai được giữ tại out/validation/ nhưng không version control. Đợt viết lại tài liệu không render lại toàn bộ video; full-length MP4 chưa được xác nhận. Dữ liệu HSK đã kiểm tra cấu trúc, chưa thay thế kiểm duyệt ngôn ngữ chuyên môn.
