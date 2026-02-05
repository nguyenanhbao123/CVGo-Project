# CVGo Project

CVGo là nền tảng tuyển dụng thông minh, giúp kết nối sinh viên và doanh nghiệp một cách hiệu quả thông qua công nghệ AI. Hệ thống không chỉ hỗ trợ tìm kiếm việc làm mà còn cung cấp các công cụ tiên tiến như phỏng vấn AI và hệ thống gợi ý việc làm dựa trên năng lực.

##  Tính Năng Chính

### Cho Sinh Viên
*   **Tìm Kiếm Việc Làm:** Tìm kiếm và lọc tin tuyển dụng theo địa điểm, mức lương, ngành nghề.
*   **Smart Matching:** Hệ thống tự động gợi ý các công việc phù hợp nhất dựa trên kỹ năng và hồ sơ của sinh viên (sử dụng thuật toán AI/ML).
*   **Ứng Tuyển Online:** Nộp hồ sơ nhanh chóng và theo dõi trạng thái ứng tuyển.
*   **Phỏng Vấn AI:** Tham gia phỏng vấn mô phỏng với AI để luyện tập và nhận đánh giá chi tiết về câu trả lời.
*   **Quản Lý Hồ Sơ:** Tạo và cập nhật CV, quản lý các kỹ năng cá nhân.

###  Cho Doanh Nghiệp
*   **Đăng Tin Tuyển Dụng:** Quản lý các bài đăng tuyển dụng dễ dàng.
*   **Quản Lý Ứng Viên:** Xem danh sách ứng viên, duyệt hồ sơ và sắp xếp lịch phỏng vấn.
*   **Thống Kê:** Xem báo cáo hiệu quả tuyển dụng.

###  Quản Trị Viên (Admin)
*   Quản lý người dùng (Sinh viên, Doanh nghiệp).
*   Quản lý danh mục kỹ năng, ngành nghề.
*   Giám sát hoạt động của hệ thống.

##  Công Nghệ Sử Dụng

Dự án được xây dựng theo mô hình Client-Server hiện đại:

### Frontend
*   **Framework:** Angular 17
*   **UI/UX:** Angular Material, Bootstrap, SCSS.
*   **Thư viện khác:** Chart.js (Biểu đồ thống kê), SweetAlert2 (Thông báo đẹp mắt), ngx-toastr.

### Backend
*   **Ngôn ngữ:** Python
*   **Framework:** Flask (Web API).
*   **Database:** MySQL.
*   **ORM:** SQLAlchemy.
*   **AI & Data Science:**
    *   **Scikit-learn:** Xử lý và gợi ý việc làm (Job Matching).
    *   **NLTK:** Xử lý ngôn ngữ tự nhiên.
    *   **AI Integration:** Tích hợp Ollama cho tính năng Chatbot và Phỏng vấn AI.
Thuật Toán Gợi Ý Việc Làm (AI Matching System)

Hệ thống sử dụng thuật toán tính điểm đa chiều để đánh giá độ phù hợp giữa Sinh viên và Công việc, với công thức tổng quát:

> **Overall Score = (Skill × 40%) + (Text Similarity × 25%) + (Education × 20%) + (Experience × 15%) + Location Bonus**

Điểm tối đa là **100**. Chi tiết từng thành phần:

### 1. Skill Match Score (40%) - Quan trọng nhất
Đánh giá mức độ trùng khớp giữa kỹ năng của sinh viên và kỹ năng công việc yêu cầu.
*   **Công thức:** `(Số lượng kỹ năng trùng / Tổng kỹ năng yêu cầu) * 100`
*   Ví dụ: Job yêu cầu 5 skill, sinh viên có 3 skill trùng -> 60 điểm.

### 2. Text Similarity (25%) - Phân tích AI
Sử dụng **TF-IDF** và **Cosine Similarity** để so sánh mức độ tương đồng về mặt nội dung văn bản.
*   **Đầu vào Sinh viên:** Bio, Chuyên ngành, Danh sách kỹ năng.
*   **Đầu vào Công việc:** Tiêu đề, Mô tả công việc (JD), Yêu cầu chi tiết.
*   AI sẽ tự động phát hiện các từ khóa ẩn và ngữ cảnh để tính điểm.

### 3. Education Score (20%) - Học vấn
Dựa trên **GPA** và **Chuyên ngành**:
*   **GPA:** >= 3.5 (+60đ), >= 3.0 (+40đ), >= 2.5 (+20đ).
*   **Chuyên ngành:** Đúng chuyên ngành (+40đ), Liên quan (+20đ).

### 4. Experience Score (15%) - Kinh nghiệm
So sánh số năm kinh nghiệm thực tế của sinh viên với yêu cầu của công việc.
*   Quy đổi thời gian thực tập/làm việc thành Level (0-5).
*   Nếu đáp ứng đủ hoặc vượt yêu cầu -> 100 điểm thành phần này.

### 5. Location Bonus (+10 điểm)
Cộng thẳng **10 điểm** vào tổng nếu Sinh viên và Doanh nghiệp ở cùng Tỉnh/Thành phố.

##  Hướng Dẫn Cài Đặt

### Yêu Cầu Hệ Thống
*   **Node.js:** v18 trở lên.
*   **Python:** 3.10 trở lên.
*   **MySQL Server:** 8.0 trở lên.

### 1. Cài Đặt Database
1.  Tạo cơ sở dữ liệu mới trong MySQL tên là `cvgo`.
2.  Import file `sql.sql` (nằm ở thư mục gốc của dự án) vào cơ sở dữ liệu vừa tạo để khởi tạo cấu trúc bảng và dữ liệu mẫu.

### 2. Cấu Hình Backend
1.  Di chuyển vào thư mục `backend`:
    ```bash
    cd backend
    ```
2.  Tạo môi trường ảo (Virtual Environment):
    ```bash
    python -m venv .venv
    ```
3.  Kích hoạt môi trường ảo:
    *   **Windows:** `.venv\Scripts\activate`
    *   **macOS/Linux:** `source .venv/bin/activate`
4.  Cài đặt các thư viện:
    ```bash
    pip install -r requirements.txt
    ```
5.  Tạo file `.env` tại thư mục `backend` với cấu hình sau (thay đổi thông tin cho phù hợp với máy của bạn):
    ```env
    DATABASE_USER=root
    DATABASE_PASSWORD=your_password
    DATABASE_HOST=localhost
    DATABASE_PORT=3306
    DATABASE_NAME=cvgo

    JWT_SECRET_KEY=your_secret_key
    FLASK_ENV=development
    
    # Cấu hình AI (Ví dụ với Ollama)
    OLLAMA_MODEL=llama3.2:1b
    OLLAMA_URL=http://localhost:11434/api/chat
    ```
6.  Chạy Server:
    ```bash
    python run.py
    ```
    Backend sẽ khởi chạy tại: `http://localhost:5000`

### 3. Cấu Hình Frontend
1.  Di chuyển vào thư mục `frontend`:
    ```bash
    cd frontend
    ```
2.  Cài đặt dependencies:
    ```bash
    npm install
    ```
3.  Chạy ứng dụng:
    ```bash
    ng serve
    ```
4.  Mở trình duyệt và truy cập: `http://localhost:4200`

##  Script Hỗ Trợ
*   **Seed Data:** Nếu cần tạo dữ liệu mẫu, bạn có thể chạy script `seed.py` trong thư mục backend (sau khi đã cấu hình DB).

##  Tác Giả & Đóng Góp
Dự án được phát triển bởi đội ngũ CVGo. Mọi đóng góp và báo lỗi xin vui lòng tạo Issue hoặc Pull Request trên GitHub.
