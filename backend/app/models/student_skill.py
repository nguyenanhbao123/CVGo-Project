from app import db

class StudentSkill(db.Model):
    __tablename__ = 'student_skills'
    
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    student_id = db.Column(db.String(50), db.ForeignKey('students.student_id', ondelete='CASCADE'), nullable=False)
    skill_id = db.Column(db.String(50), db.ForeignKey('skills.skill_id', ondelete='CASCADE'), nullable=False)
    proficiency_level = db.Column(db.Enum('beginner', 'intermediate', 'advanced', 'expert'))
    years_of_experience = db.Column(db.Integer, default=0)
    
    __table_args__ = (
        db.UniqueConstraint('student_id', 'skill_id', name='unique_student_skill'),
    )

    # Relationship để lấy tên kỹ năng
    skill = db.relationship('Skill', backref='student_links', lazy=True)
    
    def to_dict(self):
        return {
            'id': self.id,
            'student_id': self.student_id,
            'skill_id': self.skill_id,
            'skill_name': self.skill.skill_name if self.skill else None,
            'proficiency_level': self.proficiency_level,
            'years_of_experience': self.years_of_experience
        }