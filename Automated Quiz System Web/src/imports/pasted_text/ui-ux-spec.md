# Tài liệu Đặc tả Chi tiết Màn hình Giao diện (UI/UX)
**Dự án:** Hệ thống Ôn thi Trắc nghiệm

---

## 1. NHÓM XÁC THỰC (AUTHENTICATION)

### 1.1. Màn hình Đăng nhập (Login)
* **Logo & Tiêu đề:** Chào mừng quay lại.
* **Form nhập liệu:**
    * Input `Email` (có placeholder, validate định dạng email).
    * Input `Mật khẩu` (có icon con mắt để ẩn/hiện mật khẩu).
* **Thao tác phụ:**
    * Checkbox `Ghi nhớ đăng nhập`.
    * Text link `Quên mật khẩu?` (căn phải).
* **Nút hành động chính (Primary Action):** Nút `Đăng nhập` (trạng thái loading khi đang xử lý).
* **Chuyển hướng:** Dòng chữ "Chưa có tài khoản? `Đăng ký ngay`".

### 1.2. Màn hình Đăng ký (Register)
* **Logo & Tiêu đề:** Tạo tài khoản mới.
* **Form nhập liệu:**
    * Input `Họ và tên`.
    * Input `Email`.
    * Input `Mật khẩu` (có thanh hiển thị độ mạnh mật khẩu: Yếu/Trung bình/Mạnh).
    * Input `Xác nhận mật khẩu`.
* **Nút hành động chính:** Nút `Đăng ký`.
* **Chuyển hướng:** Dòng chữ "Đã có tài khoản? `Đăng nhập`".

### 1.3. Màn hình Quên mật khẩu
* **Nội dung:** Thông báo hướng dẫn người dùng nhập email để nhận link khôi phục.
* **Form nhập liệu:** Input `Email`.
* **Nút hành động:** Nút `Gửi yêu cầu`.
* **Chuyển hướng:** Link `Quay lại đăng nhập`.

---

## 2. NHÓM NGƯỜI DÙNG (HỌC SINH / SINH VIÊN)

*Lưu ý: Các màn hình từ 2.1 đến 2.6 dùng chung một Layout bao gồm Global Header và Global Footer.*
* **Global Header:** Logo (trái), Menu Navigation [Trang chủ, Ôn tập, Thi trắc nghiệm, Tài liệu] (giữa), Thanh tìm kiếm + Icon Chuông thông báo + Dropdown Avatar User [Hồ sơ, Lịch sử thi, Đăng xuất] (phải).
* **Global Footer:** Cột thông tin giới thiệu, Cột link liên kết, Cột thông tin liên hệ, Dòng Copyright.

### 2.1. Trang chủ (Home)
* **Hero Banner:** Hình ảnh minh họa học tập, Câu slogan, Nút CTA `Bắt đầu ôn thi ngay`.
* **Section Thống kê:** 4 block hiển thị số liệu (Ví dụ: 10k+ Học viên, 500+ Đề thi, 50+ Môn học).
* **Section Môn học nổi bật:** Grid các Card môn học (Mỗi card gồm: Icon môn, Tên môn, Số lượng đề thi/bài học).
* **Section Đề thi mới nhất:** Carousel hoặc Grid các Card đề thi (Mỗi card gồm: Tên đề, Tag Môn học, Thời gian, Số câu hỏi, Nút `Làm bài`).

### 2.2. Danh sách Môn học (Ôn tập)
* **Thanh công cụ (Toolbar):** Ô tìm kiếm môn học, Dropdown Lọc theo khối/ngành (nếu có).
* **Nội dung chính:** Grid các Card môn học.
* **Phân trang (Pagination):** Các nút 1, 2, 3, Next, Prev.

### 2.3. Chi tiết Môn học
* **Breadcrumb:** Trang chủ > Ôn tập > [Tên môn học].
* **Header Môn học:** Tên môn, Mô tả ngắn, Thanh tiến độ ôn tập (Progress bar - hiển thị % đã học).
* **Danh sách Bài học/Chủ đề:** Dạng Accordion (menu thả xuống) hoặc Danh sách. Mỗi item hiển thị Tên bài học, Trạng thái (chưa xem/đã xem), Icon Play (nếu là video) hoặc Icon Document (nếu là lý thuyết).

### 2.4. Đọc Bài học / Lý thuyết
* **Cột trái (Nội dung bài):** Tiêu đề bài, Nội dung text (Rich text format), Hình ảnh minh họa, Video nhúng (nếu có). Nút `Bài trước` / `Bài tiếp theo` ở cuối trang.
* **Cột phải (Mục lục bài học):** Danh sách các bài trong cùng chương để chuyển đổi nhanh.

