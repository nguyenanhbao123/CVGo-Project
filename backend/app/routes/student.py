from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app import db
from app.models.student import Student
from app.models.user import User
from datetime import datetime
from app.models.student_skill import StudentSkill
from app.models.experience import Experience
from app.ai.matcher import JobStudentMatcher  # <--- Thêm dòng này
import uuid

bp = Blueprint('student', __name__)

@bp.route('/profile', methods=['GET'])
@jwt_required()
def get_profile():
    """
    Lấy thông tin hồ sơ sinh viên
    ---
    tags:
      - Student Profile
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
        description: Thông tin chi tiết sinh viên
      404:
        description: Chưa cập nhật hồ sơ
    """
    try:
        user_id = get_jwt_identity()
        student = Student.query.filter_by(user_id=user_id).first()
        
        if not student:
            return jsonify({
                'success': False,
                'message': 'Không tìm thấy thông tin sinh viên'
            }), 404
        
        return jsonify({
            'success': True,
            'data': student.to_dict()
        }), 200
        
    except Exception as e:
        return jsonify({
            'success': False,
            'message': f'Lỗi server: {str(e)}'
        }), 500


@bp.route('/profile', methods=['PUT'])
@jwt_required()
def update_profile():
    """
    Cập nhật thông tin hồ sơ (Cập nhật chung)
    ---
    tags:
      - Student Profile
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
        description: Các trường dữ liệu cần cập nhật
        schema:
          type: object
          properties:
            full_name:
              type: string
            phone:
              type: string
            university:
              type: string
            major:
              type: string
            gpa:
              type: number
            bio:
              type: string
    responses:
      200:
        description: Cập nhật thành công
    """
    try:
        user_id = get_jwt_identity()
        data = request.get_json()
        
        student = Student.query.filter_by(user_id=user_id).first()
        if not student:
            return jsonify({
                'success': False,
                'message': 'Không tìm thấy thông tin sinh viên'
            }), 404
        
        # Update fields
        updatable_fields = [
            'full_name', 'phone', 'date_of_birth', 'gender',
            'province', 'district', 'address_detail',
            'university', 'major', 'graduation_year', 'gpa',
            'avatar_url', 'bio', 'cv_pdf_url'
        ]
        
        for field in updatable_fields:
            if field in data:
                setattr(student, field, data[field])
        
        student.updated_at = datetime.utcnow()
        db.session.commit()
        
        return jsonify({
            'success': True,
            'message': 'Cập nhật profile thành công',
            'data': student.to_dict()
        }), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({
            'success': False,
            'message': f'Lỗi server: {str(e)}'
        }), 500


@bp.route('/cv/step1', methods=['POST'])
@jwt_required()
def save_cv_step1():
    """
    CV Builder - Bước 1: Thông tin cá nhân
    ---
    tags:
      - CV Builder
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
          properties:
            full_name:
              type: string
              example: "Nguyen Van A"
            phone:
              type: string
              example: "0909123456"
            date_of_birth:
              type: string
              format: date
              example: "2002-01-01"
            gender:
              type: string
              enum: ['male', 'female', 'other']
            province:
              type: string
              example: "Hồ Chí Minh"
            district:
              type: string
              example: "Quận 1"
            address_detail:
              type: string
              example: "123 Đường ABC"
    responses:
      200:
        description: Lưu bước 1 thành công
    """
    try:
        user_id = get_jwt_identity()
        data = request.get_json()
        
        student = Student.query.filter_by(user_id=user_id).first()
        if not student:
            return jsonify({
                'success': False,
                'message': 'Không tìm thấy thông tin sinh viên'
            }), 404
        
        # Update personal info
        student.full_name = data.get('full_name', student.full_name)
        student.phone = data.get('phone', student.phone)
        student.date_of_birth = data.get('date_of_birth', student.date_of_birth)
        student.gender = data.get('gender', student.gender)
        student.province = data.get('province', student.province)
        student.district = data.get('district', student.district)
        student.address_detail = data.get('address_detail', student.address_detail)
        student.updated_at = datetime.utcnow()
        
        db.session.commit()
        
        return jsonify({
            'success': True,
            'message': 'Lưu thông tin cá nhân thành công',
            'data': student.to_dict()
        }), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({
            'success': False,
            'message': f'Lỗi server: {str(e)}'
        }), 500


@bp.route('/cv/step2', methods=['POST'])
@jwt_required()
def save_cv_step2():
    """
    CV Builder - Bước 2: Học vấn
    ---
    tags:
      - CV Builder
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
          properties:
            university:
              type: string
              example: "Đại học Công nghệ TPHCM"
            major:
              type: string
              example: "Công nghệ thông tin"
            graduation_year:
              type: integer
              example: 2024
            gpa:
              type: number
              format: float
              example: 3.5
    responses:
      200:
        description: Lưu bước 2 thành công
    """
    try:
        user_id = get_jwt_identity()
        data = request.get_json()
        
        student = Student.query.filter_by(user_id=user_id).first()
        if not student:
            return jsonify({
                'success': False,
                'message': 'Không tìm thấy thông tin sinh viên'
            }), 404
        
        # Update education info
        student.university = data.get('university', student.university)
        student.major = data.get('major', student.major)
        student.graduation_year = data.get('graduation_year', student.graduation_year)
        student.gpa = data.get('gpa', student.gpa)
        student.updated_at = datetime.utcnow()
        
        db.session.commit()
        
        return jsonify({
            'success': True,
            'message': 'Lưu thông tin học vấn thành công',
            'data': student.to_dict()
        }), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({
            'success': False,
            'message': f'Lỗi server: {str(e)}'
        }), 500


