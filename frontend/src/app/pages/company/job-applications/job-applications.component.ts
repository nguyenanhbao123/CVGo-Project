import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatCardModule } from '@angular/material/card';
import { MatMenuModule } from '@angular/material/menu';
import { ToastrService } from 'ngx-toastr';
import { CompanyService } from '../../../core/services/company.service';

@Component({
    selector: 'app-job-applications',
    templateUrl: './job-applications.component.html',
    styleUrls: ['./job-applications.component.scss'],
    standalone: true,
    imports: [
        CommonModule,
        MatTableModule,
        MatButtonModule,
        MatIconModule,
        MatChipsModule,
        MatProgressSpinnerModule,
        MatTooltipModule,
        MatCardModule,
        MatMenuModule
    ]
})
export class JobApplicationsComponent implements OnInit {
    jobId: string = '';
    jobTitle: string = '';
    applications: any[] = [];
    isLoading = true;

    displayedColumns: string[] = ['student', 'applied_date', 'status', 'cv', 'actions'];

    constructor(
        private route: ActivatedRoute,
        private router: Router,
        private companyService: CompanyService,
        private toastr: ToastrService
    ) { }

    ngOnInit(): void {
        this.jobId = this.route.snapshot.paramMap.get('jobId') || '';
        if (this.jobId) {
            this.loadApplications();
        } else {
            this.toastr.error('Không tìm thấy ID công việc');
            this.router.navigate(['/company/company-jobs']);
        }
    }

    loadApplications(): void {
        this.isLoading = true;
        this.companyService.getJobApplications(this.jobId).subscribe({
            next: (res) => {
                if (res.success) {
                    this.applications = res.data.applications || [];
                    this.jobTitle = res.data.job_title || 'Công việc';
                } else {
                    this.toastr.error(res.message || 'Không tải được danh sách ứng viên');
                }
                this.isLoading = false;
            },
            error: (err) => {
                this.toastr.error('Lỗi kết nối: ' + (err.error?.message || err.message));
                this.isLoading = false;
                this.router.navigate(['/company/company-jobs']);
            }
        });
    }

    getStatusLabel(status: string): string {
        const statusMap: { [key: string]: string } = {
            'pending': 'Chờ duyệt',
            'reviewed': 'Đã xem',
            'shortlisted': 'Vào vòng trong',
            'interview': 'Mời phỏng vấn',
            'accepted': 'Đã nhận',
            'rejected': 'Từ chối'
        };
        return statusMap[status] || status;
    }

    getStatusColor(status: string): string {
        const colorMap: { [key: string]: string } = {
            'pending': 'primary',
            'reviewed': 'accent',
            'shortlisted': 'warn',
            'interview': 'primary',
            'accepted': '',
            'rejected': ''
        };
        return colorMap[status] || '';
    }

    viewCV(application: any): void {
        if (application.cv_url) {
            window.open(application.cv_url, '_blank');
        } else {
            this.toastr.warning('Ứng viên chưa tải CV lên');
        }
    }

    updateStatus(applicationId: string, newStatus: string): void {
        this.companyService.reviewApplication(applicationId, newStatus, '').subscribe({
            next: (res) => {
                if (res.success) {
                    this.toastr.success('Cập nhật trạng thái thành công');
                    this.loadApplications(); // Reload to get updated data
                } else {
                    this.toastr.error(res.message || 'Cập nhật thất bại');
                }
            },
            error: (err) => {
                this.toastr.error('Lỗi kết nối: ' + (err.error?.message || err.message));
            }
        });
    }

    goBack(): void {
        this.router.navigate(['/company/company-jobs']);
    }
}
