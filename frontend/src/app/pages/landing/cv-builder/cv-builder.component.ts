import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LandingHeaderComponent } from '../../../shared/landing-header/landing-header.component';
import { LandingFooterComponent } from '../../../shared/landing-footer/landing-footer.component';
import { AuthService } from '../../../core/services/auth.service';
import { StudentService } from '../../../core/services/student.service';

interface Experience {
  position: string;
  company: string;
  startDate: string;
  endDate: string;
  description: string;
}

interface Education {
  degree: string;
  school: string;
  duration: string;
  major: string;
}

@Component({
  selector: 'app-cv-builder',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    LandingHeaderComponent,
    LandingFooterComponent
  ],
  templateUrl: './cv-builder.component.html',
  styleUrl: './cv-builder.component.scss'
})
export class CvBuilderComponent implements OnInit {
  private authService = inject(AuthService);
  private studentService = inject(StudentService);
  private router = inject(Router);

  isReadOnly = false;
  availableSkills: any[] = [];
  filteredSkills: any[] = [];

  majorList = [
    'Công nghệ thông tin',
    'Kinh tế',
    'Marketing',
    'Thiết kế đồ họa',
    'Kế toán',
    'Ngôn ngữ'
  ];

  cvData = {
    photo: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'150\' height=\'150\'%3E%3Ccircle cx=\'75\' cy=\'75\' r=\'75\' fill=\'%23bdc3c7\'/%3E%3Cpath d=\'M75 70c-13.8 0-25-11.2-25-25s11.2-25 25-25 25 11.2 25 25-11.2 25-25 25zm0 10c20 0 50 10 50 30v15H25v-15c0-20 30-30 50-30z\' fill=\'%23ecf0f1\'/%3E%3C/svg%3E',
    name: '',
    position: '',
    phone: '',
    email: '',
    address: '',
    social: '',
    objective: '',
    birthDate: '',
    gender: 'male',
    maritalStatus: 'single',
    experiences: [] as Experience[],
    education: [] as Education[],
    skills: '',
    certifications: '',
    hobbies: ''
  };

  ngOnInit() {
    this.isReadOnly = false;
    this.loadMajors();
    // this.loadAllSkills(); // Don't load ALL skills anymore, wait for major

    const user = this.authService.currentUser();
    if (user && user.role === 'student') {
      this.loadUserProfile();
    } else {
      this.loadSavedCV();
    }

    if (this.cvData.experiences.length === 0) this.addExperience();
    if (this.cvData.education.length === 0) this.addEducation();
  }

  loadMajors() {
    // This method is now redundant if majorList is hardcoded, but keeping it for potential future dynamic loading.
    // If majorList is always hardcoded, this method can be removed.
    // For now, it doesn't modify the hardcoded majorList.
    // this.studentService.getMajors().subscribe({
    //   next: (res) => {
    //     if (res.success && res.data && res.data.majors) {
    //       this.majorList = res.data.majors.map((m: any) => m.name);
    //     }
    //   },
    //   error: console.error
    // });
  }

  loadSkillsByMajor(majorName: string) {
    if (!majorName) return;

    // 1. Load Skills by Major
    this.studentService.getSkillsByMajor(majorName).subscribe(res => {
      if (res.success && res.data.skills) {
        this.filteredSkills = res.data.skills;

        // 2. Also load 'Kỹ năng chung' (Soft skills, Language...)
        this.studentService.getSkillsByMajor('Kỹ năng chung').subscribe(res2 => {
          if (res2.success && res2.data.skills) {
            const currentNames = new Set(this.filteredSkills.map(s => s.skill_name));
            const commonSkills = res2.data.skills.filter((s: any) => !currentNames.has(s.skill_name));
            this.filteredSkills = [...this.filteredSkills, ...commonSkills];
          }
        });
      }
    });
  }

  addSkillToInput(skillName: string) {
    if (this.isReadOnly) return;
    if (!this.cvData.skills) {
      this.cvData.skills = skillName;
    } else {
      const current = this.cvData.skills.split(',').map(s => s.trim());
      if (!current.includes(skillName)) {
        this.cvData.skills += (this.cvData.skills ? ', ' : '') + skillName;
      }
    }
  }

