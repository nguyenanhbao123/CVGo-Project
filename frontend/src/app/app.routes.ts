import { Routes } from '@angular/router';
import { LoginComponent } from './pages/auth/login/login.component';
import { RegisterComponent } from './pages/auth/register/register.component';
import { MainLayoutComponent } from './layouts/main-layout/main-layout.component';
import { DashboardComponent } from './pages/student/dashboard/dashboard.component';
import { CandidateRecommendComponent } from './pages/company/candidate-recommend/candidate-recommend.component';

export const routes: Routes = [

  // 🏠 LANDING PAGES (Public)
  {
    path: '',
    loadComponent: () =>
      import('./pages/landing/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'cv-builder',
    loadComponent: () =>
      import('./pages/landing/cv-builder/cv-builder.component').then(m => m.CvBuilderComponent)
  },
  {
    path: 'jobs',
    loadComponent: () =>
      import('./pages/landing/job-listing/job-listing.component').then(m => m.JobListingComponent)
  },
  {
    path: 'jobs/:id',
    loadComponent: () =>
      import('./pages/student/job-detail/job-detail.component').then(m => m.JobDetailComponent)
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./pages/landing/contact/contact.component').then(m => m.ContactComponent)
  },

  // 2️⃣ Auth
  {
    path: 'auth',
    children: [
      { path: 'login', component: LoginComponent },
      { path: 'register', component: RegisterComponent }
    ]
  },

  // 3️⃣ Sinh viên
  {
    path: 'student',
    component: MainLayoutComponent,
    children: [
      { path: 'dashboard', redirectTo: 'my-applications', pathMatch: 'full' },
      {
        path: 'cv-builder',
        loadComponent: () =>
          import('./pages/student/cv-builder/cv-builder.component')
            .then(m => m.CvBuilderComponent)
      },
      {
        path: 'jobs',
        loadComponent: () =>
          import('./pages/student/job-list/job-list.component')
            .then(m => m.JobListComponent)
      },
      {
        path: 'jobs/:id',
        loadComponent: () =>
          import('./pages/student/job-detail/job-detail.component')
            .then(m => m.JobDetailComponent)
      },
      {
        path: 'my-applications',
        loadComponent: () =>
          import('./pages/student/my-applications/my-applications.component')
            .then(m => m.MyApplicationsComponent)
      },
      {
        path: 'interview/:applicationId',
        loadComponent: () =>
          import('./pages/student/interview-process/interview-process.component')
            .then(m => m.InterviewProcessComponent)
      },
      {
        path: 'my-interviews',
        loadComponent: () =>
          import('./pages/student/my-interviews/my-interviews.component')
            .then(m => m.MyInterviewsComponent)
      },
      {
        path: 'interview/job/:jobId',
        loadComponent: () =>
          import('./pages/student/interview-process/interview-process.component')
            .then(m => m.InterviewProcessComponent)
      },
      {
        path: 'interview/session/:sessionId',
        loadComponent: () =>
          import('./pages/student/interview-process/interview-process.component')
            .then(m => m.InterviewProcessComponent)
      }
    ]
  },

  // =================================================
  // 4️⃣ DOANH NGHIỆP (COMPANY)
  // =================================================
  {
    path: 'company',
    component: MainLayoutComponent,
    children: [

      {
        path: 'dashboard',
        loadComponent: () =>
          import('./pages/company/company-dashboard/company-dashboard.component')
            .then(m => m.CompanyDashboardComponent)
      },

      // 🤖 AI GỢI Ý ỨNG VIÊN
      {
        path: 'candidate/recommend/:jobId',
        component: CandidateRecommendComponent
      },

      // 📋 QUẢN LÝ TIN TUYỂN DỤNG
      {
        path: 'company-jobs',
        loadComponent: () =>
          import('./pages/company/company-jobs/company-jobs.component')
            .then(m => m.CompanyJobsComponent)
      },
      {
        path: 'post-job',
        loadComponent: () =>
          import('./pages/company/post-job/post-job.component')
            .then(m => m.PostJobComponent)
      },
      {
        path: 'edit-job/:id',
        loadComponent: () =>
          import('./pages/company/edit-job/edit-job.component')
            .then(m => m.EditJobComponent)
      },
      {
        path: 'jobs/:jobId/applications',
        loadComponent: () =>
          import('./pages/company/job-applications/job-applications.component')
            .then(m => m.JobApplicationsComponent)
      },
      {
        path: 'verification',
        loadComponent: () =>
          import('./pages/company/company-verification/company-verification.component')
            .then(m => m.CompanyVerificationComponent)
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./pages/company/company-profile/company-profile.component')
            .then(m => m.CompanyProfileComponent)
      }
    ]
  },

  // =================================================
  // 5️⃣ ADMIN
  // =================================================
  {
    path: 'admin',
    component: MainLayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./pages/admin/admin-dashboard/admin-dashboard.component')
            .then(m => m.AdminDashboardComponent)
      },
      {
        path: 'users',
        loadComponent: () =>
          import('./pages/admin/user-management/user-management.component')
            .then(m => m.UserManagementComponent)
      },
      {
        path: 'verification',
        loadComponent: () =>
          import('./pages/admin/verification/admin-verification.component')
            .then(m => m.AdminVerificationComponent)
      }
    ]
  },

  // 5️⃣ Wildcard
  { path: '**', redirectTo: 'auth/login' }
];
