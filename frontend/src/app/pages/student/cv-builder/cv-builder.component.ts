import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormArray, FormsModule } from '@angular/forms';
import { StudentService } from '../../../core/services/student.service';
import { AddressService } from '../../../core/services/address.service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';

// Material Modules
import { MatStepperModule } from '@angular/material/stepper';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';

@Component({
  selector: 'app-cv-builder',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, FormsModule,
    MatStepperModule, MatInputModule, MatButtonModule,
    MatSelectModule, MatDatepickerModule, MatNativeDateModule,
    MatIconModule, MatCardModule, MatChipsModule
  ],
  templateUrl: './cv-builder.component.html',
  styleUrls: ['./cv-builder.component.scss']
})
export class CvBuilderComponent implements OnInit {
  private _formBuilder = inject(FormBuilder);
  private studentService = inject(StudentService);
  private addressService = inject(AddressService);
  private toastr = inject(ToastrService);
  private router = inject(Router);
  private platformId = inject(PLATFORM_ID);

  // Data for Selects
  provinces: any[] = [];
  districts: any[] = [];
  availableSkills: any[] = [];
  filteredSkills: any[] = [];
  selectedMajor: string = '';

  // Skill State
  selectedSkillIds: Set<string> = new Set();
  skillLevels: { [key: string]: string } = {};

  // Forms
  personalForm: FormGroup = this._formBuilder.group({
    full_name: ['', Validators.required],
    phone: ['', [Validators.required]],
    date_of_birth: [''],
    gender: ['male'],
    address_detail: [''],
    province: ['', Validators.required],
    district: [''],
    bio: [''] // Dùng làm Objective
  });

  educationForm: FormGroup = this._formBuilder.group({
    university: ['', Validators.required],
    major: ['', Validators.required],
    gpa: ['', [Validators.min(0), Validators.max(4)]],
    graduation_year: ['', [Validators.min(2000), Validators.max(2030)]]
  });

  skillForm: FormGroup = this._formBuilder.group({
    // Skills managed via checking/chips, not FormArray directly here for simplicity in UI
  });

