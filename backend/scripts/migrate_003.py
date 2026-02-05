import sys
import os

sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app import create_app, db
from sqlalchemy import text

app = create_app()

def run_migration():
    with app.app_context():
        try:
            with open('migrations/003_add_company_verification_columns.sql', 'r') as f:
                sql_statements = f.read().split(';')
            
            for statement in sql_statements:
                if statement.strip():
                    # Handle ENUM syntax for MySQL if executing directly via sqlalchemy
                    # Some dialects need adjustment, but text() usually passes through
                    print(f"Executing: {statement.strip()[:50]}...")
                    try:
                        db.session.execute(text(statement))
                        db.session.commit() # Commit each statement especially DDL
                    except Exception as step_err:
                        # Ignore "Duplicate column name" error for idempotency
                        if "Duplicate column name" in str(step_err) or "1060" in str(step_err):
                            print(f"  -> Column already exists, skipping.")
                        else:
                            raise step_err
                            
            print("Migration 003 completed successfully!")
        except Exception as e:
            print(f"Error executing migration: {e}")

if __name__ == "__main__":
    run_migration()
