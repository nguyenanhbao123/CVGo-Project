from app import db
from datetime import datetime

class Application(db.Model):
    __tablename__ = 'applications'
    
    application_id = db.Column(db.String(50), primary_key=True)
    student_id = db.Column(db.String(50), db.ForeignKey('students.student_id', ondelete='CASCADE'), nullable=False)
    job_id = db.Column(db.String(50), db.ForeignKey('jobs.job_id', ondelete='CASCADE'), nullable=False)
    cover_letter = db.Column(db.Text)
    status = db.Column(db.Enum('pending', 'reviewing', 'interview', 'accepted', 'rejected'), default='pending')
    applied_at = db.Column(db.DateTime, default=datetime.utcnow)
    reviewed_at = db.Column(db.DateTime, nullable=True)
    notes = db.Column(db.Text)
    
    # Unique constraint
    __table_args__ = (
        db.UniqueConstraint('student_id', 'job_id', name='unique_application'),
    )
    
    
    def to_dict(self, include_student=False):
        result = {
            'application_id': self.application_id,
            'student_id': self.student_id,
            'job_id': self.job_id,
            'cover_letter': self.cover_letter,
            'status': self.status,
            'applied_at': self.applied_at.isoformat() if self.applied_at else None,
            'reviewed_at': self.reviewed_at.isoformat() if self.reviewed_at else None,
            'notes': self.notes
        }
        
        # Include student info if requested
        if include_student and hasattr(self, 'student') and self.student:
            from app.models.student import Student
            student = Student.query.get(self.student_id)
            if student:
                result['student_name'] = student.full_name
                result['student_email'] = student.user.email if student.user else None
                result['cv_url'] = student.cv_pdf_url  # Đúng field name
        
        
        return result
