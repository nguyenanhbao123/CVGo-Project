from app import db
from datetime import datetime

class Job(db.Model):
    __tablename__ = 'jobs'
    
    job_id = db.Column(db.String(50), primary_key=True)
    company_id = db.Column(db.String(50), db.ForeignKey('companies.company_id', ondelete='CASCADE'), nullable=False)
    title = db.Column(db.String(150), nullable=False)
    description = db.Column(db.Text, nullable=False)
    requirements = db.Column(db.Text)
    benefits = db.Column(db.Text)
    salary_min = db.Column(db.Numeric(12, 2))
    salary_max = db.Column(db.Numeric(12, 2))
    salary_negotiable = db.Column(db.Boolean, default=False)
    province = db.Column(db.String(100), nullable=False)
    district = db.Column(db.String(100))
    work_address = db.Column(db.Text)
    job_type = db.Column(db.Enum('full-time', 'part-time', 'internship', 'contract'), default='full-time')
    experience_required = db.Column(db.Enum('no-experience', '0-1', '1-2', '2-3', '3-5', '5+'), default='no-experience')
    education_level = db.Column(db.String(100)) # e.g. 'high-school', 'intermediate', 'college', 'university'
    number_of_positions = db.Column(db.Integer, default=1)
    major_required = db.Column(db.String(100))
    deadline = db.Column(db.Date)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    is_active = db.Column(db.Boolean, default=True)
    view_count = db.Column(db.Integer, default=0)
    
    # Relationships
    required_skills = db.relationship('JobSkill', backref='job_posting', cascade='all, delete-orphan', lazy=True)
    images = db.relationship('JobImage', backref='job', cascade='all, delete-orphan', lazy=True)
    matching_scores = db.relationship('MatchingScore', backref='job', cascade='all, delete-orphan')
    applications = db.relationship('Application', backref='job', cascade='all, delete-orphan')
    
    def to_dict(self):
        applied_count = len(self.applications) if self.applications else 0
        return {
            'job_id': self.job_id,
            'company_id': self.company_id,
            'title': self.title,
            'description': self.description,
            'requirements': self.requirements,
            'benefits': self.benefits,
            'salary_min': float(self.salary_min) if self.salary_min else None,
            'salary_max': float(self.salary_max) if self.salary_max else None,
            'salary_negotiable': self.salary_negotiable,
            'province': self.province,
            'district': self.district,
            'work_address': self.work_address,
            'job_type': self.job_type,
            'experience_required': self.experience_required,
            'education_level': self.education_level,
            'number_of_positions': self.number_of_positions,
            'major_required': self.major_required,
            'deadline': self.deadline.isoformat() if self.deadline else None,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'total_applied': applied_count, 
            'is_full': applied_count >= self.number_of_positions,
            'is_active': self.is_active,
            'view_count': self.view_count,
            'required_skills': [js.to_dict() for js in self.required_skills],
            'images': [img.to_dict() for img in self.images]
        }

class JobImage(db.Model):
    __tablename__ = 'job_images'
    
    image_id = db.Column(db.Integer, primary_key=True)
    job_id = db.Column(db.String(50), db.ForeignKey('jobs.job_id', ondelete='CASCADE'), nullable=False)
    image_url = db.Column(db.String(255), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            'image_id': self.image_id,
            'image_url': self.image_url
        }