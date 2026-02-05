import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { LandingHeaderComponent } from '../../../shared/landing-header/landing-header.component';
import { LandingFooterComponent } from '../../../shared/landing-footer/landing-footer.component';
import { environment } from '../../../../environments/environment';
import { AuthService } from '../../../core/services/auth.service';
import { StudentService } from '../../../core/services/student.service';
import { CompanyService } from '../../../core/services/company.service';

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
  description?: string;
  score?: number; // AI Score
  skill_match_score?: number;
  education_score?: number;
  is_verified?: boolean;
}

interface Category {
  name: string;
  value: string;
  icon: string;
}

interface Application {
  application_id: string;
  student_name: string;
  student_email: string;
  job_title: string;
  applied_at: string;
  status: string;
  cover_letter?: string;

  // Student Profile Info
  student_avatar?: string;
  student_university?: string;
  student_gpa?: number;
  student_major?: string;
  student_skills?: string[];
  student_phone?: string;

  // AI Matching Scores
  matching_score?: number;
  skill_match_score?: number;
  education_score?: number;
  experience_score?: number;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    LandingHeaderComponent,
    LandingFooterComponent
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  private authService = inject(AuthService);
  private studentService = inject(StudentService);
  private companyService = inject(CompanyService);

  loading = true;
  loadingJobs = false;
  loginLoading = false;
  registerLoading = false;

  totalCompanies = 500000;
  featuredJobs: Job[] = [];
  applications: Application[] = []; // For company view
  isCompanyView = false; // Track if showing company applications

  // Pagination
  currentPage = 1;
  itemsPerPage = 6;
  totalJobs = 0;

  // Search params
  searchParams = {
    keyword: '',
    location: '',
    salary: ''
  };

  Math = Math; // Expose Math to template

  // Categories
  categories: Category[] = [
    { name: 'Công nghệ', value: 'technology', icon: 'assets/landing/images/search-icon-01.png' },
    { name: 'Kinh doanh', value: 'business', icon: 'assets/landing/images/search-icon-02.png' },
    { name: 'Marketing', value: 'marketing', icon: 'assets/landing/images/search-icon-03.png' },
    { name: 'Thiết kế', value: 'design', icon: 'assets/landing/images/search-icon-04.png' },
    { name: 'Kế toán', value: 'accounting', icon: 'assets/landing/images/search-icon-05.png' }
  ];

  // Auth modals
  showLoginModal = false;
  showRegisterModal = false;

  loginForm = {
    email: '',
    password: ''
  };

  registerForm = {
    name: '',
    email: '',
    password: '',
    role: ''
  };

  // Match Detail Modal
  selectedJobScore: Job | null = null;
  showScoreModal = false;

  constructor(
    private http: HttpClient,
    private router: Router
  ) { }

  ngOnInit() {
    this.loadJobsStrategy();
    setTimeout(() => {
      this.loading = false;
    }, 1000);
  }

  loadJobsStrategy() {
    this.loadingJobs = true;
    const user = this.authService.currentUser();

    if (user && user.role === 'company') {
      // Company sees their applications
      this.isCompanyView = true;
      this.loadCompanyApplications();
    } else if (user && user.role === 'student') {
      // Student sees recommended jobs
      this.isCompanyView = false;
      this.loadRecommendedJobs();
    } else {
      // Guest sees featured jobs
      this.isCompanyView = false;
      this.loadFeaturedJobs();
    }
  }

  loadRecommendedJobs() {
    const offset = (this.currentPage - 1) * this.itemsPerPage;
    this.studentService.getRecommendedJobs(this.itemsPerPage, offset, 0).subscribe({
      next: (res) => {
        if (res.success && res.data && res.data.recommendations) {
          this.featuredJobs = res.data.recommendations.map((rec: any) => ({
            ...rec.job,
            score: rec.matching_score,
            skill_match_score: rec.skill_match_score,
            education_score: rec.education_score,
            is_verified: rec.job.is_verified // Map verification status
          }));
          this.totalJobs = res.data.total_recommendations || 0;
          // Sort desc
          this.featuredJobs.sort((a, b) => (b.score || 0) - (a.score || 0));
        } else {
          // Fallback if no recommendations
          this.loadFeaturedJobs();
        }
        this.loadingJobs = false;
      },
      error: (err) => {
        console.error("Failed to load recs", err);
        this.loadFeaturedJobs();
      }
    });
  }

  loadFeaturedJobs() {
    const offset = (this.currentPage - 1) * this.itemsPerPage;

    // Load directly from /jobs endpoint (featured endpoint not available yet)
    this.http.get<any>(`${environment.apiUrl}/jobs`, {
      params: { limit: this.itemsPerPage.toString(), offset: offset.toString() }
    }).subscribe({
      next: (res) => {
        if (res.success) {
          this.featuredJobs = res.data?.jobs || [];
          // Adjust based on actual API response structure for pagination
          this.totalJobs = res.data?.pagination?.total_items || 0;
        }
        this.loadingJobs = false;
      },
      error: (err) => {
        console.error('Error loading jobs:', err);
        this.featuredJobs = [];
        this.loadingJobs = false;
      }
    });
  }

