"""
Tạo dữ liệu mẫu để test hệ thống (Phiên bản đầy đủ)
"""
from app import create_app, db
from app.models.user import User
from app.models.student import Student
from app.models.company import Company
from app.models.job import Job
from app.models.skill import Skill
from app.models.student_skill import StudentSkill
from app.models.job_skill import JobSkill
from werkzeug.security import generate_password_hash
import uuid

app = create_app()

def seed_skills():
    """Thêm skills mẫu"""
    skills_data = [
        ('SK001', 'Python', 'technical'),
        ('SK002', 'JavaScript', 'technical'),
        ('SK003', 'React', 'technical'),
        ('SK004', 'Angular', 'technical'),
        ('SK005', 'Node.js', 'technical'),
        ('SK006', 'MySQL', 'technical'),
        ('SK007', 'MongoDB', 'technical'),
        ('SK008', 'Git', 'technical'),
        ('SK009', 'Docker', 'technical'),
        ('SK010', 'AWS', 'technical'),
        ('SK011', 'Communication', 'soft_skill'),
        ('SK012', 'Teamwork', 'soft_skill'),
        ('SK013', 'Problem Solving', 'soft_skill'),
        ('SK014', 'English', 'language'),
        ('SK015', 'Japanese', 'language'),
    ]
    
    print(f"   + Adding {len(skills_data)} skills...")
    for skill_id, skill_name, category in skills_data:
        skill = Skill(skill_id=skill_id, skill_name=skill_name, category=category)
        db.session.add(skill)
    
    db.session.commit()

def seed_students():
    """Thêm students mẫu"""
    students_data = [
        {
            'email': 'student1@test.com',
            'full_name': 'Nguyễn Văn A (Python Dev)',
            'university': 'ĐH Công Nghệ TP.HCM',
            'major': 'Công nghệ thông tin',
            'gpa': 3.5,
            'province': 'Hồ Chí Minh',
            'bio': 'Passionate about web development and AI',
            'skills': [
                ('SK001', 'advanced'),  # Python
                ('SK002', 'advanced'),  # JavaScript
                ('SK003', 'intermediate'),  # React
                ('SK008', 'intermediate'),  # Git
            ]
        },
        {
            'email': 'student2@test.com',
            'full_name': 'Trần Thị B (NodeJS Dev)',
            'university': 'ĐH Bách Khoa Hà Nội',
            'major': 'Kỹ thuật phần mềm',
            'gpa': 3.7,
            'province': 'Hà Nội',
            'bio': 'Backend developer with experience in microservices',
            'skills': [
                ('SK002', 'expert'),  # JavaScript
                ('SK005', 'advanced'),  # Node.js
                ('SK006', 'advanced'),  # MySQL
                ('SK007', 'intermediate'), # MongoDB
            ]
        },
    ]
    
    print(f"   + Adding {len(students_data)} students...")
    for data in students_data:
        # Create user
        user_id = f"USR{uuid.uuid4().hex[:8].upper()}"
        user = User(
            user_id=user_id,
            email=data['email'],
            password_hash=generate_password_hash('123456'),
            role='student'
        )
        db.session.add(user)
        
        # Create student
        student_id = f"STD{uuid.uuid4().hex[:8].upper()}"
        student = Student(
            student_id=student_id,
            user_id=user_id,
            full_name=data['full_name'],
            university=data['university'],
            major=data['major'],
            gpa=data['gpa'],
            province=data['province'],
            bio=data['bio'],
            profile_completed=True
        )
        db.session.add(student)
        db.session.flush()
        
        # Add skills
        for skill_id, proficiency in data['skills']:
            student_skill = StudentSkill(
                student_id=student_id,
                skill_id=skill_id,
                proficiency_level=proficiency
            )
            db.session.add(student_skill)
    
    db.session.commit()

