# TASK — Review Project Architecture & Visualize Code Flow

## 1. Mục tiêu

Review toàn bộ source code của dự án **Remotion VideoHSK (React + TypeScript + Remotion)**, đặc biệt là nội dung file `architecture-diagram.md` và file `cautruc.md`.

Bổ sung các sơ đồ trực quan để mô tả chi tiết kiến trúc, luồng thực thi code, mối quan hệ giữa các module, component, function, type, configuration và data.

Mục tiêu là giúp Junior Developer dễ dàng đọc hiểu, bảo trì và mở rộng dự án trong tương lai.

## 2. Yêu cầu review

- Đọc toàn bộ file `cautruc.md` va `architecture-diagram.md`.
- Kiểm tra cấu trúc thư mục và source code thực tế.
- Đối chiếu tài liệu hiện tại với implementation.
- Xác định trách nhiệm của từng module.
- Xác định module nào import, gọi hoặc phụ thuộc vào module nào.
- Phân tích luồng truyền dữ liệu, props, configuration và theme.
- Xác định entry point, thứ tự khởi tạo và luồng thực thi.
- Phân biệt logic dùng chung và logic riêng của từng đề thi.
- Cập nhật những nội dung mô tả chưa chính xác hoặc đã lỗi thời.

## 3. Bổ sung sơ đồ bằng Mermaid

Sử dụng Mermaid để vẽ các sơ đồ trực tiếp trong file `cautruc.md`hoặc `architecture-diagram.md` hoặc chọn vị trí tạo file thích hợp trong dự án .

### 3.1. Overall Architecture Diagram

Sơ đồ kiến trúc tổng thể của dự án, thể hiện mối quan hệ giữa:

- Entry Point
- Root / Composition Registration
- Exam Registry
- Exam Configuration
- Question Data
- Types
- Theme System
- Metadata
- Validation
- Video Templates
- UI Components
- Audio / Assets
- Render Scripts

### 3.2. Module Dependency Diagram

Mô tả chi tiết mối quan hệ phụ thuộc giữa các module.

Mỗi đường liên kết cần ghi rõ ý nghĩa:

- imports
- calls
- registers
- provides data
- passes props
- uses configuration
- returns result

Thể hiện rõ module nào là nguồn dữ liệu, module nào xử lý logic và module nào chịu trách nhiệm hiển thị.

### 3.3. Code Execution Flow

Vẽ sơ đồ luồng thực thi code từ khi khởi động Remotion Studio cho đến khi video được hiển thị hoặc render.

Làm rõ:

- File nào được thực thi đầu tiên?
- Function nào được gọi tiếp theo?
- Exam Registry được sử dụng như thế nào?
- Composition ID được tạo ở đâu?
- Metadata được tính toán khi nào?
- Data, theme và configuration được truyền vào video template như thế nào?
- Component nào chịu trách nhiệm hiển thị kết quả cuối cùng?

Sử dụng tên file và tên function thực tế trong source code.

### 3.4. Data Flow Diagram

Mô tả luồng dữ liệu từ nguồn đến giao diện video:

Question Data → Exam Configuration → Exam Registry → Composition → Video Template → UI Components.

Giải thích chi tiết:

- Dữ liệu đầu vào.
- Kiểu dữ liệu TypeScript.
- Quá trình xử lý và chuyển đổi dữ liệu.
- Props được truyền giữa các component.
- Dữ liệu đầu ra.

Điều chỉnh sơ đồ theo implementation thực tế, không mặc định luồng ví dụ trên là chính xác.

### 3.5. Quiz Video Flow

Vẽ sơ đồ riêng cho quá trình tạo video trắc nghiệm từng câu hỏi.

Làm rõ:

- Question Data.
- Audio Duration.
- Metadata Calculation.
- Timeline / Frame Calculation.
- Intro.
- Question and Choices.
- Countdown.
- Answer Reveal.
- Transcript.
- Outro.

Chỉ mô tả các giai đoạn thực sự tồn tại trong source code.

### 3.6. Compilation Video Flow

Vẽ sơ đồ riêng cho video tổng hợp nhiều câu hỏi.

Mô tả:

- Intro.
- Danh sách câu hỏi.
- Audio từng câu.
- Countdown giữa các câu.
- Answer Section.
- Transcript.
- Vocabulary.
- Outro.
- Cách tính tổng durationInFrames.
- Cách sắp xếp Sequence và timeline.

