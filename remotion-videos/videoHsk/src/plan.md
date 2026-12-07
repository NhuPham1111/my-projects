# Kế hoạch và hiện trạng videoHsk

Cập nhật **02/12/2026 (Asia/Saigon)**. Mục tiêu là thêm đề bằng cấu hình rõ ràng và để người mới dễ tìm vị trí sửa. Xem [Architecture & Code Flow](../docs/architecture.md) để tra sơ đồ và các bước chạy dự án.

## 1. Sản phẩm hiện tại

Video luyện nghe HSK Trung–Việt bằng React, TypeScript và Remotion. Hiện đăng ký **Part 1** cho Đề 1–8.

| Đề   | Dữ liệu hiện có | Trạng thái registry | Compositions hiện tại |
| ---- | --------------- | ------------------- | --------------------- |
| de1  | 20 câu          | Đã đăng ký          | 42                    |
| de2  | 20 câu          | Đã đăng ký          | 42                    |
| de3  | 20 câu          | Đã đăng ký          | 42                    |
| de4  | 20 câu          | Đã đăng ký          | 42                    |
| de5  | 20 câu          | Đã đăng ký          | 42                    |
| de6  | 20 câu          | Đã đăng ký          | 42                    |
| de7  | 20 câu          | Đã đăng ký          | 42                    |
| de8  | 20 câu          | Đã đăng ký          | 42                    |
| Tổng | 160 câu         | 8 đề đã đăng ký     | 336                   |

Mỗi video có landscape 1920×1080 hoặc portrait 1080×1920, 30 FPS. Đề 4 có đủ transcript, đáp án và mục giải thích cho 20 câu.

### Công việc ngày 02/12/2026

- Hợp nhất tài liệu vào `docs/architecture.md`, thêm mục lục, 10 sơ đồ Mermaid và ví dụ đọc từng sơ đồ. README có liên kết đến tài liệu mới.
- Thiết kế tám palette theo cặp ảnh nền của từng đề. Quiz và compilation dùng chung palette, với font và layout lấy từ base của từng loại video.
- Đổi tên type module thành `compilation.config.types.ts` và cập nhật import. `ExamConfig` tiếp tục ghép cấu hình đề và tham chiếu `CompilationConfig` của template compilation.
- Registry có Đề 5–6 từ các thay đổi trước đó. Đợt này bổ sung `de7Exam.ts`, `de8Exam.ts` và sửa tiêu đề compilation Đề 6 từ Đề 1 thành Đề 6. Đề 7–8 dùng output mặc định `out/de7` và `out/de8`.

### Đồng hồ đếm ngược dùng chung

Ngày 01/12/2026, tách đồng hồ vòng mũi tên của quiz vào `src/components/HskCountdownTimer.tsx` và dùng lại trong compilation. Quiz giữ hình dáng và góc xoay cũ. Compilation đổi số lớn có hiệu ứng nhịp thành đồng hồ vòng tròn. Hai template giữ cách tính thời gian và phát audio riêng. Màu lấy từ `theme.colors.countdownArrow`.

Điểm lợi là có một nơi để chỉnh đồng hồ và có thể dùng lại ở Part khác. Điểm cần lưu ý là chỉnh SVG hay kích thước chung sẽ ảnh hưởng cả hai template. Hiện vòng xoay theo frame ở tốc độ cố định, phù hợp với cấu hình 30 FPS. Nếu phát sinh định dạng FPS khác hoặc kích thước riêng, bổ sung cách điều khiển khi có nhu cầu cụ thể.

Đã chạy lint, 7 bài test CLI và validate Đề 1–4. Đã xem bốn ảnh render ở frame 675 của Đề 4, gồm quiz Q01 và compilation ở cả hai khổ. Cả bốn ảnh hiện số 3, đúng màu đỏ mận và nằm dưới các lựa chọn. Mẫu này kiểm tra giao diện ở một thời điểm trong đoạn đếm. Các ảnh nằm trong `out/validation/countdown/`.

## 2. Luồng compilation đã chốt

