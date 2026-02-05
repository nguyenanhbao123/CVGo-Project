from app import db
from datetime import datetime

class Student(db.Model):
    __tablename__ = 'students'
    
    student_id = db.Column(db.String(50), primary_key=True)
    user_id = db.Column(db.String(50), db.ForeignKey('users.user_id', ondelete='CASCADE'), unique=True, nullable=False)
    full_name = db.Column(db.String(100), nullable=False)
    phone = db.Column(db.String(15))
    date_of_birth = db.Column(db.Date)
    gender = db.Column(db.Enum('male', 'female', 'other'))
    province = db.Column(db.String(100))
    district = db.Column(db.String(100))
    address_detail = db.Column(db.Text)
    university = db.Column(db.String(150))
    major = db.Column(db.String(100))
    graduation_year = db.Column(db.Integer)
    gpa = db.Column(db.Numeric(3, 2))
    avatar_url = db.Column(db.String(255))
    bio = db.Column(db.Text)
    title = db.Column(db.String(150))
    social_links = db.Column(db.Text)
    marital_status = db.Column(db.String(50))
    certifications = db.Column(db.Text)
    hobbies = db.Column(db.Text)
    cv_pdf_url = db.Column(db.String(255))
    profile_completed = db.Column(db.Boolean, default=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    # Thêm vào class Student
    skills = db.relationship('StudentSkill', backref='student_profile', cascade='all, delete-orphan')
    experiences = db.relationship('Experience', backref='student_profile', cascade='all, delete-orphan')
    
    # Relationships
    matching_scores = db.relationship('MatchingScore', backref='student', cascade='all, delete-orphan')
    applications = db.relationship('Application', backref='student', cascade='all, delete-orphan')
    
    def to_dict(self):
        return {
            'student_id': self.student_id,
            'user_id': self.user_id,
            'full_name': self.full_name,
            'phone': self.phone,
            'date_of_birth': self.date_of_birth.isoformat() if self.date_of_birth else None,
            'gender': self.gender,
            'title': self.title,
            'social_links': self.social_links,
            'marital_status': self.marital_status,
            'certifications': self.certifications,
            'hobbies': self.hobbies,
            'province': self.province,
            'district': self.district,
            'address_detail': self.address_detail,
            'university': self.university,
            'major': self.major,
            'graduation_year': self.graduation_year,
            'gpa': float(self.gpa) if self.gpa else None,
            'avatar_url': self.avatar_url,
            'bio': self.bio,
            'cv_pdf_url': self.cv_pdf_url,
            'profile_completed': self.profile_completed,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None
        }