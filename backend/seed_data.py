
import random
import uuid
from datetime import datetime, timedelta
from app import create_app, db
from app.models.user import User
from app.models.company import Company
from app.models.student import Student
from app.models.job import Job
from app.models.application import Application
from werkzeug.security import generate_password_hash

# --- DATA POOLS ---

COMPANY_NAMES = [
    "TechVision Vietnam", "Global Solutions Ltd", "Creative Minds Corp", 
    "FutureSoft Asia", "DataSystems Inc", "NextGen Innovation", 
    "CyberSecure VN", "CloudStream Technology", "AlphaCode Lab", "SmartFinance Group"
]

JOB_TITLES = [
    "Senior Python Developer", "React Frontend Engineer", "Data Scientist", 
    "DevOps Engineer", "Product Manager", "UI/UX Designer", 
    "Junior Java Developer", "QA Automation Tester", "Business Analyst", "Marketing Executive"
]

SKILLS = ["Python", "Java", "React", "Angular", "Vue.js", "Docker", "AWS", "SQL", "Communication", "Teamwork"]

STUDENT_NAMES = [
    "Nguyen Van An", "Tran Thi Bich", "Le Hoang Cuong", "Pham Minh Duc", 
    "Hoang Thi Em", "Vu Van Dung", "Dang Thi Giang", "Bui Van Hung", 
    "Do Thi Lan", "Ngo Van Khoi"
]

LOCATIONS = ["Hồ Chí Minh", "Hà Nội", "Đà Nẵng", "Cần Thơ"]

# --- GENERATOR FUNCTIONS ---

def generate_random_id():
    return str(uuid.uuid4())

def create_fake_data():
    app = create_app()
    with app.app_context():
        print("🌱 Starting seeding process...")
        
        # 1. Create Companies
        companies = []
        for i, comp_name in enumerate(COMPANY_NAMES):
            user_id = f"USR_COMP_{i}"
            email = f"hr{i}@example.com"
            
            # Check ID
            user = User.query.get(user_id)
            # Check Email
            if not user:
                existing_email = User.query.filter_by(email=email).first()
                if existing_email:
                    user = existing_email
                    print(f"⚠️ User with email {email} already exists. Using existing user.")
                else:
                    user = User(
                        user_id=user_id,
                        email=email,
                        password_hash=generate_password_hash("123456"),
                        role='company',
                        is_active=True,
                        created_at=datetime.utcnow()
                    )
                    db.session.add(user)
                    db.session.flush() # Force check immediately
            
            # Create Company Profile
            comp_id = f"COM_{i}"
            company = Company.query.get(comp_id)
            
            # Check if user already has a company profile
            if user:
                 existing_company = Company.query.filter_by(user_id=user.user_id).first()
                 if existing_company:
                     company = existing_company
                     print(f"User {user.user_id} already has company {company.company_id}. Skipping creation.")
            
            if not company and user:
                company = Company(
                    company_id=comp_id,
                    user_id=user.user_id,
                    company_name=comp_name,
                    industry="Technology",
                    company_size="51-200",
                    website=f"https://www.{comp_name.lower().replace(' ', '')}.com",
                    description=f"Leading technology company {comp_name}.",
                    province=random.choice(LOCATIONS),
                    phone=f"090{random.randint(1000000, 9999999)}",
                    is_verified=True,
                    created_at=datetime.utcnow(),
                    verification_status='approved'
                )
                db.session.add(company)
            
            if company:
                companies.append(company)
        
        # 2. Create Students
        students = []
        for i, stud_name in enumerate(STUDENT_NAMES):
            # Create User for Student
            user_id = f"USR_STUD_{i}"
            email = f"student{i}@example.com"
            
            user = User.query.get(user_id)
            if not user:
                existing_email = User.query.filter_by(email=email).first()
                if existing_email:
                    user = existing_email
                    print(f"⚠️ User with email {email} already exists. Using existing user.")
                else:
                    user = User(
                        user_id=user_id,
                        email=email,
                        password_hash=generate_password_hash("123456"),
                        role='student',
                        is_active=True,
                        created_at=datetime.utcnow()
                    )
                    db.session.add(user)
                    db.session.flush()
            
            # Create Student Profile
            stud_id = f"STD_{i}"
            student = Student.query.get(stud_id)
            
            # Check if user already has a student profile
            if user:
                 existing_student = Student.query.filter_by(user_id=user.user_id).first()
                 if existing_student:
                     student = existing_student
                     print(f"User {user.user_id} already has student profile {student.student_id}. Skipping.")

            if not student and user:
                student = Student(
                    student_id=stud_id,
                    user_id=user.user_id,
                    full_name=stud_name,
                    phone=f"091{random.randint(1000000, 9999999)}",
                    date_of_birth=datetime.strptime("2000-01-01", "%Y-%m-%d"),
                    gender=random.choice(['male', 'female']),
                    province=random.choice(LOCATIONS),
                    university="Ho Chi Minh University of Technology",
                    major="Computer Science",
                    gpa=round(random.uniform(2.5, 4.0), 2),
                    profile_completed=True,
                    created_at=datetime.utcnow()
                )
                db.session.add(student)
            
            if student:
                students.append(student)

        # 3. Create Jobs
        jobs = []
        for i, company in enumerate(companies):
            # Each company posts 2 jobs
            for j in range(2):
                job_id = f"JOB_{i}_{j}"
                title = random.choice(JOB_TITLES)
                job = Job.query.get(job_id)
                if not job:
                    job = Job(
                        job_id=job_id,
                        company_id=company.company_id,
                        title=title,
                        description=f"We are hiring {title} with passion.",
                        requirements="Experience with Python, SQL.",
                        salary_min=10000000,
                        salary_max=25000000,
                        province=company.province,
                        job_type="full-time",
                        experience_required="1-2",
                        deadline=datetime.utcnow() + timedelta(days=30),
                        created_at=datetime.utcnow(),
                        is_active=True,
                        view_count=random.randint(0, 100)
                    )
                    db.session.add(job)
                    jobs.append(job)

        db.session.commit()
        
        # 4. Create Applications (Randomly link students to jobs)
        print("Creating applications...")
        for student in students:
            # Each student applies to 3 random jobs
            applied_jobs = random.sample(jobs, 3) if len(jobs) >= 3 else jobs
            for job in applied_jobs:
                app_id = f"APP_{student.student_id}_{job.job_id}"
                appl = Application.query.get(app_id)
                if not appl:
                    appl = Application(
                        application_id=app_id,
                        student_id=student.student_id,
                        job_id=job.job_id,
                        status='pending',
                        applied_at=datetime.utcnow(),
                        cover_letter="I am very interested in this position."
                    )
                    db.session.add(appl)
        
        db.session.commit()
        print("✅ Seeding completed successfully!")

if __name__ == "__main__":
    create_fake_data()
