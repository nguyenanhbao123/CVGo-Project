from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app import db
from app.models.application import Application
from app.models.student import Student
from app.models.job import Job
from datetime import datetime
import uuid

bp = Blueprint('application', __name__)

@bp.route('/apply', methods=['POST'])
@jwt_required()
def apply_job():
    """
    Sinh viên nộp đơn ứng tuyển vào một công việc
    ---
    tags:
      - Application (Ứng tuyển)
    security:
      - Bearer: []
    parameters:
      - in: body
        name: body
        required: true
        description: Thông tin ứng tuyển
        schema:
          type: object
          required:
            - job_id
          properties:
            job_id:
              type: string
              example: "JOB_ID_HERE"
            cover_letter:
              type: string
              example: "Tôi có 1 năm kinh nghiệm..."
    responses:
      201:
        description: Ứng tuyển thành công
      400:
        description: Đã ứng tuyển rồi hoặc dữ liệu không hợp lệ
      404:
        description: Không tìm thấy
      500:
        description: Lỗi server
    """
    try:
        user_id = get_jwt_identity()
        data = request.get_json()
        job_id = data.get('job_id')
        cover_letter = data.get('cover_letter', '')

        # 1. Kiểm tra dữ liệu đầu vào
        if not job_id:
            return jsonify({'success': False, 'message': 'Thiếu thông tin job_id'}), 400

        # 2. Tìm Student
        student = Student.query.filter_by(user_id=user_id).first()
        if not student:
            return jsonify({
                'success': False, 
                'message': 'Vui lòng tạo hồ sơ cá nhân trước khi ứng tuyển'
            }), 404

        # 3. Tìm Job
        job = Job.query.get(job_id)
        if not job:
            return jsonify({'success': False, 'message': 'Công việc không tồn tại'}), 404

        # 4. KIỂM TRA ĐÃ NỘP CHƯA? (Quan trọng!)
        existing_app = Application.query.filter_by(
            student_id=student.student_id, 
            job_id=job_id
        ).first()
        
        if existing_app:
            # ❌ KHÔNG CHO PHÉP NỘP LẠI
            return jsonify({
                'success': False, 
                'message': 'Bạn đã ứng tuyển vào vị trí này rồi! Vui lòng chờ phản hồi từ nhà tuyển dụng.',
                'application_id': existing_app.application_id,
                'status': existing_app.status
            }), 400

        # 5. TẠO MỚI ĐƠN ỨNG TUYỂN
        new_app_id = f"APP{uuid.uuid4().hex[:8].upper()}"
        
        new_app = Application(
            application_id=new_app_id,
            job_id=job_id,
            student_id=student.student_id,
            cover_letter=cover_letter,
            status='pending',
            applied_at=datetime.utcnow()
        )
        
        db.session.add(new_app)
        db.session.commit()

        return jsonify({
            'success': True, 
            'message': 'Ứng tuyển thành công! Chờ nhà tuyển dụng phản hồi.',
            'application_id': new_app_id
        }), 201

    except Exception as e:
        db.session.rollback()
        print(f"❌ Lỗi apply: {str(e)}")
        return jsonify({'success': False, 'message': f'Lỗi hệ thống: {str(e)}'}), 500


@bp.route('/my-applications', methods=['GET'])
@jwt_required()
def get_my_applications():
    """
    Xem lịch sử ứng tuyển của sinh viên (Tất cả các công ty đã nộp)
    ---
    tags:
      - Application (Ứng tuyển)
    security:
      - Bearer: []
    responses:
      200:
        description: Danh sách các đơn đã nộp
    """
    try:
        user_id = get_jwt_identity()
        student = Student.query.filter_by(user_id=user_id).first()
        
        if not student:
            return jsonify({'success': False, 'message': 'Chưa có thông tin sinh viên'}), 404

        apps = Application.query.filter_by(student_id=student.student_id)\
            .order_by(Application.applied_at.desc())\
            .all()
        
        return jsonify({
            'success': True,
            'total': len(apps),
            'data': [{
                'application_id': a.application_id, 
                'job_id': a.job_id,
                'job_title': a.job.title if a.job else 'Job Deleted',
                'company_name': a.job.company.company_name if (a.job and a.job.company) else 'Unknown',
                'status': a.status,
                'applied_at': a.applied_at.isoformat(),
                'reviewed_at': a.reviewed_at.isoformat() if a.reviewed_at else None,
                'notes': a.notes,
                # Thông tin liên hệ công ty
                'company_email': a.job.company.user.email if (a.job and a.job.company and a.job.company.user) else None,
                'company_phone': a.job.company.phone if (a.job and a.job.company) else None,
                'company_website': a.job.company.website if (a.job and a.job.company) else None
            } for a in apps]
        }), 200
    except Exception as e:
        print(f"❌ Lỗi get history: {str(e)}")
        return jsonify({'success': False, 'message': str(e)}), 500


