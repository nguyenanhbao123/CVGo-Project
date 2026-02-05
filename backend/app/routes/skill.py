from flask import Blueprint, request, jsonify
from app import db
from app.models.skill import Skill

bp = Blueprint('skill', __name__)

@bp.route('', methods=['GET'])
def get_skills():
    """
    Lấy danh sách kỹ năng (Hỗ trợ tìm kiếm & lọc)
    ---
    tags:
      - Dictionary (Từ điển dữ liệu)
    parameters:
      - name: category
        in: query
        type: string
        enum: ['technical', 'soft_skill', 'language', 'other']
        description: Lọc theo nhóm kỹ năng
      - name: major
        in: query
        type: string
        description: Lọc theo chuyên ngành (VD 'Công nghệ thông tin')
      - name: popular
        in: query
        type: boolean
        description: Chỉ lấy kỹ năng phổ biến
      - name: search
        in: query
        type: string
        description: Tìm kiếm theo tên kỹ năng
    responses:
      200:
        description: Danh sách kỹ năng
    """
    try:
        category = request.args.get('category')
        major = request.args.get('major')
        popular_only = request.args.get('popular', 'false').lower() == 'true'
        search = request.args.get('search')
        
        query = Skill.query
        
        if category:
            query = query.filter_by(category=category)
        
        # Filter theo chuyên ngành
        if major:
            query = query.filter_by(major_category=major)
        
        # Filter kỹ năng phổ biến
        if popular_only:
            query = query.filter_by(is_popular=True)
        
        if search:
            query = query.filter(Skill.skill_name.like(f'%{search}%'))
        
        # Sắp xếp theo tên
        skills = query.order_by(Skill.skill_name).all()
        
        return jsonify({
            'success': True,
            'data': {
                'skills': [skill.to_dict() for skill in skills],
                'total': len(skills)
            }
        }), 200
        
    except Exception as e:
        return jsonify({
            'success': False,
            'message': f'Lỗi server: {str(e)}'
        }), 500


@bp.route('/majors', methods=['GET'])
def get_majors():
    """
    Lấy danh sách các chuyên ngành có kỹ năng
    """
    try:
        # Lấy danh sách major_category unique
        result = Skill.query.with_entities(Skill.major_category).distinct().all()
        majors = [r[0] for r in result if r[0]]  # Loại bỏ null
        
        # Đếm số kỹ năng mỗi chuyên ngành
        majors_with_count = []
        for major in majors:
            count = Skill.query.filter_by(major_category=major).count()
            majors_with_count.append({
                'name': major,
                'skill_count': count
            })
        
        # Sắp xếp theo tên
        majors_with_count.sort(key=lambda x: x['name'])
        
        return jsonify({
            'success': True,
            'data': {
                'majors': majors_with_count
            }
        }), 200
        
    except Exception as e:
        return jsonify({
            'success': False,
            'message': f'Lỗi server: {str(e)}'
        }), 500
