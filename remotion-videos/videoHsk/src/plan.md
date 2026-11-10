# Kế hoạch và hiện trạng dự án videoHsk

Cập nhật: **2026-11-10**. Tài liệu này mô tả phiên bản hiện tại và các quy tắc bảo trì; hướng dẫn cấu trúc nằm trong `cautruc.md`, prompt xây dựng từ đầu nằm trong `task.md`.

## 1. Mục tiêu và phạm vi

Xây dựng video luyện nghe HSK bằng React, TypeScript và Remotion từ dữ liệu có cấu trúc, hỗ trợ video từng câu và video tổng hợp 20 câu. Nội dung chữ Trung, pinyin, tiếng Việt và audio lấy từ dữ liệu/tài nguyên thật, không nhân bản trong component.

| Sản phẩm       | Composition                               | Kích thước  | FPS |
| -------------- | ----------------------------------------- | ----------- | --- |
| Tổng hợp ngang | `HskCompilation-Landscape`                | 1920 × 1080 | 30  |
| Tổng hợp dọc   | `HskCompilation-Portrait`                 | 1080 × 1920 | 30  |
| Từng câu ngang | `HSK-Q01-Landscape` … `HSK-Q20-Landscape` | 1920 × 1080 | 30  |
| Từng câu dọc   | `HSK-Q01-Vertical` … `HSK-Q20-Vertical`   | 1080 × 1920 | 30  |

Hiện có **42 compositions**, dùng bộ Đề 3 trong `src/data/de3.ts`. Tên `Portrait` của compilation và `Vertical` của video đơn lẻ được giữ nguyên để tương thích.

## 2. Luồng video tổng hợp đã chốt

```text
Intro slide + intro1 → intro2 (chỉ một lần)
→ Câu 1: audio + lựa chọn → countdown 5s
→ Câu 2: audio + lựa chọn → countdown 5s
→ … → Câu 20: audio + lựa chọn → countdown 5s
→ Slide ĐÁP ÁN + TRANSCRIPT: 2s / 60 frame
→ Câu 1: đáp án + transcript song ngữ + phát lại audio
→ Câu 1: từ vựng & mẫu câu cùng một màn hình
→ Câu 2: đáp án + transcript song ngữ + phát lại audio
→ Câu 2: từ vựng & mẫu câu cùng một màn hình
→ … → Câu 20: từ vựng & mẫu câu
→ Outro slide + toàn bộ outro audio (chỉ một lần)
```

Không công bố đáp án trong lượt nghe. Khi countdown kết thúc, chuyển thẳng sang câu tiếp theo. Phần ôn tập xen kẽ đáp án và từ vựng của cùng câu; không gom toàn bộ từ vựng về cuối video.

### Giao diện đã hoàn thành

- Lượt nghe: số câu theo `prompt`, đủ A/B/C/D, waveform chuyển động trong lúc phát audio; countdown 5 → 1 sau khi audio kết thúc.
- Màn đáp án: giữ số câu và bốn lựa chọn; mỗi ô có chữ Trung/pinyin bên trái, nghĩa Việt bên phải. Đáp án đúng tô xanh toàn ô.
- Một panel song ngữ: landscape chia Trung + pinyin bên trái, Việt bên phải; portrait xếp Trung + pinyin trên, Việt dưới. Dòng hỏi được nhấn đỏ ở cả hai ngôn ngữ.
- Audio câu tương ứng phát lại một lần từ đầu màn đáp án, đúng tốc độ gốc, không có countdown trong lượt ôn tập.
- Từ vựng và tất cả mẫu câu cùng xuất hiện trên một màn: landscape hai cột; portrait trên–dưới. Mỗi từ có pinyin/nghĩa, mỗi mẫu câu có cấu trúc, ví dụ Trung, pinyin và bản dịch. Không phân trang.
- Dùng màu nền kem/xanh olive, logo và background Đề 3. Chữ Trung: Noto Sans SC, nét 500; Việt/pinyin: Segoe UI, nét 400; tiêu đề 700. Có fallback font.
- Transcript dọc dài hơn 600 ký tự gộp Trung/pinyin/Việt dùng body scale 0.9 và khoảng cách gọn hơn. Đây là quy tắc bố cục, không sửa dữ liệu.

Waveform hiện là hoạt ảnh theo frame thể hiện đang nghe, không phải phân tích biên độ âm thanh.

## 3. Thời lượng và tài nguyên

`src/compilation/config.ts` quản lý cấu hình. `timeline.ts` đo audio trong `calculateMetadata`, làm tròn lên bằng `Math.ceil(seconds * fps)` và tính mọi mốc trên cùng timeline.

