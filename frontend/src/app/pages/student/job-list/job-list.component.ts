import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { StudentService } from '../../../core/services/student.service';
import { RouterLink } from '@angular/router';

// Material Modules
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatChipsModule } from '@angular/material/chips';

import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';

@Component({
  selector: 'app-job-list',
  standalone: true,
  imports: [
    CommonModule, RouterLink,
    MatCardModule, MatButtonModule, MatIconModule,
    MatProgressBarModule, MatChipsModule, MatProgressSpinnerModule,
    MatPaginatorModule
  ],
  templateUrl: './job-list.component.html',
  styles: [`
    .job-container { max-width: 900px; margin: 20px auto; padding: 0 15px; }
    .loading-box { display: flex; justify-content: center; padding: 50px; flex-direction: column; align-items: center; gap: 20px; }
    .job-card { margin-bottom: 20px; border-left: 5px solid transparent; transition: all 0.3s; }
    .job-card:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
    
    /* Màu sắc theo mức độ phù hợp */
    .high-match { border-left-color: #4caf50; } /* Xanh lá: > 70% */
    .med-match { border-left-color: #ff9800; }  /* Cam: 40-70% */
    .low-match { border-left-color: #f44336; }  /* Đỏ: < 40% */

    .card-header-content { display: flex; justify-content: space-between; align-items: flex-start; width: 100%; }
    .company-name { color: #666; font-size: 0.9rem; margin-bottom: 5px; font-weight: 500; }
    .salary { color: #2e7d32; font-weight: bold; font-size: 1rem; }
    
    .match-badge { 
      padding: 5px 10px; border-radius: 20px; font-weight: bold; font-size: 0.85rem; color: white; display: flex; align-items: center; gap: 5px;
    }
    .bg-green { background-color: #4caf50; }
    .bg-orange { background-color: #ff9800; }
    .bg-red { background-color: #f44336; }

    .meta-row { display: flex; gap: 15px; margin: 10px 0; color: #555; font-size: 0.9rem; }
    .meta-item { display: flex; align-items: center; gap: 5px; }
    
    .skills-row { margin-top: 10px; }
    .skill-tag { font-size: 0.75rem !important; }
  `]
})
export class JobListComponent implements OnInit {
  studentService = inject(StudentService);
  platformId = inject(PLATFORM_ID);

  jobs: any[] = [];
  isLoading = true;

  // Pagination
  totalJobs = 0;
  pageSize = 10;
  pageIndex = 0;

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.loadJobs();
    }
  }

  loadJobs() {
    this.isLoading = true;
    const offset = this.pageIndex * this.pageSize;
    // Gọi API lấy gợi ý
    this.studentService.getRecommendedJobs(this.pageSize, offset, 0).subscribe({
      next: (res) => {
        this.isLoading = false;
        if (res.success && res.data) {
          this.jobs = res.data.recommendations;
          this.totalJobs = res.data.total_recommendations || 0;
        }
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
      }
    });
  }

  onPageChange(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadJobs();

    // Scroll to top
    if (isPlatformBrowser(this.platformId)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // Hàm helper để định dạng màu sắc dựa trên điểm số
  getMatchClass(score: number): string {
    if (score >= 70) return 'high-match';
    if (score >= 40) return 'med-match';
    return 'low-match';
  }

  getBadgeColor(score: number): string {
    if (score >= 70) return 'bg-green';
    if (score >= 40) return 'bg-orange';
    return 'bg-red';
  }

  formatSalary(min: number, max: number): string {
    if (!min && !max) return 'Thỏa thuận';
    const toTrieu = (val: number) => (val / 1000000) + ' triệu';
    if (min && max) return `${toTrieu(min)} - ${toTrieu(max)}`;
    if (min) return `Từ ${toTrieu(min)}`;
    return `Lên đến ${toTrieu(max)}`;
  }
}