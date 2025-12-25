from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app import db
from app.models.job import Job
from app.models.company import Company
from app.models.user import User
import uuid

bp = Blueprint('job', __name__)

@bp.route('', methods=['GET'])
def get_jobs():
    """
    Lấy danh sách công việc (Public)
    ---
    tags:
      - Jobs
    parameters:
      - name: page
        in: query
        type: integer
        default: 1
        description: Trang hiện tại
      - name: per_page
        in: query
        type: integer
        default: 20
        description: Số lượng job trên mỗi trang
      - name: province
        in: query
        type: string
        description: Lọc theo Tỉnh/Thành phố
      - name: major
        in: query
        type: string
        description: Lọc theo Chuyên ngành
      - name: job_type
        in: query
        type: string
        enum: ['full-time', 'part-time', 'internship', 'contract']
        description: Lọc theo loại hình công việc
      - name: search
        in: query
        type: string
        description: Tìm kiếm theo tiêu đề hoặc mô tả
    responses:
      200:
        description: Danh sách công việc
      500:
        description: Lỗi Server
    """
    try:
        page = request.args.get('page', 1, type=int)
        per_page = min(request.args.get('per_page', 20, type=int), 100)
        province = request.args.get('province')
        major = request.args.get('major')
        job_type = request.args.get('job_type')
        search = request.args.get('search')
        
        query = Job.query.filter_by(is_active=True)
        
        # Apply filters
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
            if job.company:
                job_dict['company_name'] = job.company.company_name
                job_dict['company_logo'] = job.company.logo_url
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
    ---
    tags:
      - Jobs
    parameters:
      - name: job_id
        in: path
        type: string
        required: true
        description: ID của công việc (VD JOB123...)
    responses:
      200:
        description: Thông tin chi tiết công việc
      404:
        description: Không tìm thấy công việc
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
    Đăng tin tuyển dụng mới (Company Only)
    ---
    tags:
      - Jobs
    security:
      - Bearer: []
    parameters:
      - name: Authorization
        in: header
        type: string
        required: true
        description: Bearer <access_token>
      - in: body
        name: body
        required: true
        schema:
          type: object
          required:
            - title
            - description
            - province
          properties:
            title:
              type: string
              example: "Lập trình viên Backend Python"
            description:
              type: string
              example: "Mô tả chi tiết công việc..."
            requirements:
              type: string
              example: "Yêu cầu kinh nghiệm 1 năm..."
            benefits:
              type: string
              example: "Lương tháng 13, bảo hiểm..."
            salary_min:
              type: number
              example: 10000000
            salary_max:
              type: number
              example: 20000000
            province:
              type: string
              example: "Hồ Chí Minh"
            job_type:
              type: string
              enum: ['full-time', 'part-time', 'internship']
              example: "full-time"
            deadline:
              type: string
              format: date
              example: "2024-12-31"
            major_required:
              type: string
              example: "Công nghệ thông tin"
    responses:
      201:
        description: Tạo thành công
      403:
        description: Không phải tài khoản Company
    """
    try:
        user_id = get_jwt_identity()
        data = request.get_json()
        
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
            salary_negotiable=data.get('salary_negotiable', False),
            province=data['province'],
            district=data.get('district'),
            work_address=data.get('work_address'),
            job_type=data.get('job_type', 'full-time'),
            experience_required=data.get('experience_required', 'no-experience'),
            number_of_positions=data.get('number_of_positions', 1),
            major_required=data.get('major_required'),
            deadline=data.get('deadline')
        )
        
        db.session.add(job)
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


@bp.route('/<job_id>', methods=['PUT'])
@jwt_required()
def update_job(job_id):
    """
    Cập nhật thông tin công việc (Company Owner Only)
    ---
    tags:
      - Jobs
    security:
      - Bearer: []
    parameters:
      - name: Authorization
        in: header
        type: string
        required: true
        description: Bearer <access_token>
      - name: job_id
        in: path
        type: string
        required: true
      - in: body
        name: body
        schema:
          type: object
          properties:
            title:
              type: string
            description:
              type: string
            salary_min:
              type: number
            is_active:
              type: boolean
    responses:
      200:
        description: Cập nhật thành công
      403:
        description: Không có quyền sửa (Không phải chủ sở hữu)
    """
    try:
        user_id = get_jwt_identity()
        data = request.get_json()
        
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
            'experience_required', 'number_of_positions',
            'major_required', 'deadline', 'is_active'
        ]
        
        for field in updatable_fields:
            if field in data:
                setattr(job, field, data[field])
        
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
    ---
    tags:
      - Jobs
    security:
      - Bearer: []
    parameters:
      - name: Authorization
        in: header
        type: string
        required: true
        description: Bearer <access_token>
      - name: job_id
        in: path
        type: string
        required: true
    responses:
      200:
        description: Đã xóa thành công (Soft delete)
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
    ---
    tags:
      - Jobs
    security:
      - Bearer: []
    parameters:
      - name: Authorization
        in: header
        type: string
        required: true
        description: Bearer <access_token>
    responses:
      200:
        description: Danh sách job của công ty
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