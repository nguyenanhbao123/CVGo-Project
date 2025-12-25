from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_jwt_extended import JWTManager
from flask_cors import CORS
from flask_migrate import Migrate
from flasgger import Swagger

db = SQLAlchemy()
jwt = JWTManager()
migrate = Migrate()

def create_app():
    app = Flask(__name__)
    
    # Load configuration
    app.config.from_object('app.config.Config')

    app.config['SWAGGER'] = {
        'title': 'CVGo API Documentation',
        'uiversion': 3
    }
    
    # Initialize extensions
    db.init_app(app)
    jwt.init_app(app)
    migrate.init_app(app, db)
    CORS(app, resources={r"/api/*": {"origins": "*"}})
    
    # Import models (important for db.create_all())
    with app.app_context():
        from app.models import user, student, company, job, application, matching_score

        swagger = Swagger(app)
    
    # Register blueprints
    from app.routes.auth import bp as auth_bp
    from app.routes.student import bp as student_bp
    from app.routes.job import bp as job_bp
    from app.routes.matching import bp as matching_bp
    from app.routes.skill import bp as skill_bp
    
    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(student_bp, url_prefix='/api/students')
    app.register_blueprint(job_bp, url_prefix='/api/jobs')
    app.register_blueprint(matching_bp, url_prefix='/api/matching')
    app.register_blueprint(skill_bp, url_prefix='/api/skills')
    
    # Health check endpoint
    @app.route('/api/health')
    def health_check():
        return {'status': 'ok', 'message': 'CVGo API is running'}
    
    return app