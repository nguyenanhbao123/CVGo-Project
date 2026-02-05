import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ToastrService } from 'ngx-toastr';
import { CompanyService } from '../../../core/services/company.service';
import { LandingHeaderComponent } from '../../../shared/landing-header/landing-header.component';
import { LandingFooterComponent } from '../../../shared/landing-footer/landing-footer.component';
import { environment } from '../../../../environments/environment';

@Component({
    selector: 'app-edit-job',
    templateUrl: './edit-job.component.html',
    styleUrls: ['./edit-job.component.scss'],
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
        MatProgressSpinnerModule,
        LandingHeaderComponent,
        LandingFooterComponent
    ]
})
export class EditJobComponent implements OnInit {
    jobForm!: FormGroup;
    isSubmitting = false;
    isLoading = true;
    jobId: string = '';

    // Image handling
    existingImages: any[] = []; // List of {image_id, image_url}
    newImageFiles: File[] = [];
    newImagePreviews: string[] = [];
    deletedImageIds: number[] = [];

    // Options Lists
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
        private router: Router,
        private route: ActivatedRoute
    ) { }

    ngOnInit(): void {
        this.initForm();
        this.jobId = this.route.snapshot.paramMap.get('id') || '';

        if (this.jobId) {
            this.loadJobData();
        } else {
            this.toastr.error('Không tìm thấy ID công việc');
            this.router.navigate(['/company/company-jobs']);
        }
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

    loadJobData(): void {
        this.isLoading = true;
        this.companyService.getJobDetail(this.jobId).subscribe({
            next: (res) => {
                if (res.success && res.data) {
                    const job = res.data.job || res.data; // Handle structure variation

                    // Patch form data
                    this.jobForm.patchValue({
                        title: job.title,
                        job_type: job.job_type,
                        province: job.province,
                        district: job.district,
                        work_address: job.work_address,
                        salary_range: job.salary_min ? (job.salary_max ? `${job.salary_min}-${job.salary_max} triệu` : 'Thỏa thuận') : 'Thỏa thuận', // Simple mapping, should be better
                        experience_required: job.experience_required,
                        education_level: job.education_level || 'none',
                        number_of_positions: job.number_of_positions,
                        deadline: job.deadline ? new Date(job.deadline) : null,
                        description: job.description,
                        requirements: job.requirements,
                        benefits: job.benefits || '',
                        contact_email: job.contact_email || '', // Backend model might need this field if not exists
                        contact_phone: job.contact_phone || ''
                    });

                    // Load images
                    this.existingImages = job.images || [];

                    this.isLoading = false;
                } else {
                    this.toastr.error('Không tải được thông tin công việc');
                    this.router.navigate(['/company/company-jobs']);
                }
            },
            error: (err) => {
                this.toastr.error('Lỗi kết nối: ' + (err.error?.message || err.message));
                this.router.navigate(['/company/company-jobs']);
            }
        });
    }

    // --- Image Handling ---

    getImageUrl(url: string): string {
        if (!url) return '';
        if (url.startsWith('http') || url.startsWith('data:')) return url;
        const baseUrl = environment.apiUrl.replace('/api', '');
        return `${baseUrl}${url}`;
    }

    onFileSelected(event: any): void {
        if (event.target.files && event.target.files.length) {
            const files = Array.from(event.target.files) as File[];

            // Limit total images (existing + new)
            const currentTotal = this.existingImages.length - this.deletedImageIds.length + this.newImageFiles.length;

            if (currentTotal + files.length > 5) {
                this.toastr.warning('Tổng số ảnh không được quá 5');
                return;
            }

            for (const file of files) {
                if (file.size > 2 * 1024 * 1024) {
                    this.toastr.warning(`File ${file.name} quá lớn (max 2MB)`);
                    continue;
                }

                this.newImageFiles.push(file);

                // Create preview
                const reader = new FileReader();
                reader.onload = (e: any) => {
                    this.newImagePreviews.push(e.target.result);
                };
                reader.readAsDataURL(file);
            }
        }
    }

    removeNewImage(index: number): void {
        this.newImageFiles.splice(index, 1);
        this.newImagePreviews.splice(index, 1);
    }

    removeExistingImage(imageId: number): void {
        if (confirm('Bạn chắc chắn muốn xóa ảnh này?')) {
            this.deletedImageIds.push(imageId);
            // Hide visualy (filter out from display list in template)
            // or we can remove from `existingImages` array directly
            this.existingImages = this.existingImages.filter(img => img.image_id !== imageId);
        }
    }

    // --- Submit ---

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

        const formData = new FormData();

        // Append form fields
        Object.keys(formValues).forEach(key => {
            if (key === 'deadline') {
                formData.append(key, deadlineISO);
            } else {
                formData.append(key, formValues[key] || '');
            }
        });

        // Append Keep Images (List of IDs NOT deleted)
        // Backend: Logic is "keep what is in list", so we send ALL existing IDs that are NOT in deleted list.
        this.existingImages.forEach(img => {
            if (!this.deletedImageIds.includes(img.image_id)) {
                formData.append('keep_images', img.image_id.toString());
            }
        });

        // Append New Images
        this.newImageFiles.forEach((file) => {
            formData.append('images', file);
        });

        this.companyService.updateJob(this.jobId, formData).subscribe({
            next: (res) => {
                if (res.success) {
                    this.toastr.success('Cập nhật tin tuyển dụng thành công!');
                    this.router.navigate(['/company/company-jobs']);
                } else {
                    this.toastr.error(res.message || 'Cập nhật thất bại');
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
        if (confirm('Bạn có chắc muốn hủy? Các thay đổi sẽ không được lưu.')) {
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
