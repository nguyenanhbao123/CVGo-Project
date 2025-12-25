from app import db
from datetime import datetime

class Experience(db.Model):
    __tablename__ = 'experiences'
    
    experience_id = db.Column(db.String(50), primary_key=True)
    student_id = db.Column(db.String(50), db.ForeignKey('students.student_id', ondelete='CASCADE'), nullable=False)
    type = db.Column(db.Enum('work', 'project', 'internship', 'volunteer'))
    title = db.Column(db.String(150), nullable=False)
    company_name = db.Column(db.String(150))
    description = db.Column(db.Text, nullable=False)
    start_date = db.Column(db.Date)
    end_date = db.Column(db.Date)
    is_current = db.Column(db.Boolean, default=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            'experience_id': self.experience_id,
            'student_id': self.student_id,
            'type': self.type,
            'title': self.title,
            'company_name': self.company_name,
            'description': self.description,
            'start_date': self.start_date.isoformat() if self.start_date else None,
            'end_date': self.end_date.isoformat() if self.end_date else None,
            'is_current': self.is_current
        }