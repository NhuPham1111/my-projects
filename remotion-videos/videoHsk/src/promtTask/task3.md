Hãy review toàn bộ source code của dự án Remotion HSK, đặc biệt là kiến trúc thư mục, cách đặt tên file, cách phân chia module và nội dung hai file `plan.md`, `cautruc.md`.

**Mục tiêu:** Xây dựng dự án lâu dài, dễ đọc, dễ bảo trì, dễ mở rộng và phù hợp với trình độ Junior Developer. Ưu tiên sự đơn giản, rõ ràng, nhất quán, tránh Overengineering.

### 1. Kiến trúc và tổ chức source code

- Giữ nguyên kiến trúc phân chia theo module hiện tại.
- Đảm bảo mỗi module có trách nhiệm rõ ràng.
- Không thay đổi kiến trúc tổng thể nếu không thực sự cần thiết.
- Kiểm tra các file có trách nhiệm tương tự hoặc nội dung quá nhỏ để đề xuất gộp lại nếu hợp lý.
- Ví dụ: cân nhắc gộp `de1Media.ts` vào `de1Exam.ts` và áp dụng tương tự cho các đề khác nếu không ảnh hưởng đến khả năng tái sử dụng.

### 2. Chuẩn hóa cách đặt tên file

Đổi tên các file có tên chung chung, dễ gây nhầm lẫn thành tên mô tả rõ domain và trách nhiệm.

Ví dụ:

- `exams/types.ts` → `exams/exam.types.ts`
- `themes/types.ts` → `themes/theme.types.ts`
- `compilation/types.ts` → `compilation/compilation.types.ts`
- `compilation/config.ts` → `compilation/compilationConfig.ts`
- `types/hsk.ts` → `types/hsk.types.ts`

Kiểm tra nội dung thực tế trước khi đổi tên, không áp dụng máy móc.

Đảm bảo quy ước đặt tên nhất quán trong toàn bộ dự án:

- Type: `*.types.ts`
- Configuration: `*Config.ts`
- Constants: `*.constants.ts`
- React Component: `PascalCase.tsx`
- Custom Hook: `use*.ts`
- Factory Function: `create*.ts`
- Registry: `*Registry.ts`

Cập nhật toàn bộ import, export và re-export liên quan sau khi đổi tên file.

### 3. Tối ưu chất lượng code

Áp dụng các nguyên tắc:

- KISS — giữ code đơn giản, dễ hiểu.
- DRY — hạn chế lặp lại code.
- YAGNI — không xây dựng chức năng chưa cần thiết.
- Separation of Concerns — phân tách trách nhiệm rõ ràng.
- Colocation — đặt các code liên quan gần nhau.

Đặc biệt:

- Không chia nhỏ file quá mức cần thiết.
- Không tạo thêm abstraction, helper, factory hoặc custom hook nếu chưa mang lại lợi ích rõ ràng.
- Không sử dụng kỹ thuật TypeScript quá phức tạp nếu có cách viết đơn giản hơn.
- Kiểm tra các import, export, type, function và file không còn được sử dụng.
- Hạn chế các dependency không cần thiết giữa các module.
- Ưu tiên code mà Junior Developer có thể đọc, hiểu và tự bảo trì.

### 4. Đảm bảo tính tương thích

Trong quá trình refactor, bắt buộc:

- Giữ nguyên logic nghiệp vụ.
- Giữ nguyên Composition ID hiện tại.
- Giữ nguyên đường dẫn output và các lệnh render đang sử dụng.
- Giữ nguyên dữ liệu câu hỏi, audio, theme và timing.
- Không làm thay đổi giao diện, nội dung hoặc kết quả render video.
- Không cài thêm thư viện nếu không thực sự cần thiết.
- Thực hiện thay đổi theo từng bước nhỏ để dễ kiểm tra và rollback.

### 5. Cập nhật tài liệu

