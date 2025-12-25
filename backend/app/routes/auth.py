from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token, create_refresh_token, jwt_required, get_jwt_identity
from werkzeug.security import generate_password_hash, check_password_hash
from app import db
from app.models.user import User
from app.models.student import Student
from app.models.company import Company
import uuid
from datetime import datetime

bp = Blueprint('auth', __name__)

@bp.route('/register', methods=['POST'])
def register():
    """
    Đăng ký tài khoản mới
    ---
    tags:
      - Authentication
    parameters:
      - in: body
        name: body
        description: Thông tin đăng ký
        required: true
        schema:
          type: object
          required:
            - email
            - password
            - role
          properties:
            email:
              type: string
              example: "student@example.com"
            password:
              type: string
              example: "MatKhauManh123"
            role:
              type: string
              enum: ['student', 'company']
              example: "student"
            full_name:
              type: string
              example: "Nguyen Van A"
            company_name:
              type: string
              description: "Chỉ bắt buộc nếu role là company"
    responses:
      201:
        description: Đăng ký thành công
      400:
        description: Lỗi dữ liệu đầu vào
      500:
        description: Lỗi Server
    """
    try:
        data = request.get_json()
        
        # Validate required fields
        required_fields = ['email', 'password', 'role']
        if not all(field in data for field in required_fields):
            return jsonify({
                'success': False,
                'message': 'Thiếu thông tin bắt buộc (email, password, role)'
            }), 400
        
        # Validate role
        if data['role'] not in ['student', 'company']:
            return jsonify({
                'success': False,
                'message': 'Role phải là student hoặc company'
            }), 400
        
        # Check if email exists
        if User.query.filter_by(email=data['email']).first():
            return jsonify({
                'success': False,
                'message': 'Email đã được sử dụng'
            }), 400
        
        # Create user
        user_id = f"USR{uuid.uuid4().hex[:8].upper()}"
        user = User(
            user_id=user_id,
            email=data['email'],
            password_hash=generate_password_hash(data['password']),
            role=data['role']
        )
        db.session.add(user)
        
        # Create student or company profile
        if data['role'] == 'student':
            student_id = f"STD{uuid.uuid4().hex[:8].upper()}"
            student = Student(
                student_id=student_id,
                user_id=user_id,
                full_name=data.get('full_name', '')
            )
            db.session.add(student)
        elif data['role'] == 'company':
            company_id = f"COM{uuid.uuid4().hex[:8].upper()}"
            company = Company(
                company_id=company_id,
                user_id=user_id,
                company_name=data.get('company_name', '')
            )
            db.session.add(company)
        
        db.session.commit()
        
        return jsonify({
            'success': True,
            'message': 'Đăng ký thành công',
            'data': {
                'user_id': user_id,
                'email': user.email,
                'role': user.role
            }
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({
            'success': False,
            'message': f'Lỗi server: {str(e)}'
        }), 500


@bp.route('/login', methods=['POST'])
def login():
    """
    Đăng nhập lấy Token
    ---
    tags:
      - Authentication
    parameters:
      - in: body
        name: body
        description: Email và Mật khẩu
        required: true
        schema:
          type: object
          required:
            - email
            - password
          properties:
            email:
              type: string
              example: "student@example.com"
            password:
              type: string
              example: "MatKhauManh123"
    responses:
      200:
        description: Đăng nhập thành công, trả về Access Token
      401:
        description: Sai tài khoản hoặc mật khẩu
    """
    try:
        data = request.get_json()
        
        if not all(k in data for k in ['email', 'password']):
            return jsonify({
                'success': False,
                'message': 'Thiếu email hoặc mật khẩu'
            }), 400
        
        user = User.query.filter_by(email=data['email']).first()
        
        if not user or not check_password_hash(user.password_hash, data['password']):
            return jsonify({
                'success': False,
                'message': 'Email hoặc mật khẩu không đúng'
            }), 401
        
        if not user.is_active:
            return jsonify({
                'success': False,
                'message': 'Tài khoản đã bị khóa'
            }), 403
        
        # Update last login
        user.last_login = datetime.utcnow()
        db.session.commit()
        
        # Create tokens
        access_token = create_access_token(identity=user.user_id)
        refresh_token = create_refresh_token(identity=user.user_id)
        
        return jsonify({
            'success': True,
            'data': {
                'access_token': access_token,
                'refresh_token': refresh_token,
                'user': user.to_dict()
            }
        }), 200
        
    except Exception as e:
        return jsonify({
            'success': False,
            'message': f'Lỗi server: {str(e)}'
        }), 500


@bp.route('/refresh', methods=['POST'])
@jwt_required(refresh=True)
def refresh():
    """
    Làm mới Access Token (Cần Refresh Token)
    ---
    tags:
      - Authentication
    security:
      - Bearer: []
    parameters:
      - name: Authorization
        in: header
        type: string
        required: true
        description: Bearer <refresh_token>
    responses:
      200:
        description: Trả về Access Token mới
    """
    try:
        current_user_id = get_jwt_identity()
        new_access_token = create_access_token(identity=current_user_id)
        
        return jsonify({
            'success': True,
            'data': {
                'access_token': new_access_token
            }
        }), 200
        
    except Exception as e:
        return jsonify({
            'success': False,
            'message': f'Lỗi server: {str(e)}'
        }), 500


@bp.route('/me', methods=['GET'])
@jwt_required()
def get_current_user():
    """
    Lấy thông tin User hiện tại (Cần Access Token)
    ---
    tags:
      - Authentication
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
        description: Thông tin user
      401:
        description: Token không hợp lệ hoặc hết hạn
    """
    try:
        user_id = get_jwt_identity()
        user = User.query.get(user_id)
        
        if not user:
            return jsonify({
                'success': False,
                'message': 'Không tìm thấy người dùng'
            }), 404
        
        return jsonify({
            'success': True,
            'data': user.to_dict()
        }), 200
        
    except Exception as e:
        return jsonify({
            'success': False,
            'message': f'Lỗi server: {str(e)}'
        }), 500