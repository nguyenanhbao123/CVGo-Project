import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CompanyService } from '../../../core/services/company.service';
import Swal from 'sweetalert2';

// Material Modules
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatProgressBarModule } from '@angular/material/progress-bar';

@Component({
    selector: 'app-company-verification',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        MatCardModule,
        MatButtonModule,
        MatIconModule,
        MatInputModule,
        MatFormFieldModule,
        MatProgressBarModule
    ],
    templateUrl: './company-verification.component.html',
    styleUrls: ['./company-verification.component.scss']
})
export class CompanyVerificationComponent {
    taxCode: string = '';
    taxImage: File | null = null;
    contractImage: File | null = null;

    loading = false;

    private companyService = inject(CompanyService);

    onFileSelected(event: any, type: 'tax' | 'contract') {
        const file = event.target.files[0];
        if (file) {
            if (type === 'tax') this.taxImage = file;
            else this.contractImage = file;
        }
    }

    submitVerification() {
        if (!this.taxCode || !this.taxImage || !this.contractImage) {
            Swal.fire('Thiếu thông tin', 'Vui lòng điền mã số thuế và tải lên đủ 2 ảnh minh chứng.', 'warning');
            return;
        }

        this.loading = true;
        const formData = new FormData();
        formData.append('tax_code', this.taxCode);
        if (this.taxImage) formData.append('tax_image', this.taxImage);
        if (this.contractImage) formData.append('contract_image', this.contractImage);

        this.companyService.requestVerification(formData).subscribe({
            next: (res) => {
                this.loading = false;
                if (res.success) {
                    Swal.fire('Thành công', res.message, 'success');
                } else {
                    Swal.fire('Lỗi', res.message, 'error');
                }
            },
            error: (err) => {
                this.loading = false;
                console.error(err);
                Swal.fire('Lỗi hệ thống', 'Không thể gửi yêu cầu xác minh.', 'error');
            }
        });
    }
}
