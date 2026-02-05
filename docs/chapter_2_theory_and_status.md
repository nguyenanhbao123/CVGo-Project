# CHƯƠNG 2: CƠ SỞ LÝ THUYẾT VÀ KHẢO SÁT HIỆN TRẠNG

## 2.1 Cơ sở lý thuyết và công nghệ áp dụng

### 2.1.1 Cơ sở lý thuyết về hệ thống quản trị tuyển dụng
*   **Mô hình tương tác đa bên (Multi-sided Platform):** Nghiên cứu lý thuyết về việc kết nối các nhóm đối tượng có nhu cầu tương hỗ (ứng viên cần việc, doanh nghiệp cần người). CVGo áp dụng mô hình này để tạo ra giá trị thông qua việc giảm thiểu chi phí tìm kiếm thông tin cho cả hai bên.
*   **Quy trình chuẩn hóa hồ sơ năng lực (Resume/CV Standardization):** Nghiên cứu các tiêu chuẩn chung của một bản CV chuyên nghiệp theo tiêu chuẩn quốc tế để xây dựng bộ khung (Template) cho hệ thống, giúp dữ liệu hóa thông tin ứng viên một cách khoa học thay vì chỉ là các tệp tin văn bản rời rạc.

### 2.1.2 Công nghệ phát triển giao diện (Frontend Stack)
Dự án sử dụng nền tảng **Angular 16+**, một framework mạnh mẽ cho phép xây dựng ứng dụng trang đơn (Single Page Application - SPA) với hiệu suất tối ưu:
*   **HTML5:** Cung cấp cấu trúc ngữ nghĩa (Semantic HTML) cho giao diện, tối ưu hóa SEO và khả năng truy cập.
*   **SCSS:** Sử dụng tiền xử lý CSS để quản lý mã nguồn giao diện thông qua biến, lồng mã và mixins.
*   **TypeScript:** Giúp quản lý mã nguồn chặt chẽ và giảm thiểu lỗi.
*   **RxJS:** Áp dụng tư duy lập trình phản ứng (Reactive Programming) để xử lý luồng dữ liệu bất đồng bộ.
*   **Angular Material & Bootstrap 5:** Kết hợp để tạo ra giao diện chuẩn và responsive.
*   **Chart.js (ng2-charts):** Trực quan hóa số liệu thống kê.

### 2.1.3 Công nghệ xử lý logic và máy chủ (Backend Stack)
Hệ thống sử dụng ngôn ngữ **Python** với framework **Flask (3.0.0)**:
*   **SQLAlchemy & Flask-Migrate:** ORM để tương tác với cơ sở dữ liệu.
*   **Flask-JWT-Extended:** Quản lý xác thực và phân quyền qua Token.
*   **AI và Phân tích dữ liệu:** Sử dụng **scikit-learn**, **NLTK**, và **TF-IDF** để phân tích văn bản, tính toán độ tương đồng (**Cosine Similarity**) cho tính năng gợi ý việc làm.
*   **Redis:** Bộ nhớ đệm (Caching) để tăng tốc độ truy xuất.

### 2.1.4 Quản trị cơ sở dữ liệu
Hệ thống tin dùng **MySQL 8.0**:
*   **InnoDB:** Hỗ trợ Transactions và Foreign Keys (CASCADE).
*   **FULLTEXT Index:** Tối ưu hóa tìm kiếm văn bản.
*   **Views:** Đơn giản hóa truy vấn phức tạp.
*   **utf8mb4:** Hỗ trợ tiếng Việt đầy đủ.

### 2.1.5 Công cụ hỗ trợ và môi trường phát triển
*   **Git:** Quản lý phiên bản mã nguồn.
*   **Visual Studio / VS Code:** Môi trường phát triển tích hợp (IDE).

## 2.2 Khảo sát các hệ thống/phần mềm/giải pháp tương tự

### 2.2.1 Nhóm các Website tuyển dụng truyền thống (Job Portals)
(VietnamWorks, Vieclam24h, CareerLink)
*   **Ưu điểm:** Mạng lưới lớn, bộ lọc đa dạng, uy tín lâu năm.
*   **Nhược điểm:** Cơ chế "Search & Apply" thủ công, lọc hồ sơ dựa trên keyword đơn thuần, dễ bỏ sót ứng viên tiềm năng.

### 2.2.2 Các công cụ thiết kế hồ sơ chuyên dụng (Canva, Novoresume)
*   **Ưu điểm:** Mẫu thiết kế đẹp, linh hoạt bố cục.
*   **Nhược điểm:** Thiếu kết nối thị trường lao động, dữ liệu tĩnh (PDF/Ảnh) khó phân tích tự động.

### 2.2.3 Vị thế và hướng tiếp cận của CVGo
CVGo là giải pháp dung hòa:
*   **Tích hợp "Tất cả trong một":** Tạo CV và ứng tuyển trên cùng nền tảng.
*   **Thông minh hóa dữ liệu:** Phân tích sự tương đồng giữa năng lực ứng viên và JD bằng AI (scikit-learn, TF-IDF).
*   **Quản trị đa chiều:** Không gian riêng cho Công ty và Admin.
*   **Đánh giá dựa trên kỹ năng (Skill-based matching):** Trọng tâm vào kỹ năng và tiềm năng.

## 2.3 Hạn chế của các giải pháp hiện có
1.  **Thiếu tính cá nhân hóa trong công cụ tạo hồ sơ:** Mẫu cứng nhắc, bộ lọc từ khóa loại bỏ nhầm ứng viên.
2.  **Sự rời rạc giữa thiết kế và ứng tuyển:** Quy trình xuất/nhập file thủ công làm "đóng băng" dữ liệu.
3.  **Độ trễ và tính chính xác trong kết nối (Matching Gap):** Thiếu phân tích ngữ nghĩa (Semantic Analysis). -> **CVGo giải quyết bằng TF-IDF và NLTK.**
4.  **Rào cản với người dùng chưa đăng ký:** Yêu cầu đăng ký sớm làm giảm trải nghiệm.
5.  **Quản trị thương hiệu doanh nghiệp mờ nhạt:** Thiếu công cụ quản lý chuyên sâu cho doanh nghiệp.

## 2.4 Định hướng giải pháp cho đồ án

### 2.4.1 Giải pháp về kiến trúc và phân quyền đa tác nhân
Hệ thống quản trị tập trung, phân quyền linh hoạt cho 4 nhóm: **Candidate**, **Company**, **Admin**, **Guest**.

### 2.4.2 Giải pháp kỹ thuật và công nghệ tích hợp
Bộ ba **Angular - Flask - MySQL** đảm bảo frontend chuyên nghiệp, backend linh hoạt và dữ liệu bền vững.

### 2.4.3 Giải pháp thông minh hóa và xử lý dữ liệu
*   **Số hóa CV:** Lưu trữ dữ liệu cấu trúc trong MySQL.
*   **Hỗ trợ gợi ý bằng AI/ML:** Sử dụng **TF-IDF** và **Cosine Similarity** để tính độ tương đồng.
*   **Trực quan hóa thông tin:** Báo cáo số liệu dưới dạng đồ thị.
