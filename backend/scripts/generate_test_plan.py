
import pandas as pd
import os
from datetime import datetime

# ==========================================
# 🚀 KẾ HOẠCH KIỂM THỬ TOÀN DIỆN (130+ CASES)
# ==========================================

test_cases = []

def add_tc(id_suffix, cat, feat, name, pre, steps, expect, prio="Cao"):
    test_cases.append({
        "ID": f"TC_{id_suffix}",
        "Danh mục": cat,
        "Tính năng": feat,
        "Tên Test Case": name,
        "Điều kiện tiền đề": pre,
        "Các bước thực hiện": steps,
        "Kết quả mong đợi": expect,
        "Mức độ": prio
    })

# --- 1. AUTHENTICATION (XÁC THỰC) [20 cases] ---
add_tc("AUTH_001", "Xác thực", "Đăng ký", "Đăng ký Sinh viên thành công", "Trang đăng ký", "1. Nhập thông tin hợp lệ\n2. Chọn vai trò Sinh viên\n3. Submit", "Tạo tài khoản thành công, chuyển hướng login.", "Rất cao")
add_tc("AUTH_002", "Xác thực", "Đăng ký", "Đăng ký Công ty thành công", "Trang đăng ký", "1. Nhập thông tin hợp lệ\n2. Chọn vai trò Công ty\n3. Submit", "Tạo tài khoản thành công, chuyển hướng login.", "Rất cao")
add_tc("AUTH_003", "Xác thực", "Đăng ký", "Đăng ký trùng Email", "Email đã tồn tại", "1. Nhập email đã có\n2. Submit", "Báo lỗi 'Email đã tồn tại'.", "Cao")
add_tc("AUTH_004", "Xác thực", "Đăng ký", "Đăng ký mật khẩu yếu", "Trang đăng ký", "1. Nhập pass < 6 ký tự\n2. Submit", "Báo lỗi độ dài mật khẩu.", "Trung bình")
add_tc("AUTH_005", "Xác thực", "Đăng ký", "Đăng ký để trống trường bắt buộc", "Trang đăng ký", "1. Bỏ trống Tên/Email\n2. Submit", "Báo lỗi yêu cầu nhập đủ thông tin.", "Cao")
add_tc("AUTH_006", "Xác thực", "Đăng ký", "Email sai định dạng", "Trang đăng ký", "1. Nhập email không có @\n2. Submit", "Báo lỗi định dạng email.", "Trung bình")
add_tc("AUTH_007", "Xác thực", "Đăng nhập", "Đăng nhập đúng tài khoản Sinh viên", "User Active", "1. Nhập đúng email/pass\n2. Login", "Vào dashboard Sinh viên.", "Rất cao")
add_tc("AUTH_008", "Xác thực", "Đăng nhập", "Đăng nhập đúng tài khoản Công ty", "User Active", "1. Nhập đúng email/pass\n2. Login", "Vào dashboard Công ty.", "Rất cao")
add_tc("AUTH_009", "Xác thực", "Đăng nhập", "Đăng nhập đúng tài khoản Admin", "User Admin", "1. Nhập đúng email/pass\n2. Login", "Vào dashboard Admin.", "Rất cao")
add_tc("AUTH_010", "Xác thực", "Đăng nhập", "Đăng nhập sai mật khẩu", "User Active", "1. Nhập đúng email, sai pass\n2. Login", "Báo lỗi thông tin đăng nhập.", "Cao")
add_tc("AUTH_011", "Xác thực", "Đăng nhập", "Đăng nhập tài khoản chưa tồn tại", "Trang login", "1. Nhập email lạ\n2. Login", "Báo lỗi thông tin đăng nhập.", "Cao")
add_tc("AUTH_012", "Xác thực", "Đăng nhập", "Đăng nhập tài khoản bị khóa", "User Blocked", "1. Login user bị admin khóa", "Thông báo tài khoản bị khóa.", "Cao")
add_tc("AUTH_013", "Xác thực", "Quên mật khẩu", "Gửi yêu cầu quên mật khẩu", "Trang quên pass", "1. Nhập email đăng ký\n2. Gửi", "Thông báo đã gửi email reset (giả lập).", "Trung bình")
add_tc("AUTH_014", "Xác thực", "Quên mật khẩu", "Nhập email không tồn tại", "Trang quên pass", "1. Nhập email lạ\n2. Gửi", "Thông báo lỗi hoặc không gửi email.", "Thấp")
add_tc("AUTH_015", "Xác thực", "Bảo mật", "SQL Injection tại Login", "Trang login", "1. Nhập email: ' OR 1=1 --", "Hệ thống không bị bypass, báo lỗi login.", "Rất cao")
add_tc("AUTH_016", "Xác thực", "Logout", "Đăng xuất từ Dashboard", "Đang login", "1. Click Avatar -> Logout", "Quay về trang chủ, xóa session.", "Cao")
add_tc("AUTH_017", "Xác thực", "Session", "Vào lại trang Login khi đã đăng nhập", "Đang login", "1. Truy cập /login", "Tự động redirect vào Dashboard.", "Thấp")
add_tc("AUTH_018", "Xác thực", "Session", "Vào trang Dashboard khi chưa login", "Chưa login", "1. Truy cập /student/dashboard", "Redirect về trang Login.", "Cao")
add_tc("AUTH_019", "Xác thực", "Password", "Ẩn hiện mật khẩu", "Trang login", "1. Nhập pass\n2. Click icon mắt", "Mật khẩu chuyển dạng text/dot.", "Thấp")
add_tc("AUTH_020", "Xác thực", "Token", "Token hết hạn", "Token cũ", "1. Dùng token cũ gọi API", "API trả về 401 Unauthorized.", "Cao")

