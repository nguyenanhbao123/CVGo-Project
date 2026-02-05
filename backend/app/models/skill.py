from app import db
from datetime import datetime

class Skill(db.Model):
    __tablename__ = 'skills'
    
    skill_id = db.Column(db.String(50), primary_key=True)
    skill_name = db.Column(db.String(100), unique=True, nullable=False)
    category = db.Column(db.Enum('technical', 'soft_skill', 'language', 'other'), default='technical')
    major_category = db.Column(db.String(100))  # Chuyên ngành liên quan (VD: 'CNTT', 'Marketing', 'Kế toán')
    description = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    is_popular = db.Column(db.Boolean, default=False)  # Đánh dấu kỹ năng phổ biến
    
    # Relationships
    #student_skills = db.relationship('StudentSkill', backref='skill', cascade='all, delete-orphan')
    #job_skills = db.relationship('JobSkill', backref='skill', cascade='all, delete-orphan')
    
    def to_dict(self):
        return {
            'skill_id': self.skill_id,
            'skill_name': self.skill_name,
            'category': self.category,
            'major_category': self.major_category,
            'description': self.description,
            'is_popular': self.is_popular
        }