| Cấu hình                                                   | Giá trị mặc định / ý nghĩa                                             |
| ---------------------------------------------------------- | ---------------------------------------------------------------------- |
| `expectedQuestionCount`                                    | 20                                                                     |
| `countdownSeconds`                                         | 5s cho mỗi câu                                                         |
| `reviewIntroSeconds`                                       | 2s cho slide chuyển                                                    |
| `answerSeconds`, `transcriptSeconds`, `translationSeconds` | 3 + 8 + 8 = 19s tối thiểu cho **một màn gộp**, không phải ba màn riêng |
| Thời lượng review mỗi câu                                  | `max(19s theo frame, số frame audio câu đó)`                           |
| `vocabularySeconds`                                        | 10s cho toàn bộ màn từ vựng/mẫu câu của mỗi câu                        |
| `outroMinimumSeconds`                                      | 6s; thực tế lấy lớn hơn giữa mốc này và audio outro                    |

Audio thật: `public/audio/hsk/tinhgiangtinhluyenhsk5/de3/intro1.MP3`, `intro2.MP3`, `1.01.MP3` … `1.20.MP3`. Countdown là `audio/sfx/countdownTimer.MP3`, dài 4.96325s: giữ tốc độ gốc, phần còn lại của 5s là im lặng ngắn. Nếu thay bằng track dài hơn, timeline tăng tốc riêng countdown để phát trọn trong phase. Outro dùng `audio/sfx/outro.MP3`. Compilation không dùng `correctSound.MP3` hoặc `outro-follow-chime.wav`.

Mốc xác nhận với media/cấu hình hiện tại, frame bắt đầu từ 0:

| Mốc                               | Frame                                     |
| --------------------------------- | ----------------------------------------- |
| Bắt đầu slide ĐÁP ÁN + TRANSCRIPT | 13,248                                    |
| Slide chuyển                      | 13,248–13,307 (60 frame)                  |
| Bắt đầu review câu 1              | 13,308                                    |
| Bắt đầu outro                     | 30,844                                    |
| Tổng duration                     | **31,207 frame = 1,040.233s ≈ 17:20.233** |

Không hardcode tổng duration này vào component. Khi thay media/cấu hình, metadata phải tính lại.

## 4. Phân chia trách nhiệm

| Thành phần                                     | Trách nhiệm                                                                              |
| ---------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `data/de3.ts`                                  | Kiểu dữ liệu, nội dung 20 câu, intro paths, helper số Trung                              |
| `Root.tsx`                                     | Đăng ký 42 compositions; metadata video đơn lẻ; nối dữ liệu/theme/config vào compilation |
| `compilation/timeline.ts`                      | Validate compilation, đo audio, tạo mốc listening/review/study và outro                  |
| `HskCompilation.tsx`                           | Canvas, background, Sequence theo timeline, intro/divider/outro                          |
| `compilation/HskCompilationQuestion.tsx`       | Hiển thị theo round, phát audio nghe/replay và countdown                                 |
| `compilation/HskStudyPanel.tsx`                | Panel transcript + pinyin + dịch Việt                                                    |
| `compilation/HskVocabularyAndGrammarPanel.tsx` | Toàn bộ từ vựng/mẫu câu trên một màn                                                     |
| `themes/baseTheme.ts`, `themes/de3Theme.ts`    | Kiểu theme và override cho compilation Đề 3                                              |
| `components/`, `styles/`                       | Thành phần/tokens dùng chung; mặc định tương thích video đơn lẻ                          |
| `scripts/validate-hsk-compilation.mjs`         | Kiểm tra dữ liệu, asset và timeline bằng audio thật                                      |

## 5. Trạng thái triển khai

- [x] Một nguồn dữ liệu Q01–Q20, đúng thứ tự, các mảng liên quan khớp nhau.
- [x] Giữ 40 compositions video đơn lẻ và render scripts cũ.
- [x] Hai compositions compilation, metadata đo audio, lỗi asset rõ đường dẫn.
- [x] Lượt nghe đủ 20 câu, countdown 5s, waveform, divider 60 frame.
- [x] Review song ngữ, lựa chọn có pinyin/nghĩa, đáp án xanh, audio replay đầy đủ.
- [x] Từ vựng/mẫu câu cùng màn, ngay sau review tương ứng, responsive.
- [x] Theme/fonts, safe area và kiểm tra các trường hợp chữ dài.
- [x] Hợp nhất tài liệu và viết lại prompt mô tả sản phẩm cuối cùng.
- [ ] Xuất và kiểm tra toàn bộ MP4 dài ở cả hai định dạng; hiện đã render mẫu.

## 6. Quy tắc bảo trì và mở rộng

- Giữ nội dung HSK thật; không tự thay transcript, đáp án, nghĩa hay audio để chữa lỗi giao diện.
- Các mảng lựa chọn phải đủ bốn phần tử; answer thuộc choices. Transcript/pinyin/nghĩa và từ vựng/pinyin/nghĩa phải khớp theo index.
- Giữ data, UI, theme, config và timeline tách biệt. Tránh copy component theo từng câu.
- Hoạt ảnh dùng frame, không dùng CSS animation hoặc giá trị ngẫu nhiên theo thời gian thực.
- Không thêm dependency, framework CSS hoặc abstraction không cần thiết; không dùng `any`, `@ts-ignore` hoặc tắt lint để che lỗi.
- Không đổi ID, timeline video đơn lẻ hoặc script cũ khi chỉ sửa compilation.
- Cập nhật tài liệu theo code hiện tại, không nối thêm mô tả mâu thuẫn của phiên bản trung gian.
- Thêm `de4.ts`/`de5.ts`: tạo dữ liệu typed, theme/config riêng và đăng ký cặp composition mới; dùng lại metadata/timeline. Hướng dẫn chi tiết trong `cautruc.md`.
- Thêm Q21 vào Đề 3 sẽ được video đơn lẻ nhận qua map; compilation cần cập nhật `expectedQuestionCount`, tiêu đề và validator Đề 3 đang kiểm tra cụ thể 20 câu.

