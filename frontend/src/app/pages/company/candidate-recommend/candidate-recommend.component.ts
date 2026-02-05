import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CompanyService } from '../../../core/services/company.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Cần thiết cho [(ngModel)]
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatSliderModule } from '@angular/material/slider';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar'; // Mới thêm cho đẹp
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';


@Component({
  selector: 'app-candidate-recommend',
  standalone: true,
  templateUrl: './candidate-recommend.component.html',
  styleUrls: ['./candidate-recommend.component.scss'],
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatSelectModule,
    MatProgressBarModule,
    FormsModule,
   MatSliderModule,
  MatProgressSpinnerModule,
  MatIconModule,
  MatDividerModule
  ]
})

export class CandidateRecommendComponent implements OnInit {

  selectedJobId: string | null = null;  // Bắt buộc phải chọn job
  jobs: any[] = [];
  candidates: any[] = [];

  loading = false;
  error = '';

  // Bộ lọc
  limit: number = 20;
  minScore: number = 60;

  constructor(
    private route: ActivatedRoute,
    private companyService: CompanyService
  ) {}

  ngOnInit(): void {
    this.loadJobs();

    // Nếu có jobId từ route → chọn sẵn
    const jobIdFromRoute = this.route.snapshot.paramMap.get('jobId');
    if (jobIdFromRoute) {
      this.selectedJobId = jobIdFromRoute;
      this.loadCandidates();
    }
  }

  loadJobs(): void {
    this.companyService.getMyJobs().subscribe({
      next: (res: any) => {
        this.jobs = Array.isArray(res?.data?.jobs) ? res.data.jobs : [];
        // Nếu có job đầu tiên và chưa chọn → auto chọn
        if (this.jobs.length > 0 && !this.selectedJobId) {
          this.selectedJobId = this.jobs[0].job_id;
          this.loadCandidates();
        }
      },
      error: () => {
        this.error = 'Không thể tải danh sách công việc';
        this.jobs = [];
      }
    });
  }

  onFilterChange(): void {
    if (!this.selectedJobId) {
      this.candidates = [];
      this.error = 'Vui lòng chọn một công việc trước';
      return;
    }
    this.loadCandidates();
  }

  loadCandidates(): void {
    if (!this.selectedJobId) return;

    this.loading = true;
    this.error = '';

    const params = {
      job_id: this.selectedJobId,
      limit: this.limit,
      min_score: this.minScore
    };

    this.companyService.getRecommendedCandidates(params).subscribe({
      next: (res: any) => {
        this.candidates = Array.isArray(res?.data?.recommendations)
          ? res.data.recommendations
          : [];
        this.loading = false;
      },
      error: (err) => {
        this.error = err?.error?.message || 'Không thể tải danh sách gợi ý';
        this.candidates = [];
        this.loading = false;
      }
    });
  }


  viewProfile(c: any): void {
    this.companyService.recordProfileView(
      c.student?.student_id,
      this.selectedJobId !== 'ALL' ? this.selectedJobId : null
    ).subscribe();
  }

  invite(c: any): void {
    this.companyService.inviteCandidate({
      student_id: c.student?.student_id,
      job_id: this.selectedJobId !== 'ALL' ? this.selectedJobId : null
    }).subscribe();
  }

  shortlist(c: any): void {
    this.companyService.addToShortlist({
      student_id: c.student?.student_id,
      job_id: this.selectedJobId !== 'ALL' ? this.selectedJobId : null
    }).subscribe();
  }
}