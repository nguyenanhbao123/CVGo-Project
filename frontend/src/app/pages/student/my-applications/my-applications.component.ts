import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { RouterModule } from '@angular/router';
import { StudentService } from '../../../core/services/student.service';
import { ToastrService } from 'ngx-toastr';

interface Application {
    application_id: string;
    job_id: string;
    job_title: string;
    company_name: string;
    status: string;
    applied_at: string;
    reviewed_at: string | null;
    notes: string | null;
    // Thông tin công ty (cần thêm từ backend)
    company_email?: string;
    company_phone?: string;
    company_website?: string;
}

@Component({
    selector: 'app-my-applications',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        MatCardModule,
        MatButtonModule,
        MatIconModule,
        MatProgressSpinnerModule,
        MatChipsModule,
        MatDividerModule
    ],
    templateUrl: './my-applications.component.html',
    styleUrls: ['./my-applications.component.scss']
})
export class MyApplicationsComponent implements OnInit {
    private studentService = inject(StudentService);
    private toastr = inject(ToastrService);

    applications: Application[] = [];
    loading = false;

    // Timeline steps
    statusSteps = [
        { key: 'pending', label: 'Đã nộp', icon: 'send' },
        { key: 'reviewing', label: 'Đang xét duyệt', icon: 'rate_review' },
        { key: 'interview', label: 'Phỏng vấn', icon: 'groups' },
        { key: 'accepted', label: 'Đã nhận', icon: 'check_circle' }
    ];

    ngOnInit() {
        this.loadApplications();
    }

    loadApplications() {
        this.loading = true;
        this.studentService.getMyApplications().subscribe({
            next: (res) => {
                if (res.success) {
                    this.applications = res.data;
                }
                this.loading = false;
            },
            error: (err) => {
                console.error('Error loading applications:', err);
                this.toastr.error('Không thể tải danh sách ứng tuyển');
                this.loading = false;
            }
        });
    }

    // Kiểm tra có thể rút đơn không (chỉ pending)
    canWithdraw(status: string): boolean {
        return status === 'pending';
    }

    // Rút đơn ứng tuyển
    withdrawApplication(app: Application) {
        const confirmMsg = `Bạn có chắc muốn rút đơn ứng tuyển vào vị trí "${app.job_title}" tại ${app.company_name}?`;

        if (confirm(confirmMsg)) {
            this.studentService.withdrawApplication(app.application_id).subscribe({
                next: (res) => {
                    if (res.success) {
                        this.toastr.success('Đã rút đơn ứng tuyển thành công');
                        this.loadApplications(); // Refresh danh sách
                    }
                },
                error: (err) => {
                    const errorMsg = err.error?.message || 'Không thể rút đơn ứng tuyển';
                    this.toastr.error(errorMsg);
                }
            });
        }
    }

    // Lấy class cho status badge
    getStatusClass(status: string): string {
        const statusMap: { [key: string]: string } = {
            'pending': 'status-pending',
            'reviewing': 'status-reviewing',
            'interview': 'status-interview',
            'accepted': 'status-accepted',
            'rejected': 'status-rejected'
        };
        return statusMap[status] || 'status-default';
    }

    // Lấy text hiển thị cho status
    getStatusText(status: string): string {
        const textMap: { [key: string]: string } = {
            'pending': 'Đang chờ xét duyệt',
            'reviewing': 'Đang xét duyệt',
            'interview': 'Mời phỏng vấn',
            'accepted': 'Đã được nhận',
            'rejected': 'Bị từ chối'
        };
        return textMap[status] || status;
    }

    // Lấy icon cho status
    getStatusIcon(status: string): string {
        const iconMap: { [key: string]: string } = {
            'pending': 'schedule',
            'reviewing': 'rate_review',
            'interview': 'groups',
            'accepted': 'check_circle',
            'rejected': 'cancel'
        };
        return iconMap[status] || 'help';
    }

    // Kiểm tra step có active không (cho timeline)
    isStepActive(appStatus: string, stepKey: string): boolean {
        const statusOrder: { [key: string]: number } = {
            'pending': 0,
            'reviewing': 1,
            'interview': 2,
            'accepted': 3,
            'rejected': -1 // rejected không thuộc timeline
        };

        if (appStatus === 'rejected') return false;

        const currentOrder = statusOrder[appStatus] || 0;
        const stepOrder = statusOrder[stepKey] || 0;

        return currentOrder >= stepOrder;
    }

    // Đếm số applications theo status
    countByStatus(status: string): number {
        return this.applications.filter(app => app.status === status).length;
    }

    // Format date
    formatDate(dateStr: string): string {
        if (!dateStr) return 'N/A';
        const date = new Date(dateStr);
        return date.toLocaleDateString('vi-VN', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }
}
