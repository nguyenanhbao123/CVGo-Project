from app import db
from datetime import datetime

class MatchingScore(db.Model):
    __tablename__ = 'matching_scores'
    
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    student_id = db.Column(db.String(50), db.ForeignKey('students.student_id', ondelete='CASCADE'), nullable=False)
    job_id = db.Column(db.String(50), db.ForeignKey('jobs.job_id', ondelete='CASCADE'), nullable=False)
    overall_score = db.Column(db.Numeric(5, 2), nullable=False, default=0)
    skill_match_score = db.Column(db.Numeric(5, 2), default=0)
    text_similarity_score = db.Column(db.Numeric(5, 2), default=0)
    education_score = db.Column(db.Numeric(5, 2), default=0)
    experience_score = db.Column(db.Numeric(5, 2), default=0)
    location_bonus = db.Column(db.Numeric(5, 2), default=0)
    calculated_at = db.Column(db.DateTime, default=datetime.utcnow)
    is_recommended = db.Column(db.Boolean, default=False)
    
    # Unique constraint
    __table_args__ = (
        db.UniqueConstraint('student_id', 'job_id', name='unique_matching'),
        db.Index('idx_overall_score', 'overall_score'),
    )
    
    def to_dict(self):
        return {
            'id': self.id,
            'student_id': self.student_id,
            'job_id': self.job_id,
            'overall_score': float(self.overall_score),
            'skill_match_score': float(self.skill_match_score),
            'text_similarity_score': float(self.text_similarity_score),
            'education_score': float(self.education_score),
            'experience_score': float(self.experience_score),
            'location_bonus': float(self.location_bonus),
            'calculated_at': self.calculated_at.isoformat() if self.calculated_at else None,
            'is_recommended': self.is_recommended
        }