**File `plan.md`:**

- Cập nhật mục tiêu và kế hoạch phát triển dự án.
- Ghi rõ những công việc đã hoàn thành.
- Ghi rõ những thay đổi vừa thực hiện.
- Liệt kê các công việc chưa hoàn thành.
- Đề xuất thứ tự ưu tiên cho các bước tiếp theo.
- Phân biệt công việc cần làm ngay và công việc có thể thực hiện sau.

**File `cautruc.md`:**

- Cập nhật cây thư mục thực tế sau khi refactor.
- Giải thích trách nhiệm của từng thư mục và các file quan trọng.
- Mô tả quy ước đặt tên file.
- Mô tả mối quan hệ giữa các module.
- Mô tả luồng dữ liệu từ Exam Config, Exam Registry đến Root, Quiz và Compilation.
- Hướng dẫn cách thêm một đề thi mới.
- Hướng dẫn cách mở rộng Part 2, Part 3 trong tương lai mà không tạo abstraction quá sớm.

Đảm bảo nội dung tài liệu phản ánh đúng source code thực tế, không mô tả những chức năng chưa được triển khai như thể đã hoàn thành.

### 6. Đánh giá những gì còn thiếu

Sau khi review, hãy chỉ rõ:

- Những điểm chưa hợp lý trong kiến trúc hiện tại.
- Những file có thể gộp hoặc cần tách riêng.
- Những đoạn code bị trùng lặp.
- Những dependency hoặc abstraction không cần thiết.
- Những type, validation, error handling hoặc test còn thiếu.
- Những vấn đề có thể phát sinh khi thêm nhiều đề thi hoặc phần thi mới.
- Những chức năng và tài liệu cần bổ sung.

Phân loại mức độ ưu tiên:

- **P0 — Critical:** Lỗi nghiêm trọng, cần xử lý ngay.
- **P1 — High:** Quan trọng đối với khả năng bảo trì và mở rộng.
- **P2 — Medium:** Nên cải thiện khi có thời gian.
- **P3 — Low:** Tối ưu tùy chọn, chưa cần thực hiện ngay.

Không tự động triển khai các chức năng mới ngoài phạm vi refactor. Chỉ ghi nhận và đề xuất trong `plan.md`.

### 7. Quy trình thực hiện

1. Review toàn bộ source code và tài liệu hiện tại.
2. Đưa ra nhận xét và danh sách thay đổi dự kiến.
3. Giải thích lý do của từng thay đổi.
4. Thực hiện refactor theo từng bước nhỏ.
5. Cập nhật các import và export liên quan.
6. Chạy TypeScript type checking, ESLint và các script validation hiện có.
7. Đối chiếu Composition ID, metadata, timing và render mẫu nếu môi trường cho phép.
8. Cập nhật `plan.md` và `cautruc.md`.
9. Báo cáo kết quả cuối cùng.

### 8. Báo cáo kết quả

Trình bày kết quả theo bảng:

| File/Module | Vấn đề trước đây | Thay đổi | Lý do | Trạng thái |
| ----------- | ---------------- | -------- | ----- | ---------- |

Đồng thời cung cấp:

- Danh sách file đã đổi tên.
- Danh sách file đã chỉnh sửa, gộp hoặc xóa.
- Cấu trúc thư mục sau refactor.
- Kết quả kiểm tra TypeScript, ESLint, validation và render.
- Những vấn đề chưa giải quyết được và lý do.
- Những công việc cần bổ sung theo mức độ ưu tiên.
- Đề xuất bước phát triển tiếp theo.

**Yêu cầu quan trọng:** Không refactor chỉ để code trông chuyên nghiệp hơn. Mọi thay đổi phải mang lại lợi ích thực tế về khả năng đọc, bảo trì, tái sử dụng hoặc mở rộng. Ưu tiên kiến trúc đơn giản nhưng đủ tốt để phát triển lâu dài.