# --- 2. STUDENT FEATURES (SINH VIÊN) [30 cases] ---
add_tc("STD_001", "Sinh viên", "Hồ sơ", "Xem hồ sơ trống", "New Account", "1. Vào trang Profile", "Hiển thị form trống, yêu cầu nhập liệu.", "Trung bình")
add_tc("STD_002", "Sinh viên", "Hồ sơ", "Cập nhật thông tin cá nhân", "Step 1", "1. Nhập đủ thông tin\n2. Lưu", "Lưu thành công, chuyển Step 2.", "Cao")
add_tc("STD_003", "Sinh viên", "Hồ sơ", "Validate số điện thoại", "Step 1", "1. Nhập SĐT chữ cái\n2. Lưu", "Báo lỗi định dạng SĐT.", "Trung bình")
add_tc("STD_004", "Sinh viên", "Hồ sơ", "Cập nhật Học vấn", "Step 2", "1. Nhập trường, ngành, GPA\n2. Lưu", "Lưu thành công.", "Cao")
add_tc("STD_005", "Sinh viên", "Hồ sơ", "Nhập GPA không hợp lệ", "Step 2", "1. Nhập GPA > 4.0 hoặc < 0\n2. Lưu", "Báo lỗi giá trị GPA.", "Thấp")
add_tc("STD_006", "Sinh viên", "Hồ sơ", "Thêm kỹ năng", "Step 3", "1. Chọn Skill từ list\n2. Add", "Skill hiện trong danh sách.", "Cao")
add_tc("STD_007", "Sinh viên", "Hồ sơ", "Xóa kỹ năng", "Có Skill", "1. Click X tại skill", "Skill biến mất.", "Trung bình")
add_tc("STD_008", "Sinh viên", "Hồ sơ", "Thêm kinh nghiệm", "Step 4", "1. Nhập cty, vị trí, thời gian\n2. Lưu", "Lưu thành công, Profile Completed.", "Cao")
add_tc("STD_009", "Sinh viên", "Hồ sơ", "Upload CV PDF", "Profile", "1. Upload file .pdf < 5MB", "Upload thành công, hiện link.", "Cao")
add_tc("STD_010", "Sinh viên", "Hồ sơ", "Upload CV sai định dạng", "Profile", "1. Upload file .exe", "Báo lỗi định dạng.", "Cao")
add_tc("STD_011", "Sinh viên", "Hồ sơ", "Upload CV quá dung lượng", "Profile", "1. Upload file > 5MB", "Báo lỗi dung lượng.", "Trung bình")
add_tc("STD_012", "Sinh viên", "Hồ sơ", "Xem CV đã upload", "Đã có CV", "1. Click link CV", "Mở file PDF trong tab mới.", "Trung bình")
add_tc("STD_013", "Sinh viên", "Tìm việc", "Load danh sách việc làm", "Trang Job", "1. Vào trang Tìm việc", "Hiển thị danh sách Job active.", "Cao")
add_tc("STD_014", "Sinh viên", "Tìm việc", "Tìm theo tên", "Trang Job", "1. Nhập keyword\n2. Search", "Kết quả trả về chứa keyword.", "Cao")
add_tc("STD_015", "Sinh viên", "Tìm việc", "Tìm không có kết quả", "Trang Job", "1. Nhập keyword vô nghĩa\n2. Search", "Hiện thông báo không tìm thấy.", "Thấp")
add_tc("STD_016", "Sinh viên", "Tìm việc", "Lọc theo địa điểm", "Trang Job", "1. Chọn lọc Hà Nội", "Chỉ hiện job Hà Nội.", "Trung bình")
add_tc("STD_017", "Sinh viên", "Tìm việc", "Lọc theo mức lương", "Trang Job", "1. Chọn mức lương", "Hiện job thỏa mãn range lương.", "Trung bình")
add_tc("STD_018", "Sinh viên", "Tìm việc", "Pagination", "Nhiều Jobs", "1. Click trang 2", "Load danh sách trang 2.", "Thấp")
add_tc("STD_019", "Sinh viên", "Chi tiết Job", "Xem chi tiết", "List Jobs", "1. Click Job Card", "Hiện đầy đủ thông tin, nút Ứng tuyển.", "Cao")
add_tc("STD_020", "Sinh viên", "Chi tiết Job", "Hiển thị Match Score", "Có Profile", "1. Xem Job detail", "Hiển thị % phù hợp do AI tính.", "Cao")
add_tc("STD_021", "Sinh viên", "Ứng tuyển", "Nộp đơn thành công", "Job Detail", "1. Click Ứng tuyển\n2. Gửi", "Nộp thành công, status Pending.", "Rất cao")
add_tc("STD_022", "Sinh viên", "Ứng tuyển", "Nộp đơn kèm Cover Letter", "Job Detail", "1. Nhập thư giới thiệu\n2. Gửi", "Lưu thành công thư giới thiệu.", "Trung bình")
add_tc("STD_023", "Sinh viên", "Ứng tuyển", "Nộp lại đơn đã nộp", "Đã nộp", "1. Vào lại Job", "Nút ứng tuyển bị disable/thay đổi.", "Cao")
add_tc("STD_024", "Sinh viên", "Ứng tuyển", "Ứng tuyển khi chưa có Profile", "Profile trống", "1. Click Ứng tuyển", "Yêu cầu cập nhật Profile trước.", "Cao")
add_tc("STD_025", "Sinh viên", "Quản lý đơn", "Xem danh sách đã nộp", "My Jobs", "1. Vào trang Ứng tuyển", "Hiện danh sách các job đã nộp.", "Cao")
add_tc("STD_026", "Sinh viên", "Quản lý đơn", "Kiểm tra trạng thái", "My Jobs", "1. Xem status job A", "Hiển thị đúng (Pending/Interview/Rejected).", "Cao")
add_tc("STD_027", "Sinh viên", "Quản lý đơn", "Rút đơn ứng tuyển", "Status Pending", "1. Click Rút đơn", "Đơn chuyển status Withdrawn/Xóa.", "Trung bình")
add_tc("STD_028", "Sinh viên", "Gợi ý AI", "Xem Job gợi ý", "Dashboard", "1. Xem mục Gợi ý", "Hiển thị job có match score cao nhất.", "Trung bình")
add_tc("STD_029", "Sinh viên", "Bảo mật", "Truy cập URL quản lý của Công ty", "Login Student", "1. Vào /company/dashboard", "Báo lỗi 403 Forbidden.", "Cao")
add_tc("STD_030", "Sinh viên", "Bảo mật", "XSS trong Bio", "Profile", "1. Nhập script vào Bio\n2. Lưu", "Script không được thực thi khi hiển thị.", "Rất cao")

