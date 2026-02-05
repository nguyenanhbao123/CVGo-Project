import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal, PLATFORM_ID } from '@angular/core'; // <--- Thêm PLATFORM_ID
import { Router } from '@angular/router';
import { AuthResponse, User } from '../models/auth.model';
import { tap } from 'rxjs';
import { isPlatformBrowser } from '@angular/common'; // <--- Thêm cái này

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private platformId = inject(PLATFORM_ID); // <--- Inject Platform ID
  
  private apiUrl = 'http://localhost:5000/api/auth';

  // Khởi tạo signal
  currentUser = signal<User | null>(this.getUserFromStorage());

  login(credentials: any) {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, credentials).pipe(
      tap(res => {
        if (res.success) {
          this.saveToken(res.data.access_token, res.data.user);
        }
      })
    );
  }

  register(data: any) {
    return this.http.post<AuthResponse>(`${this.apiUrl}/register`, {
      ...data,
      role: data.role || 'student'
    });
  }

  logout() {
    // Chỉ xóa localStorage khi ở trình duyệt
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('access_token');
      localStorage.removeItem('user');
    }
    this.currentUser.set(null);
    this.router.navigate(['/auth/login']);
  }

  private saveToken(token: string, user: User) {
    // Chỉ lưu localStorage khi ở trình duyệt
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('access_token', token);
      localStorage.setItem('user', JSON.stringify(user));
    }
    this.currentUser.set(user);
  }

  private getUserFromStorage(): User | null {
    // Chỉ đọc localStorage khi ở trình duyệt
    if (isPlatformBrowser(this.platformId)) {
      const userStr = localStorage.getItem('user');
      return userStr ? JSON.parse(userStr) : null;
    }
    return null; // Nếu là Server thì trả về null
  }
}