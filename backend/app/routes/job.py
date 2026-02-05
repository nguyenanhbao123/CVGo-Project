from flask import Blueprint, request, jsonify, current_app
from flask_jwt_extended import jwt_required, get_jwt_identity
from app import db
from app.models.job import Job, JobImage
from app.models.company import Company
from app.models.user import User
import uuid
import os
from werkzeug.utils import secure_filename
from sqlalchemy.orm import joinedload

bp = Blueprint('job', __name__)

ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg'}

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
        
        # Return URL
        return f"/static/uploads/{folder}/{unique_filename}"
    return None

@bp.route('', methods=['GET'])
def get_jobs():
    """
    Lấy danh sách công việc (Public)
    """
    try:
        page = request.args.get('page', 1, type=int)
        per_page = min(request.args.get('per_page', 20, type=int), 100)
        province = request.args.get('province')
        major = request.args.get('major')
        job_type = request.args.get('job_type')
        search = request.args.get('search')
        company_id = request.args.get('company_id') # Add company_id param
        
        
        # Modified query
        query = Job.query.options(joinedload(Job.company)).filter_by(is_active=True)
        
        # Apply filters
        if company_id:
            query = query.filter_by(company_id=company_id)
        if province:
            query = query.filter_by(province=province)
        if major:
            query = query.filter_by(major_required=major)
        if job_type:
            query = query.filter_by(job_type=job_type)
        if search:
            search_pattern = f'%{search}%'
            query = query.filter(
                db.or_(
                    Job.title.like(search_pattern),
                    Job.description.like(search_pattern)
                )
            )
        
        # Paginate
        pagination = query.order_by(Job.created_at.desc()).paginate(
            page=page, 
            per_page=per_page, 
            error_out=False
        )
        
        jobs = []
        for job in pagination.items:
            job_dict = job.to_dict()
            
            # Debug logging
            # print(f"DEBUG JOB: {job.title}, Company Ref: {job.company}", flush=True)
            
            if not job.company and job.company_id:
                # Fallback: Query company manually if relationship failed
                job.company = Company.query.get(job.company_id)
            
            if job.company:
                job_dict['company_name'] = job.company.company_name
                job_dict['company_logo'] = job.company.logo_url
                job_dict['is_verified'] = job.company.is_verified
            else:
                # Still no company?
                job_dict['company_name'] = "Unknown Company"
                job_dict['company_logo'] = None
            
            jobs.append(job_dict)
        
        return jsonify({
            'success': True,
            'data': {
                'jobs': jobs,
                'pagination': {
                    'page': page,
                    'per_page': per_page,
                    'total_items': pagination.total,
                    'total_pages': pagination.pages,
                    'has_next': pagination.has_next,
                    'has_prev': pagination.has_prev
                }
            }
        }), 200
        
    except Exception as e:
        return jsonify({
            'success': False,
            'message': f'Lỗi server: {str(e)}'
        }), 500


@bp.route('/<job_id>', methods=['GET'])
def get_job_detail(job_id):
    """
    Xem chi tiết một công việc
    """
    try:
        job = Job.query.get(job_id)
        
        if not job:
            return jsonify({
                'success': False,
                'message': 'Không tìm thấy công việc'
            }), 404
        
        # Increment view count
        job.view_count += 1
        db.session.commit()
        
        job_dict = job.to_dict()
        if job.company:
            job_dict['company'] = job.company.to_dict()
        
        # Get related jobs (cùng ngành hoặc cùng cty) - Optional feature could go here
        
        return jsonify({
            'success': True,
            'data': job_dict
        }), 200
        
    except Exception as e:
        return jsonify({
            'success': False,
            'message': f'Lỗi server: {str(e)}'
        }), 500