```text
Intro1 riêng của đề → intro2 dùng chung (chỉ một lần)
→ lần lượt N câu: audio tiếng Trung + lựa chọn → countdown 5s
→ slide ĐÁP ÁN + TRANSCRIPT kèm bảng đáp án toàn đề (mặc định 2s)
→ câu 1: đáp án + transcript song ngữ + replay audio
→ câu 1: từ vựng và mẫu câu cùng một màn 10s
→ tiếp tục review/study từng câu đến hết
→ outro dùng chung, phát trọn audio
```

- Không lộ đáp án trong lượt nghe; hết countdown chuyển sang câu kế tiếp.
- Lượt nghe dùng chung `src/components/ListeningWaveform.tsx` với quiz. Các thanh chuyển động theo frame và lấy màu từ theme. Kiểu hiển thị lấy từ quiz, với 23 thanh dọc và 35 thanh ngang. Template compilation vẫn quản lý lúc phát audio và chuyển sang đếm ngược.
- Slide chuyển sang chữa bài hiển thị đáp án theo thứ tự câu hỏi, dạng `1A`, `2B`, `3D`. Bảng có 5 cột và 4 hàng khi đề đủ 20 câu, dùng cùng bố cục cột ở khổ ngang và dọc.
- Review: số câu và bốn lựa chọn; mỗi ô có chữ Trung/pinyin bên trái, nghĩa Việt bên phải; ô đúng tô xanh.
- Panel transcript: landscape chia Trung/pinyin bên trái, Việt bên phải; portrait xếp Trung/pinyin trên, Việt dưới trong cùng khung. Dòng hỏi nhấn đỏ.
- Review phát lại audio câu tương ứng, không countdown. Thời lượng tối thiểu 19s hoặc dài bằng audio nếu audio dài hơn.
- Study có toàn bộ từ vựng và mẫu câu trên cùng màn, ngay sau review tương ứng; không phân trang.
- Audio outro bắt đầu khi hiện từ vựng của câu cuối. Khi audio dài hơn thời lượng slide outro tối thiểu, phần từ vựng cuối được rút ngắn nếu cần để dành ít nhất 7,5 giây mặc định cho màn “Cảm ơn” trước khi audio kết thúc.
- Chữ Trung dùng Noto Serif SC, bản dịch tiếng Việt dùng Lora, còn pinyin dùng Noto Sans qua `theme.fonts.pinyin`. Các font web được nạp trong `src/fonts/loadVideoFonts.ts` khi Remotion khởi động. Đã kiểm tra ảnh render màn từ vựng Đề 1, câu 1.18, cho các dấu `ǒ`, `ǐ` và `ǔ`.
- Transcript portrait dài hơn 600 ký tự gộp dùng scale 0.9; không cắt nội dung để vừa khung.

Quiz giữ luồng legacy riêng: intro → nghe → countdown → replay → đáp án 4s → từ vựng 5s/outro. Outro audio bắt đầu cùng từ vựng; không đồng nhất timing này với compilation.

## 3. Trách nhiệm và cấu hình

| Nhóm                             | Trách nhiệm                                                                           |
| -------------------------------- | ------------------------------------------------------------------------------------- |
| data                             | Nội dung HSK typed; không chứa JSX hoặc logic timeline                                |
| exams                            | Ghép data, media, theme và compilation config của mỗi đề                              |
| registry                         | Đăng ký đề, chọn mặc định de3, báo lỗi mã đề không tồn tại                            |
| config                           | Audio/timing mặc định và hai định dạng video dùng chung                               |
| themes                           | baseTheme và baseCompilationTheme dùng chung; createExamThemes ghép nền/màu riêng từng đề |
| videos/part1/quiz và compilation | Template, types props, metadata và UI riêng                                           |
| components/styles                | UI/style helpers dùng chung khi có nhu cầu thực tế                                    |
| media                            | Đọc duration audio, không chứa nội dung đề                                            |
| validation                       | Kiểm tra dữ liệu/config và ID composition                                             |
| Root                             | Duyệt registry để đăng ký composition, nối props và metadata                          |
| scripts                          | CLI render/validate theo examId, adapters lệnh cũ và test CLI                         |

