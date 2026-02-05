
import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterModule } from '@angular/router';
import { InterviewService } from '../../../core/services/interview.service';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';

@Component({
  selector: 'app-my-interviews',
  standalone: true,
  imports: [CommonModule, RouterModule, MatCardModule, MatButtonModule, MatIconModule, MatTableModule, MatChipsModule],
  styles: [`
    .container { padding: 20px; }
    h2 { font-weight: bold; margin-bottom: 20px; color: #333; }
    table { width: 100%; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 10px rgba(0,0,0,0.05); }
    th.mat-header-cell { background-color: #f8f9fa; color: #555; font-weight: 600; padding: 16px; font-size: 14px; text-transform: uppercase; letter-spacing: 0.5px; }
    td.mat-cell { padding: 16px; font-size: 14px; color: #333; border-bottom: 1px solid #eee; }
    tr:hover { background-color: #f5f7fa; }
    .status-ongoing { color: #f39c12; font-weight: 500; }
    .status-completed { color: #2ecc71; font-weight: 500; }
    .score-badge { display: inline-block; padding: 4px 10px; border-radius: 20px; font-size: 12px; font-weight: bold; color: white; }
    .score-high { background-color: #27ae60; }
    .score-med { background-color: #f39c12; }
    .score-low { background-color: #e74c3c; }
    .btn-view { color: #3498db; font-weight: 500; border: 1px solid #3498db; padding: 5px 15px; border-radius: 4px; background: transparent; transition: all 0.2s; }
    .btn-view:hover { background: #3498db; color: white; }
  `],
  template: `
    <div class="container">
      <h2>Lịch sử Phỏng vấn AI</h2>
      
      <div *ngIf="loading" style="text-align:center; padding: 40px;">
        <p>Đang tải dữ liệu...</p>
      </div>

      <div *ngIf="!loading && interviews.length === 0" style="text-align:center; padding: 50px; background: #fff; border-radius: 8px;">
        <mat-icon style="font-size: 48px; width: 48px; height: 48px; color: #ccc;">assignment_late</mat-icon>
        <p style="margin-top: 15px; color: #666;">Bạn chưa tham gia bài phỏng vấn nào.</p>
        <a routerLink="/jobs" mat-raised-button color="primary">Tìm việc ngay</a>
      </div>

      <table mat-table [dataSource]="interviews" *ngIf="!loading && interviews.length > 0">
        <!-- Job Title Column -->
        <ng-container matColumnDef="job_title">
          <th mat-header-cell *matHeaderCellDef> Vị trí </th>
          <td mat-cell *matCellDef="let element"> 
            <strong>{{element.job_title}}</strong>
            <div style="font-size: 12px; color: #777;">{{element.company}}</div>
          </td>
        </ng-container>

        <!-- Date Column -->
        <ng-container matColumnDef="date">
          <th mat-header-cell *matHeaderCellDef> Thời gian </th>
          <td mat-cell *matCellDef="let element"> {{element.date}} </td>
        </ng-container>

        <!-- Status Column -->
        <ng-container matColumnDef="status">
          <th mat-header-cell *matHeaderCellDef> Trạng thái </th>
          <td mat-cell *matCellDef="let element">
            <span [class.status-ongoing]="element.status === 'ongoing'" [class.status-completed]="element.status === 'completed'">
              {{ element.status === 'ongoing' ? 'Đang diễn ra' : 'Hoàn thành' }}
            </span>
          </td>
        </ng-container>

        <!-- Score Column -->
        <ng-container matColumnDef="score">
          <th mat-header-cell *matHeaderCellDef> Điểm AI </th>
          <td mat-cell *matCellDef="let element">
            <span *ngIf="element.score" class="score-badge" 
              [ngClass]="{'score-high': element.score >= 80, 'score-med': element.score >= 50 && element.score < 80, 'score-low': element.score < 50}">
              {{element.score}}/100
            </span>
            <span *ngIf="!element.score" style="color: #999;">---</span>
          </td>
        </ng-container>

        <!-- Actions Column -->
        <ng-container matColumnDef="actions">
          <th mat-header-cell *matHeaderCellDef> Thao tác </th>
          <td mat-cell *matCellDef="let element">
            <button class="btn-view" [routerLink]="['/student/interview/session', element.session_id]" *ngIf="!element.is_application">
                Xem lại
            </button>
             <button class="btn-view" [routerLink]="['/student/interview', element.application_id]" *ngIf="element.is_application">
                Xem lại
            </button>
          </td>
        </ng-container>

        <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
        <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
      </table>
    </div>
  `
})
export class MyInterviewsComponent implements OnInit {
  interviewService = inject(InterviewService);
  platformId = inject(PLATFORM_ID);
  interviews: any[] = [];
  loading = true;
  displayedColumns: string[] = ['job_title', 'date', 'status', 'score', 'actions'];

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.interviewService.getMyHistory().subscribe({
        next: (res: any) => {
          if (res.success) {
            this.interviews = res.data;
          }
          this.loading = false;
        },
        error: (err: any) => {
          console.error(err);
          this.loading = false;
        }
      });
    } else {
      // SSR mode: Do not load data
      this.loading = false;
    }
  }
}
