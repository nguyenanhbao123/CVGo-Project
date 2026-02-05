import { Component, OnInit } from '@angular/core';
import { CompanyService } from '../../../core/services/company.service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'app-company-jobs',
  templateUrl: './company-jobs.component.html',
  styleUrls: ['./company-jobs.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatSlideToggleModule,
    MatProgressSpinnerModule,
    MatProgressBarModule,
    MatTooltipModule
  ]
})
export class CompanyJobsComponent implements OnInit {
  jobs: any[] = [];
  isLoading = false;

  constructor(
    private companyService: CompanyService,
    private toastr: ToastrService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadJobs();
  }

  loadJobs(): void {
    this.isLoading = true;
    this.companyService.getMyJobs().subscribe({
      next: (res) => {
        if (res.success) {
          this.jobs = res.data.jobs || [];
          this.checkAndAutoStopJobs(); // Kiểm tra & tự động dừng nếu đủ chỉ tiêu
        } else {
          this.toastr.error(res.message || 'Không tải được danh sách tin tuyển dụng');
        }
        this.isLoading = false;
      },
      error: (err) => {
        this.toastr.error('Lỗi kết nối server: ' + (err.error?.message || err.message));
        this.isLoading = false;
      }
    });
  }

  /**
   * Tự động dừng tuyển dụng nếu đã đủ số lượng ứng viên
   * (chỉ chạy khi load dữ liệu hoặc có thể gọi lại sau khi xem applications)
   */
  checkAndAutoStopJobs(): void {
    this.jobs.forEach(job => {
      if (job.is_active && (job.total_applied || 0) >= (job.number_of_positions || 1)) {
        this.updateJobStatus(job.job_id, false, true); // isAuto = true → không toast
        job.is_active = false; // Cập nhật UI ngay
      }
    });
  }

  toggleStatus(job: any): void {
    const newActive = !job.is_active;

    // Nếu bật lại mà đã đủ người → hỏi xác nhận
    if (newActive && (job.total_applied || 0) >= (job.number_of_positions || 1)) {
      if (!confirm('Vị trí này đã đủ chỉ tiêu. Bạn có chắc muốn mở lại tuyển dụng?')) {
        setTimeout(() => job.is_active = !newActive, 0); // rollback UI
        return;
      }
    }

    this.updateJobStatus(job.job_id, newActive);
    job.is_active = newActive; // optimistic update
  }

  private updateJobStatus(jobId: string, is_active: boolean, isAuto = false): void {
    this.companyService.updateJob(jobId, { is_active }).subscribe({
      next: (res) => {
        if (!isAuto) {
          this.toastr.success(`Đã ${is_active ? 'mở' : 'đóng'} tuyển dụng thành công`);
        }
      },
      error: (err) => {
        if (!isAuto) {
          this.toastr.error('Cập nhật trạng thái thất bại');
        }
        console.error(err);
      }
    });
  }

  deleteJob(jobId: string, index: number): void {
    if (!confirm('Bạn có chắc muốn ẩn bài đăng này? Ứng viên sẽ không thấy nữa.')) return;

    // Optimistic UI: xóa ngay khỏi danh sách
    const removed = this.jobs[index];
    this.jobs.splice(index, 1);

    this.companyService.deleteJob(jobId).subscribe({
      next: () => {
        this.toastr.success('Đã ẩn tin tuyển dụng thành công');
      },
      error: (err) => {
        // Rollback nếu lỗi
        this.jobs.splice(index, 0, removed);
        this.toastr.error('Ẩn tin thất bại, vui lòng thử lại');
        console.error(err);
      }
    });
  }

  viewApplications(jobId: string): void {
    // Cách 1: Điều hướng sang trang chi tiết ứng viên (khuyến nghị)
    this.router.navigate(['/company/jobs', jobId, 'applications']);

    // Cách 2: Nếu muốn mở dialog ngay tại đây (cần implement thêm)
    // this.companyService.getJobApplications(jobId).subscribe(res => {
    //   if (res.success) {
    //     // mở MatDialog hiển thị danh sách res.data.applications
    //   }
    // });
  }

  createNewJob(): void {
    this.router.navigate(['/company/post-job']);
  }

  editJob(job: any): void {
    this.router.navigate(['/company/edit-job', job.job_id]);
  }
}