### 2.5. Danh sách Đề thi
* **Bộ lọc (Sidebar hoặc Topbar):** Select Box chọn Môn học, Trạng thái (Đã làm/Chưa làm), Độ khó (Dễ/TB/Khó).
* **Danh sách (List/Grid):** Card đề thi hiển thị rõ: Tiêu đề, Thời gian (VD: 45 phút), Số câu (VD: 40 câu), Trạng thái điểm số cao nhất đã đạt (nếu đã từng làm).

### 2.6. Tổng quan Đề thi (Trang chuẩn bị thi)
* **Khối thông tin chính:** Tên đề thi, Môn học, Thời gian làm bài, Số lượng câu hỏi, Mô tả đề.
* **Khối quy chế thi:** Các gạch đầu dòng lưu ý (Không làm mới trang, tự động nộp khi hết giờ...).
* **Hành động chính:** Nút `BẮT ĐẦU LÀM BÀI` (Kích thước lớn, nổi bật).

### 2.7. Giao diện Làm bài thi (Core Exam UI - KHÔNG có Footer/Header thông thường)
* **Top Bar (Dính cố định trên cùng):**
    * Trái: Tên đề thi, Nút `Thoát` (có popup cảnh báo mất kết quả).
    * Giữa: Đồng hồ đếm ngược (Countdown) với kích thước lớn, chuyển đỏ khi còn < 5 phút.
    * Phải: Nút `NỘP BÀI` (Nổi bật).
* **Khu vực Nội dung câu hỏi (Chiếm 70% màn hình - Cột trái):**
    * Tiêu đề câu hỏi (Ví dụ: "Câu 5/40:").
    * Nội dung text của câu hỏi + Hình ảnh đính kèm (nếu có).
    * Danh sách 4 đáp án dạng Radio Button (A, B, C, D) có thể click vào toàn bộ dòng để chọn.
    * Nút điều hướng: `< Câu trước` và `Câu tiếp >`.
* **Khu vực Danh sách câu (Chiếm 30% màn hình - Cột phải):**
    * Tiêu đề: Bảng câu hỏi.
    * Grid các ô vuông đánh số từ 1 đến N (Tổng số câu).
    * *Trạng thái màu sắc:* Màu xám (Chưa trả lời), Màu xanh (Đã trả lời), Nút đánh dấu/Cờ vàng (Flag) để xem lại sau. Có thể click vào số để nhảy đến câu tương ứng.

### 2.8. Modals trong lúc thi
* **Modal Nộp bài:** Tiêu đề "Xác nhận nộp bài". Nội dung: "Bạn đã làm 35/40 câu. Bạn còn 5 câu chưa làm. Bạn có chắc chắn muốn nộp?". Nút `Hủy` và `Đồng ý nộp`.
* **Modal Hết giờ:** Thông báo "Đã hết thời gian làm bài, hệ thống đang tự động nộp bài...". Nút `Xem kết quả` (hiển thị sau khi xử lý xong).

### 2.9. Kết quả Bài thi & Xem lại bài làm
* **Khối Thống kê điểm:** Vòng tròn điểm số (Ví dụ: 8.5/10), Điểm thi, Số câu đúng (màu xanh), Số câu sai (màu đỏ), Bỏ qua (màu xám), Thời gian hoàn thành.
* **Chi tiết bài làm (Cuộn xuống dưới):** * Hiển thị lại danh sách câu hỏi.
    * Câu trả lời của người dùng: Highlight nền (Xanh nếu đúng, Đỏ nếu sai).
    * Hiển thị icon check (✓) ở đáp án đúng thực sự.
    * Khối "Giải thích chi tiết": Box màu nhạt nằm dưới câu hỏi giải thích vì sao chọn đáp án đó.
* **Hành động:** Nút `Làm lại đề này` hoặc `Quay về danh sách đề`.

### 2.10. Hồ sơ cá nhân & Lịch sử
* **Tab Thông tin:** Avatar (có nút upload ảnh), Form Họ tên, Số điện thoại, Trường học. Nút `Lưu thay đổi`.
* **Tab Đổi mật khẩu:** Form 3 ô input, Nút `Đổi mật khẩu`.
* **Tab Lịch sử thi:** Data Table gồm các cột: Tên Đề Thi, Môn, Ngày làm, Điểm số, Hành động (Nút `Xem lại`).

