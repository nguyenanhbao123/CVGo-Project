import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CompanyService {

  private http = inject(HttpClient);

  // Base API URLs
  private applicationApi = `${environment.apiUrl}/applications`;
  private matchingApi = `${environment.apiUrl}/matching`;
  private candidateApi = `${environment.apiUrl}/candidates`;
  private jobApi = `${environment.apiUrl}/jobs`;
  private studentApi = `${environment.apiUrl}/students`;
  private companyApi = `${environment.apiUrl}/companies`;

  /* =========================
   * 💼 QUẢN LÝ TIN TUYỂN DỤNG (JOBS)
   * ========================= */

  getMyJobs(): Observable<any> {
    return this.http.get(`${this.jobApi}/company/my-jobs`);
  }

  getJobDetail(jobId: string): Observable<any> {
    return this.http.get(`${this.jobApi}/${jobId}`);
  }

  createJob(jobData: any): Observable<any> {
    return this.http.post(this.jobApi, jobData);
  }

  updateJob(jobId: string, jobData: any): Observable<any> {
    return this.http.put(`${this.jobApi}/${jobId}`, jobData);
  }

  deleteJob(jobId: string): Observable<any> {
    return this.http.delete(`${this.jobApi}/${jobId}`);
  }

  getJobApplications(jobId: string): Observable<any> {
    return this.http.get(`${this.jobApi}/${jobId}/applications`);
  }

  /* =========================
   * 📄 QUẢN LÝ ĐƠN ỨNG TUYỂN (APPLICATIONS)
   * ========================= */

  getAllApplications(params?: { jobId?: string, status?: string }): Observable<any> {
    let httpParams = new HttpParams();

    if (params?.jobId) httpParams = httpParams.set('job_id', params.jobId);
    if (params?.status) httpParams = httpParams.set('status', params.status);

    return this.http.get(
      `${this.applicationApi}/company/applications`,
      { params: httpParams }
    );
  }

  reviewApplication(
    appId: string,
    status: string,
    notes: string = ''
  ): Observable<any> {
    return this.http.patch(
      `${this.applicationApi}/company/review/${appId}`,
      { status, notes }
    );
  }

  /* =========================
   * 🤖 AI GỢI Ý & TÌM KIẾM ỨNG VIÊN
   * ========================= */

  getRecommendedCandidates(params: {
    job_id?: string;
    limit?: number;
    min_score?: number;
  }): Observable<any> {

    let httpParams = new HttpParams();

    if (params.job_id) {
      httpParams = httpParams.set('job_id', params.job_id);
    }
    if (params.limit) {
      httpParams = httpParams.set('limit', params.limit.toString());
    }
    if (params.min_score !== undefined) {
      httpParams = httpParams.set('min_score', params.min_score.toString());
    }

    return this.http.get(
      `${this.matchingApi}/recommend-students`,
      { params: httpParams }
    );
  }

  getStudentDetail(studentId: string): Observable<any> {
    return this.http.get(`${this.studentApi}/${studentId}`);
  }

  /* =========================
   * 🏢 TƯƠNG TÁC DOANH NGHIỆP (VIEW/INVITE)
   * ========================= */

  recordProfileView(
    studentId: string,
    jobId?: string | null
  ): Observable<any> {
    return this.http.post(
      `${this.candidateApi}/${studentId}/view`,
      { job_id: jobId }
    );
  }

  inviteCandidate(data: {
    student_id: string;
    job_id?: string | null;
  }): Observable<any> {
    return this.http.post(
      `${this.candidateApi}/${data.student_id}/invite`,
      data
    );
  }

  addToShortlist(data: {
    student_id: string;
    job_id?: string | null;
  }): Observable<any> {
    return this.http.post(
      `${this.candidateApi}/${data.student_id}/shortlist`,
      data
    );
  }

  /* =========================
   * ✅ COMPANY VERIFICATION
   * ========================= */

  requestVerification(formData: FormData): Observable<any> {
    return this.http.post(`${this.companyApi}/verify-request`, formData);
  }

  getPendingVerifications(): Observable<any> {
    return this.http.get(`${this.companyApi}/admin/verifications`);
  }

  verifyCompany(companyId: string, action: 'approve' | 'reject', reason?: string): Observable<any> {
    return this.http.post(`${this.companyApi}/admin/verify/${companyId}`, { action, reason });
  }

  /* =========================
   * 🏢 COMPANY PROFILE MANAGEMENT
   * ========================= */

  getMyCompany(): Observable<any> {
    return this.http.get(`${this.companyApi}/my-company`);
  }

  updateCompany(companyData: any): Observable<any> {
    return this.http.put(`${this.companyApi}/update`, companyData);
  }

  updateCompanyWithLogo(formData: FormData): Observable<any> {
    return this.http.post(`${this.companyApi}/update-with-logo`, formData);
  }

  getCompanyById(companyId: string): Observable<any> {
    return this.http.get(`${this.companyApi}/${companyId}`);
  }

  getJobsByCompany(companyId: string): Observable<any> {
    return this.http.get(`${this.jobApi}`, {
      params: { company_id: companyId }
    });
  }
}
