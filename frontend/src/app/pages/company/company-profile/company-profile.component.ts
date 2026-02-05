import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { CompanyService } from '../../../core/services/company.service';
import { AuthService } from '../../../core/services/auth.service';
import { environment } from '../../../../environments/environment';

@Component({
    selector: 'app-company-profile',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        MatCardModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatIconModule,
        MatSelectModule,
        MatSnackBarModule
    ],
    templateUrl: './company-profile.component.html',
    styleUrl: './company-profile.component.scss'
})
export class CompanyProfileComponent implements OnInit {
    companyData: any = {
        company_name: '',
        industry: '',
        company_size: '',
        tax_code: '',
        website: '',
        description: '',
        logo_url: '',
        province: '',
        district: '',
        address_detail: '',
        phone: ''
    };

    companySizes = ['1-50', '51-200', '201-500', '501-1000', '1000+'];
    loading = false;
    logoFile: File | null = null;
    logoPreview: string | null = null;

    constructor(
        private companyService: CompanyService,
        private authService: AuthService,
        private router: Router,
        private snackBar: MatSnackBar
    ) { }

    ngOnInit(): void {
        // Check if user is logged in and has company role
        const user = this.authService.currentUser();
        if (!user) {
            this.snackBar.open('Vui lòng đăng nhập để tiếp tục', 'Đóng', { duration: 3000 });
            this.router.navigate(['/auth/login']);
            return;
        }

        if (user.role !== 'company') {
            this.snackBar.open('Bạn không có quyền truy cập trang này', 'Đóng', { duration: 3000 });
            this.router.navigate(['/']);
            return;
        }

        this.loadCompanyData();
    }

    loadCompanyData(): void {
        this.loading = true;
        this.companyService.getMyCompany().subscribe({
            next: (response) => {
                this.companyData = response.company;
                // Convert backend URL to full URL
                this.logoPreview = this.getImageUrl(this.companyData.logo_url);
                this.loading = false;
            },
            error: (error) => {
                console.error('Error loading company data:', error);
                this.snackBar.open('Không thể tải thông tin công ty', 'Đóng', { duration: 3000 });
                this.loading = false;
            }
        });
    }

    onLogoSelect(event: Event): void {
        const input = event.target as HTMLInputElement;
        if (input.files && input.files[0]) {
            this.logoFile = input.files[0];

            // Preview
            const reader = new FileReader();
            reader.onload = (e: any) => {
                this.logoPreview = e.target.result;
            };
            reader.readAsDataURL(this.logoFile);
        }
    }

    saveProfile(): void {
        this.loading = true;

        // If has new logo, upload it first
        if (this.logoFile) {
            const formData = new FormData();
            formData.append('logo', this.logoFile);
            formData.append('company_data', JSON.stringify(this.companyData));

            this.companyService.updateCompanyWithLogo(formData).subscribe({
                next: () => {
                    this.snackBar.open('Cập nhật thông tin thành công!', 'Đóng', { duration: 3000 });
                    this.loading = false;
                    this.logoFile = null;
                    this.loadCompanyData();
                },
                error: (error) => {
                    console.error('Error updating company:', error);
                    this.snackBar.open('Cập nhật thất bại', 'Đóng', { duration: 3000 });
                    this.loading = false;
                }
            });
        } else {
            // Update without logo
            this.companyService.updateCompany(this.companyData).subscribe({
                next: () => {
                    this.snackBar.open('Cập nhật thông tin thành công!', 'Đóng', { duration: 3000 });
                    this.loading = false;
                },
                error: (error) => {
                    console.error('Error updating company:', error);
                    this.snackBar.open('Cập nhật thất bại', 'Đóng', { duration: 3000 });
                    this.loading = false;
                }
            });
        }
    }

    getImageUrl(url: string | undefined | null): string {
        if (!url) return '';
        if (url.startsWith('http') || url.startsWith('data:')) return url;
        // Static files don't use /api prefix
        const baseUrl = environment.apiUrl.replace('/api', '');
        return `${baseUrl}${url}`;
    }
}
