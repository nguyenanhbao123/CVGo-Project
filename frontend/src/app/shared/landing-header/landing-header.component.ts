import { Component, OnInit, Output, EventEmitter, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-landing-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './landing-header.component.html',
  styleUrl: './landing-header.component.scss'
})
export class LandingHeaderComponent implements OnInit {
  @Output() loginClick = new EventEmitter<void>();
  @Output() registerClick = new EventEmitter<void>();

  private authService = inject(AuthService);
  private router = inject(Router);

  // Signal state
  currentUser = this.authService.currentUser;

  // Computed properties for template
  dashboardLink = computed(() => {
    const user = this.currentUser();
    if (!user) return '/';

    if (user.role === 'admin') return '/admin/verification';
    if (user.role === 'company') return '/company/dashboard';
    return '/student/dashboard';
  });

  isLoggedIn = computed(() => !!this.currentUser());
  isCompany = computed(() => this.currentUser()?.role === 'company');

  constructor() { }

  ngOnInit() {
    // No manual check needed
  }

  openLogin() {
    this.loginClick.emit();
  }

  openRegister() {
    this.registerClick.emit();
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/']);
  }

  toggleMenu() {
    // Add mobile menu toggle logic if needed
  }
}
