import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
// 1. IMPORT FILE ENVIRONMENT
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private http = inject(HttpClient);

  // 2. SỬ DỤNG BIẾN TỪ ENVIRONMENT
  // Thay vì: private apiUrl = 'http://localhost:5000/api';
  private apiUrl = environment.apiUrl;

  // --- Các hàm bên dưới giữ nguyên logic ---

  // 1. Lấy thông tin Profile
  getProfile(): Observable<any> {
    return this.http.get(`${this.apiUrl}/students/profile`);
  }

  // 2. Cập nhật Step 1 (Thông tin cá nhân)
  updatePersonalInfo(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/students/cv/step1`, data);
  }

  // 3. Cập nhật Step 2 (Học vấn)
  updateEducation(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/students/cv/step2`, data);
  }

  // 4. Cập nhật Step 3 (Kỹ năng)
  updateSkills(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/students/cv/step3`, data);
  }

  // 5. Cập nhật Step 4 (Kinh nghiệm & Hoàn thành)
  updateExperience(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/students/cv/step4`, data);
  }

  // 6. Lấy danh sách Skill (để hiển thị dropdown cho user chọn)
  getAllSkills(): Observable<any> {
    return this.http.get(`${this.apiUrl}/skills`);
  }

  // 6a. Lấy skills theo chuyên ngành
  getSkillsByMajor(major: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/skills`, {
      params: { major: major }
    });
  }

  // 6b. Lấy skills phổ biến theo chuyên ngành
  getPopularSkills(major: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/skills`, {
      params: { major: major, popular: 'true' }
    });
  }

  // 6c. Lấy danh sách chuyên ngành
  getMajors(): Observable<any> {
    return this.http.get(`${this.apiUrl}/skills/majors`);
  }


  // 7. Lấy danh sách việc làm gợi ý (AI Matching)
  getRecommendedJobs(limit = 10, offset = 0, minScore = 0): Observable<any> {
    return this.http.get(`${this.apiUrl}/matching/recommend-jobs`, {
      params: { limit, offset, min_score: minScore }
    });
  }

  // 8. Lấy chi tiết 1 công việc
  getJobDetail(jobId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/jobs/${jobId}`);
  }

  // 9. Nộp đơn ứng tuyển
  applyJob(jobId: string, coverLetter: string = ''): Observable<any> {
    // Lưu ý: Đảm bảo body gửi đi đúng key "job_id" mà backend Flask yêu cầu
    return this.http.post(`${this.apiUrl}/applications/apply`, {
      job_id: jobId,
      cover_letter: coverLetter
    });
  }

  // 10. Lấy danh sách đơn ứng tuyển của sinh viên
  getMyApplications(): Observable<any> {
    return this.http.get(`${this.apiUrl}/applications/my-applications`);
  }

  // 11. Rút đơn ứng tuyển (chỉ khi status = pending)
  withdrawApplication(applicationId: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/applications/withdraw/${applicationId}`);
  }

  // 12. Lưu toàn bộ CV (Thay thế các bước lẻ)
  saveFullCV(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/students/cv/save-full`, data);
  }
}