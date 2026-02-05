import { Component, Inject, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { CompanyService } from '../../../core/services/company.service';

@Component({
  selector: 'app-application-detail-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatInputModule,
    MatIconModule,
    MatChipsModule,
    FormsModule
  ],
  templateUrl: './application-detail-dialog.component.html',
  styleUrls: ['./application-detail-dialog.component.scss']
})
export class ApplicationDetailDialogComponent {
  private companyService = inject(CompanyService);
  private toastr = inject(ToastrService);

  notes = '';
  isFinalStatus = false;

  constructor(
    public dialogRef: MatDialogRef<ApplicationDetailDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.notes = data.notes || '';
    // Kiểm tra nếu đã ở trạng thái cuối (không cho sửa nữa)
    this.isFinalStatus = ['accepted', 'rejected'].includes(data.status);
  }

  get statusColor(): string {
    const status = this.data.status;
    if (status === 'pending') return 'warn';
    if (status === 'reviewing') return 'accent';
    if (status === 'interview') return 'primary';
    if (status === 'accepted') return 'success';
    if (status === 'rejected') return 'warn';
    return '';
  }

  updateStatus(status: string) {
    if (this.isFinalStatus) {
      this.toastr.warning('Đơn này đã ở trạng thái cuối, không thể thay đổi.');
      return;
    }

    this.companyService.reviewApplication(this.data.application_id, status, this.notes)
      .subscribe({
        next: (res) => {
          if (res.success) {
            this.toastr.success(`Đã cập nhật trạng thái: ${status === 'interview' ? 'Mời phỏng vấn' : status === 'accepted' ? 'Chấp nhận' : 'Từ chối'}`);
            this.dialogRef.close({ success: true, newStatus: status });
          }
        },
        error: (err) => {
          this.toastr.error(err.error?.message || 'Lỗi khi cập nhật trạng thái');
        }
      });
  }

  close() {
    this.dialogRef.close();
  }
}