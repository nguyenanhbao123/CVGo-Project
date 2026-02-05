import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { ToastrService } from 'ngx-toastr';

// Angular Material Modules
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonToggleModule } from '@angular/material/button-toggle';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    MatCardModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatIconModule,
    MatButtonToggleModule
  ],
  template: `
    <div class="auth-container">
      <mat-card class="auth-card">
        <mat-card-header>
          <mat-card-title>Đăng ký tài khoản</mat-card-title>
          <mat-card-subtitle>Hệ thống tuyển dụng thông minh CVGo</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <form (ngSubmit)="onSubmit()" #registerForm="ngForm">
            
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Họ và tên</mat-label>
              <input matInput [(ngModel)]="fullName" name="fullName" required minlength="2">
              <mat-icon matSuffix>person</mat-icon>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Email</mat-label>
              <input matInput [(ngModel)]="email" name="email" required email>
              <mat-icon matSuffix>email</mat-icon>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Mật khẩu</mat-label>
              <input matInput type="password" [(ngModel)]="password" name="password" required minlength="6">
              <mat-icon matSuffix>lock</mat-icon>
              <mat-hint>Tối thiểu 6 ký tự</mat-hint>
            </mat-form-field>
            
            <div class="role-selector">
              <label>Bạn là:</label>
              <mat-button-toggle-group [(ngModel)]="role" name="role" aria-label="Role">
                <mat-button-toggle value="student">Sinh viên</mat-button-toggle>
                <mat-button-toggle value="company">Nhà tuyển dụng</mat-button-toggle>
              </mat-button-toggle-group>
            </div>

            <button mat-raised-button color="primary" class="full-width btn-submit" 
                    [disabled]="registerForm.invalid || isLoading">
              <span *ngIf="!isLoading">Đăng ký ngay</span>
              <mat-spinner *ngIf="isLoading" diameter="20"></mat-spinner>
            </button>
          </form>

          <div class="footer-link">
            Đã có tài khoản? <a routerLink="/auth/login">Đăng nhập</a>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .auth-container { 
      height: 100vh; 
      display: flex; 
      justify-content: center; 
      align-items: center; 
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }
    .auth-card { 
      width: 100%; 
      max-width: 400px; 
      padding: 20px 20px 40px 20px; 
    }
    .full-width { 
      width: 100%; 
      margin-bottom: 15px; 
    }
    .btn-submit { 
      height: 45px; 
      font-size: 16px; 
      margin-top: 10px; 
    }
    .footer-link { 
      text-align: center; 
      margin-top: 25px; 
      font-size: 14px;
    }
    .role-selector {
  margin-bottom: 20px;
  text-align: left;
}
.role-selector label {
  display: block;
  margin-bottom: 8px;
  color: #666;
  font-weight: 500;
  padding-left: 4px;
}
mat-button-toggle-group {
  width: 100%;
}
mat-button-toggle {
  width: 50%;
}
/* Active state color */
.mat-button-toggle-checked {
  background-color: #e8eaf6 !important;
  color: #3f51b5 !important;
  font-weight: bold;
}
    a {
      text-decoration: none;
      color: #3f51b5;
      font-weight: 500;
    }
    mat-card-header { 
      justify-content: center; 
      margin-bottom: 20px; 
      text-align: center;
    }
    mat-card-title {
      font-size: 24px !important;
      font-weight: bold;
      margin-bottom: 8px !important;
    }
  `]
})
export class RegisterComponent {
  auth = inject(AuthService);
  router = inject(Router);
  toastr = inject(ToastrService);

  fullName = '';
  email = '';
  password = '';
  isLoading = false;

  role = 'student'; // Mặc định là sinh viên

  onSubmit() {
    if (!this.fullName || !this.email || !this.password) return;
    this.isLoading = true;
    
    const registerData = {
      full_name: this.fullName,
      email: this.email,
      password: this.password,
      role: this.role // <--- Gửi role người dùng chọn lên Backend
    };

    this.auth.register(registerData).subscribe({
      next: (res) => {
        this.isLoading = false;
        if (res.success) {
          // Thông báo khác nhau tùy role cho thân thiện
          const msg = this.role === 'company' 
            ? 'Đăng ký Nhà tuyển dụng thành công. Vui lòng đăng nhập để xác thực doanh nghiệp.'
            : 'Đăng ký Sinh viên thành công. Vui lòng đăng nhập.';
            
          this.toastr.success(msg, 'Thành công');
          this.router.navigate(['/auth/login']);
        }
      },
      error: (err) => {
        this.isLoading = false;
        this.toastr.error(err.error?.message || 'Đăng ký thất bại', 'Lỗi');
      }
    });
  }
}
