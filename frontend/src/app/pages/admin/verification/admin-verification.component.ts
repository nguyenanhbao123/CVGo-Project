import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CompanyService } from '../../../core/services/company.service';
import Swal from 'sweetalert2';
import { environment } from '../../../../environments/environment';

@Component({
    selector: 'app-admin-verification',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './admin-verification.component.html',
    styleUrls: ['./admin-verification.component.scss']
})
export class AdminVerificationComponent implements OnInit {
    pendingCompanies: any[] = [];
    loading = false;

    private companyService = inject(CompanyService);

    ngOnInit() {
        this.loadPendingVerifications();
    }

    getImageUrl(path: string): string {
        if (!path) return '';
        if (path.startsWith('http')) return path;
        const baseUrl = environment.apiUrl.replace('/api', '');
        return `${baseUrl}${path}`;
    }

    loadPendingVerifications() {
        this.loading = true;
        this.companyService.getPendingVerifications().subscribe({
            next: (res) => {
                this.loading = false;
                if (res.success) {
                    this.pendingCompanies = res.data;
                }
            },
            error: (err) => {
                this.loading = false;
                console.error(err);
            }
        });
    }

    approve(company: any) {
        Swal.fire({
            title: 'Xác nhận duyệt?',
            text: `Duyệt yêu cầu của công ty ${company.company_name}?`,
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Duyệt ngay',
            cancelButtonText: 'Hủy'
        }).then((result: any) => {
            if (result.isConfirmed) {
                this.processVerification(company.company_id, 'approve');
            }
        });
    }

    reject(company: any) {
        Swal.fire({
            title: 'Từ chối yêu cầu',
            input: 'textarea',
            inputLabel: 'Lý do từ chối',
            inputPlaceholder: 'Nhập lý do...',
            showCancelButton: true,
            confirmButtonText: 'Từ chối',
            cancelButtonText: 'Hủy'
        }).then((result: any) => {
            if (result.isConfirmed) {
                this.processVerification(company.company_id, 'reject', result.value || 'Không đạt yêu cầu');
            }
        });
    }

    processVerification(companyId: string, action: 'approve' | 'reject', reason?: string) {
        this.companyService.verifyCompany(companyId, action, reason).subscribe({
            next: (res) => {
                if (res.success) {
                    Swal.fire('Thành công', res.message, 'success');
                    this.loadPendingVerifications();
                } else {
                    Swal.fire('Lỗi', res.message, 'error');
                }
            },
            error: (err) => {
                Swal.fire('Lỗi', 'Không thể xử lý yêu cầu.', 'error');
            }
        });
    }

    viewImage(url: string) {
        const fullUrl = this.getImageUrl(url);
        window.open(fullUrl, '_blank');
    }
}
