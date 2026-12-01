# Kế hoạch và hiện trạng videoHsk

Cập nhật **30/11/2026 (Asia/Saigon)** sau đợt [task3](promtTask/task3.md). Mục tiêu là thêm đề bằng cấu hình rõ ràng, giữ video có thể kiểm tra và để người mới dễ tìm vị trí sửa. Xem [cautruc.md](cautruc.md) để chạy dự án và tra file.

## 1. Sản phẩm hiện tại

Video luyện nghe HSK Trung–Việt bằng React, TypeScript và Remotion. Hiện đăng ký **Part 1** cho Đề 1–4.

| Đề   | Dữ liệu hiện có | Trạng thái registry | Compositions hiện tại |
| ---- | --------------- | ------------------- | --------------------- |
| de1  | 20 câu          | Đã đăng ký          | 42                    |
| de2  | 20 câu          | Đã đăng ký          | 42                    |
| de3  | 20 câu          | Đã đăng ký          | 42                    |
| de4  | 2 câu           | Đã đăng ký          | 6                     |
| Tổng | 62 câu          | 4 đề đã đăng ký     | 132                   |

Mỗi video có landscape 1920×1080 hoặc portrait 1080×1920, 30 FPS. Đề 4 chưa đủ 20 câu; không nhân bản dữ liệu hoặc audio để lấp chỗ thiếu.

Trên đĩa, thư mục Đề 4 đã có audio `1.01.MP3` đến `1.20.MP3`, nhưng cấu hình chỉ dùng hai câu đã có trong data. Đề 5–8 đã có thư mục audio, Đề 5 có thêm hai ảnh nền. Các đề này hiện chưa có data, theme và cấu hình tương ứng trong `src`, nên chưa hiện trong Studio.

## 2. Luồng compilation đã chốt

```text
Intro1 riêng của đề → intro2 dùng chung (chỉ một lần)
→ lần lượt N câu: audio tiếng Trung + lựa chọn → countdown 5s
→ slide ĐÁP ÁN + TRANSCRIPT 2s
→ câu 1: đáp án + transcript song ngữ + replay audio
→ câu 1: từ vựng và mẫu câu cùng một màn 10s
→ tiếp tục review/study từng câu đến hết
→ outro dùng chung, phát trọn audio
```

- Không lộ đáp án trong lượt nghe; hết countdown chuyển sang câu kế tiếp.
- Waveform chạy theo frame khi nghe; hiện là hoạt ảnh, không phân tích biên độ audio.
- Review: số câu và bốn lựa chọn; mỗi ô có chữ Trung/pinyin bên trái, nghĩa Việt bên phải; ô đúng tô xanh.
- Panel transcript: landscape chia Trung/pinyin bên trái, Việt bên phải; portrait xếp Trung/pinyin trên, Việt dưới trong cùng khung. Dòng hỏi nhấn đỏ.
- Review phát lại audio câu tương ứng, không countdown. Thời lượng tối thiểu 19s hoặc dài bằng audio nếu audio dài hơn.
- Study có toàn bộ từ vựng và mẫu câu trên cùng màn, ngay sau review tương ứng; không phân trang.
- Font Trung dùng Noto Serif SC; Việt/pinyin dùng Lora. Cả hai được nạp tại entry bằng @remotion/google-fonts; theme giữ fallback serif. Body/tiêu đề tiếp tục dùng weight khai báo tại component/theme.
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

Studio nhóm video trong `Part1/HSK-Compilation/<examId>` và `Part1/HSK-Listening-Quiz/<examId>`. Mỗi `deNExam.ts` khai báo đường dẫn intro một lần cho cả quiz và compilation. `examRegistry.ts` là danh sách dùng chung của Studio và CLI.

Đề 3 giữ ID và output cũ. Đề mới dùng ID chứa examId, mặc định xuất vào out/<examId>. Root và CLI dùng chung hàm tạo ID; chặn ID trùng/sai định dạng.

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
| Bổ sung Đề 4            | Đã nối 2 câu, intro/audio và background; chờ nội dung còn lại nếu cần đề đủ 20 câu           |
| Part 2/3                | Chưa triển khai                                                                              |

Các giới hạn cần biết:

- Quiz có fallback duration câu hỏi 30s khi đọc audio lỗi; CLI validate cần chạy trước render để phát hiện asset lỗi. Compilation báo lỗi khi không đọc được audio.
- Kiểm tra nền khi thiếu ảnh ở cả hai khổ. Hiện quiz lấy `theme.colors.page`, compilation lấy `theme.colors.introPage`, còn outro dùng beige mặc định. Xem bảng fallback trong [cautruc.md](cautruc.md) trước khi chỉnh giao diện.
- Một số size/weight còn trong component; không cần tạo thêm token/hook chỉ để bọc vài dòng.
- Google Fonts cần mạng khi load; fallback serif được cung cấp nếu font không sẵn sàng. Khác biệt renderer vẫn có thể làm raster sai khác nhẹ giữa máy.
- Runtime metadata chưa kiểm tra sâu explanation như CLI; cần schema bổ sung nếu nhập JSON bên ngoài.

### Thứ tự công việc đề xuất

| Ưu tiên | Công việc |
| --- | --- |
| **P0 — Critical** | Đã sửa prop JSX trùng tên trong folder compilation và bỏ dấu phẩy thừa. TypeScript và renderer đã chạy được. |
| **P1 — High** | Bổ sung dữ liệu Đề 4 và đối chiếu nội dung với audio. Kiểm tra các mốc nghe, đếm ngược, chữa bài và nội dung dài ở hai tỷ lệ trước khi xuất batch. Cập nhật README theo CLI đa đề để người mới chạy đúng lệnh. |
| **P2 — Medium** | Tách các màn lớn của quiz khi phải chỉnh UI. Quiz và compilation đều trình bày từ vựng/ngữ pháp, nhưng khác bố cục và hiệu ứng. Chỉ chia sẻ hàng hoặc thẻ khi hai bên có cùng nhu cầu. Bổ sung kiểm tra chuyển cảnh và xử lý rõ lỗi đọc thời lượng quiz thay vì dựa vào fallback 30 giây. |
| **P3 — Low** | Rà lại các re-export tương thích và `zod` / `@remotion/zod-types` khi nâng Remotion. Source app và CLI hiện không import trực tiếp hai package này. Kiểm tra lockfile và yêu cầu của Remotion trước khi quyết định gỡ. Cân nhắc schema khi có nguồn nhập JSON hoặc Sheet. |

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