# --- 3. AI INTERVIEW (PHỎNG VẤN AI) [15 cases] ---
add_tc("AI_001", "AI Interview", "Khởi tạo", "Bắt đầu phỏng vấn", "App Pending", "1. Click Phỏng vấn ngay", "Vào phòng chat, AI chào.", "Rất cao")
add_tc("AI_002", "AI Interview", "Chat", "Gửi tin nhắn", "Phòng chat", "1. Nhập tin nhắn\n2. Gửi", "Tin nhắn hiện lên khung chat.", "Cao")
add_tc("AI_003", "AI Interview", "Chat", "AI Phản hồi", "Phòng chat", "1. Chờ AI trả lời", "AI trả lời sau vài giây.", "Cao")
add_tc("AI_004", "AI Interview", "Chat", "Gửi tin nhắn trống", "Phòng chat", "1. Để trống\n2. Gửi", "Nút gửi disable hoặc không gửi được.", "Thấp")
add_tc("AI_005", "AI Interview", "Chat", "Gửi tin nhắn quá dài", "Phòng chat", "1. Copy text 5000 ký tự", "Hệ thống cắt hoặc báo lỗi.", "Thấp")
add_tc("AI_006", "AI Interview", "Tiến trình", "Hoàn thành câu hỏi", "Trong PV", "1. Trả lời hết câu hỏi", "AI thông báo kết thúc phỏng vấn.", "Cao")
add_tc("AI_007", "AI Interview", "Kết thúc", "Kết thúc sớm", "Trong PV", "1. Click Kết thúc", "Dừng phỏng vấn, lưu kết quả hiện tại.", "Trung bình")
add_tc("AI_008", "AI Interview", "Kết quả", "Xem điểm số", "Đã xong PV", "1. Xem kết quả", "Hiển thị điểm số (VD: 8/10).", "Cao")
add_tc("AI_009", "AI Interview", "Kết quả", "Xem nhận xét", "Đã xong PV", "1. Xem chi tiết", "Hiển thị lời khuyên/nhận xét của AI.", "Cao")
add_tc("AI_010", "AI Interview", "Lỗi", "Mất kết nối mạng", "Trong PV", "1. Ngắt mạng\n2. Gửi tin", "Báo lỗi kết nối.", "Trung bình")
add_tc("AI_011", "AI Interview", "Lỗi", "API AI timeout", "Trong PV", "1. Giả lập AI ko phản hồi", "Hiển thị thông báo thử lại.", "Cao")
add_tc("AI_012", "AI Interview", "Lịch sử", "Xem lại log chat", "Đã xong PV", "1. Vào xem lịch sử", "Hiển thị toàn bộ đoạn hội thoại.", "Thấp")
add_tc("AI_013", "AI Interview", "Scoring", "Tính điểm Matching", "Apply Job", "1. Sinh viên có Skill A, Job cần A", "Điểm matching tăng.", "Cao")
add_tc("AI_014", "AI Interview", "Scoring", "Tính điểm Kinh nghiệm", "Apply Job", "1. Sinh viên 2 năm kn, Job cần 1 năm", "Điểm kinh nghiệm tối đa.", "Trung bình")
add_tc("AI_015", "AI Interview", "Permission", "Phỏng vấn job của người khác", "Login Student B", "1. Truy cập link PV của A", "Báo lỗi 403 Forbidden.", "Rất cao")

