"""
Migration: Thêm columns major_category và is_popular vào bảng skills

Run: python backend/migrations/add_skill_major_category.py
"""

from app import create_app, db
from sqlalchemy import text

def migrate():
    app = create_app()
    with app.app_context():
        try:
            print("🔄 Checking skills table schema...")
            
            # Check major_category column
            result = db.session.execute(text("""
                SELECT COUNT(*) 
                FROM information_schema.columns 
                WHERE table_name='skills' 
                AND column_name='major_category'
            """))
            
            major_exists = result.scalar() > 0
            
            if not major_exists:
                print("⚠️ Adding column 'major_category'...")
                db.session.execute(text("""
                    ALTER TABLE skills 
                    ADD COLUMN major_category VARCHAR(100) NULL
                """))
                print("✅ Added 'major_category'")
            else:
                print("✅ Column 'major_category' already exists")
            
            # Check is_popular column
            result = db.session.execute(text("""
                SELECT COUNT(*) 
                FROM information_schema.columns 
                WHERE table_name='skills' 
                AND column_name='is_popular'
            """))
            
            popular_exists = result.scalar() > 0
            
            if not popular_exists:
                print("⚠️ Adding column 'is_popular'...")
                db.session.execute(text("""
                    ALTER TABLE skills 
                    ADD COLUMN is_popular BOOLEAN DEFAULT FALSE
                """))
                print("✅ Added 'is_popular'")
            else:
                print("✅ Column 'is_popular' already exists")
            
            db.session.commit()
            
            # Show current schema
            print("\n📊 Current skills table schema:")
            result = db.session.execute(text("""
                SELECT column_name, data_type, column_default, is_nullable
                FROM information_schema.columns 
                WHERE table_name='skills'
                ORDER BY ordinal_position
            """))
            
            for row in result:
                nullable = "NULL" if row[3] == 'YES' else "NOT NULL"
                default = f"DEFAULT {row[2]}" if row[2] else ""
                print(f"   - {row[0]}: {row[1]} {nullable} {default}")
            
            print("\n✅ Migration completed successfully!")
            
        except Exception as e:
            print(f"❌ Error: {str(e)}")
            db.session.rollback()

if __name__ == '__main__':
    migrate()