### 3.7. Theme & Configuration Flow

Mô tả mối quan hệ giữa:

- Base Theme.
- Theme Factory.
- Exam-specific Theme.
- Color Overrides.
- Background Assets.
- Portrait / Landscape Configuration.
- Video Templates.
- UI Components.

Giải thích thứ tự áp dụng configuration, giá trị mặc định và cơ chế override.

### 3.8. Function Call & Sequence Diagram

Sử dụng Mermaid Sequence Diagram để mô tả thứ tự gọi các function quan trọng.

Với mỗi function chính, cần giải thích:

- Được định nghĩa trong file nào?
- Được gọi từ đâu?
- Nhận tham số gì?
- Xử lý chức năng gì?
- Trả về kết quả gì?
- Kết quả được module nào sử dụng tiếp theo?

### 3.9. New Exam Integration Flow

Vẽ sơ đồ hướng dẫn quá trình thêm một đề thi mới, ví dụ `de5.ts`, `de6.ts`, `de7.ts`, `de8.ts`.

Xác định:

- File cần tạo mới.
- File cần cập nhật.
- Data và configuration cần cung cấp.
- Module và component được tái sử dụng.
- Quy trình validation.
- Quy trình đăng ký Composition.
- Quy trình render video.

## 4. Bảng mô tả mối quan hệ chức năng

Bổ sung bảng tài liệu cho các module và function quan trọng với các cột:

| Module / File | Function / Component | Responsibility | Input | Output | Dependencies | Used By |
| ------------- | -------------------- | -------------- | ----- | ------ | ------------ | ------- |

Giải thích rõ trách nhiệm của từng thành phần, tránh chỉ liệt kê tên file.

## 5. Yêu cầu trình bày

- Viết tài liệu bằng tiếng Việt, giữ nguyên thuật ngữ kỹ thuật tiếng Anh.
- Sử dụng Mermaid Flowchart, Sequence Diagram và Class Diagram khi phù hợp.
- Chia sơ đồ lớn thành các sơ đồ nhỏ theo từng chức năng.
- Sử dụng tên file, function, component và type thực tế.
- Có chú thích và giải thích bên dưới mỗi sơ đồ.
- Phân biệt luồng import dependency, luồng thực thi và luồng truyền dữ liệu.
- Trình bày trực quan, dễ hiểu cho Junior Developer.
- Tránh sơ đồ quá phức tạp hoặc các đường liên kết chồng chéo.
- Không suy đoán những chức năng chưa tồn tại.

## 6. Ràng buộc

- Chỉ review source code và cập nhật tài liệu `cautruc.md` hoặc `architecture-diagram.md`.
- Không refactor hoặc thay đổi source code.
- Không thay đổi business logic.
- Không thay đổi Composition ID.
- Không thay đổi cấu trúc thư mục.
- Không thay đổi kết quả render hiện tại.
- Giữ lại những nội dung tài liệu cũ còn chính xác.
- Nếu phát hiện vấn đề kiến trúc, ghi vào mục Architecture Issues & Recommendations, chưa thực hiện sửa đổi.

## 7. Kết quả mong muốn

Sau khi hoàn thành, chọn 1 trong 2 file `cautruc.md` và `architecture-diagram.md` chỉ giữ lại 1 file để trở thành tài liệu Architecture & Code Flow hoàn chỉnh, giúp Developer có thể:

1. Hiểu kiến trúc tổng thể của dự án.
2. Biết từng module chịu trách nhiệm gì.
3. Biết các module và function liên kết với nhau như thế nào.
4. Theo dõi toàn bộ luồng thực thi code.
5. Hiểu cách dữ liệu được truyền và xử lý.
6. Hiểu cách video được tạo và render.
7. Biết cách thêm đề thi mới mà không ảnh hưởng logic dùng chung.
8. Dễ dàng debug, bảo trì và mở rộng dự án.

Sau khi cập nhật tài liệu, hãy kiểm tra lại tính chính xác của các sơ đồ Mermaid và báo cáo ngắn gọn những nội dung đã bổ sung, những điểm chưa xác minh được và các vấn đề kiến trúc phát hiện trong quá trình review
