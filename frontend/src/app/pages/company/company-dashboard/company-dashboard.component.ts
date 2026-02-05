import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatMenuModule } from '@angular/material/menu';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatTooltipModule } from '@angular/material/tooltip';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

import { CompanyService } from '../../../core/services/company.service';
import { ApplicationDetailDialogComponent } from '../application-detail-dialog/application-detail-dialog.component';

@Component({
  selector: 'app-company-dashboard',
  standalone: true,
  imports: [
    CommonModule, MatTableModule, MatPaginatorModule, MatSortModule,
    MatInputModule, MatSelectModule, MatButtonModule, MatIconModule,
    MatCardModule, MatChipsModule, MatMenuModule, MatDialogModule,
    MatTooltipModule, FormsModule
  ],
  templateUrl: './company-dashboard.component.html',
  styleUrls: ['./company-dashboard.component.scss']
})
export class CompanyDashboardComponent implements OnInit {
  private companyService = inject(CompanyService);
  private toastr = inject(ToastrService);
  private dialog = inject(MatDialog);

  // Dữ liệu bảng
  dataSource = new MatTableDataSource<any>([]);
  displayedColumns: string[] = ['student_name', 'job_title', 'applied_at', 'status', 'actions'];

  // Thống kê
  stats = {
    total: 0,
    pending: 0,
    interview: 0,
    accepted: 0
  };

  // Bộ lọc
  filterJobTitle = '';
  filterStatus = '';
  searchQuery = '';

  // Danh sách Job Title duy nhất để hiển thị trong Dropdown
  uniqueJobs: string[] = [];

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngOnInit() {
    console.log('%c DASHBOARD COMPONENT V2 (FIXED) LOADED ', 'background: #222; color: #bada55; font-size: 20px; padding: 10px;');
    this.loadData();

    // Cấu hình custom filter cho MatTable
    this.dataSource.filterPredicate = (data, filter) => {
      const searchStr = filter.toLowerCase();
      const matchesSearch =
        data.student_name.toLowerCase().includes(searchStr) ||
        data.student_email.toLowerCase().includes(searchStr);

      const matchesJob = this.filterJobTitle ? data.job_title === this.filterJobTitle : true;
      const matchesStatus = this.filterStatus ? data.status === this.filterStatus : true;

      return matchesSearch && matchesJob && matchesStatus;
    };
  }

  loadData() {
    this.companyService.getAllApplications().subscribe({
      next: (res) => {
        if (res.success) {
          // Robust check: Handle both Array and Object response formats
          let data: any[] = [];
          if (Array.isArray(res.data)) {
            data = res.data;
          } else if (res.data && Array.isArray(res.data.applications)) {
            data = res.data.applications;
          } else {
            console.warn('Unknown data format from API:', res.data);
            data = [];
          }

          console.log('✅ DATA LOADED OK:', data); // Log mới dễ nhận diện

          this.dataSource.data = data;
          this.dataSource.paginator = this.paginator;
          this.dataSource.sort = this.sort;

          // Tính toán thống kê
          this.calculateStats(data);

          // Lấy danh sách Job Title duy nhất cho bộ lọc
          this.uniqueJobs = [...new Set(data.map((item: any) => item.job_title))] as string[];
        }
      },
      error: () => this.toastr.error('Lỗi tải dữ liệu')
    });

  }
  openDetailDialog(application: any) {
    const dialogRef = this.dialog.open(ApplicationDetailDialogComponent, {
      width: '600px',
      data: application,
      disableClose: false
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result?.success) {
        // Reload danh sách applications
        this.loadData();
      }
    });
  }

  calculateStats(data: any[]) {
    // Safety check: Ensure data is array
    if (!Array.isArray(data)) {
      console.warn('calculateStats received non-array data:', data);
      this.stats = { total: 0, pending: 0, interview: 0, accepted: 0 };
      return;
    }

    this.stats = {
      total: data.length,
      pending: data.filter(i => i.status === 'pending').length,
      interview: data.filter(i => i.status === 'interview').length,
      accepted: data.filter(i => i.status === 'accepted').length
    };
  }

  // Kích hoạt bộ lọc khi người dùng nhập/chọn
  applyFilter() {
    this.dataSource.filter = this.searchQuery.trim().toLowerCase();
  }

  // Quick Action: Cập nhật trạng thái nhanh
  quickUpdateStatus(app: any, status: string) {
    let confirmMsg = '';
    if (status === 'interview') confirmMsg = 'Mời phỏng vấn ứng viên này?';
    if (status === 'accepted') confirmMsg = 'Chấp nhận ứng viên này?';
    if (status === 'rejected') confirmMsg = 'Từ chối hồ sơ này?';

    if (confirm(confirmMsg)) {
      this.companyService.reviewApplication(app.application_id, status, 'Quick action').subscribe({
        next: (res) => {
          this.toastr.success('Cập nhật thành công');
          this.loadData(); // Tải lại dữ liệu
        },
        error: () => this.toastr.error('Có lỗi xảy ra')
      });
    }
  }

  // Mở Dialog xem chi tiết
  openDetail(app: any) {
    const dialogRef = this.dialog.open(ApplicationDetailDialogComponent, {
      width: '800px',
      data: app
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadData(); // Tải lại nếu có thay đổi trong dialog
      }
    });
  }

  // Helper: Màu sắc cho Badge trạng thái
  getStatusColor(status: string): string {
    switch (status) {
      case 'pending': return 'warn';       // Cam/Đỏ
      case 'reviewing': return 'accent';   // Vàng/Hồng
      case 'interview': return 'primary';  // Xanh dương
      case 'accepted': return 'primary';   // Xanh (sẽ style thêm CSS class)
      case 'rejected': return 'warn';
      default: return '';
    }
  }
}