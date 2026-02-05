import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminService } from '../../../core/services/admin.service';
import { ToastrService } from 'ngx-toastr';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
    selector: 'app-user-management',
    standalone: true,
    imports: [CommonModule, MatIconModule, MatButtonModule, MatDialogModule, MatTooltipModule],
    templateUrl: './user-management.component.html',
    styleUrls: ['./user-management.component.scss']
})
export class UserManagementComponent implements OnInit {
    private adminService = inject(AdminService);
    private toastr = inject(ToastrService);

    users: any[] = [];
    isLoading = false;

    ngOnInit() {
        this.loadUsers();
    }

    loadUsers() {
        this.isLoading = true;
        this.adminService.getUsers().subscribe({
            next: (res) => {
                this.users = res.data;
                this.isLoading = false;
            },
            error: (err) => {
                this.toastr.error('Không thể tải danh sách người dùng');
                this.isLoading = false;
                console.error(err);
            }
        });
    }

    deleteUser(user: any) {
        if (confirm(`Bạn có chắc chắn muốn xóa tài khoản ${user.email}? Hành động này không thể hoàn tác.`)) {
            this.adminService.deleteUser(user.user_id).subscribe({
                next: (res) => {
                    this.toastr.success('Đã xóa tài khoản thành công');
                    this.loadUsers(); // Reload list
                },
                error: (err) => {
                    this.toastr.error(err.error?.message || 'Không thể xóa tài khoản');
                    console.error(err);
                }
            });
        }
    }

    getRoleName(role: string): string {
        switch (role) {
            case 'student': return 'Ứng viên';
            case 'company': return 'Nhà tuyển dụng';
            case 'admin': return 'Quản trị viên';
            default: return role;
        }
    }

    getRoleBadgeClass(role: string): string {
        switch (role) {
            case 'student': return 'badge-student';
            case 'company': return 'badge-company';
            case 'admin': return 'badge-admin';
            default: return 'badge-default';
        }
    }
}