# --- 4. COMPANY FEATURES (CÔNG TY) [30 cases] ---
add_tc("COM_001", "Công ty", "Dashboard", "Truy cập Dashboard", "Login Company", "1. Vào trang chủ", "Hiện thống kê tin đăng, ứng viên.", "Cao")
add_tc("COM_002", "Công ty", "Hồ sơ", "Cập nhật thông tin", "Profile", "1. Thay đổi tên, mô tả\n2. Lưu", "Cập nhật thành công.", "Cao")
add_tc("COM_003", "Công ty", "Hồ sơ", "Upload Logo", "Profile", "1. Upload ảnh logo", "Logo mới hiển thị.", "Trung bình")
add_tc("COM_004", "Công ty", "Xác minh", "Gửi yêu cầu xác minh", "Chưa verify", "1. Upload giấy phép\n2. Gửi", "Trạng thái Pending Verification.", "Cao")
add_tc("COM_005", "Công ty", "Xác minh", "Gửi yêu cầu khi đang Pending", "Đang Pending", "1. Gửi lại", "Không cho phép gửi chồng.", "Thấp")
add_tc("COM_006", "Công ty", "Tin tuyển dụng", "Đăng tin mới", "Job Mgmt", "1. Nhập đủ thông tin\n2. Đăng", "Tin xuất hiện trong danh sách.", "Rất cao")
add_tc("COM_007", "Công ty", "Tin tuyển dụng", "Validate lương", "Post Job", "1. Nhập Min > Max salary", "Báo lỗi range lương.", "Trung bình")
add_tc("COM_008", "Công ty", "Tin tuyển dụng", "Validate ngày hết hạn", "Post Job", "1. Nhập ngày quá khứ", "Báo lỗi ngày hết hạn.", "Trung bình")
add_tc("COM_009", "Công ty", "Tin tuyển dụng", "Sửa tin tuyển dụng", "Job List", "1. Chọn tin\n2. Sửa tiêu đề\n3. Lưu", "Thông tin thay đổi.", "Cao")
add_tc("COM_010", "Công ty", "Tin tuyển dụng", "Xóa/Ẩn tin", "Job List", "1. Chọn Xóa/Ẩn", "Tin không còn hiển thị công khai.", "Cao")
add_tc("COM_011", "Công ty", "Tin tuyển dụng", "Xem danh sách tin", "Job List", "1. Xem list", "Hiển thị đúng số lượng tin đã đăng.", "Cao")
add_tc("COM_012", "Công ty", "Ứng viên", "Xem danh sách ứng viên", "Job Detail", "1. Vào tab Ứng viên", "Hiển thị list sinh viên đã apply.", "Rất cao")
add_tc("COM_013", "Công ty", "Ứng viên", "Xem CV ứng viên", "List Ứng viên", "1. Click xem CV", "Mở profile/CV của sinh viên.", "Cao")
add_tc("COM_014", "Công ty", "Ứng viên", "Xem điểm AI Match", "List Ứng viên", "1. Xem cột điểm", "Hiển thị điểm số matching.", "Cao")
add_tc("COM_015", "Công ty", "Ứng viên", "Mời phỏng vấn", "List Ứng viên", "1. Chọn Mời phỏng vấn", "Trạng thái đơn -> Interview.", "Cao")
add_tc("COM_016", "Công ty", "Ứng viên", "Từ chối ứng viên", "List Ứng viên", "1. Chọn Từ chối", "Trạng thái đơn -> Rejected.", "Trung bình")
add_tc("COM_017", "Công ty", "Ứng viên", "Chấp nhận ứng viên", "List Ứng viên", "1. Chọn Chấp nhận", "Trạng thái đơn -> Accepted.", "Trung bình")
add_tc("COM_018", "Công ty", "Phỏng vấn AI", "Xem kết quả PV của SV", "App Detail", "1. Click Xem kết quả PV", "Hiện transcript và đánh giá của AI.", "Cao")
add_tc("COM_019", "Công ty", "Tìm kiếm UV", "Tìm ứng viên (Future)", "Search Candidate", "1. Tìm theo skill", "Hiện list sinh viên public (nếu có tính năng).", "Thấp")
add_tc("COM_020", "Công ty", "Bảo mật", "Sửa Job của công ty khác", "Login Com A", "1. Gọi API sửa Job của Com B", "Báo lỗi 403 Forbidden.", "Rất cao")
add_tc("COM_021", "Công ty", "Bảo mật", "Xem ứng viên của Job người khác", "Login Com A", "1. Gọi API xem App của Job B", "Báo lỗi 403 Forbidden.", "Rất cao")
add_tc("COM_022", "Công ty", "Setting", "Đổi mật khẩu", "Profile", "1. Nhập pass cũ, pass mới\n2. Lưu", "Đổi pass thành công.", "Trung bình")
add_tc("COM_023", "Công ty", "Setting", "Đổi mật khẩu sai cũ", "Profile", "1. Nhập sai pass cũ", "Báo lỗi.", "Thấp")
add_tc("COM_024", "Công ty", "Liên hệ", "Thông tin liên hệ", "Profile", "1. Nhập SĐT, Email liên hệ", "Hiển thị trong tin tuyển dụng.", "Cao")
add_tc("COM_025", "Công ty", "Tin tuyển dụng", "Upload ảnh bìa Job", "Post Job", "1. Upload ảnh cover", "Hiển thị ảnh đẹp ở Job detail.", "Thấp")
add_tc("COM_026", "Công ty", "Tin tuyển dụng", "Số lượng tuyển", "Post Job", "1. Nhập số lượng", "Lưu số lượng cần tuyển.", "Thấp")
add_tc("COM_027", "Công ty", "Tin tuyển dụng", "Quyền lợi & Yêu cầu", "Post Job", "1. Nhập danh sách quyền lợi", "Hiển thị gạch đầu dòng.", "Trung bình")
add_tc("COM_028", "Công ty", "Ứng viên", "Ghi chú nội bộ", "App Detail", "1. Thêm note cho ứng viên", "Note chỉ hiển thị nội bộ công ty.", "Thấp")
add_tc("COM_029", "Công ty", "Thống kê", "Lượt xem tin", "Dashboard", "1. Xem biểu đồ", "Hiển thị số view tăng.", "Thấp")
add_tc("COM_030", "Công ty", "Tài khoản", "Xóa tài khoản", "Setting", "1. Yêu cầu xóa", "Gửi yêu cầu admin hoặc xóa (tùy policy).", "Thấp")