@bp.route('/withdraw/<application_id>', methods=['DELETE'])
@jwt_required()
def withdraw_application(application_id):
    """
    Rút đơn ứng tuyển (Chỉ khi còn ở trạng thái pending)
    ---
    tags:
      - Application (Ứng tuyển)
    security:
      - Bearer: []
    parameters:
      - in: path
        name: application_id
        required: true
        type: string
    responses:
      200:
        description: Rút đơn thành công
      400:
        description: Không thể rút đơn (đã được duyệt)
      404:
        description: Không tìm thấy đơn
    """
    try:
        user_id = get_jwt_identity()
        student = Student.query.filter_by(user_id=user_id).first()
        
        if not student:
            return jsonify({'success': False, 'message': 'Chưa có thông tin sinh viên'}), 404

        app = Application.query.filter_by(
            application_id=application_id,
            student_id=student.student_id
        ).first()
        
        if not app:
            return jsonify({'success': False, 'message': 'Không tìm thấy đơn ứng tuyển'}), 404

        # Chỉ cho phép rút đơn khi còn pending
        if app.status != 'pending':
            return jsonify({
                'success': False, 
                'message': f'Không thể rút đơn ở trạng thái "{app.status}"'
            }), 400

        db.session.delete(app)
        db.session.commit()

        return jsonify({
            'success': True, 
            'message': 'Đã rút đơn ứng tuyển thành công'
        }), 200

    except Exception as e:
        db.session.rollback()
        print(f"❌ Lỗi withdraw: {str(e)}")
        return jsonify({'success': False, 'message': str(e)}), 500


# ==========================================
# API CHO CÔNG TY (DASHBOARD)
# ==========================================

