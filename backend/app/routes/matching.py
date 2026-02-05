from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app import db
from app.models.student import Student
from app.models.job import Job
from app.models.matching_score import MatchingScore

bp = Blueprint('matching', __name__)

@bp.route('/recommend-jobs', methods=['GET'])
@jwt_required()
def recommend_jobs():
    """
    Gợi ý việc làm phù hợp cho Sinh viên (Dựa trên AI Score)
    ---
    tags:
      - AI Matching
    security:
      - Bearer: []
    parameters:
      - name: Authorization
        in: header
        type: string
        required: true
        description: Bearer <access_token>
      - name: limit
        in: query
        type: integer
        default: 10
        description: Số lượng việc làm muốn gợi ý
      - name: min_score
        in: query
        type: number
        format: float
        default: 60.0
        description: Điểm phù hợp tối thiểu (0-100)
    responses:
      200:
        description: Danh sách việc làm phù hợp
      404:
        description: Không tìm thấy thông tin sinh viên
    """
    try:
        user_id = get_jwt_identity()
        limit = min(request.args.get('limit', 10, type=int), 50)
        offset = request.args.get('offset', 0, type=int)
        min_score = request.args.get('min_score', 60.0, type=float)
        
        student = Student.query.filter_by(user_id=user_id).first()
        if not student:
            return jsonify({
                'success': False,
                'message': 'Không tìm thấy thông tin sinh viên'
            }), 404
        
        # Base query
        query = MatchingScore.query\
            .filter_by(student_id=student.student_id)\
            .filter(MatchingScore.overall_score >= min_score)
            
        total_matches = query.count()
        
        # Get matching scores [cite: 350]
        matches = query\
            .order_by(MatchingScore.overall_score.desc())\
            .offset(offset)\
            .limit(limit)\
            .all()
        
        recommendations = []
        for match in matches:
            job = Job.query.get(match.job_id)
            # Chỉ lấy job còn đang tuyển (active)
            if job and job.is_active:
                job_dict = job.to_dict()
                
                # Manual Company Population
                if job.company:
                    job_dict['company_name'] = job.company.company_name
                    job_dict['company_logo'] = job.company.logo_url
                    job_dict['is_verified'] = job.company.is_verified
                else:
                    # Fallback query if needed
                    from app.models.company import Company
                    company = Company.query.get(job.company_id)
                    if company:
                        job_dict['company_name'] = company.company_name
                        job_dict['company_logo'] = company.logo_url
                        job_dict['is_verified'] = company.is_verified
                
                recommendations.append({
                    'job': job_dict,
                    'matching_score': float(match.overall_score),
                    'skill_match_score': float(match.skill_match_score),
                    'education_score': float(match.education_score)
                })
        
        return jsonify({
            'success': True,
            'data': {
                'recommendations': recommendations,
                'total_recommendations': total_matches
            }
        }), 200
        
    except Exception as e:
        return jsonify({
            'success': False,
            'message': str(e)
        }), 500


@bp.route('/recommend-students', methods=['GET'])
@jwt_required()
def recommend_students():
    """
    Gợi ý ứng viên phù hợp cho Công việc (Dành cho Company)
    ---
    tags:
      - AI Matching
    security:
      - Bearer: []
    parameters:
      - name: Authorization
        in: header
        type: string
        required: true
        description: Bearer <access_token>
      - name: job_id
        in: query
        type: string
        required: true
        description: ID công việc cần tìm ứng viên
      - name: limit
        in: query
        type: integer
        default: 20
      - name: min_score
        in: query
        type: number
        format: float
        default: 60.0
    responses:
      200:
        description: Danh sách sinh viên phù hợp
      400:
        description: Thiếu job_id
    """
    try:
        user_id = get_jwt_identity()
        job_id = request.args.get('job_id') # [cite: 361]
        limit = min(request.args.get('limit', 20, type=int), 50)
        min_score = request.args.get('min_score', 60.0, type=float)
        
        if not job_id:
            return jsonify({
                'success': False,
                'message': 'Thiếu job_id'
            }), 400
        
        # Get matching scores [cite: 359]
        matches = MatchingScore.query\
            .filter_by(job_id=job_id)\
            .filter(MatchingScore.overall_score >= min_score)\
            .order_by(MatchingScore.overall_score.desc())\
            .limit(limit)\
            .all()
        
        recommendations = []
        for match in matches:
            student = Student.query.get(match.student_id)
            if student:
                recommendations.append({
                    'student': student.to_dict(),
                    'matching_score': float(match.overall_score),
                    'skill_match_score': float(match.skill_match_score),
                    'education_score': float(match.education_score)
                })
        
        return jsonify({
            'success': True,
            'data': {
                'recommendations': recommendations,
                'total_matches': len(recommendations)
            }
        }), 200
        
    except Exception as e:
        return jsonify({
            'success': False,
            'message': str(e)
        }), 500