# --- 5. ADMIN FEATURES (QUẢN TRỊ VIÊN) [20 cases] ---
add_tc("ADM_001", "Admin", "Dashboard", "Thống kê tổng quan", "Dashboard", "1. Kiểm tra số liệu", "Hiển thị đúng tổng User, Job, App.", "Trung bình")
add_tc("ADM_002", "Admin", "Quản lý User", "Xem danh sách user", "User List", "1. Load danh sách", "Hiện đủ SV và Công ty.", "Cao")
add_tc("ADM_003", "Admin", "Quản lý User", "Tìm kiếm user", "User List", "1. Nhập email", "Trả về user tương ứng.", "Trung bình")
add_tc("ADM_004", "Admin", "Quản lý User", "Xóa user", "User List", "1. Chọn xóa user test", "User bị xóa khỏi DB.", "Cao")
add_tc("ADM_005", "Admin", "Quản lý User", "Khóa user", "User List", "1. Chọn khóa", "User không thể login.", "Cao")
add_tc("ADM_006", "Admin", "Quản lý User", "Mở khóa user", "User List", "1. Chọn mở khóa", "User login lại bình thường.", "Trung bình")
add_tc("ADM_007", "Admin", "Duyệt Công ty", "Xem yêu cầu chờ duyệt", "Verify List", "1. Vào trang duyệt", "Hiện danh sách công ty Pending.", "Cao")
add_tc("ADM_008", "Admin", "Duyệt Công ty", "Xem chi tiết giấy tờ", "Verify Item", "1. Click xem", "Hiện ảnh giấy phép.", "Cao")
add_tc("ADM_009", "Admin", "Duyệt Công ty", "Chấp nhận", "Verify Item", "1. Click Approve", "Công ty -> Verified.", "Cao")
add_tc("ADM_010", "Admin", "Duyệt Công ty", "Từ chối", "Verify Item", "1. Click Reject\n2. Nhập lý do", "Công ty -> Rejected + Lý do.", "Cao")
add_tc("ADM_011", "Admin", "Quản lý Job", "Xem danh sách Job", "Job List", "1. Load list", "Hiện tất cả job.", "Thấp")
add_tc("ADM_012", "Admin", "Quản lý Job", "Xóa Job vi phạm", "Job List", "1. Chọn xóa job spam", "Job bị xóa.", "Trung bình")
add_tc("ADM_013", "Admin", "Cấu hình", "Quản lý danh mục Skill", "Settings", "1. Thêm Skill mới", "Skill mới hiện ở dropdown SV.", "Trung bình")
add_tc("ADM_014", "Admin", "Hệ thống", "Xem Logs", "Logs", "1. Xem log server", "Hiện danh sách log (nếu có UI).", "Thấp")
add_tc("ADM_015", "Admin", "Dữ liệu", "Sao lưu dữ liệu", "Backup", "1. Click Backup", "Tải về file dump DB.", "Thấp")
add_tc("ADM_016", "Admin", "Bảo mật", "Admin login trang user", "Login Admin", "1. Vào dashboard SV", "Chuyển hướng về Admin Dashboard.", "Thấp")
add_tc("ADM_017", "Admin", "API", "Test API Admin", "API Tool", "1. Gọi API admin không token", "401 Unauthorized.", "Cao")
add_tc("ADM_018", "Admin", "Thống kê", "Biểu đồ tăng trưởng", "Dashboard", "1. Xem biểu đồ tháng", "Hiển thị xu hướng.", "Thấp")
add_tc("ADM_019", "Admin", "Thông báo", "Gửi thông báo hệ thống", "Noti", "1. Soạn tin\n2. Gửi all", "Tất cả user nhận tin.", "Thấp")
add_tc("ADM_020", "Admin", "Tài khoản", "Tạo Admin mới", "Create Admin", "1. Tạo acc role Admin", "Admin mới đăng nhập được.", "Rất cao")

