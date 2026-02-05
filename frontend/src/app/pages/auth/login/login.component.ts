import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="auth-page-container">
      <div class="auth-box">
        <h2>Đăng nhập</h2>
        <form (ngSubmit)="onSubmit()" #loginForm="ngForm">
            <div class="form-group">
                <input type="email" [(ngModel)]="email" name="email" placeholder=" " required id="loginEmail" class="form-control">
                <label for="loginEmail">Email</label>
            </div>
            
            <div class="form-group">
                <input type="password" [(ngModel)]="password" name="password" placeholder=" " required id="loginPassword" class="form-control">
                <label for="loginPassword">Mật khẩu</label>
            </div>

            <button type="submit" class="btn-submit" [disabled]="isLoading || loginForm.invalid">
                <span *ngIf="isLoading" class="spinner-border spinner-border-sm me-2"></span>
                {{ isLoading ? 'ĐANG ĐĂNG NHẬP...' : 'ĐĂNG NHẬP' }}
            </button>
        </form>

        <div class="auth-footer">
            Chưa có tài khoản? <a routerLink="/auth/register">Đăng ký ngay</a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .auth-page-container {
        min-height: 100vh;
        display: flex;
        justify-content: center;
        align-items: center;
        background: linear-gradient(135deg, #2b2d42 0%, #1e1e2f 100%);
        padding: 20px;
    }

    .auth-box {
        background: #fff;
        padding: 40px;
        border-radius: 15px;
        width: 100%;
        max-width: 450px;
        box-shadow: 0 15px 35px rgba(0, 0, 0, 0.3);
        position: relative;
        animation: fadeIn 0.5s ease-out;

        h2 {
            text-align: center;
            margin-bottom: 30px;
            color: #2a2a2a;
            font-weight: 800;
            font-size: 28px;
        }
    }

    .form-group {
        margin-bottom: 25px;
        position: relative;

        label {
            position: absolute;
            top: 16px;
            left: 15px;
            color: #999;
            transition: 0.3s;
            pointer-events: none;
            background: transparent;
            font-size: 15px;
        }

        input:focus ~ label,
        input:not(:placeholder-shown) ~ label {
            top: -10px;
            left: 10px;
            font-size: 12px;
            background: #fff;
            padding: 0 5px;
            color: #3498db;
            font-weight: 600;
        }

        input {
            width: 100%;
            height: 52px;
            border: 1px solid #ddd;
            border-radius: 8px;
            padding: 0 15px;
            font-size: 15px;
            transition: 0.3s;
            background: #fff;
            box-sizing: border-box;

            &:focus {
                border-color: #3498db;
                outline: none;
                box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.1);
            }
        }
    }

    .btn-submit {
        width: 100%;
        height: 52px;
        background: linear-gradient(135deg, #3498db, #2980b9);
        color: #fff;
        border: none;
        border-radius: 8px;
        font-size: 16px;
        font-weight: 700;
        cursor: pointer;
        transition: all 0.3s;
        text-transform: uppercase;
        letter-spacing: 1px;
        display: flex;
        align-items: center;
        justify-content: center;

        &:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 20px rgba(52, 152, 219, 0.3);
            background: linear-gradient(135deg, #2980b9, #3498db);
        }

        &:disabled {
            background: #ccc;
            cursor: not-allowed;
            transform: none;
            box-shadow: none;
        }
    }

    .auth-footer {
        text-align: center;
        margin-top: 25px;
        color: #666;
        font-size: 14px;
        border-top: 1px solid #eee;
        padding-top: 20px;

        a {
            color: #3498db;
            font-weight: 600;
            text-decoration: none;
            margin-left: 5px;

            &:hover {
                text-decoration: underline;
                color: #2980b9;
            }
        }
    }

    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
  `]
})
export class LoginComponent {
  auth = inject(AuthService);
  router = inject(Router);
  toastr = inject(ToastrService);

  email = '';
  password = '';
  isLoading = false;

  onSubmit() {
    if (!this.email || !this.password) return;

    this.isLoading = true;
    this.auth.login({ email: this.email, password: this.password }).subscribe({
      next: (res) => {
        this.isLoading = false;
        this.toastr.success('Chào mừng bạn quay trở lại!', 'Đăng nhập thành công');

        // Redirect về trang chủ thay vì Dashboard
        this.router.navigate(['/']);
      },
      error: (err) => {
        this.isLoading = false;
        this.toastr.error(err.error?.message || 'Sai email hoặc mật khẩu', 'Đăng nhập thất bại');
      }
    });
  }
}