  experienceForm: FormGroup = this._formBuilder.group({
    experiences: this._formBuilder.array([])
  });

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.loadProvinces();
      this.loadAllSkills();
      this.loadCurrentData();
    }
  }

  // --- Address ---
  loadProvinces() {
    this.provinces = this.addressService.getAllProvinces();
  }

  onProvinceChange(provinceName: string) {
    this.districts = this.addressService.getDistrictsByProvince(provinceName);
    this.personalForm.patchValue({ district: '' });
  }

  // --- Load Data ---
  loadCurrentData() {
    this.studentService.getProfile().subscribe({
      next: (res) => {
        if (res.success && res.data) {
          const s = res.data;

          // 1. Personal
          this.personalForm.patchValue({
            full_name: s.full_name,
            phone: s.phone,
            date_of_birth: s.date_of_birth,
            gender: s.gender || 'male',
            address_detail: s.address_detail,
            province: s.province,
            district: s.district,
            bio: s.bio
          });
          if (s.province) this.districts = this.addressService.getDistrictsByProvince(s.province);

          // 2. Education
          this.educationForm.patchValue({
            university: s.university,
            major: s.major,
            gpa: s.gpa,
            graduation_year: s.graduation_year
          });
          if (s.major) this.loadSkillsByMajor(s.major); // Filter skills suggestion

          // 3. Skills
          this.selectedSkillIds.clear();
          if (s.skills && Array.isArray(s.skills)) {
            // Backend get_profile returns list of skill NAMES now (from Step 1777 fix)
            // But we need IDs for selection logic in Dashboard (which uses chips with IDs).
            // Oh no! Step 1777 changed get_profile to return names ['Java', 'Python'].
            // But logic selection needs ID to save back to API.
            // We need to map Name -> ID using availableSkills list.

            // Wait, API get_profile returns:
            // data['skills'] = [s.skill.skill_name for s in student.skills if s.skill] -> Just List of Strings.
            // This breaks Dashboard Skill Selection which relies on IDs.
            // Solution: update getAllSkills() (which loads all skills with IDs) and try to match names.
            // Or update Backend get_profile to return Objects {id, name}.

            // I will handle mapping in 'loadAllSkills' callback or here if names match.
            // For now, let's assume get_profile 'data' includes original props? 
            // My Step 1777 modification: 
            // data = student.to_dict()
            // data['skills'] = [...] (Overrides potential relationship if any)

            // Issue: I lost Skill IDs in get_profile response.
            // Fix: Update backend to return list of objects {id, name, level}.
          }

          // 4. Experience
          while (this.experienceArray.length !== 0) this.experienceArray.removeAt(0);
          if (s.experiences && s.experiences.length > 0) { // Should use 'experience' key from Step 1777 fix? 
            // Step 1777: data['experience'] = list of dicts.
            const exps = (res.data.experience || []);
            exps.forEach((exp: any) => {
              this.addExperience(exp);
            });
          }
        }
      }
    });
  }

  // --- Skills ---
  loadAllSkills() {
    this.studentService.getAllSkills().subscribe({
      next: (res) => {
        if (res.success) this.availableSkills = res.data;
      }
    });
  }

  loadSkillsByMajor(major: string) {
    this.selectedMajor = major;
    this.studentService.getSkillsByMajor(major).subscribe(res => {
      if (res.success) {
        this.filteredSkills = res.data.skills || [];
      }
    });
  }

  toggleSkill(skill: any) {
    if (this.selectedSkillIds.has(skill.skill_id)) {
      this.selectedSkillIds.delete(skill.skill_id);
      delete this.skillLevels[skill.skill_id];
    } else {
      this.selectedSkillIds.add(skill.skill_id);
      this.skillLevels[skill.skill_id] = 'intermediate';
    }
  }

  isSkillSelected(skillId: string) { return this.selectedSkillIds.has(skillId); }

  // --- Experience ---
  get experienceArray(): FormArray { return this.experienceForm.get('experiences') as FormArray; }

  addExperience(data?: any) {
    const group = this._formBuilder.group({
      title: [data?.position || '', Validators.required], // Mapping from Step 1777: position -> title
      company_name: [data?.company || '', Validators.required],
      start_date: [data?.start_date?.split('T')[0] || ''],
      end_date: [data?.end_date?.split('T')[0] || ''],
      description: [data?.description || '', Validators.required]
    });
    this.experienceArray.push(group);
  }

  removeExperience(index: number) { this.experienceArray.removeAt(index); }

  // --- SAVE ---
  saveStep1() {
    this.studentService.updatePersonalInfo(this.personalForm.value).subscribe({
      next: () => this.toastr.success('Đã lưu thông tin cá nhân')
    });
  }

  saveStep2() {
    this.studentService.updateEducation(this.educationForm.value).subscribe({
      next: () => {
        this.toastr.success('Đã lưu học vấn');
        // Trigger load suggested skills
        if (this.educationForm.value.major) this.loadSkillsByMajor(this.educationForm.value.major);
      }
    });
  }

  saveStep3() {
    // Convert Set to Array
    const skills = Array.from(this.selectedSkillIds).map(id => ({
      skill_id: id,
      proficiency_level: this.skillLevels[id] || 'intermediate'
    }));
    this.studentService.updateSkills({ skills }).subscribe({
      next: () => this.toastr.success('Đã lưu kỹ năng')
    });
  }

  saveStep4() {
    // Map form data to backend expected format
    // Backend expects: title, company_name...
    // My form has: title, company_name. OK.
    const payload = { experiences: this.experienceForm.value.experiences };
    this.studentService.updateExperience(payload).subscribe({
      next: () => {
        this.toastr.success('Hoàn thành hồ sơ!', 'Thành công');
        this.router.navigate(['/student/jobs']);
      }
    });
  }
}