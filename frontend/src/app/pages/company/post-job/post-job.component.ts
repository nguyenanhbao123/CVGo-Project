import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { ToastrService } from 'ngx-toastr';
import { CompanyService } from '../../../core/services/company.service';
import { LandingHeaderComponent } from '../../../shared/landing-header/landing-header.component';
import { LandingFooterComponent } from '../../../shared/landing-footer/landing-footer.component';

@Component({
    selector: 'app-post-job',
    templateUrl: './post-job.component.html',
    styleUrls: ['./post-job.component.scss'],
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        MatButtonModule,
        MatIconModule,
        MatCardModule,
        MatChipsModule,
        MatDatepickerModule,
        MatNativeDateModule,
        LandingHeaderComponent,
        LandingFooterComponent
    ]
})
export class PostJobComponent implements OnInit {
    jobForm!: FormGroup;
    isSubmitting = false;
    imageFiles: File[] = [];
    imagePreviews: string[] = [];

    // Danh sách options (hiển thị tiếng Việt)
    jobTypes = [
        { label: 'Toàn thời gian', value: 'full-time' },
        { label: 'Bán thời gian', value: 'part-time' },
        { label: 'Thực tập', value: 'internship' },
        { label: 'Hợp đồng', value: 'contract' }
    ];
    provinces = [
        'Hà Nội', 'TP. Hồ Chí Minh', 'Đà Nẵng', 'Hải Phòng', 'Cần Thơ',
        'An Giang', 'Bà Rịa-Vũng Tàu', 'Bắc Giang', 'Bắc Kạn', 'Bạc Liêu',
        'Bắc Ninh', 'Bến Tre', 'Bình Định', 'Bình Dương', 'Bình Phước',
        'Bình Thuận', 'Cà Mau', 'Cao Bằng', 'Đắk Lắk', 'Đắk Nông',
        'Điện Biên', 'Đồng Nai', 'Đồng Tháp', 'Gia Lai', 'Hà Giang',
        'Hà Nam', 'Hà Tĩnh', 'Hải Dương', 'Hậu Giang', 'Hòa Bình',
        'Hưng Yên', 'Khánh Hòa', 'Kiên Giang', 'Kon Tum', 'Lai Châu',
        'Lâm Đồng', 'Lạng Sơn', 'Lào Cai', 'Long An', 'Nam Định',
        'Nghệ An', 'Ninh Bình', 'Ninh Thuận', 'Phú Thọ', 'Phú Yên',
        'Quảng Bình', 'Quảng Nam', 'Quảng Ngãi', 'Quảng Ninh', 'Quảng Trị',
        'Sóc Trăng', 'Sơn La', 'Tây Ninh', 'Thái Bình', 'Thái Nguyên',
        'Thanh Hóa', 'Thừa Thiên Huế', 'Tiền Giang', 'Trà Vinh', 'Tuyên Quang',
        'Vĩnh Long', 'Vĩnh Phúc', 'Yên Bái'
    ];

    salaryRanges = [
        'Dưới 5 triệu',
        '5-10 triệu',
        '10-15 triệu',
        '15-20 triệu',
        '20-30 triệu',
        '30-50 triệu',
        'Trên 50 triệu',
        'Thỏa thuận'
    ];

    experienceLevels = [
        { label: 'Chưa có kinh nghiệm', value: 'no-experience' },
        { label: 'Dưới 1 năm', value: '0-1' },
        { label: '1-2 năm', value: '1-2' },
        { label: '2-3 năm', value: '2-3' },
        { label: '3-5 năm', value: '3-5' },
        { label: 'Trên 5 năm', value: '5+' }
    ];

    educationLevels = [
        { label: 'Không yêu cầu', value: 'none' },
        { label: 'Tốt nghiệp THPT', value: 'high-school' },
        { label: 'Trung cấp', value: 'intermediate' },
        { label: 'Cao đẳng', value: 'college' },
        { label: 'Đại học', value: 'university' },
        { label: 'Trên Đại học', value: 'post-graduate' }
    ];

    constructor(
        private fb: FormBuilder,
        private companyService: CompanyService,
        private toastr: ToastrService,
        private router: Router
    ) { }

