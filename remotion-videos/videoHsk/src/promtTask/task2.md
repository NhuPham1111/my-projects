# PROMPT: Refactor Remotion HSK Project – Multi-Exam Architecture

## Trạng thái đã thực hiện — 2026-11-10

Đây là prompt/quy trình refactor, không phải yêu cầu chạy lại toàn bộ khi đọc file. PHASE 0 và Bước 1–6 đã hoàn thành; xem hiện trạng trong `../plan.md`, hướng dẫn trong `../cautruc.md`. Tiếp tục theo yêu cầu mới nhất của người dùng, không quay về PHASE 0 hoặc ghi đè các bước đã xong.

- Types/helper, registry, config/theme, metadata/validation, templates Part 1 và CLI examId đã tách.
- Đề 3 có 20 câu/42 compositions, giữ ID/output/timing cũ. Đề 4 hiện có 2 câu/6 compositions, tổng 48.
- Đề 4 đã có exam/media/theme riêng; intro1/audio câu trong de4, intro2 ở thư mục hsk/tinhgiangtinhluyenhsk5 dùng chung; correct/countdown/outro cũng dùng chung.
- Background Đề 4 là bg4-landcape.jpg/bg4-vertical.jpg, khai báo trong de4Theme. baseTheme/baseCompilationTheme giữ defaults; từng đề không kế thừa theme đề khác.
- Root duyệt registry; thêm đề không cần sửa template/Root/timeline. CLI render/validate hỗ trợ --exam và giữ adapters lệnh cũ; không regex trích dữ liệu.
- Đã kiểm tra lint/TypeScript, bundle, validation, CLI tests và metadata/still/audio mẫu theo phạm vi ghi trong plan.md; chưa xuất full-length/batch toàn bộ.
- Bước 7 shared UI/hooks chưa triển khai thành một đợt riêng. Chỉ tách khi có logic dùng chung rõ ràng; không ép tạo hook/factory cho object cấu hình hoặc vài dòng JSX.

Mục 1–6 dưới đây giữ các yêu cầu/quy trình nghiệm thu. Mục 7 là hướng dẫn khởi đầu khi áp dụng prompt trên một dự án chưa refactor, không thay thế trạng thái đã hoàn thành ở trên.

## 1. Mục tiêu

Hãy review toàn bộ source code hiện tại của dự án React + TypeScript + Remotion, đặc biệt là `plan.md`, `Root.tsx`, `de3.ts`, các video templates, metadata, timeline và render scripts.

Tôi muốn **refactor kiến trúc hiện tại theo từng bước nhỏ (incremental refactoring)** để hỗ trợ nhiều đề thi HSK như `de3.ts`, `de4.ts`, `de5.ts`, `de6.ts`...

**Nguyên tắc quan trọng:**

- Giữ nguyên nền tảng và các chức năng hiện tại.
- Không rewrite toàn bộ dự án.
- Không thay đổi logic nghiệp vụ nếu không cần thiết.
- Không làm thay đổi giao diện, âm thanh, timeline và kết quả render hiện tại.
- Ưu tiên code đơn giản, rõ ràng, dễ hiểu cho Junior Developer.
- Áp dụng DRY, Separation of Concerns và Single Responsibility một cách hợp lý.
- Tránh over-engineering, abstraction không cần thiết và dependency mới nếu không thực sự cần.

## 2. Kiến trúc mong muốn

Mục tiêu cuối cùng là khi thêm một đề thi mới, ví dụ `de4.ts`, tôi chỉ cần bổ sung:

1. Dữ liệu câu hỏi và đáp án của Đề 4.
2. Exam configuration của Đề 4.
3. Theme/styles riêng nếu cần.
4. Đường dẫn audio và assets tương ứng.
5. Đăng ký đề mới vào registry.

Các thành phần sau phải được tái sử dụng:

- Quiz video template.
- Compilation video template.
- Timeline và sequence logic.
- Metadata calculation.
- Validation logic.
- Shared UI components.
- Render scripts.