Intro1 và audio câu hỏi nằm trong thư mục từng đề. Intro2 dùng `audio/hsk/tinhgiangtinhluyenhsk5/intro2.MP3`; correct/countdown/outro nằm trong `audio/sfx/`. Background Đề 3 dùng bg3; Đề 4 dùng **bg4-landcape.jpg / bg4-vertical.jpg**, đúng tên file thực tế. Cập nhật 2026-11-11: theme Đề 4 có bảng màu hồng mận trầm #92003A, kem ngà và hồng phấn theo nền hoa anh đào; giữ font/layout. Đã chạy lint/TypeScript, validate Đề 4, bundle và 4 still intro/review hai tỷ lệ; đối chiếu renderer chỉ thay màu Đề 4, ID/duration/audio và props các đề khác không đổi. Artifacts: out/validation/de4-theme/.

Studio nhóm video trong `Part1/HSK-Compilation/<examId>` và `Part1/HSK-Quiz/<examId>`. Mỗi `deNExam.ts` khai báo đường dẫn intro một lần cho cả quiz và compilation. `examRegistry.ts` là danh sách dùng chung của Studio và CLI.

Root và CLI dùng chung hàm tạo ID để kiểm tra ID trùng hoặc sai định dạng. Đề 3 đã bỏ prefix riêng và dùng ID mặc định, ví dụ `HSK-de3-Q01-Vertical` và `HskCompilation-de3-Landscape`. Output mặc định là `out/<examId>`, còn Đề 3, 5 và 6 khai báo riêng `out`.

## 4. Timeline xác nhận

Compilation tính frame từ duration audio thật, làm tròn lên theo FPS; không cố định tổng thời lượng trong component.

| Mốc Đề 3        | Frame                       |
| --------------- | --------------------------- |
| Divider bắt đầu | 13,248                      |
| Review câu đầu  | 13,308                      |
| Outro bắt đầu   | 30,844                      |
| Tổng            | 31,207 (17:20.233 ở 30 FPS) |

Validate ngày **30/11/2026** xác nhận tổng compilation Đề 3 là **31.207 frame (17 phút 20,233 giây)** và Đề 4 là **3.550 frame (1 phút 58,333 giây)**. Các mốc chi tiết trong bảng là số liệu tham chiếu từ lần kiểm tra trước. Khi audio hoặc timing thay đổi, chạy lại validate để lấy tổng mới.

## 5. Công việc ngày 2026-11-10

1. Hoàn thành refactor Bước 1–6: types/helper, exam registry, theme/config, metadata/validation, folders Part 1 và CLI theo examId.
2. Giữ 42 composition IDs, timing, dữ liệu và lệnh render legacy của Đề 3.
3. Nối Đề 4 qua data/exam/media/registry; sửa audio câu và compatibility intro export sang Đề 4. Không sửa transcript/đáp án do người dùng cung cấp.
4. Nối intro1 Đề 4; chuyển intro2 sang thư mục dùng chung.
5. Thêm de4Theme và background riêng cho quiz/compilation. Tách baseCompilationTheme để các đề dùng chung typography/layout, không kế thừa theme đề khác.
6. Test registry nhận số đề động thay vì giả định production chỉ có Đề 3.
7. Gọn lại plan/cautruc, cập nhật prompt task/task2 theo kiến trúc thực tế; giữ code dễ đọc, không thêm dependency/custom hook không cần thiết.

## 6. Kiểm tra và phạm vi xác minh

| Kiểm tra ngày 02/12/2026 | Kết quả |
| --- | --- |
| ESLint và TypeScript | Đạt. |
| CLI validate, Đề 1–8 | Đạt 8/8. Tổng frame compilation theo thứ tự Đề 1–8 là 32.247, 32.874, 31.207, 30.396, 30.950, 30.902, 31.112 và 35.937 ở 30 FPS. |
| Lập job theo hai định dạng và kiểm tra asset | 336 composition ID và 336 đường dẫn output duy nhất. |
| Renderer PNG, frame 400 | Xem trực tiếp bốn mẫu. Đề 7 quiz dọc và compilation ngang, Đề 8 quiz ngang và compilation dọc. Cả bốn hiện đúng đề, câu đầu và palette. |
| CLI tests | Kiểm tra ID mặc định và đường dẫn output quiz/compilation Đề 3, cùng lệnh CLI cũ và mới. |