    ngOnInit(): void {
        this.initForm();
    }

    initForm(): void {
        this.jobForm = this.fb.group({
            title: ['', [Validators.required, Validators.minLength(5)]],
            job_type: ['full-time', Validators.required],
            province: ['', Validators.required],
            district: [''],
            work_address: ['', Validators.required],
            salary_range: ['', Validators.required],
            experience_required: ['no-experience', Validators.required],
            education_level: ['none', Validators.required],
            number_of_positions: [1, [Validators.required, Validators.min(1)]],
            deadline: ['', Validators.required],
            description: ['', [Validators.required, Validators.minLength(50)]],
            requirements: ['', [Validators.required, Validators.minLength(30)]],
            benefits: [''],
            contact_email: ['', [Validators.email]],
            contact_phone: ['']
        });
    }

    onFileSelected(event: any): void {
        if (event.target.files && event.target.files.length) {
            const files = Array.from(event.target.files) as File[];

            // Limit to 5 images
            if (this.imageFiles.length + files.length > 5) {
                this.toastr.warning('Chỉ được tải lên tối đa 5 ảnh');
                return;
            }

            for (const file of files) {
                // Check size < 2MB
                if (file.size > 2 * 1024 * 1024) {
                    this.toastr.warning(`File ${file.name} quá lớn (max 2MB)`);
                    continue;
                }

                this.imageFiles.push(file);

                // Create preview
                const reader = new FileReader();
                reader.onload = (e: any) => {
                    this.imagePreviews.push(e.target.result);
                };
                reader.readAsDataURL(file);
            }
        }
    }

    removeImage(index: number): void {
        this.imageFiles.splice(index, 1);
        this.imagePreviews.splice(index, 1);
    }

    onSubmit(): void {
        if (this.jobForm.invalid) {
            this.toastr.warning('Vui lòng điền đầy đủ thông tin bắt buộc');
            this.markFormGroupTouched(this.jobForm);
            return;
        }

        this.isSubmitting = true;
        const formValues = this.jobForm.value;

        let deadlineISO = '';
        if (formValues.deadline instanceof Date) {
            deadlineISO = formValues.deadline.toISOString().split('T')[0];
        } else {
            deadlineISO = formValues.deadline;
        }

        // Use FormData to send text data + files
        const formData = new FormData();

        Object.keys(formValues).forEach(key => {
            if (key === 'deadline') {
                formData.append(key, deadlineISO);
            } else {
                formData.append(key, formValues[key] || '');
            }
        });

        // Append images
        this.imageFiles.forEach((file, index) => {
            formData.append('images', file);
        });

        this.companyService.createJob(formData).subscribe({
            next: (res) => {
                if (res.success) {
                    this.toastr.success('Đăng tin tuyển dụng thành công!');
                    this.router.navigate(['/company/company-jobs']);
                } else {
                    this.toastr.error(res.message || 'Đăng tin thất bại');
                }
                this.isSubmitting = false;
            },
            error: (err) => {
                this.toastr.error('Lỗi kết nối server: ' + (err.error?.message || err.message));
                this.isSubmitting = false;
            }
        });
    }

    onCancel(): void {
        if (confirm('Bạn có chắc muốn hủy? Tất cả thông tin đã nhập sẽ bị mất.')) {
            this.router.navigate(['/company/company-jobs']);
        }
    }

    private markFormGroupTouched(formGroup: FormGroup): void {
        Object.keys(formGroup.controls).forEach(key => {
            const control = formGroup.get(key);
            control?.markAsTouched();
            if (control instanceof FormGroup) {
                this.markFormGroupTouched(control);
            }
        });
    }

    getErrorMessage(fieldName: string): string {
        const control = this.jobForm.get(fieldName);
        if (control?.hasError('required')) {
            return 'Trường này là bắt buộc';
        }
        if (control?.hasError('minlength')) {
            const minLength = control.errors?.['minlength'].requiredLength;
            return `Tối thiểu ${minLength} ký tự`;
        }
        if (control?.hasError('min')) {
            return 'Giá trị phải lớn hơn 0';
        }
        if (control?.hasError('email')) {
            return 'Email không hợp lệ';
        }
        return '';
    }
}
