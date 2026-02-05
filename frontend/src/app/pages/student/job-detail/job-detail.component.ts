import { Component, inject, OnInit, PLATFORM_ID, Pipe, PipeTransform, ChangeDetectorRef } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { StudentService } from '../../../core/services/student.service';
import { CompanyService } from '../../../core/services/company.service';
import { ToastrService } from 'ngx-toastr';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { environment } from '../../../../environments/environment';

import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialogModule } from '@angular/material/dialog';
import { LandingHeaderComponent } from '../../../shared/landing-header/landing-header.component';
import { LandingFooterComponent } from '../../../shared/landing-footer/landing-footer.component';

@Pipe({
  name: 'safeHtml',
  standalone: true
})
export class SafeHtmlPipe implements PipeTransform {
  constructor(private sanitizer: DomSanitizer) { }

  transform(value: string): SafeHtml {
    if (!value) return '';
    // Convert line breaks to <br> tags
    const formatted = value.replace(/\n/g, '<br>');
    return this.sanitizer.bypassSecurityTrustHtml(formatted);
  }
}

@Component({
  selector: 'app-job-detail',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatProgressSpinnerModule,
    MatDialogModule,
    LandingHeaderComponent,
    LandingFooterComponent,
    SafeHtmlPipe,
    RouterModule
  ],
  templateUrl: './job-detail.component.html',
  styleUrls: ['./job-detail.component.scss']
})
export class JobDetailComponent implements OnInit {

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private studentService = inject(StudentService);
  private companyService = inject(CompanyService);
  private toastr = inject(ToastrService);
  private platformId = inject(PLATFORM_ID);
  private cdr = inject(ChangeDetectorRef);

  job: any = null;
  companyData: any = null;
  isLoading = true;
  isApplying = false;

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      const jobId = this.route.snapshot.paramMap.get('id');
      if (jobId) {
        this.loadJobDetail(jobId);
      }
    }
  }

  loadJobDetail(id: string) {
    this.isLoading = true;

    this.studentService.getJobDetail(id).subscribe({
      next: (res) => {
        this.isLoading = false;
        if (res?.success) {
          this.job = res.data;
          // Load company data
          if (this.job.company_id) {
            this.loadCompanyData(this.job.company_id);
          }
        } else {
          this.toastr.warning(res?.message || 'Không tìm thấy công việc');
          this.router.navigate(['/job-listing']);
        }
      },
      error: (err) => {
        this.isLoading = false;
        const msg = err?.error?.message || 'Không thể tải thông tin công việc';
        this.toastr.error(msg);
        this.router.navigate(['/job-listing']);
      }
    });
  }

  loadCompanyData(companyId: string) {
    this.companyService.getCompanyById(companyId).subscribe({
      next: (res) => {
        if (res?.success) {
          this.companyData = res.company;
        }
      },
      error: (err) => {
        console.error('Error loading company data:', err);
      }
    });
  }

  applyJob() {
    if (!this.job || !this.job.job_id) {
      this.toastr.error('Dữ liệu công việc không hợp lệ.');
      return;
    }

    if (!confirm('Bạn có chắc chắn muốn ứng tuyển vào vị trí này không?')) {
      return;
    }

    this.isApplying = true;

    this.studentService.applyJob(this.job.job_id).subscribe({
      next: (res) => {
        this.isApplying = false;
        this.toastr.success(res?.message || 'Ứng tuyển thành công!', 'Thành công');
        this.job.is_applied = true;
      },
      error: (err) => {
        this.isApplying = false;
        console.error('Apply job error:', err);

        const status = err?.status;
        const message = err?.error?.message || 'Ứng tuyển thất bại';

        if (status === 400) {
          this.toastr.warning(message, 'Thông báo');
        } else if (status === 401 || status === 403) {
          this.toastr.error('Bạn cần đăng nhập để ứng tuyển', 'Chưa đăng nhập');
          this.router.navigate(['/auth/login']);
        } else if (status === 404) {
          this.toastr.error(message || 'Không tìm thấy công việc');
        } else {
          this.toastr.error(message || 'Lỗi hệ thống, vui lòng thử lại sau');
        }
      }
    });
  }

  getImageUrl(url: string | undefined | null): string {
    if (!url) return '';
    if (url.startsWith('http')) return url;
    // Static files don't use /api prefix
    const baseUrl = environment.apiUrl.replace('/api', '');
    return `${baseUrl}${url}`;
  }

  openImage(url: string): void {
    if (url) {
      const fullUrl = this.getImageUrl(url);
      window.open(fullUrl, '_blank');
    }
  }

  // --- Company Modal Logic ---
  showCompanyModal = false;
  companyJobs: any[] = [];
  isLoadingCompanyJobs = false;

  openCompanyModal(event?: Event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }

    if (!this.companyData && this.job?.company_id) {
      this.loadCompanyData(this.job.company_id);
    }

    // Load jobs if not loaded
    if (this.companyJobs.length === 0 && this.job?.company_id) {
      this.loadCompanyPublicJobs(this.job.company_id);
    }

    // Use setTimeout to avoid event conflict causing immediate close
    setTimeout(() => {
      this.showCompanyModal = true;
      document.body.style.overflow = 'hidden';
      this.cdr.detectChanges(); // Force update
    }, 100);
  }

  closeCompanyModal() {
    this.showCompanyModal = false;
    document.body.style.overflow = 'auto';
  }

  loadCompanyPublicJobs(companyId: string) {
    this.isLoadingCompanyJobs = true;
    this.companyService.getJobsByCompany(companyId).subscribe({
      next: (res) => {
        if (res.success) {
          this.companyJobs = res.data.jobs || [];
        }
        this.isLoadingCompanyJobs = false;
      },
      error: (err) => {
        console.error('Failed to load company jobs', err);
        this.isLoadingCompanyJobs = false;
      }
    });
  }
  startAiInterview() {
    if (this.job && this.job.job_id) {
      this.router.navigate(['/student/interview/job', this.job.job_id]);
    } else {
      this.toastr.error('Dữ liệu công việc lỗi');
    }
  }
}