@bp.route('/cv/step3', methods=['POST'])
@jwt_required()
def save_cv_step3():
    """
    CV Builder - Bước 3: Kỹ năng
    ---
    tags:
      - CV Builder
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
          properties:
            skills:
              type: array
              items:
                type: object
                required:
                  - skill_id
                properties:
                  skill_id:
                    type: string
                    example: "SK001"
                  proficiency_level:
                    type: string
                    enum: ['beginner', 'intermediate', 'advanced', 'expert']
                    example: "intermediate"
                  years_of_experience:
                    type: integer
                    example: 1
    responses:
      200:
        description: Lưu kỹ năng thành công
    """
    try:
        user_id = get_jwt_identity()
        data = request.get_json()
        
        student = Student.query.filter_by(user_id=user_id).first()
        if not student:
            return jsonify({
                'success': False,
                'message': 'Không tìm thấy thông tin sinh viên'
            }), 404
        
        # Chiến lược: Xóa hết kỹ năng cũ của sinh viên này rồi thêm lại từ đầu
        # (Để xử lý trường hợp user xóa bớt kỹ năng hoặc cập nhật level)
        StudentSkill.query.filter_by(student_id=student.student_id).delete()
        
        skills_data = data.get('skills', [])
        saved_skills = []
        
        for item in skills_data:
            student_skill = StudentSkill(
                student_id=student.student_id,
                skill_id=item['skill_id'],
                proficiency_level=item.get('proficiency_level', 'beginner'),
                years_of_experience=item.get('years_of_experience', 0)
            )
            db.session.add(student_skill)
            saved_skills.append(student_skill)
        
        student.updated_at = datetime.utcnow()
        db.session.commit()
        
        return jsonify({
            'success': True,
            'message': 'Lưu kỹ năng thành công',
            'data': {
                'total_skills': len(saved_skills)
            }
        }), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({
            'success': False,
            'message': f'Lỗi server: {str(e)}'
        }), 500


@bp.route('/cv/step4', methods=['POST'])
@jwt_required()
def save_cv_step4():
    """
    CV Builder - Bước 4: Kinh nghiệm & Hoàn thành
    ---
    tags:
      - CV Builder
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
          properties:
            experiences:
              type: array
              items:
                type: object
                required:
                  - title
                  - description
                properties:
                  title:
                    type: string
                    example: "Backend Intern"
                  company_name:
                    type: string
                    example: "FPT Software"
                  type:
                    type: string
                    enum: ['work', 'project', 'internship', 'volunteer']
                  description:
                    type: string
                    example: "Phát triển API..."
                  start_date:
                    type: string
                    format: date
                    example: "2023-01-01"
                  end_date:
                    type: string
                    format: date
                    example: "2023-06-01"
                  is_current:
                    type: boolean
                    example: false
    responses:
      200:
        description: Hoàn tất hồ sơ
    """
    try:
        user_id = get_jwt_identity()
        data = request.get_json()
        
        student = Student.query.filter_by(user_id=user_id).first()
        if not student:
            return jsonify({
                'success': False,
                'message': 'Không tìm thấy thông tin sinh viên'
            }), 404
        
        # Xóa kinh nghiệm cũ để cập nhật lại
        Experience.query.filter_by(student_id=student.student_id).delete()
        
        experiences_data = data.get('experiences', [])
        
        for exp in experiences_data:
            # Tạo ID mới cho experience
            exp_id = f"EXP{uuid.uuid4().hex[:8].upper()}"
            
            experience = Experience(
                experience_id=exp_id,
                student_id=student.student_id,
                type=exp.get('type', 'project'),
                title=exp['title'],
                company_name=exp.get('company_name'),
                description=exp['description'],
                start_date=exp.get('start_date'), # Frontend gửi string YYYY-MM-DD
                end_date=exp.get('end_date'),
                is_current=exp.get('is_current', False)
            )
            db.session.add(experience)
        
        # Đánh dấu hoàn thành profile
        student.profile_completed = True
        student.updated_at = datetime.utcnow()
        db.session.commit()
        try:
            print(f"🤖 Đang chạy AI Matching cho sinh viên {student.student_id}...")
            matcher = JobStudentMatcher()
            matcher.run_matching_for_student(student) # Hàm này bạn đã viết trong matcher.py
            print("✅ AI Matching hoàn tất!")
        except Exception as ai_error:
            print(f"⚠️ Lỗi AI Matching: {str(ai_error)}")
        
        return jsonify({
            'success': True,
            'message': 'Hoàn thành CV thành công',
            'data': student.to_dict()
        }), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({
            'success': False,
            'message': f'Lỗi server: {str(e)}'
        }), 500