---

## 3. NHÓM QUẢN TRỊ (ADMIN / GIÁO VIÊN)

*Layout chung cho Admin:* Cố định Sidebar bên trái (Menu điều hướng), Topbar bên trên (Avatar, Tên Admin, Nút Log out), và Khu vực Content ở giữa.

### 3.1. Dashboard (Tổng quan)
* **Thẻ thống kê nhanh (Widget cards):** Tổng Học viên, Tổng Đề thi, Tổng Câu hỏi, Lượt thi trong ngày.
* **Biểu đồ (Charts):** Biểu đồ cột (Bar chart) thể hiện số lượt thi 7 ngày gần nhất.
* **Bảng dữ liệu:** Bảng "Các lượt thi mới nhất" (Tên học viên, Đề thi, Điểm, Thời gian).

### 3.2. Quản lý Người dùng (Học viên & Giáo viên)
* **Toolbar:** Thanh tìm kiếm (theo tên/email), Nút `+ Thêm người dùng mới`.
* **Bảng dữ liệu (Table):** Cột ID, Avatar+Tên, Email, Vai trò (Admin/Teacher/Student), Ngày tạo, Trạng thái (Active/Banned), Cột Thao tác (Icon Sửa, Icon Xóa).
* **Modal Thêm/Sửa User:** Form nhập liệu cơ bản + Select box chọn Vai trò.

### 3.3. Quản lý Môn học
* **Toolbar:** Thanh tìm kiếm, Nút `+ Thêm môn học`.
* **Bảng dữ liệu:** ID, Ảnh bìa, Tên môn học, Tổng số câu hỏi, Tổng số đề thi, Thao tác.
* **Modal Thêm/Sửa Môn học:** Input Tên, Textarea Mô tả, Nút Upload ảnh bìa.

### 3.4. Quản lý Ngân hàng Câu hỏi
* **Bộ lọc nâng cao:** Lọc theo Môn học, Lọc theo Độ khó (Dễ/Trung bình/Khó/Vận dụng cao).
* **Toolbar:** Nút `+ Tạo câu hỏi tay`, Nút `Import từ File`.
* **Bảng dữ liệu:** ID, Trích đoạn câu hỏi (hiển thị 1 dòng), Môn, Độ khó, Thao tác.
* **Trang/Modal Chi tiết Thêm Câu hỏi (Rất quan trọng):**
    * Dropdown chọn Môn học, Chọn Độ khó.
    * Trình soạn thảo (Rich Text Editor) cho Nội dung câu hỏi (hỗ trợ chèn công thức Toán, Hình ảnh).
    * 4 Khối nhập Đáp án A, B, C, D (Mỗi khối có 1 Text input và 1 Radio button bên cạnh để check chọn đây là đáp án ĐÚNG).
    * Trình soạn thảo cho phần Giải thích chi tiết.
    * Nút `Lưu câu hỏi`.
* **Modal Import:** Vùng kéo thả file (Drag & drop) Excel/Word, Link tải file mẫu (Template), Nút `Thực hiện Import`, Bảng log hiển thị số câu thành công/lỗi.

### 3.5. Quản lý Đề thi
* **Bảng dữ liệu:** Tên đề, Môn học, Thời gian (phút), Số câu, Trạng thái (Draft/Published), Thao tác.
* **Trang Tạo Đề thi (Gồm 2 Tabs):**
    * **Tab 1 - Cấu hình chung:** Tên đề thi, Chọn môn học, Nhập thời gian làm bài, Nhập số lượng câu hỏi, Checkbox "Cho phép xem lại đáp án", Checkbox "Đảo câu hỏi/Đảo đáp án".
    * **Tab 2 - Xây dựng nội dung đề (2 tùy chọn):**
        * *Tùy chọn A (Thủ công):* Bảng danh sách câu hỏi có checkbox đầu dòng để Admin tự tick chọn những câu muốn đưa vào đề.
        * *Tùy chọn B (Tự động/Sinh đề ngẫu nhiên):* Form cấu hình: Nhập số câu Dễ (VD: 10), Nhập số câu Khó (VD: 5). Hệ thống tự bốc random từ ngân hàng.
    * Nút `Lưu nháp` và `Xuất bản đề thi`.

### 3.6. Quản lý Tài liệu
* **Bảng dữ liệu:** Tên file, Môn học, Dung lượng, Ngày tải lên, Thao tác.
* **Modal Upload:** Nút chọn file PDF, Input Tên hiển thị, Dropdown Môn học, Nút `Tải lên`.