Không hardcode `de3`, tên đề, đường dẫn audio hoặc theme của Đề 3 trong logic dùng chung.

## 3. Kế hoạch refactor theo 7 bước

### Bước 1 – Tách types và helpers khỏi `de3.ts`

- Kiểm tra các type/interface và helper function đang được định nghĩa trong `de3.ts`.
- Di chuyển phần dùng chung sang module phù hợp.
- Giữ `de3.ts` tập trung vào dữ liệu câu hỏi.
- Không thay đổi nội dung câu hỏi, đáp án, transcript, audio path.
- Không tạo abstraction phức tạp.

### Bước 2 – Tạo Exam Configuration và Registry

Thiết kế một cơ chế cấu hình và đăng ký đề thi đơn giản, type-safe.

Ví dụ:

- `ExamConfig`: cấu hình của một đề.
- `ExamRegistry`: quản lý các đề đã đăng ký.
- `getExam(examId)`: lấy dữ liệu và cấu hình theo mã đề.

Yêu cầu:

- Hỗ trợ `de3`, `de4`, `de5`...
- Có xử lý khi mã đề không tồn tại.
- Tránh duplicate configuration.
- Không tạo nhiều điều kiện `if/else` hoặc `switch` theo từng đề.

### Bước 3 – Tách theme/config của Đề 3

- Di chuyển các giá trị chỉ dành riêng cho Đề 3 ra khỏi compilation logic dùng chung.
- Theme có thể bao gồm màu sắc, typography, background, layout và các style tùy chỉnh.
- Thiết kế default theme và cho phép override theo từng đề.
- Không thay đổi giao diện Đề 3 hiện tại.
- Tránh truyền props quá nhiều tầng nếu không cần thiết.

### Bước 4 – Tách Metadata và Validation khỏi `Root.tsx`

- Kiểm tra logic metadata, audio duration, frame calculation và validation hiện tại.
- Chuyển các phần này sang module riêng phù hợp.
- Giữ `Root.tsx` tập trung vào đăng ký Composition.
- Metadata phải hoạt động theo exam configuration.
- Validation kiểm tra dữ liệu, audio path, đáp án, transcript và các điều kiện cần thiết.
- Không thay đổi FPS, duration hoặc timeline hiện tại.

### Bước 5 – Tổ chức lại Video Templates

Gom các template vào:

- `videos/part1/quiz`
- `videos/part1/compilation`

Đây mới là Part 1 của đề HSK; chưa tạo template Part 2/3 khi chưa có yêu cầu.

Yêu cầu:

- Quiz template hỗ trợ từng câu hỏi riêng lẻ.
- Compilation template hỗ trợ nhiều câu hỏi trong một video.
- Cả hai sử dụng chung exam data/config.
- Giữ nguyên các composition ID hiện tại.
- Không duplicate timeline logic không cần thiết.
- Chỉ tách shared components khi thực sự được dùng chung hoặc có lợi ích rõ ràng.

### Bước 6 – Mở rộng Render và Validation Scripts

Cập nhật scripts để hỗ trợ mã đề (`examId`).

Ví dụ mục tiêu:

```bash
npm run render -- --exam de3
npm run render -- --exam de4
npm run validate -- --exam de3
```

Đây chỉ là cú pháp mong muốn. Hãy kiểm tra scripts hiện tại và đề xuất cách triển khai tương thích với Remotion.

Yêu cầu:

- Hỗ trợ chọn đề qua tham số.
- Không hardcode Đề 3.
- Giữ nguyên các lệnh render cũ đang hoạt động.
- Có thông báo lỗi rõ ràng nếu mã đề không hợp lệ.
- Hỗ trợ render Quiz và Compilation.
- Không làm mất khả năng xuất video ở các độ phân giải hiện có.

### Bước 7 – Tối ưu Shared UI và Hooks (chỉ khi cần)

Sau khi hoàn thành 6 bước đầu, đánh giá:

