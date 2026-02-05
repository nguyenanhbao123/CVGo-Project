import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterOutlet, RouterLinkActive, NavigationEnd } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.scss'
})
export class MainLayoutComponent implements OnInit {
  private authService = inject(AuthService);
  private router = inject(Router);

  sidebarCollapsed = false;
  userName = 'User';
  userRole: string = 'student';
  pageTitle = 'Dashboard';
  notificationCount = 3;

  constructor() { }

  ngOnInit() {
    this.loadUserInfo();
    this.updatePageTitle();

    // Update page title on route change
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.updatePageTitle();
      }
    });
  }

  loadUserInfo() {
    // 1. Lấy từ AuthService (Signal)
    const user = this.authService.currentUser();

    if (user) {
      this.userRole = user.role;
      this.userName = user.full_name || 'User';
      return;
    }

    // 2. Fallback check localStorage 'user' key (nếu signal chưa init kịp hoặc reload trang)
    if (typeof window !== 'undefined' && localStorage.getItem('user')) {
      try {
        const userStored = JSON.parse(localStorage.getItem('user') || '{}');
        this.userRole = userStored.role || 'student';
        this.userName = userStored.full_name || 'User';

        // Sync lại signal nếu cần (tuỳ chọn)
        // this.authService.currentUser.set(userStored);
      } catch (e) {
        console.error('Error parsing user data', e);
      }
    }
  }

  updatePageTitle() {
    const url = this.router.url;

    // Student routes
    if (url.includes('/student/dashboard')) {
      this.pageTitle = 'Dashboard';
    } else if (url.includes('/student/jobs')) {
      this.pageTitle = 'Tìm việc làm';
    } else if (url.includes('/student/my-applications')) {
      this.pageTitle = 'Đơn ứng tuyển';
    } else if (url.includes('/student/cv-builder')) {
      this.pageTitle = 'Tạo CV';
    } else if (url.includes('/student/profile')) {
      this.pageTitle = 'Hồ sơ cá nhân';
    }
    // Company routes
    else if (url.includes('/company/dashboard')) {
      this.pageTitle = 'Dashboard';
    } else if (url.includes('/company/post-job')) {
      this.pageTitle = 'Đăng tin tuyển dụng';
    } else if (url.includes('/company/company-jobs')) {
      this.pageTitle = 'Tin tuyển dụng';
    } else if (url.includes('/company/candidates')) {
      this.pageTitle = 'Quản lý ứng viên';
    } else if (url.includes('/company/verification')) {
      this.pageTitle = 'Xác minh doanh nghiệp';
    } else if (url.includes('/company/profile')) {
      this.pageTitle = 'Thông tin công ty';
    }
    // Admin routes
    else if (url.includes('/admin/verification')) {
      this.pageTitle = 'Phê duyệt doanh nghiệp';
    } else if (url.includes('/admin/users')) {
      this.pageTitle = 'Quản lý người dùng';
    } else if (url.includes('/admin/jobs')) {
      this.pageTitle = 'Quản lý việc làm';
    } else if (url.includes('/admin/reports')) {
      this.pageTitle = 'Báo cáo thống kê';
    }
  }

  toggleSidebar() {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }

  logout() {
    this.authService.logout();
  }
}
