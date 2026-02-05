from app import create_app, db
from sqlalchemy import text

app = create_app()

with app.app_context():
    print("🔄 Adding extra columns to 'students' table...")
    sqls = [
        "ALTER TABLE students ADD COLUMN social_links TEXT DEFAULT NULL;",
        "ALTER TABLE students ADD COLUMN marital_status VARCHAR(50) DEFAULT NULL;",
        "ALTER TABLE students ADD COLUMN certifications TEXT DEFAULT NULL;",
        "ALTER TABLE students ADD COLUMN hobbies TEXT DEFAULT NULL;"
    ]
    
    for sql in sqls:
        try:
            db.session.execute(text(sql))
            print(f"✅ Executed: {sql}")
        except Exception as e:
            # Ignore if column already exists
            print(f"⚠️ Failed (Ignore if exists): {sql} -> {e}")
            
    db.session.commit()
    print("✅ Migration completed.")
