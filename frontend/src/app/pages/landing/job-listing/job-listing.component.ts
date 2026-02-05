import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { LandingHeaderComponent } from '../../../shared/landing-header/landing-header.component';
import { LandingFooterComponent } from '../../../shared/landing-footer/landing-footer.component';
import { environment } from '../../../../environments/environment';
import { AuthService } from '../../../core/services/auth.service';
import { StudentService } from '../../../core/services/student.service';

interface Job {
  job_id: string;
  title: string;
  company_name: string;
  company_logo?: string;
  location?: string;
  province?: string;
  salary_min: number;
  salary_max: number;
  job_type?: string;
  positions?: number;
  created_at?: string;
  description?: string;
  is_verified?: boolean;
  score?: number; // AI Overall Score
  skill_match_score?: number;
  education_score?: number;
}

@Component({
  selector: 'app-job-listing',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    LandingHeaderComponent,
    LandingFooterComponent
  ],
  templateUrl: './job-listing.component.html',
  styleUrl: './job-listing.component.scss'
})
export class JobListingComponent implements OnInit {
  jobs: Job[] = [];
  loading = false;

  // Pagination
  currentPage = 1;
  pageSize = 10;
  totalJobs = 0;
  totalPages = 1;
  Math = Math; // Expose Math to template

  // Filters
  filters = {
    keyword: '',
    location: '',
    salary: '',
    category: ''
  };

  // Match Detail Modal
  selectedJobScore: Job | null = null;
  showScoreModal = false;

  private http = inject(HttpClient);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private authService = inject(AuthService);
  private studentService = inject(StudentService);

  get isStudent(): boolean {
    const user = this.authService.currentUser();
    return user?.role === 'student';
  }

  viewMode: 'recommended' | 'all' = 'all';

  ngOnInit() {
    // Determine default view mode
    const user = this.authService.currentUser();
    const isStudent = user && user.role === 'student';
    this.viewMode = isStudent ? 'recommended' : 'all';

    // Load filters from query params
    this.route.queryParams.subscribe(params => {
      this.filters.keyword = params['keyword'] || '';
      this.filters.location = params['location'] || '';
      this.filters.salary = params['salary'] || '';
      this.filters.category = params['category'] || '';
      this.currentPage = parseInt(params['page']) || 1;

      // If user has filters, force 'all' mode temporarily or keep separate?
      // Better: if filters exist, switching to 'all' is usually what happens in valid logic
      if (this.hasActiveFilters()) {
        this.viewMode = 'all';
      }

      this.loadDataStrategy();
    });
  }

  loadDataStrategy() {
    const user = this.authService.currentUser();
    const isStudent = user && user.role === 'student';

    // If student wants recommendations AND has no specific search filters
    // (Our recommendation API currently doesn't support keyword filtering comfortably)
    if (isStudent && this.viewMode === 'recommended' && !this.hasActiveFilters()) {
      this.loadRecommendedJobs();
    } else {
      // If viewMode is 'all' or user has filters, load normal jobs
      this.loadNormalJobs();
    }
  }

  switchMode(mode: 'recommended' | 'all') {
    this.viewMode = mode;
    this.currentPage = 1;
    this.clearFilters(false); // Clear filters but don't reload yet
    this.loadDataStrategy();
  }

  loadRecommendedJobs() {
    this.loading = true;
    const offset = (this.currentPage - 1) * this.pageSize;

    this.studentService.getRecommendedJobs(this.pageSize, offset).subscribe({
      next: (res) => {
        if (res.success && res.data && res.data.recommendations) {
          this.jobs = res.data.recommendations.map((rec: any) => ({
            ...rec.job,
            score: rec.matching_score,
            skill_match_score: rec.skill_match_score,
            education_score: rec.education_score
          }));

          this.totalJobs = res.data.total_recommendations;
          this.totalPages = Math.ceil(this.totalJobs / this.pageSize);
        } else {
          this.jobs = [];
          this.totalJobs = 0;
          this.totalPages = 1;
        }
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading recommendations, falling back:', err);
        this.loading = false;
        // Optional: Auto switch to all? 
        // this.switchMode('all');
      }
    });
  }