# --- 6. GUEST & UI/UX (KHÁCH & GIAO DIỆN) [15 cases] ---
add_tc("GST_001", "Khách", "Trang chủ", "Hiển thị trang chủ", "Browser", "1. Truy cập trang chủ", "Load nhanh < 3s, UI đẹp.", "Cao")
add_tc("GST_002", "Khách", "Tìm việc", "Xem Job không login", "Job List", "1. Click job", "Xem được chi tiết.", "Cao")
add_tc("GST_003", "Khách", "Ứng tuyển", "Ứng tuyển không login", "Job Detail", "1. Click Apply", "Redirect trang Login.", "Cao")
add_tc("GST_004", "Khách", "Navigation", "Menu điều hướng", "Homepage", "1. Click các link", "Điều hướng đúng.", "Trung bình")
add_tc("UX_001", "Giao diện", "Responsive", "Mobile view", "Mobile", "1. Co nhỏ trình duyệt", "Menu thu gọn, layout không vỡ.", "Cao")
add_tc("UX_002", "Giao diện", "Responsive", "Tablet view", "Tablet", "1. Chế độ tablet", "Hiển thị tốt.", "Trung bình")
add_tc("UX_003", "Giao diện", "Thông báo", "Toast message", "Action", "1. Thực hiện thành công", "Hiện thông báo xanh góc màn hình.", "Trung bình")
add_tc("UX_004", "Giao diện", "Lỗi", "Trang 404", "URL sai", "1. Nhập url bậy", "Hiện trang 404 thân thiện.", "Thấp")
add_tc("UX_005", "Giao diện", "Loading", "Loading state", "Action", "1. Đang call API", "Hiện spinner loading.", "Trung bình")
add_tc("UX_006", "Giao diện", "Form", "Validation UI", "Form", "1. Nhập sai", "Hiện đỏ viền input và text lỗi.", "Cao")
add_tc("UX_007", "Giao diện", "Ảnh", "Lazy load ảnh", "Job List", "1. Scroll nhanh", "Ảnh load dần dần.", "Thấp")
add_tc("UX_008", "Giao diện", "Browser", "Tương thích Chrome", "Chrome", "1. Test trên Chrome", "Hoạt động tốt.", "Cao")
add_tc("UX_009", "Giao diện", "Browser", "Tương thích Firefox", "Firefox", "1. Test trên Firefox", "Hoạt động tốt.", "Trung bình")
add_tc("UX_010", "Giao diện", "Footer", "Link Footer", "All pages", "1. Check link footer", "Không dead link.", "Thấp")


