from app import db

class JobSkill(db.Model):
    __tablename__ = 'job_skills'
    
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    job_id = db.Column(db.String(50), db.ForeignKey('jobs.job_id', ondelete='CASCADE'), nullable=False)
    skill_id = db.Column(db.String(50), db.ForeignKey('skills.skill_id', ondelete='CASCADE'), nullable=False)
    importance_level = db.Column(db.Enum('required', 'preferred', 'nice-to-have'), default='preferred')
    
    __table_args__ = (
        db.UniqueConstraint('job_id', 'skill_id', name='unique_job_skill'),
    )
    
    # Relationship để lấy tên kỹ năng
    skill = db.relationship('Skill', backref='job_links', lazy=True)
    
    def to_dict(self):
        return {
            'id': self.id,
            'job_id': self.job_id,
            'skill_id': self.skill_id,
            'skill_name': self.skill.skill_name if self.skill else None,
            'importance_level': self.importance_level
        }