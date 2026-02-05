# TÀI LIỆU KỸ THUẬT: CƠ CHẾ AI MATCHING & PHỎNG VẤN AI

## 1. Cơ Chế AI Gợi Ý Việc Làm (AI Matching)

Hệ thống CVGo sử dụng kỹ thuật xử lý ngôn ngữ tự nhiên (NLP) để tính toán mức độ phù hợp giữa Hồ sơ năng lực của ứng viên (Student Profile) và Yêu cầu công việc (Job Description).

### 1.1 Công thức TF-IDF (Term Frequency-Inverse Document Frequency)
TF-IDF được sử dụng để chuyển đổi văn bản (Kỹ năng, Kinh nghiệm, Mô tả công việc) thành các vector đặc trưng số học, làm nổi bật các từ khóa quan trọng và giảm trọng số của các từ thông dụng ít ý nghĩa.

**Công thức tổng quát:**
$$TF-IDF(t, d, D) = TF(t, d) \times IDF(t, D)$$

Trong đó:
*   **$t$ (term):** Từ khóa cần tính.
*   **$d$ (document):** Văn bản hiện tại (ví dụ: Một bản CV).
*   **$D$ (corpus):** Tập hợp tất cả các văn bản (Tất cả CV và JD trong hệ thống).

**a. Tần xuất xuất hiện của từ ($TF$ - Term Frequency):**
Đo lường tần suất xuất hiện của từ $t$ trong văn bản $d$.
$$TF(t, d) = \frac{\text{Số lần từ } t \text{ xuất hiện trong } d}{\text{Tổng số từ trong } d}$$

**b. Nghịch đảo tần suất văn bản ($IDF$ - Inverse Document Frequency):**
Đo lường mức độ quan trọng của từ $t$. Các từ xuất hiện quá nhiều (như "và", "là", "của") sẽ có IDF thấp.
$$IDF(t, D) = \log \left( \frac{\text{Tổng số văn bản trong } D}{1 + \text{Số văn bản chứa từ } t} \right)$$
*(Cộng 1 để tránh lỗi chia cho 0)*

### 1.2 Độ tương đồng Cosine (Cosine Similarity)
Sau khi chuyển đổi cả CV và JD thành các vector TF-IDF, hệ thống sử dụng độ tương đồng Cosine để tính khoảng cách góc giữa hai vector này. Góc càng nhỏ (Cosine càng gần 1) thì nội dung càng tương đồng.

**Công thức:**
$$\text{Cosine Similarity}(A, B) = \frac{A \cdot B}{\|A\| \|B\|} = \frac{\sum_{i=1}^{n} A_i B_i}{\sqrt{\sum_{i=1}^{n} A_i^2} \sqrt{\sum_{i=1}^{n} B_i^2}}$$

Trong đó:
*   **$A$:** Vector đặc trưng của CV ứng viên.
*   **$B$:** Vector đặc trưng của Job Description.
*   **$A \cdot B$:** Tích vô hướng của hai vector.
*   **$\|A\|, \|B\|$:** Độ lớn (magnitude) của vector.

**Kết quả:** Giá trị trả về nằm trong khoảng $[0, 1]$.
*   Chuyển đổi sang phần trăm: $\text{Match Score} = \text{Cosine Similarity} \times 100\%$

---

## 2. Quy Trình Phỏng Vấn AI (AI Interview)

Hệ thống sử dụng **Google Gemini API** (Generative AI) để đóng vai nhà tuyển dụng ảo, phỏng vấn ứng viên theo ngữ cảnh cụ thể của công việc.

### 2.1 Luồng xử lý (Workflow)
1.  **Khởi tạo (Initialization):**
    *   Hệ thống nạp thông tin: `Hồ sơ ứng viên` + `Mô tả công việc` + `Cấu hình phỏng vấn`.
    *   Gửi prompt "System Instruction" cho Gemini để thiết lập persona (Nhà tuyển dụng chuyên nghiệp, lịch sự, khách quan).

2.  **Hội thoại (Turn-by-turn Conversation):**
    *   **AI:** Đặt câu hỏi dựa trên CV của ứng viên (ví dụ: xoáy sâu vào dự án đã làm, kỹ năng chuyên môn).
    *   **Ứng viên:** Trả lời bằng văn bản (Chat).
    *   **AI:** Phân tích câu trả lời -> Phản hồi (Feedback ngắn) -> Đặt câu hỏi tiếp theo.
    *   Quá trình lặp lại khoảng 5-7 câu hỏi (tùy cấu hình).

3.  **Đánh giá & Chấm điểm (Evaluation & Scoring):**
    Sau khi kết thúc phỏng vấn, toàn bộ nội dung hội thoại (Transcript) được gửi lại cho AI với yêu cầu chấm điểm theo các tiêu chí:
    *   **Chuyên môn (Technical Skills):** Độ am hiểu kiến thức.
    *   **Giao tiếp (Communication):** Sự mạch lạc, rõ ràng.
    *   **Thái độ (Attitude):** Sự tự tin, cầu tiến.
    *   **Phù hợp văn hóa (Culture Fit):** Mức độ phù hợp với môi trường công ty.

    **Kết quả đầu ra:**
    *   **Điểm số tổng quan (Overall Score):** Thang điểm 10.
    *   **Nhận xét chi tiết (Detailed Feedback):** Điểm mạnh, điểm yếu, lời khuyên cải thiện.

### 2.2 Công nghệ tích hợp
*   **API:** Google Gemini Pro (`gemini-pro`).
*   **Backend:** Python Flask (`google-generativeai` library).
*   **Frontend:** Giao diện Chat realtime (Angular + RxJS).