## 7. Kết quả review và việc còn lại

Các mục sau được ghi nhận từ mã nguồn, chưa tự thay đổi trong đợt rà soát tài liệu:

| Mức ưu tiên | Phát hiện                                                                                                         | Hướng xử lý sau này                                                                                            |
| ----------- | ----------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Trung bình  | Video đơn lẻ dùng 4s đáp án, 5s từ vựng; outro audio bắt đầu cùng từ vựng, không bảo đảm outro riêng tối thiểu 6s | Giữ tương thích; nếu đổi phải cập nhật cả metadata/timeline và regression                                      |
| Trung bình  | Intro legacy gán đường dẫn ảnh vào `backgroundColor`; outro có `backgroundImage` thiếu `url(...)`                 | Sửa riêng có đối chiếu ảnh; compilation hiện có ảnh nền hợp lệ ở canvas cha                                    |
| Trung bình  | Một số kích thước UI/weight còn nằm trong component; font là font hệ thống, chưa nhúng                            | Tập trung thêm typography tokens khi cần nhiều theme; nhúng font có license nếu cần kết quả đồng nhất giữa máy |
| Trung bình  | Runtime validator chưa kiểm tra sâu từng trường explanation; tuple TS không bảo vệ mọi dữ liệu JSON bên ngoài     | Bổ sung validation trước khi nhận nguồn dữ liệu ngoài/đề mới                                                   |
| Thấp        | Kiểu HskQuestion/helper nằm trong `de3.ts`; chưa có registry chọn nhiều đề                                        | Có thể tách types và exam registry khi thực sự thêm đề mới                                                     |
| Thấp        | Validator mặc định trỏ ffprobe Windows; render script đọc source bằng regex                                       | Dùng HSK_FFPROBE trên hệ khác; cân nhắc loader/registry khi mở rộng                                            |
| Thấp        | Metadata video đơn lẻ fallback 30s khi lỗi question audio; compilation thì fail rõ ràng                           | Không dùng fallback làm bằng chứng asset sẵn sàng render                                                       |
| Thấp        | Comment `REVEAL_SECONDS` ghi 3s trong khi giá trị là 4                                                            | Giá trị code là nguồn đúng; sửa comment khi bảo trì video đơn lẻ                                               |

Không có lỗi chặn được phát hiện trong các kiểm tra đã chạy. Điều này không thay thế kiểm tra toàn bộ MP4 hoặc kiểm tra ngôn ngữ HSK bởi người biên tập.

## 8. Xác minh và lệnh sử dụng

Đợt review 2026-11-10 đã chạy lại:

| Kiểm tra                                    | Kết quả                                                                                                                      |
| ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `npm.cmd run lint`                          | PASS: ESLint + TypeScript                                                                                                    |
| `npx.cmd tsc --noEmit`                      | PASS                                                                                                                         |
| `npm.cmd run build`                         | PASS                                                                                                                         |
| `node scripts/validate-hsk-compilation.mjs` | PASS: audio thật, thứ tự/mảng dữ liệu, countdown, divider, review đủ audio, study liền review, outro và lỗi input            |
| Renderer đọc bundle                         | PASS: 42 compositions, hai compilation đúng kích thước/FPS và 31,207 frame                                                   |
| Render mẫu trước đợt viết lại tài liệu      | PASS: ngang/dọc, replay, font chữ, lựa chọn dài, transcript dài, study gộp và chuyển review → study; lưu ở `out/validation/` |
| Render toàn bộ MP4                          | NOT RUN                                                                                                                      |

Lệnh preview, render mẫu, render toàn bộ và regression xem `cautruc.md`. `npm.cmd run build` chỉ tạo bundle, không tạo MP4.

## 9. Nhật ký rút gọn

- 2026-11-10: Hoàn thành luồng compilation cuối cùng nêu trên; rà soát mã nguồn và viết lại ba tài liệu để loại bỏ mô tả trung gian mâu thuẫn. Đợt cập nhật tài liệu không sửa code sản phẩm.
- 2026-11-04: Chuyển nguồn câu hỏi về `data/de3.ts`, tạo compositions video đơn lẻ bằng map và dùng chung template.
- 2026-10-29: Tập trung theme/panel styles; bổ sung/chỉnh header, outro, overlay, render workflow và ignore cho output/dependencies. Các mốc timing lịch sử không đại diện cấu hình hiện tại.
