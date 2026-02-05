from flask import Blueprint, request, jsonify, current_app
from flask_jwt_extended import jwt_required, get_jwt_identity
from app import db
from app.models.company import Company
from app.models.user import User
import os
import json
from werkzeug.utils import secure_filename
import uuid

bp = Blueprint('company', __name__)

ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'pdf'}

def allowed_file(filename):
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def save_file(file, folder):
    if file and allowed_file(file.filename):
        filename = secure_filename(file.filename)
        unique_filename = f"{uuid.uuid4()}_{filename}"
        
        # Save to app/static/uploads/{folder}
        upload_dir = os.path.join(current_app.root_path, 'static', 'uploads', folder)
        os.makedirs(upload_dir, exist_ok=True)
        
        file.save(os.path.join(upload_dir, unique_filename))
        
        # Return URL (Frontend will access via http://host/static/uploads/...)
        return f"/static/uploads/{folder}/{unique_filename}"
    return None

@bp.route('/verify-request', methods=['POST'])
@jwt_required()
def request_verification():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    
    if not user or user.role != 'company':
        return jsonify({'success': False, 'message': 'Permission denied. Company role required.'}), 403
        
    company = Company.query.filter_by(user_id=user_id).first()
    if not company:
        return jsonify({'success': False, 'message': 'Company profile not found'}), 404
        
    tax_code = request.form.get('tax_code')
    
    # Check duplicate tax code if needed, but for now allow update
    
    # Files
    tax_image = request.files.get('tax_image')
    contract_image = request.files.get('contract_image')
    
    if tax_image:
        url = save_file(tax_image, 'verification')
        if url: company.tax_image_url = url
            
    if contract_image:
        url = save_file(contract_image, 'verification')
        if url: company.contract_image_url = url
    
    if tax_code:
        company.tax_code = tax_code
        
    company.verification_status = 'pending'
    company.rejection_reason = None
    
    try:
        db.session.commit()
        return jsonify({
            'success': True, 
            'message': 'Yêu cầu xác minh đã được gửi thành công. Vui lòng chờ admin xét duyệt.',
            'data': company.to_dict()
        })
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'message': str(e)}), 500

@bp.route('/admin/verifications', methods=['GET'])
@jwt_required()
def get_pending_verifications():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    
    if not user or user.role != 'admin':
        return jsonify({'success': False, 'message': 'Admin permission required'}), 403

    pending_companies = Company.query.filter_by(verification_status='pending').all()
    return jsonify({
        'success': True,
        'data': [comp.to_dict() for comp in pending_companies]
    })

@bp.route('/admin/verify/<company_id>', methods=['POST'])
@jwt_required()
def verify_company(company_id):
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    
    if not user or user.role != 'admin':
        return jsonify({'success': False, 'message': 'Admin permission required'}), 403
    
    data = request.get_json()
    action = data.get('action') # 'approve' or 'reject'
    reason = data.get('reason')
    
    company = Company.query.filter_by(company_id=company_id).first()
    if not company:
        return jsonify({'success': False, 'message': 'Company not found'}), 404
        
    if action == 'approve':
        company.verification_status = 'approved'
        company.is_verified = True
    elif action == 'reject':
        company.verification_status = 'rejected'
        company.is_verified = False
        company.rejection_reason = reason
    else:
        return jsonify({'success': False, 'message': 'Invalid action'}), 400
        
    try:
        db.session.commit()
        return jsonify({'success': True, 'message': f'Company has been {action}ed'})
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'message': str(e)}), 500

# =================================================
# 🏢 COMPANY PROFILE MANAGEMENT
# =================================================

@bp.route('/my-company', methods=['GET'])
@jwt_required()
def get_my_company():
    """Get current company's profile"""
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    
    if not user or user.role != 'company':
        return jsonify({'success': False, 'message': 'Company role required'}), 403
    
    company = Company.query.filter_by(user_id=user_id).first()
    if not company:
        return jsonify({'success': False, 'message': 'Company profile not found'}), 404
    
    return jsonify({
        'success': True,
        'company': company.to_dict()
    })

@bp.route('/update', methods=['PUT'])
@jwt_required()
def update_company():
    """Update company profile without logo"""
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    
    if not user or user.role != 'company':
        return jsonify({'success': False, 'message': 'Company role required'}), 403
    
    company = Company.query.filter_by(user_id=user_id).first()
    if not company:
        return jsonify({'success': False, 'message': 'Company profile not found'}), 404
    
    data = request.get_json()
    
    # Update fields
    if 'company_name' in data:
        company.company_name = data['company_name']
    if 'industry' in data:
        company.industry = data['industry']
    if 'company_size' in data:
        company.company_size = data['company_size']
    if 'tax_code' in data:
        company.tax_code = data['tax_code']
    if 'website' in data:
        company.website = data['website']
    if 'description' in data:
        company.description = data['description']
    if 'province' in data:
        company.province = data['province']
    if 'district' in data:
        company.district = data['district']
    if 'address_detail' in data:
        company.address_detail = data['address_detail']
    if 'phone' in data:
        company.phone = data['phone']
    
    try:
        db.session.commit()
        return jsonify({
            'success': True,
            'message': 'Company profile updated successfully',
            'company': company.to_dict()
        })
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'message': str(e)}), 500

