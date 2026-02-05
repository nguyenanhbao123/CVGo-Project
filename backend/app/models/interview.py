from app import db
from datetime import datetime

class InterviewSession(db.Model):
    __tablename__ = 'interview_sessions'

    session_id = db.Column(db.String(36), primary_key=True) # UUID
    application_id = db.Column(db.String(36), db.ForeignKey('applications.application_id'), nullable=True)
    student_id = db.Column(db.String(36), db.ForeignKey('students.student_id'), nullable=False)
    job_id = db.Column(db.String(36), db.ForeignKey('jobs.job_id'), nullable=False)
    
    start_time = db.Column(db.DateTime, default=datetime.utcnow)
    end_time = db.Column(db.DateTime, nullable=True)
    status = db.Column(db.String(20), default='ongoing') # ongoing, completed, cancelled
    
    # Store the final evaluation JSON
    overall_score = db.Column(db.Float, nullable=True)
    evaluation_data = db.Column(db.Text, nullable=True) # JSON string: strengths, weaknesses, advice
    
    # Relationships
    messages = db.relationship('InterviewMessage', backref='session', lazy=True, cascade="all, delete-orphan")

class InterviewMessage(db.Model):
    __tablename__ = 'interview_messages'

    message_id = db.Column(db.Integer, primary_key=True)
    session_id = db.Column(db.String(36), db.ForeignKey('interview_sessions.session_id'), nullable=False)
    sender = db.Column(db.String(10), nullable=False) # 'ai' or 'user'
    content = db.Column(db.Text, nullable=False)
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Scoring fields (only for user messages)
    score = db.Column(db.Integer, nullable=True)  # Score from 0-10
    feedback = db.Column(db.Text, nullable=True)  # Short feedback from AI

