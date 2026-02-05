"""
Migration Script: Đảm bảo bảng matching_scores có đầy đủ columns

Chạy script này nếu bạn gặp lỗi thiếu column khi chạy AI matching.

Usage:
    python backend/migrations/add_experience_score_column.py
"""

from app import create_app, db
from sqlalchemy import text

def migrate():
    app = create_app()
    with app.app_context():
        try:
            # Kiểm tra xem column experience_score đã tồn tại chưa
            result = db.session.execute(text("""
                SELECT COUNT(*) 
                FROM information_schema.columns 
                WHERE table_name='matching_scores' 
                AND column_name='experience_score'
            """))
            
            exists = result.scalar() > 0
            
            if exists:
                print("✅ Column 'experience_score' đã tồn tại trong bảng matching_scores")
            else:
                print("⚠️ Chưa có column 'experience_score', đang thêm...")
                
                # Thêm column mới
                db.session.execute(text("""
                    ALTER TABLE matching_scores 
                    ADD COLUMN experience_score DECIMAL(5,2) DEFAULT 0.00
                """))
                
                db.session.commit()
                print("✅ Đã thêm column 'experience_score' thành công!")
            
            # Hiển thị cấu trúc bảng hiện tại
            print("\n📊 Cấu trúc bảng matching_scores:")
            result = db.session.execute(text("""
                SELECT column_name, data_type, column_default
                FROM information_schema.columns 
                WHERE table_name='matching_scores'
                ORDER BY ordinal_position
            """))
            
            for row in result:
                print(f"   - {row[0]}: {row[1]} (default: {row[2]})")
                
        except Exception as e:
            print(f"❌ Lỗi migration: {str(e)}")
            db.session.rollback()

if __name__ == '__main__':
    migrate()
