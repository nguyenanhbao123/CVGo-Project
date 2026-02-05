import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { LandingHeaderComponent } from '../../../shared/landing-header/landing-header.component';
import { LandingFooterComponent } from '../../../shared/landing-footer/landing-footer.component';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    LandingHeaderComponent,
    LandingFooterComponent
  ],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  formData = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    userType: '',
    message: ''
  };

  submitting = false;
  submitted = false;
  errorMessage = '';

  constructor(private http: HttpClient) { }

  submitForm() {
    if (this.submitting) return;

    this.submitting = true;
    this.errorMessage = '';
    this.submitted = false;

    const contactData = {
      name: `${this.formData.lastName} ${this.formData.firstName}`.trim(),
      email: this.formData.email,
      phone: this.formData.phone,
      user_type: this.formData.userType,
      message: this.formData.message,
      created_at: new Date().toISOString()
    };

    // Send to backend API (if available)
    this.http.post<any>(`${environment.apiUrl}/contact`, contactData).subscribe({
      next: (res) => {
        this.submitted = true;
        this.submitting = false;
        this.resetForm();
      },
      error: (err) => {
        console.error('Contact form error:', err);

        // If API not available, just show success (for demo)
        if (err.status === 404) {
          this.submitted = true;
          this.submitting = false;
          this.resetForm();

          // Log to console for now
          console.log('Contact form submitted (API not available):', contactData);
        } else {
          this.errorMessage = 'Có lỗi xảy ra. Vui lòng thử lại sau.';
          this.submitting = false;
        }
      }
    });
  }

  resetForm() {
    this.formData = {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      userType: '',
      message: ''
    };

    // Hide success message after 5 seconds
    setTimeout(() => {
      this.submitted = false;
    }, 5000);
  }

  showLogin() {
    // Will be handled by header component
  }

  showRegister() {
    // Will be handled by header component
  }
}
