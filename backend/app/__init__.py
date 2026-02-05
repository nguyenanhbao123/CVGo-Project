from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_jwt_extended import JWTManager
from flask_cors import CORS
from flask_migrate import Migrate
from flasgger import Swagger

# Khởi tạo các extension
db = SQLAlchemy()
jwt = JWTManager()
migrate = Migrate()

def create_app():
    app = Flask(__name__)
    
    # Load configuration
    app.config.from_object('app.config.Config')

    # --- CẤU HÌNH SWAGGER ---
    app.config['SWAGGER'] = {
        'title': 'CVGo API Documentation',
        'uiversion': 3,
        'specs_route': '/apidocs/'
    }
    
    # Định nghĩa Template để hiện nút Authorize (Ổ khóa) cho JWT
    swagger_template = {
        "swagger": "2.0",
        "info": {
            "title": "CVGo API",
            "description": "API Documentation for Recruitment System",
            "version": "1.0.0"
        },
        "securityDefinitions": {
            "Bearer": {
                "type": "apiKey",
                "name": "Authorization",
                "in": "header",
                "description": "Nhập token theo định dạng: Bearer <token_của_bạn>"
            }
        },
        # Áp dụng bảo mật cho toàn bộ API (hoặc từng endpoint riêng lẻ)
        "security": [
            {
                "Bearer": []
            }
        ]
    }
    # --------------------------------------
    
    # Initialize extensions
    db.init_app(app)
    jwt.init_app(app)
    migrate.init_app(app, db)
    # Allow all origins, headers, and methods for API routes to fix CORS issues
    # Allow all origins, headers, and methods for API routes to fix CORS issues
    CORS(app, resources={r"/*": {"origins": "*"}}, supports_credentials=True)

    @app.after_request
    def after_request(response):
        response.headers.add('Access-Control-Allow-Origin', '*')
        response.headers.add('Access-Control-Allow-Headers', 'Content-Type,Authorization')
        response.headers.add('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE,OPTIONS')
        return response
    
    # Import models (Quan trọng để db.create_all() hoặc Migrate nhận diện bảng)
    with app.app_context():
        # Đảm bảo import đủ các file models, bao gồm cả các model mới (ProfileView, JobInvitation...)
        # nếu chúng nằm trong các file này
        from app.models import user, student, company, job, application, matching_score, interview
        
        # Khởi tạo Swagger
        swagger = Swagger(app, template=swagger_template)
    
    # --- REGISTER BLUEPRINTS ---
    # Import trực tiếp để code rõ ràng và dễ debug hơn dùng __import__
    from app.routes.auth import bp as auth_bp
    from app.routes.student import bp as student_bp
    from app.routes.job import bp as job_bp
    from app.routes.matching import bp as matching_bp
    from app.routes.skill import bp as skill_bp
    from app.routes.application import bp as application_bp
    from app.routes.company import bp as company_bp
    

    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(student_bp, url_prefix='/api/students')
    app.register_blueprint(job_bp, url_prefix='/api/jobs')
    app.register_blueprint(matching_bp, url_prefix='/api/matching')
    app.register_blueprint(skill_bp, url_prefix='/api/skills')
    app.register_blueprint(application_bp, url_prefix='/api/applications')
    app.register_blueprint(company_bp, url_prefix='/api/companies')
    
    from app.routes.admin import bp as admin_bp
    app.register_blueprint(admin_bp, url_prefix='/api/admin')

    from app.routes.interview import bp as interview_bp
    app.register_blueprint(interview_bp, url_prefix='/api/interview')

    # Serve static files (uploaded images)
    from flask import send_from_directory
    import os
    
    @app.route('/static/uploads/<path:folder>/<path:filename>')
    def serve_uploaded_file(folder, filename):
        upload_dir = os.path.join(app.root_path, 'static', 'uploads', folder)
        return send_from_directory(upload_dir, filename)

    # Health check endpoint
    @app.route('/api/health')
    def health_check():
        return {'status': 'ok', 'message': 'CVGo API is running'}
    
    return app