@bp.route('', methods=['POST'])
@jwt_required()
def create_job():
    """
    Đăng tin tuyển dụng mới (Company Only) - Supports Multipart Form Data for Images
    """
    try:
        user_id = get_jwt_identity()
        
        # Determine if request is JSON or Multipart
        if request.content_type and 'multipart/form-data' in request.content_type:
            data = request.form
            images = request.files.getlist('images')
        else:
            data = request.get_json()
            images = []
        
        # Check if user is a company
        user = User.query.get(user_id)
        if not user or user.role != 'company':
            return jsonify({
                'success': False,
                'message': 'Chỉ công ty mới có thể đăng tin tuyển dụng'
            }), 403
        
        company = Company.query.filter_by(user_id=user_id).first()
        if not company:
            return jsonify({
                'success': False,
                'message': 'Không tìm thấy thông tin công ty'
            }), 404
        
        # Validate required fields
        required_fields = ['title', 'description', 'province']
        if not all(field in data for field in required_fields):
            return jsonify({
                'success': False,
                'message': 'Thiếu thông tin bắt buộc (title, description, province)'
            }), 400
        
        # Create job
        job_id = f"JOB{uuid.uuid4().hex[:8].upper()}"
        job = Job(
            job_id=job_id,
            company_id=company.company_id,
            title=data['title'],
            description=data['description'],
            requirements=data.get('requirements'),
            benefits=data.get('benefits'),
            salary_min=data.get('salary_min'),
            salary_max=data.get('salary_max'),
            salary_negotiable=data.get('salary_negotiable') == 'true' or data.get('salary_negotiable') == True,
            province=data['province'],
            district=data.get('district'),
            work_address=data.get('work_address'),
            job_type=data.get('job_type', 'full-time'),
            experience_required=data.get('experience_required', 'no-experience'),
            education_level=data.get('education_level', 'none'),
            number_of_positions=data.get('number_of_positions', 1),
            major_required=data.get('major_required'),
            deadline=data.get('deadline')
        )
        
        db.session.add(job)
        
        # Handle Images
        for image in images:
            if image:
                image_url = save_file(image, 'job_images')
                if image_url:
                    job_image = JobImage(job_id=job_id, image_url=image_url)
                    db.session.add(job_image)

        db.session.commit()
        
        return jsonify({
            'success': True,
            'message': 'Đăng tin tuyển dụng thành công',
            'data': job.to_dict()
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({
            'success': False,
            'message': f'Lỗi server: {str(e)}'
        }), 500


@bp.route('/<job_id>', methods=['PUT', 'POST']) # Allow POST for multipart update if PUT is tricky with some clients
@jwt_required()
def update_job(job_id):
    """
    Cập nhật thông tin công việc (Company Owner Only)
    """
    try:
        user_id = get_jwt_identity()
        
        # Determine data source
        if request.content_type and 'multipart/form-data' in request.content_type:
            data = request.form
            new_images = request.files.getlist('images')
        else:
            data = request.get_json()
            new_images = []

        company = Company.query.filter_by(user_id=user_id).first()
        if not company:
            return jsonify({
                'success': False,
                'message': 'Không tìm thấy thông tin công ty'
            }), 404
        
        job = Job.query.get(job_id)
        if not job:
            return jsonify({
                'success': False,
                'message': 'Không tìm thấy công việc'
            }), 404
        
        # Check ownership
        if job.company_id != company.company_id:
            return jsonify({
                'success': False,
                'message': 'Bạn không có quyền sửa công việc này'
            }), 403
        
        # Update fields
        updatable_fields = [
            'title', 'description', 'requirements', 'benefits',
            'salary_min', 'salary_max', 'salary_negotiable',
            'province', 'district', 'work_address', 'job_type',
            'experience_required', 'education_level',
            'number_of_positions', 'major_required', 'deadline', 'is_active'
        ]
        
        for field in updatable_fields:
            if field in data:
                # Handle boolean/numeric conversions from Form Data
                val = data[field]
                if field == 'salary_negotiable':
                     val = val == 'true' or val == True
                setattr(job, field, val)

        # Handle Images Update
        # 1. Get list of image IDs to keep (from frontend)
        # Frontend sends 'keep_images' as a list of image_ids
        keep_image_ids = data.getlist('keep_images') if hasattr(data, 'getlist') else data.get('keep_images', [])
        
        if keep_image_ids is not None: # Only process if field is sent
             # Ensure types match (convert to int/str as needed)
             keep_ids_set = set(str(kid) for kid in keep_image_ids)
             
             # Delete images not in keep list
             for img in job.images:
                 if str(img.image_id) not in keep_ids_set:
                     db.session.delete(img)
                     # Optional: Delete file from disk
        
        # 2. Add new images
        for image in new_images:
            if image:
                image_url = save_file(image, 'job_images')
                if image_url:
                    job_image = JobImage(job_id=job_id, image_url=image_url)
                    db.session.add(job_image)
        
        db.session.commit()
        
        return jsonify({
            'success': True,
            'message': 'Cập nhật tin tuyển dụng thành công',
            'data': job.to_dict()
        }), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({
            'success': False,
            'message': f'Lỗi server: {str(e)}'
        }), 500


@bp.route('/<job_id>', methods=['DELETE'])
@jwt_required()
def delete_job(job_id):
    """
    Xóa (ẩn) tin tuyển dụng
    """
    try:
        user_id = get_jwt_identity()
        
        company = Company.query.filter_by(user_id=user_id).first()
        if not company:
            return jsonify({
                'success': False,
                'message': 'Không tìm thấy thông tin công ty'
            }), 404
        
        job = Job.query.get(job_id)
        if not job:
            return jsonify({
                'success': False,
                'message': 'Không tìm thấy công việc'
            }), 404
        
        # Check ownership
        if job.company_id != company.company_id:
            return jsonify({
                'success': False,
                'message': 'Bạn không có quyền xóa công việc này'
            }), 403
        
        # Soft delete
        job.is_active = False
        db.session.commit()
        
        return jsonify({
            'success': True,
            'message': 'Xóa tin tuyển dụng thành công'
        }), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({
            'success': False,
            'message': f'Lỗi server: {str(e)}'
        }), 500


@bp.route('/company/my-jobs', methods=['GET'])
@jwt_required()
def get_company_jobs():
    """
    Lấy danh sách công việc của công ty đang đăng nhập
    """
    try:
        user_id = get_jwt_identity()
        
        company = Company.query.filter_by(user_id=user_id).first()
        if not company:
            return jsonify({
                'success': False,
                'message': 'Không tìm thấy thông tin công ty'
            }), 404
        
        jobs = Job.query.filter_by(company_id=company.company_id)\
            .order_by(Job.created_at.desc())\
            .all()
        
        return jsonify({
            'success': True,
            'data': {
                'jobs': [job.to_dict() for job in jobs],
                'total': len(jobs)
            }
        }), 200
        
    except Exception as e:
        return jsonify({
            'success': False,
            'message': f'Lỗi server: {str(e)}'
        }), 500

@bp.route('/<job_id>/applications', methods=['GET'])
@jwt_required()
def get_job_applications(job_id):
    """
    Lấy danh sách ứng viên apply cho job (Company Owner Only)
    """
    try:
        user_id = get_jwt_identity()
        company = Company.query.filter_by(user_id=user_id).first()
        if not company:
            return jsonify({'success': False, 'message': 'Không tìm thấy công ty'}), 404
        
        job = Job.query.get(job_id)
        if not job or job.company_id != company.company_id:
            return jsonify({'success': False, 'message': 'Không có quyền truy cập'}), 403
        
        applications = [app.to_dict(include_student=True) for app in job.applications]
        
        return jsonify({
            'success': True,
            'data': {
                'job_title': job.title,
                'applications': applications,
                'total_applied': len(applications),
                'positions_needed': job.number_of_positions
            }
        }), 200
    except Exception as e:
        return jsonify({'success': False, 'message': f'Lỗi server: {str(e)}'}), 500