def seed_companies_and_jobs():
    """Thêm companies và jobs mẫu"""
    companies_data = [
        {
            'email': 'hr@fpt.com',
            'company_name': 'FPT Software',
            'industry': 'IT Outsourcing',
            'province': 'Hồ Chí Minh',
            'jobs': [
                {
                    'title': 'Junior Python Developer',
                    'description': 'We are looking for a passionate Python developer to join our AI team.',
                    'requirements': 'Strong knowledge of Python, Flask/Django. Basic understanding of AI/ML is a plus.',
                    'province': 'Hồ Chí Minh',
                    'salary_min': 12000000,
                    'salary_max': 18000000,
                    'required_skills': [('SK001', 'required'), ('SK006', 'preferred'), ('SK008', 'preferred')] # Cần Python, SQL, Git
                },
            ]
        },
        {
            'email': 'hr@vng.com',
            'company_name': 'VNG Corporation',
            'industry': 'Product',
            'province': 'Hồ Chí Minh',
            'jobs': [
                {
                    'title': 'Frontend Developer (React)',
                    'description': 'Join our Zalo team to build amazing user interfaces.',
                    'requirements': 'Proficient in JavaScript/TypeScript, ReactJS. Experience with Redux.',
                    'province': 'Hồ Chí Minh',
                    'salary_min': 15000000,
                    'salary_max': 25000000,
                    'required_skills': [('SK002', 'required'), ('SK003', 'required'), ('SK004', 'nice-to-have')] # Cần JS, React
                },
                {
                     'title': 'Backend Engineer (Node.js)',
                     'description': 'Building scalable APIs for millions of users.',
                     'requirements': 'Strong Experience with Node.js, Express, and Microservices.',
                     'province': 'Hà Nội',
                     'salary_min': 20000000,
                     'salary_max': 30000000,
                     'required_skills': [('SK005', 'required'), ('SK007', 'required')] # Cần Node, Mongo
                }
            ]
        },
    ]
    
    print(f"   + Adding {len(companies_data)} companies & jobs...")
    for data in companies_data:
        # Create user
        user_id = f"USR{uuid.uuid4().hex[:8].upper()}"
        user = User(
            user_id=user_id,
            email=data['email'],
            password_hash=generate_password_hash('123456'),
            role='company'
        )
        db.session.add(user)
        
        # Create company
        company_id = f"COM{uuid.uuid4().hex[:8].upper()}"
        company = Company(
            company_id=company_id,
            user_id=user_id,
            company_name=data['company_name'],
            industry=data['industry'],
            province=data['province'],
            is_verified=True
        )
        db.session.add(company)
        db.session.flush()
        
        # Create jobs
        for job_data in data['jobs']:
            job_id = f"JOB{uuid.uuid4().hex[:8].upper()}"
            job = Job(
                job_id=job_id,
                company_id=company_id,
                title=job_data['title'],
                description=job_data['description'],
                requirements=job_data.get('requirements', ''),
                province=job_data['province'],
                salary_min=job_data['salary_min'],
                salary_max=job_data['salary_max'],
                job_type='full-time',
                is_active=True
            )
            db.session.add(job)
            db.session.flush()
            
            # Add required skills
            for skill_id, importance in job_data['required_skills']:
                job_skill = JobSkill(
                    job_id=job_id,
                    skill_id=skill_id,
                    importance_level=importance
                )
                db.session.add(job_skill)
    
    db.session.commit()

def main():
    with app.app_context():
        print("🌱 START SEEDING DATABASE...")
        
        # ⚠️ QUAN TRỌNG: Xóa sạch dữ liệu cũ để tránh lỗi trùng lặp
        print("🗑️  Cleaning old data (Drop All tables)...")
        db.drop_all()
        db.create_all()
        
        seed_skills()
        seed_students()
        seed_companies_and_jobs()
        
        print("\n✅ SEEDING COMPLETED SUCCESSFULLY!")
        print("="*50)
        print("👤 TEST ACCOUNTS:")
        print("   1. Student A (Giỏi Python) : student1@test.com / 123456")
        print("   2. Student B (Giỏi NodeJS) : student2@test.com / 123456")
        print("   3. Company FPT             : hr@fpt.com        / 123456")
        print("   4. Company VNG             : hr@vng.com        / 123456")
        print("="*50)

if __name__ == '__main__':
    main()