Phạm vi còn lại gồm đối chiếu Trung/pinyin/Việt với audio, review/study của nội dung dài, kiểm tra đầy đủ hai định dạng cho từng loại video và xuất MP4 toàn thời lượng.

**Thumbnail YouTube.** Đã xuất và kiểm tra 160 ảnh JPG dọc 1080 × 1920 cho Quiz Đề 1–8. Mỗi thư mục `thumbnails/vertical/deN/` có đúng 20 ảnh từ `HSK-deN-Q01.jpg` đến `HSK-deN-Q20.jpg`, lấy từ frame đầu Intro 1 của từng câu. Bộ ảnh bìa cấp đề gồm 8 ảnh Compilation ngang trong `thumbnails/landscape/` và 8 ảnh Quiz dọc lấy từ câu 01 ở `thumbnails/vertical/`.

Đã chạy trong đợt task3 ngày **30/11/2026**:

| Kiểm tra | Kết quả |
| --- | --- |
| `npm.cmd run lint` | Đạt ESLint và TypeScript. |
| `npm.cmd run test:cli` | 7/7 bài kiểm tra đạt. |
| `npm.cmd run validate -- --exam <mã đề>` | Cả bốn đề đạt. Compilation theo thứ tự Đề 1–4 có 32.247, 32.874, 31.207 và 3.550 frame. |
| Dry-run quiz và compilation, ngang và dọc, cho cả bốn đề | Kế hoạch của 132 video giống trước refactor, gồm ID, kích thước và đường dẫn output. |
| `remotion compositions src/index.ts` | Renderer nhận đủ 132 composition. Thời lượng của tám bản compilation khớp với validate. |
| MP4 mẫu quiz dọc Đề 3, Q01, frame 0–29 | Hai file trước/sau có cùng SHA-256. Đây là mẫu một giây của phần mở đầu. |

Lần này chưa xuất cả video hoặc đối chiếu từng cảnh của 132 composition. Kết quả tham chiếu từ các lần trước:

- ESLint/TypeScript, build/bundle, validate Đề 3/4 và 7 nhóm test CLI.
- Bước 6: metadata đủ 42 compositions Đề 3 không đổi; 12 mẫu PNG/DOM/layout/styles và audio PCM nghe/replay khớp baseline.
- CLI mới và adapter cũ đã xuất MP4 mẫu compilation landscape/quiz portrait; video H264 30 frame và có audio.
- Fixture nhiều đề qua bundle thật tạo 84 ID duy nhất; fixture không nằm trong registry production.
- Khi nối Đề 4: renderer nhận 48 compositions, 6 composition Đề 4 đúng data/audio; still review cả hai tỷ lệ đã xuất.

Artifacts: `out/validation/refactor-step6/`, `out/validation/de4/`; lần cập nhật background dùng `out/validation/de4-background/`.

Kiểm tra riêng lần cập nhật background: lint/TypeScript, bundle, validate hai đề và 7 nhóm test CLI đều PASS. Đối chiếu renderer đủ 48 compositions giữ ID/FPS/resolution/duration; props Đề 3 khớp hoàn toàn, props Đề 4 chỉ đổi backgrounds. Đã xuất 8 still (intro/review/outro compilation và listening quiz, mỗi loại ở hai tỷ lệ), xem trực tiếp review ngang/dọc xác nhận nền mới và nội dung đọc được. Chưa render MP4 mới trong lần chỉ đổi nền này.

**Chưa chạy:** full-length MP4/batch toàn bộ video. Kiểm tra kỹ thuật không thay thế đối chiếu nội dung tiếng Trung/pinyin/nghĩa Việt với audio bởi người biên tập.

## 7. Tiến độ refactor và việc còn lại

| Bước task2              | Trạng thái                                                                                   |
| ----------------------- | -------------------------------------------------------------------------------------------- |
| PHASE 0 và Bước 1–6     | Đã hoàn thành                                                                                |
| Bước 7: shared UI/hooks | Chưa triển khai một đợt refactor riêng; chỉ thực hiện khi có lợi ích rõ ràng và được yêu cầu |
| Bổ sung Đề 4            | Đã có đủ 20 câu, audio, theme và giải thích ngữ pháp                                         |
| Part 2/3                | Chưa triển khai                                                                              |

Các giới hạn cần biết:

