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
        search = request.args.get('search')
        
        query = Skill.query
        
        if category:
            query = query.filter_by(category=category)
        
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