# Create DataFrame
df = pd.DataFrame(test_cases)

# Add empty columns
df["Trạng thái (Pass/Fail)"] = ""
df["Kết quả thực tế"] = ""
df["Người test"] = ""
df["Ngày test"] = ""

# Output
output_dir = r"F:\CVGo-Project\docs"
if not os.path.exists(output_dir):
    os.makedirs(output_dir)

output_file = os.path.join(output_dir, "CVGo_Test_Plan_Vietnamese.xlsx")

try:
    with pd.ExcelWriter(output_file, engine='openpyxl') as writer:
        df.to_excel(writer, index=False, sheet_name='Test Cases')

        workbook = writer.book
        worksheet = writer.sheets['Test Cases']

        # Format Header
        for cell in worksheet[1]:
            cell.style = 'Pandas'
        
        # Adjust width
        for column in worksheet.columns:
            max_length = 0
            column = [cell for cell in column]
            for cell in column:
                try:
                    if len(str(cell.value)) > max_length:
                        max_length = len(cell.value)
                except:
                    pass
            adjusted_width = (max_length + 2) if max_length < 50 else 50
            worksheet.column_dimensions[column[0].column_letter].width = adjusted_width

    print(f"SUCCESS: Generated {len(test_cases)} test cases in {output_file}")
except Exception as e:
    print(f"ERROR: {e}")
