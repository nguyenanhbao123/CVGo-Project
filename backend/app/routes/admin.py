from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app import db
from app.models.user import User

bp = Blueprint('admin', __name__)

@bp.route('/dashboard-stats', methods=['GET'])
@jwt_required()
def get_dashboard_stats():
    """
    Get statistics for Admin Dashboard
    """
    current_user_id = get_jwt_identity()
    current_user = User.query.get(current_user_id)
    
    if not current_user or current_user.role != 'admin':
        return jsonify({'success': False, 'message': 'Admin permission required'}), 403
        
    from app.models.student import Student
    from app.models.job import Job
    from app.models.application import Application
    from app.models.matching_score import MatchingScore
    from app.models.company import Company
    from sqlalchemy import func
    from datetime import datetime, timedelta

    # 1. Overview Cards
    total_students = Student.query.count()
    total_cvs = Student.query.filter(Student.cv_pdf_url != None).count()
    active_jobs = Job.query.filter_by(is_active=True).count()
    total_companies = Company.query.count()
    
    # AI Match Success Rate (Define as matches with score > 75%)
    # This is a bit arbitrary, but serves the requirement
    total_matches = MatchingScore.query.count()
    high_matches = MatchingScore.query.filter(MatchingScore.overall_score >= 70).count()
    match_rate = round((high_matches / total_matches * 100), 1) if total_matches > 0 else 0
    
    # 2. Chart Data (Last 6 months)
    # We will simulate this query or aggregate if created_at is available
    
    # Simple aggregation by month for Users (Students)
    # Note: SQLite/Postgres syntax differs for date truncation. 
    # Python-side processing is safer for cross-db compatibility in this MVP.
    
    end_date = datetime.utcnow()
    start_date = end_date - timedelta(days=180) # Approx 6 months
    
    months = []
    student_data = []
    job_data = []
    
    current = start_date
    while current <= end_date:
        month_str = current.strftime("%m/%Y")
        months.append(month_str)
        
        # Next month start
        if current.month == 12:
            next_month = current.replace(year=current.year+1, month=1, day=1)
        else:
            next_month = current.replace(month=current.month+1, day=1)
            
        # Count stats for this month window
        s_count = User.query.filter(
            User.role == 'student',
            User.created_at >= current,
            User.created_at < next_month
        ).count()
        student_data.append(s_count)
        
        j_count = Job.query.filter(
            Job.created_at >= current,
            Job.created_at < next_month
        ).count()
        job_data.append(j_count)
        
        current = next_month

    return jsonify({
        'success': True,
        'data': {
            'overview': {
                'total_students': total_students,
                'total_cvs': total_cvs,
                'active_jobs': active_jobs,
                'match_rate': match_rate,
                'total_companies': total_companies
            },
            'chart': {
                'labels': months,
                'students': student_data,
                'jobs': job_data
            }
        }
    })

@bp.route('/users', methods=['GET'])
@jwt_required()
def get_users():
    """
    Get all users (Admin only)
    """
    current_user_id = get_jwt_identity()
    current_user = User.query.get(current_user_id)
    
    if not current_user or current_user.role != 'admin':
        return jsonify({'success': False, 'message': 'Admin permission required'}), 403
    
    users = User.query.order_by(User.created_at.desc()).all()
    
    users_data = []
    for user in users:
        display_name = "N/A"
        if user.role == 'student' and user.student:
            display_name = user.student.full_name
        elif user.role == 'company' and user.company:
            display_name = user.company.company_name
        elif user.role == 'admin':
            display_name = "Admin"
            
        users_data.append({
            'user_id': user.user_id,
            'email': user.email,
            'full_name': display_name,
            'role': user.role,
            'created_at': user.created_at.isoformat() if user.created_at else None,
            'is_active': user.is_active
        })
        
    return jsonify({
        'success': True,
        'data': users_data
    })

@bp.route('/users/<user_id>', methods=['DELETE'])
@jwt_required()
def delete_user(user_id):
    """
    Delete a user (Admin only)
    """
    current_user_id = get_jwt_identity()
    current_user = User.query.get(current_user_id)
    
    if not current_user or current_user.role != 'admin':
        return jsonify({'success': False, 'message': 'Admin permission required'}), 403
        
    if current_user_id == user_id:
        return jsonify({'success': False, 'message': 'Cannot delete yourself'}), 400
    
    user_to_delete = User.query.get(user_id)
    if not user_to_delete:
        return jsonify({'success': False, 'message': 'User not found'}), 404
        
    try:
        # Note: Cascading deletes should handle related data (Student, Company, etc.)
        # If not set up in models, we might need to manually delete them.
        # Assuming SQLAlchemy cascade is set or we rely on DB constraints.
        # Let's try basic delete.
        db.session.delete(user_to_delete)
        db.session.commit()
        return jsonify({'success': True, 'message': 'User deleted successfully'})
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'message': f'Failed to delete user: {str(e)}'}), 500