  loadNormalJobs() {
    this.loading = true;

    const params: any = {
      limit: this.pageSize.toString(),
      offset: ((this.currentPage - 1) * this.pageSize).toString()
    };

    if (this.filters.keyword) {
      params.keyword = this.filters.keyword;
    }
    if (this.filters.location) {
      params.location = this.filters.location;
    }
    if (this.filters.salary) {
      const [min, max] = this.filters.salary.split('-');
      params.salary_min = min;
      if (max) {
        params.salary_max = max;
      }
    }
    if (this.filters.category) {
      params.category = this.filters.category;
    }

    this.http.get<any>(`${environment.apiUrl}/jobs`, { params }).subscribe({
      next: (res) => {
        if (res.success) {
          this.jobs = res.data?.jobs || [];
          this.totalJobs = res.data?.total || this.jobs.length;
          this.totalPages = Math.ceil(this.totalJobs / this.pageSize);
        }
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading jobs:', err);
        this.jobs = [];
        this.loading = false;
      }
    });
  }

  applyFilters() {
    this.currentPage = 1; // Reset to first page
    this.updateQueryParams();
  }

  clearFilters(reload: boolean = true) {
    this.filters = {
      keyword: '',
      location: '',
      salary: '',
      category: ''
    };
    this.currentPage = 1;
    if (reload) {
      this.updateQueryParams();
    }
  }

  hasActiveFilters(): boolean {
    return !!(this.filters.keyword || this.filters.location ||
      this.filters.salary || this.filters.category);
  }

  goToPage(page: number) {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
    this.updateQueryParams();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  getPageNumbers(): number[] {
    const pages: number[] = [];
    const maxVisible = 5;

    let startPage = Math.max(1, this.currentPage - Math.floor(maxVisible / 2));
    let endPage = Math.min(this.totalPages, startPage + maxVisible - 1);

    if (endPage - startPage < maxVisible - 1) {
      startPage = Math.max(1, endPage - maxVisible + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    return pages;
  }

  updateQueryParams() {
    const queryParams: any = { page: this.currentPage };

    if (this.filters.keyword) queryParams.keyword = this.filters.keyword;
    if (this.filters.location) queryParams.location = this.filters.location;
    if (this.filters.salary) queryParams.salary = this.filters.salary;
    if (this.filters.category) queryParams.category = this.filters.category;

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams,
      queryParamsHandling: 'merge'
    }).then(() => {
      // Will trigger subscription in ngOnInit
    });
  }

  viewJobDetail(jobId: string) {
    this.router.navigate(['/jobs', jobId]);
  }

  formatSalary(min: number, max: number): string {
    if (!min && !max) return 'Thỏa thuận';

    const formatNumber = (num: number) => {
      if (num >= 1000000) {
        return (num / 1000000).toFixed(0) + ' triệu';
      }
      return num.toLocaleString('vi-VN');
    };

    if (min && max) {
      return `${formatNumber(min)} - ${formatNumber(max)}/tháng`;
    } else if (min) {
      return `Từ ${formatNumber(min)}/tháng`;
    } else {
      return `Lên đến ${formatNumber(max)}/tháng`;
    }
  }

  formatDate(dateStr: string): string {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Hôm nay';
    if (diffDays === 1) return 'Hôm qua';
    if (diffDays < 7) return `${diffDays} ngày trước`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} tuần trước`;

    return date.toLocaleDateString('vi-VN');
  }

  handleImageError(event: any) {
    event.target.src = 'assets/landing/images/listing-01.jpg';
  }

  getImageUrl(url: string | undefined | null): string {
    if (!url) return 'assets/landing/images/listing-01.jpg';
    if (url.startsWith('http') || url.startsWith('data:') || url.startsWith('assets/')) return url;
    // Static files don't use /api prefix
    const baseUrl = environment.apiUrl.replace('/api', '');
    return `${baseUrl}${url}`;
  }

  showLogin() {
    this.router.navigate(['/auth/login']);
  }

  showRegister() {
    this.router.navigate(['/auth/register']);
  }

  // --- Matching Score logic ---
  viewMatchDetail(job: Job, event: Event) {
    event.stopPropagation(); // Prevent card click
    this.selectedJobScore = job;
    this.showScoreModal = true;
  }

  closeScoreModal() {
    this.showScoreModal = false;
    this.selectedJobScore = null;
  }
}