- Component nào thực sự nên dùng chung?
- Logic nào nên tách thành custom hook?
- Logic nào nên giữ trong component?
- Có duplicate code nào đáng kể?
- Việc tách thêm có làm code khó hiểu hơn không?

Chỉ thực hiện nếu có lợi ích rõ ràng. Không cố gắng tạo abstraction cho mọi component.

## 4. Quy trình thực hiện bắt buộc

**Không thực hiện cả 7 bước cùng lúc.**

Trước tiên:

1. Review cấu trúc dự án hiện tại.
2. Đọc `plan.md` và đối chiếu với source code thực tế.
3. Xác định các dependency đang gắn chặt với Đề 3.
4. Đề xuất cấu trúc thư mục mục tiêu.
5. Xác định những file cần thay đổi ở từng bước.
6. Chỉ bắt đầu thực hiện Bước 1.

Sau mỗi bước:

- Liệt kê các file đã tạo, sửa hoặc di chuyển.
- Giải thích ngắn gọn lý do thay đổi.
- Chạy TypeScript check, lint và validation phù hợp.
- Đối chiếu Composition ID cũ.
- Đối chiếu metadata trước và sau thay đổi: FPS, resolution, durationInFrames và các thông số liên quan.
- Render video mẫu hoặc kiểm tra bằng phương pháp tương đương khi có thể.
- Đảm bảo kết quả không thay đổi ngoài phạm vi đã thống nhất.
- Nếu có lỗi, sửa trong phạm vi bước hiện tại trước khi tiếp tục.
- Cập nhật `plan.md` với tiến độ và kết quả kiểm tra.
- Báo cáo kết quả và **chờ tôi xác nhận trước khi chuyển sang bước tiếp theo**.

Không tự động thực hiện bước kế tiếp.

## 5. Quy tắc bảo toàn code hiện tại

- Không xóa hoặc ghi đè chức năng đang hoạt động.
- Không đổi tên Composition ID hiện tại.
- Không thay đổi nội dung dữ liệu HSK.
- Không thay đổi thời lượng audio, countdown, answer reveal, transcript hoặc outro.
- Không thay đổi kết quả hiển thị video nếu không được yêu cầu.
- Không sửa những file không liên quan.
- Không thêm thư viện khi chưa giải thích lý do.
- Nếu cần thay đổi breaking change, phải giải thích và xin xác nhận trước.
- Ưu tiên backward compatibility.

## 6. Tiêu chí hoàn thành

Refactor được xem là thành công khi:

- Đề 3 vẫn hoạt động như trước.
- Có thể thêm Đề 4 mà không phải chỉnh sửa template hoặc timeline dùng chung.
- Quiz và Compilation có thể nhận dữ liệu từ nhiều đề.
- Metadata và validation không phụ thuộc vào Đề 3.
- Render scripts hỗ trợ lựa chọn đề.
- Không có duplicate code đáng kể.
- Code có cấu trúc rõ ràng và phù hợp Junior Developer.
- TypeScript, lint, validation và các bài kiểm tra tương ứng đều đạt.

## 7. Yêu cầu bắt đầu

**Chỉ áp dụng phần này cho lần refactor đầu trên repository chưa thực hiện các bước trên. Với source hiện tại, dùng trạng thái đầu file và yêu cầu mới nhất; không tự chạy lại PHASE 0/Bước 1.**

**Khi bắt đầu refactor lần đầu: chỉ thực hiện PHASE 0 – Review & Planning.**

Hãy trả lời theo cấu trúc:

1. Đánh giá kiến trúc hiện tại.
2. Những điểm đang phụ thuộc vào `de3.ts`.
3. Cấu trúc thư mục đề xuất.
4. Danh sách file cần thay đổi trong từng bước.
5. Rủi ro và phương án bảo toàn behavior.
6. Kế hoạch kiểm tra metadata/render regression.
7. Đề xuất triển khai Bước 1.

**Chưa chỉnh sửa bất kỳ file nào trong PHASE 0.**

Sau khi trình bày kế hoạch, hãy chờ tôi xác nhận mới bắt đầu refactor.
