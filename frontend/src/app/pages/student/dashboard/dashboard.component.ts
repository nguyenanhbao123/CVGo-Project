import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { StudentService } from '../../../core/services/student.service';

// Material
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule, MatIconModule, MatProgressBarModule],
  template: `
    <div class="dashboard-container">
      <mat-card class="welcome-card">
        <mat-card-header>
          <div mat-card-avatar class="avatar-placeholder">
            <mat-icon>person</mat-icon>
          </div>
          <mat-card-title>Xin chào, {{ student?.full_name || 'Sinh viên' }}!</mat-card-title>
          <mat-card-subtitle>{{ student?.university || 'Chưa cập nhật trường' }}</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <p *ngIf="!student?.profile_completed" class="warning-text">
            ⚠️ Hồ sơ của bạn chưa hoàn thiện. AI chưa thể gợi ý việc làm chính xác.
          </p>
          <p *ngIf="student?.profile_completed" class="success-text">
            ✅ Hồ sơ đã hoàn tất. Hệ thống đang tìm việc cho bạn.
          </p>
        </mat-card-content>
        <mat-card-actions>
          <button mat-raised-button color="primary" routerLink="/student/cv-builder">
            <mat-icon>edit</mat-icon> {{ student?.profile_completed ? 'Cập nhật CV' : 'Tạo CV ngay' }}
          </button>
        </mat-card-actions>
      </mat-card>

      <div class="stats-grid">
        <mat-card class="stat-card">
          <h1>{{ student?.skills?.length || 0 }}</h1>
          <p>Kỹ năng đã nhập</p>
        </mat-card>
        <mat-card class="stat-card">
          <h1>{{ student?.gpa || '0.0' }}</h1>
          <p>GPA hiện tại</p>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-container { max-width: 800px; margin: 0 auto; }
    .welcome-card { margin-bottom: 20px; }
    .avatar-placeholder { 
      background: #eee; border-radius: 50%; display: flex; 
      align-items: center; justify-content: center; 
    }
    .warning-text { color: #f44336; font-weight: 500; margin-top: 10px; }
    .success-text { color: #4caf50; font-weight: 500; margin-top: 10px; }
    .stats-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
    .stat-card { text-align: center; padding: 20px; }
    .stat-card h1 { font-size: 3rem; margin: 0; color: #3f51b5; }
  `]
})
export class DashboardComponent implements OnInit {
  studentService = inject(StudentService);
  student: any = null;

  ngOnInit() {
    this.loadProfile();
  }

  loadProfile() {
    this.studentService.getProfile().subscribe({
      next: (res) => {
        if (res.success) {
          this.student = res.data;
        }
      },
      error: (err) => console.error(err)
    });
  }
}