  loadCompanyApplications() {
    console.log('🏢 Loading company applications...');
    this.companyService.getAllApplications().subscribe({
      next: (res) => {
        console.log('📥 Company applications response:', res);
        if (res.success && res.data) {
          const allApplications = res.data.applications || [];
          console.log('✅ Total applications found:', allApplications.length);
          this.totalJobs = allApplications.length; // Total for pagination

          // Paginate manually (client-side)
          const start = (this.currentPage - 1) * this.itemsPerPage;
          const end = start + this.itemsPerPage;
          this.applications = allApplications.slice(start, end);
          console.log('📄 Displaying applications:', this.applications.length, 'from', start, 'to', end);
        } else {
          console.warn('⚠️ No applications data in response');
        }
        this.loadingJobs = false;
      },
      error: (err) => {
        console.error('❌ Error loading applications:', err);
        this.applications = [];
        this.loadingJobs = false;
      }
    });
  }

  // Pagination Helpers
  onPageChange(page: number) {
    if (page < 1 || page > this.getTotalPages()) return;
    this.currentPage = page;
    this.loadJobsStrategy();
    // Scroll to top of list
    const listElement = document.querySelector('.recent-listing');
    if (listElement) {
      listElement.scrollIntoView({ behavior: 'smooth' });
    }
  }

  getTotalPages(): number {
    return Math.ceil(this.totalJobs / this.itemsPerPage);
  }

  getPages(): number[] {
    const totalPages = this.getTotalPages();
    const pages: number[] = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      // Logic for ellipsis can be added, for now simple 5 pages window
      let start = Math.max(1, this.currentPage - 2);
      let end = Math.min(totalPages, start + 4);

      if (end - start < 4) {
        start = Math.max(1, end - 4);
      }

      for (let i = start; i <= end; i++) pages.push(i);
    }
    return pages;
  }

  searchJobs() {
    const params: any = {};

    if (this.searchParams.keyword) {
      params.keyword = this.searchParams.keyword;
    }
    if (this.searchParams.location) {
      params.location = this.searchParams.location;
    }
    if (this.searchParams.salary) {
      const [min, max] = this.searchParams.salary.split('-');
      params.salary_min = min;
      if (max) {
        params.salary_max = max;
      }
    }

    this.router.navigate(['/jobs'], { queryParams: params });
  }

  filterByCategory(category: string) {
    this.router.navigate(['/jobs'], { queryParams: { category } });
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
      return `${formatNumber(min)} - ${formatNumber(max)}`;
    } else if (min) {
      return `Từ ${formatNumber(min)}`;
    } else {
      return `Lên đến ${formatNumber(max)}`;
    }
  }

  handleImageError(event: any) {
    event.target.src = 'assets/landing/images/listing-01.jpg';
  }

  // Auth methods
  showLogin() {
    this.showLoginModal = true;
    this.showRegisterModal = false;
  }

  showRegister() {
    this.showRegisterModal = true;
    this.showLoginModal = false;
  }

  closeLogin() {
    this.showLoginModal = false;
  }

  closeRegister() {
    this.showRegisterModal = false;
  }

  switchToRegister() {
    this.showLoginModal = false;
    this.showRegisterModal = true;
  }

  switchToLogin() {
    this.showRegisterModal = false;
    this.showLoginModal = true;
  }

  handleLogin() {
    if (!this.loginForm.email || !this.loginForm.password) {
      alert('Vui lòng điền đầy đủ thông tin');
      return;
    }

    this.loginLoading = true;
    this.authService.login({
      email: this.loginForm.email,
      password: this.loginForm.password
    }).subscribe({
      next: (res) => {
        this.loginLoading = false;
        if (res.success) {
          this.closeLogin();
          // Reload strategy
          this.loadJobsStrategy();
        }
      },
      error: (err) => {
        console.error('Login error:', err);
        alert(err.error?.message || 'Đăng nhập thất bại');
        this.loginLoading = false;
      }
    });
  }

  handleRegister() {
    if (!this.registerForm.name || !this.registerForm.email ||
      !this.registerForm.password || !this.registerForm.role) {
      alert('Vui lòng điền đầy đủ thông tin');
      return;
    }

    this.registerLoading = true;
    this.authService.register({
      full_name: this.registerForm.name, // Map to backend key
      email: this.registerForm.email,
      password: this.registerForm.password,
      role: this.registerForm.role
    }).subscribe({
      next: (res) => {
        if (res.success) {
          alert('Đăng ký thành công! Vui lòng đăng nhập.');
          this.closeRegister();
          this.showLogin();
          // Reset form
          this.registerForm = { name: '', email: '', password: '', role: '' };
        }
        this.registerLoading = false;
      },
      error: (err) => {
        console.error('Register error:', err);
        alert(err.error?.message || 'Đăng ký thất bại');
        this.registerLoading = false;
      }
    });
  }
  getImageUrl(url: string | undefined | null): string {
    if (!url) return 'assets/landing/images/listing-01.jpg';
    if (url.startsWith('http') || url.startsWith('data:') || url.startsWith('assets/')) return url;
    // Static files don't use /api prefix
    const baseUrl = environment.apiUrl.replace('/api', '');
    return `${baseUrl}${url}`;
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