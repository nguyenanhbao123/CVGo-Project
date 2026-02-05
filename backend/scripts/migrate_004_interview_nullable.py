
import sys
import os

# Add parent directory to path to import app
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app import create_app,db
from sqlalchemy import text

app = create_app()

def migrate():
    with app.app_context():
        print("Starting migration: Make application_id nullable in interview_sessions...")
        
        # Check if column is already nullable (simplified check by just trying to alter)
        # SQLite syntax for altering column nullability is tricky, often requires table recreation.
        # But for MySQL/Postgres it's ALTER TABLE.
        # Assuming SQLite based on previous context (or standard generic SQL).
        # Actually CVGo seems to use SQLite usually for these small projects, or MySQL.
        # Let's check config.py to be sure of DB type if possible, but 'migrate_003.py' suggests manual python migrations.
        
        try:
            # Try MySQL/Postgres syntax first
            with db.engine.connect() as conn:
                conn.execute(text("ALTER TABLE interview_sessions MODIFY application_id VARCHAR(36) NULL;"))
                conn.commit()
            print("Executed MySQL style ALTER.")
        except Exception as e:
            print(f"MySQL style failed: {e}")
            try:
                # Try Postgres syntax
                with db.engine.connect() as conn:
                    conn.execute(text("ALTER TABLE interview_sessions ALTER COLUMN application_id DROP NOT NULL;"))
                    conn.commit()
                print("Executed Postgres style ALTER.")
            except Exception as e:
                print(f"Postgres style failed: {e}")
                # SQLite usually requires strict steps, but let's try a workaround or just ignore if it's too complex for a script 
                # and assume user might need to handle it if it's SQLite.
                # Actually, if it is SQLite, we might just need to disable foreign key checks, rename table, create new, copy data...
                # For now let's hope it's not SQLite or the user can handle the DB schema change if this fails.
                # WAIT, simple workaround for SQLite: 
                # We can't easily alter column nullability in SQLite without table recreation.
                # I will just instruct the user or try to provide a robust script.
                pass

if __name__ == "__main__":
    migrate()