  loadUserProfile() {
    const user = this.authService.currentUser();
    if (user && user.role === 'student') {
      this.cvData.name = user.full_name || '';
      this.cvData.email = user.email || '';

      this.studentService.getProfile().subscribe({
        next: (res) => {
          if (res.success && res.data) {
            const p = res.data;
            if (p.phone) this.cvData.phone = p.phone;
            if (p.address) this.cvData.address = p.address;
            if (p.title) this.cvData.position = p.title;
            if (p.summary) this.cvData.objective = p.summary;
            if (p.bio) this.cvData.objective = p.bio;
            if (p.dob) this.cvData.birthDate = p.dob;
            if (p.date_of_birth) this.cvData.birthDate = p.date_of_birth;
            if (p.full_name) this.cvData.name = p.full_name;
            if (p.gender) this.cvData.gender = p.gender;

            // New fields
            if (p.social_links) this.cvData.social = p.social_links;
            if (p.marital_status) this.cvData.maritalStatus = p.marital_status;
            if (p.certifications) this.cvData.certifications = p.certifications;
            if (p.hobbies) this.cvData.hobbies = p.hobbies;

            // Avatar
            if (p.avatar_url) {
              if (p.avatar_url.startsWith('http') || p.avatar_url.startsWith('data:')) {
                this.cvData.photo = p.avatar_url;
              } else {
                this.cvData.photo = `http://localhost:5000${p.avatar_url}`;
              }
            }

            if (p.skills && Array.isArray(p.skills)) {
              this.cvData.skills = p.skills.join(', ');
            } else if (typeof p.skills === 'string') {
              this.cvData.skills = p.skills;
            }

            if (p.experience && Array.isArray(p.experience) && p.experience.length > 0) {
              this.cvData.experiences = p.experience.map((exp: any) => ({
                position: exp.position || '',
                company: exp.company || '',
                startDate: exp.start_date ? exp.start_date.split('T')[0] : '',
                endDate: exp.end_date ? exp.end_date.split('T')[0] : '',
                description: exp.description || ''
              }));
            }

            // Map University/Major to Education
            if (p.university || p.major) {
              // Check if Education array is empty or first item empty
              if (this.cvData.education.length === 0) {
                this.addEducation();
              }
              const firstEdu = this.cvData.education[0];
              firstEdu.school = p.university || firstEdu.school;
              firstEdu.major = p.major || firstEdu.major;
              firstEdu.duration = p.graduation_year ? `TP.HCM - ${p.graduation_year}` : firstEdu.duration;

              // Trigger load skills if major exists
              if (firstEdu.major) {
                this.loadSkillsByMajor(firstEdu.major);
              }
            }
          }
        },
        error: (err) => console.log('Auto-load profile failed', err)
      });
    }
  }

  onPhotoSelected(event: any) {
    if (this.isReadOnly) return;
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.cvData.photo = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  addExperience() {
    if (this.isReadOnly) return;
    this.cvData.experiences.push({
      position: '',
      company: '',
      startDate: '',
      endDate: '',
      description: ''
    });
  }

  removeExperience(index: number) {
    if (this.isReadOnly) return;
    this.cvData.experiences.splice(index, 1);
  }

  addEducation() {
    if (this.isReadOnly) return;
    this.cvData.education.push({
      degree: '',
      school: '',
      duration: '',
      major: ''
    });
  }

  removeEducation(index: number) {
    if (this.isReadOnly) return;
    this.cvData.education.splice(index, 1);
  }

  printCV() { window.print(); }
  downloadPDF() { window.print(); }

  saveCV() {
    if (this.isReadOnly) return;

    // 1. Save Local
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      localStorage.setItem('cv_data', JSON.stringify(this.cvData));
    }

    // 2. Save DB
    const user = this.authService.currentUser();
    if (user && user.role === 'student') {
      const payload = {
        ...this.cvData,
        experiences: this.cvData.experiences.map(e => ({
          position: e.position,
          company: e.company,
          description: e.description,
          start_date: e.startDate,
          end_date: e.endDate
        }))
      };

      this.studentService.saveFullCV(payload).subscribe({
        next: () => alert('Đã lưu CV vào hồ sơ thành công!'),
        error: (e) => {
          console.error('Save CV Error:', e);
          const msg = e.error?.message || e.message || 'Lỗi server không xác định';
          alert(`Lỗi Lưu Server: ${msg}\n(Dữ liệu đã được lưu nháp tại trình duyệt)`);
        }
      });
    } else {
      alert('Đã lưu nháp vào trình duyệt.');
    }
  }

  loadSavedCV() {
    if (typeof window === 'undefined' || typeof localStorage === 'undefined') return;
    const saved = localStorage.getItem('cv_data');
    if (saved) {
      try {
        this.cvData = JSON.parse(saved);
      } catch (e) {
        console.error('Error loading saved CV:', e);
      }
    }
  }

  showLogin() { }
  showRegister() { }
}
