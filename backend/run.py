from app import create_app, db
import os

app = create_app()

if __name__ == '__main__':
    with app.app_context():
        try:
            # Tạo tất cả tables
            db.create_all()
            print("✅ Database tables created successfully!")
        except Exception as e:
            print(f"❌ Database error: {e}")
    
    # Lấy cấu hình từ environment
    debug_mode = os.getenv('FLASK_ENV', 'development') == 'development'
    
    print(f"🚀 Starting CVGo Backend Server...")
    print(f"📍 Environment: {os.getenv('FLASK_ENV', 'development')}")
    print(f"🔗 Database: {os.getenv('DATABASE_NAME', 'cvgo')}")
    print(f"🌐 Server: http://localhost:5000")
    
    app.run(
        debug=debug_mode,
        host='0.0.0.0',
        port=5000
    )