@bp.route('/update-with-logo', methods=['POST'])
@jwt_required()
def update_company_with_logo():
    """Update company profile with logo upload"""
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    
    if not user or user.role != 'company':
        return jsonify({'success': False, 'message': 'Company role required'}), 403
    
    company = Company.query.filter_by(user_id=user_id).first()
    if not company:
        return jsonify({'success': False, 'message': 'Company profile not found'}), 404
    
    # Handle logo upload
    logo = request.files.get('logo')
    if logo:
        logo_url = save_file(logo, 'logos')
        if logo_url:
            company.logo_url = logo_url
    
    # Get company data from form
    import json
    company_data_str = request.form.get('company_data')
    if company_data_str:
        data = json.loads(company_data_str)
        
        if 'company_name' in data:
            company.company_name = data['company_name']
        if 'industry' in data:
            company.industry = data['industry']
        if 'company_size' in data:
            company.company_size = data['company_size']
        if 'tax_code' in data:
            company.tax_code = data['tax_code']
        if 'website' in data:
            company.website = data['website']
        if 'description' in data:
            company.description = data['description']
        if 'province' in data:
            company.province = data['province']
        if 'district' in data:
            company.district = data['district']
        if 'address_detail' in data:
            company.address_detail = data['address_detail']
        if 'phone' in data:
            company.phone = data['phone']
    
    try:
        db.session.commit()
        return jsonify({
            'success': True,
            'message': 'Company profile updated successfully',
            'company': company.to_dict()
        })
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'message': str(e)}), 500

@bp.route('/<company_id>', methods=['GET'])
def get_company_by_id(company_id):
    """Get public company information (no auth required)"""
    company = Company.query.filter_by(company_id=company_id).first()
    if not company:
        return jsonify({'success': False, 'message': 'Company not found'}), 404
    
    return jsonify({
        'success': True,
        'company': company.to_dict()
    })

# =================================================
# 🎤 INTERVIEW MANAGEMENT FOR COMPANIES
# =================================================

@bp.route('/interviews/application/<application_id>', methods=['GET'])
@jwt_required()
def get_interview_by_application(application_id):
    """Get interview session and transcript for a specific application"""
    from app.models.application import Application
    from app.models.interview import InterviewSession, InterviewMessage
    from app.models.job import Job
    
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    
    if not user or user.role != 'company':
        return jsonify({'success': False, 'message': 'Company role required'}), 403
    
    # Get application and verify ownership
    application = Application.query.get(application_id)
    if not application:
        return jsonify({'success': False, 'message': 'Application not found'}), 404
    
    # Verify company owns this job
    job = Job.query.get(application.job_id)
    company = Company.query.filter_by(user_id=user_id).first()
    
    if job.company_id != company.company_id:
        return jsonify({'success': False, 'message': 'Permission denied'}), 403
    
    # Get interview session
    session = InterviewSession.query.filter_by(application_id=application_id).first()
    if not session:
        return jsonify({'success': False, 'message': 'No interview found for this application'}), 404
    
    # Get all messages
    messages = InterviewMessage.query.filter_by(session_id=session.session_id).order_by(InterviewMessage.timestamp).all()
    
    return jsonify({
        'success': True,
        'session': {
            'session_id': session.session_id,
            'status': session.status,
            'start_time': session.start_time.isoformat() if session.start_time else None,
            'end_time': session.end_time.isoformat() if session.end_time else None,
            'overall_score': session.overall_score,
            'evaluation_data': json.loads(session.evaluation_data) if session.evaluation_data else None
        },
        'messages': [{
            'message_id': msg.message_id,
            'sender': msg.sender,
            'content': msg.content,
            'timestamp': msg.timestamp.isoformat(),
            'score': msg.score,
            'feedback': msg.feedback
        } for msg in messages]
    })

@bp.route('/interviews/job/<job_id>', methods=['GET'])
@jwt_required()
def get_interviews_by_job(job_id):
    """Get all interview sessions for a specific job"""
    from app.models.job import Job
    from app.models.interview import InterviewSession
    from app.models.student import Student
    
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    
    if not user or user.role != 'company':
        return jsonify({'success': False, 'message': 'Company role required'}), 403
    
    # Verify company owns this job
    job = Job.query.get(job_id)
    if not job:
        return jsonify({'success': False, 'message': 'Job not found'}), 404
    
    company = Company.query.filter_by(user_id=user_id).first()
    if job.company_id != company.company_id:
        return jsonify({'success': False, 'message': 'Permission denied'}), 403
    
    # Get all interview sessions for this job
    sessions = InterviewSession.query.filter_by(job_id=job_id).all()
    
    result = []
    for session in sessions:
        student = Student.query.get(session.student_id)
        result.append({
            'session_id': session.session_id,
            'application_id': session.application_id,
            'student_name': student.full_name if student else 'Unknown',
            'student_id': session.student_id,
            'status': session.status,
            'start_time': session.start_time.isoformat() if session.start_time else None,
            'end_time': session.end_time.isoformat() if session.end_time else None,
            'overall_score': session.overall_score
        })
    
    return jsonify({
        'success': True,
        'job_title': job.title,
        'interviews': result
    })