- Quiz có fallback duration câu hỏi 30s khi đọc audio lỗi; CLI validate cần chạy trước render để phát hiện asset lỗi. Compilation báo lỗi khi không đọc được audio.
- Kiểm tra nền khi thiếu ảnh ở cả hai khổ. Hiện quiz lấy `theme.colors.page`, compilation lấy `theme.colors.introPage`, còn outro dùng beige mặc định. Xem bảng fallback trong [tài liệu kiến trúc](../docs/architecture.md) trước khi chỉnh giao diện.
- Một số size/weight còn trong component; không cần tạo thêm token/hook chỉ để bọc vài dòng.
- Google Fonts cần mạng khi load; fallback serif được cung cấp nếu font không sẵn sàng. Khác biệt renderer vẫn có thể làm raster sai khác nhẹ giữa máy.
- Runtime metadata chưa kiểm tra sâu explanation như CLI; cần schema bổ sung nếu nhập JSON bên ngoài.

### Thứ tự công việc đề xuất

| Ưu tiên | Công việc |
| --- | --- |
| **P0 · Critical** | Qua kiểm tra hiện tại, lint, validation và render mẫu chạy được cho phạm vi đã kiểm tra. |
| **P1 · High** | Khi chọn file để stage, đưa code đi cùng data/audio/background cần thiết. Trước khi xuất batch, đối chiếu nội dung học với audio và kiểm tra cảnh chữa bài dài ở hai khổ. |
| **P2 · Medium** | Đặt số câu cố định cho Đề 4 nếu yêu cầu là đủ 20 câu. Lưu nguyên nhân lỗi audio để dễ debug. Tách công thức timing quiz thành hàm thuần dùng chung khi sửa timing, có kiểm tra các mốc chuyển cảnh. Chọn template theo part khi có Part 2 thật. |
| **P3 · Low** | Chuẩn hóa output Đề 5–6 theo thư mục đề khi có thể đổi đường dẫn. Chỉ tách UI vocabulary dùng chung khi kiểu hiển thị ổn định. Đánh giá chi phí load font và rà re-export/dependency trong lần nâng Remotion. |

Khi có Part 2, kiểm tra cách định danh cùng một đề ở nhiều phần. Registry hiện dùng `exam.id` làm key và ID composition cũng dựa vào mã đề. Một mã `de1` dùng lại cho Part 2 có thể ghi đè entry Part 1 nếu vẫn dùng cùng key.

### Những thay đổi trong task3

- Đổi tên các file type, registry, timing và cấu hình compilation theo trách nhiệm. Chuẩn hóa bốn file đề thành `deNExam.ts` và cập nhật import, kể cả đường dẫn mà CLI nạp tại runtime.
- Bỏ lặp đường dẫn intro ngay trong từng đề. Mỗi exam dùng một object cho quiz và trải hai đường dẫn vào cấu hình audio compilation. Các cấu hình compilation chỉ dùng trong file nay là biến nội bộ.
- Giữ ranh giới module hiện tại. Theme mặc định, validator, timeline compilation và adapter CLI cũ đều có vai trò riêng. Việc thêm Part 2/3 cần template và dữ liệu thực tế trước khi quyết định cấu trúc dùng chung.

## 8. Quy tắc bảo trì

- Không ghi đè thay đổi người dùng, không đổi nội dung HSK để chữa layout.
- Thêm đề qua data + media + theme + exam config + registry; không copy template hoặc sửa thuật toán timeline theo mã đề.
- Bổ sung câu vào Đề 4 phải thêm đủ data/audio tương ứng; title/expectedQuestionCount hiện lấy theo số câu thực tế. Nếu cần ràng buộc đề đủ 20 câu, đặt expectedQuestionCount = 20 khi bộ dữ liệu đã hoàn thiện.
- Mảng lựa chọn đủ 4 phần tử; transcript/pinyin/nghĩa và vocabulary tương ứng theo index.
- Không thêm dependency hoặc abstraction khi chức năng sẵn có đáp ứng; không any, ts-ignore hay tắt lint để che lỗi.
- Báo đúng PASS/FAIL/NOT RUN; không coi bundle hoặc metadata là bằng chứng đã xuất MP4 đầy đủ.