@bp.route('/company/applications', methods=['GET'])
@jwt_required()
def get_company_applications():
    """
    Công ty xem tất cả đơn ứng tuyển vào các job của mình
    ---
    tags:
      - Application (Công ty)
    security:
      - Bearer: []
    parameters:
      - in: query
        name: job_id
        type: string
        description: Lọc theo job_id cụ thể (tùy chọn)
      - in: query
        name: status
        type: string
        description: Lọc theo trạng thái (pending/reviewing/interview/accepted/rejected)
    responses:
      200:
        description: Danh sách ứng viên
    """
    try:
        user_id = get_jwt_identity()
        
        # Tìm company từ user_id
        from app.models.company import Company
        company = Company.query.filter_by(user_id=user_id).first()
        if not company:
            return jsonify({'success': False, 'message': 'Không tìm thấy thông tin công ty'}), 404

        # Lấy tất cả job_id của công ty
        jobs = Job.query.filter_by(company_id=company.company_id).all()
        job_ids = [j.job_id for j in jobs]

        # Query applications
        query = Application.query.filter(Application.job_id.in_(job_ids))

        # Lọc theo job_id nếu có
        job_id_filter = request.args.get('job_id')
        if job_id_filter:
            query = query.filter_by(job_id=job_id_filter)

        # Lọc theo status nếu có
        status_filter = request.args.get('status')
        if status_filter:
            query = query.filter_by(status=status_filter)

        apps = query.order_by(Application.applied_at.desc()).all()

        # Import MatchingScore để lấy điểm AI
        try:
            from app.models.matching_score import MatchingScore
        except ImportError as e:
            print(f"⚠️ Warning: Cannot import MatchingScore: {e}")
            MatchingScore = None

        applications_data = []
        for a in apps:
            try:
                # Lấy matching score nếu có
                matching = None
                if MatchingScore:
                    try:
                        matching = MatchingScore.query.filter_by(
                            student_id=a.student_id,
                            job_id=a.job_id
                        ).first()

                        # Nếu chưa có điểm (do quá trình tạo job/ứng tuyển chưa tính), hãy tính ngay bây giờ
                        if not matching and a.job and a.student:
                            try:
                                from app.ai.matcher import JobStudentMatcher
                                matcher = JobStudentMatcher()
                                student = a.student
                                job = a.job

                                skill_score = matcher.calculate_skill_match(student.skills, job.required_skills)
                                
                                student_text = f"{student.bio or ''} {student.major or ''} {' '.join([s.skill.skill_name for s in student.skills if s.skill])}"
                                job_text = f"{job.description} {job.requirements} {job.title}"
                                text_score = matcher.calculate_text_similarity(student_text, job_text)

                                education_score = matcher.calculate_education_score(student, job)
                                experience_score = matcher.calculate_experience_score(student, job)
                                location_bonus = matcher.calculate_location_bonus(student, job)

                                overall = (skill_score * matcher.weights['skill']) + \
                                          (text_score * matcher.weights['text']) + \
                                          (education_score * matcher.weights['education']) + \
                                          (experience_score * matcher.weights['experience']) + \
                                          location_bonus
                                overall = min(overall, 100.0)

                                matching = MatchingScore(
                                    student_id=student.student_id,
                                    job_id=job.job_id,
                                    overall_score=round(overall, 2),
                                    skill_match_score=round(skill_score, 2),
                                    text_similarity_score=round(text_score, 2),
                                    education_score=round(education_score, 2),
                                    experience_score=round(experience_score, 2),
                                    location_bonus=round(location_bonus, 2)
                                )
                                db.session.add(matching)
                                db.session.commit()
                                print(f"✅ Calculated missing score for App {a.application_id}: {overall}")
                            except Exception as calc_err:
                                print(f"⚠️ Error calculating score on fly: {calc_err}")

                    except Exception as e:
                        print(f"⚠️ Warning: Cannot query MatchingScore: {e}")

                # Lấy thông tin student chi tiết
                student = a.student
                student_data = {
                    'application_id': a.application_id,
                    'job_id': a.job_id,
                    'job_title': a.job.title if a.job else 'N/A',
                    'student_id': a.student_id,
                    'student_name': student.full_name if student else 'N/A',
                    'student_email': student.user.email if (student and student.user) else 'N/A',
                    
                    # Thông tin CV/Profile
                    'student_avatar': student.avatar_url if student else None,
                    'student_university': student.university if student else None,
                    'student_gpa': float(student.gpa) if (student and student.gpa) else None,
                    'student_major': student.major if student else None,
                    'student_skills': [s.skill.skill_name for s in student.skills if s.skill] if (student and student.skills) else [],
                    'student_phone': student.phone if student else None,
                    
                    # Application info
                    'cover_letter': a.cover_letter,
                    'status': a.status,
                    'applied_at': a.applied_at.isoformat(),
                    'reviewed_at': a.reviewed_at.isoformat() if a.reviewed_at else None,
                    'notes': a.notes,
                    
                    # AI Matching Score
                    'matching_score': round(matching.overall_score, 1) if (matching and hasattr(matching, 'overall_score')) else None,
                    'skill_match_score': round(matching.skill_match_score, 1) if (matching and hasattr(matching, 'skill_match_score')) else None,
                    'education_score': round(matching.education_score, 1) if (matching and hasattr(matching, 'education_score')) else None,
                    'experience_score': round(matching.experience_score, 1) if (matching and hasattr(matching, 'experience_score')) else None,
                }
                applications_data.append(student_data)
            except Exception as e:
                print(f"❌ Error processing application {a.application_id}: {str(e)}")
                # Continue with next application instead of failing completely
                continue

        return jsonify({
            'success': True,
            'total': len(applications_data),
            'data': {
                'applications': applications_data
            }
        }), 200

    except Exception as e:
        print(f"❌ Lỗi get company applications: {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({'success': False, 'message': str(e)}), 500


@bp.route('/company/review/<application_id>', methods=['PATCH'])
@jwt_required()
def review_application(application_id):
    """
    Công ty duyệt/từ chối đơn ứng tuyển
    ---
    tags:
      - Application (Công ty)
    security:
      - Bearer: []
    parameters:
      - in: path
        name: application_id
        required: true
        type: string
      - in: body
        name: body
        required: true
        schema:
          type: object
          properties:
            status:
              type: string
              enum: [reviewing, interview, accepted, rejected]
              example: "interview"
            notes:
              type: string
              example: "Mời phỏng vấn ngày 15/01"
    responses:
      200:
        description: Cập nhật thành công
    """
    try:
        user_id = get_jwt_identity()
        data = request.get_json()
        
        new_status = data.get('status')
        notes = data.get('notes', '')

        # Kiểm tra status hợp lệ
        valid_statuses = ['reviewing', 'interview', 'accepted', 'rejected']
        if new_status not in valid_statuses:
            return jsonify({
                'success': False, 
                'message': f'Trạng thái không hợp lệ. Chọn: {valid_statuses}'
            }), 400

        # Tìm company
        from app.models.company import Company
        company = Company.query.filter_by(user_id=user_id).first()
        if not company:
            return jsonify({'success': False, 'message': 'Không có quyền'}), 403

        # Tìm application và kiểm tra quyền
        app = Application.query.get(application_id)
        if not app:
            return jsonify({'success': False, 'message': 'Không tìm thấy đơn ứng tuyển'}), 404

        if app.job.company_id != company.company_id:
            return jsonify({'success': False, 'message': 'Không có quyền duyệt đơn này'}), 403

        # Cập nhật
        app.status = new_status
        app.notes = notes
        app.reviewed_at = datetime.utcnow()

        db.session.commit()

        return jsonify({
            'success': True, 
            'message': f'Đã cập nhật trạng thái thành "{new_status}"',
            'data': app.to_dict()
        }), 200

    except Exception as e:
        db.session.rollback()
        print(f"❌ Lỗi review: {str(e)}")
        return jsonify({'success': False, 'message': str(e)}), 500