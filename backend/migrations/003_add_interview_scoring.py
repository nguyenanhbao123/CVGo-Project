"""
Migration script to add score and feedback columns to interview_messages table
"""
from app import create_app, db
import pymysql

app = create_app()

def migrate():
    with app.app_context():
        try:
            connection = pymysql.connect(
                host='localhost',
                user='root',
                password='123456',
                database='cvgo',
                charset='utf8mb4'
            )
            
            cursor = connection.cursor()
            
            print("Checking and adding columns to interview_messages...")
            
            # Check if columns exist
            cursor.execute("""
                SELECT COUNT(*) 
                FROM INFORMATION_SCHEMA.COLUMNS 
                WHERE TABLE_SCHEMA = 'cvgo' 
                AND TABLE_NAME = 'interview_messages' 
                AND COLUMN_NAME = 'score'
            """)
            score_exists = cursor.fetchone()[0] > 0
            
            cursor.execute("""
                SELECT COUNT(*) 
                FROM INFORMATION_SCHEMA.COLUMNS 
                WHERE TABLE_SCHEMA = 'cvgo' 
                AND TABLE_NAME = 'interview_messages' 
                AND COLUMN_NAME = 'feedback'
            """)
            feedback_exists = cursor.fetchone()[0] > 0
            
            # Add score column if not exists
            if not score_exists:
                print("  Adding score column...")
                cursor.execute("""
                    ALTER TABLE interview_messages 
                    ADD COLUMN score INT NULL COMMENT 'Score from 0-10 for user answers'
                """)
                print("  ✅ Score column added")
            else:
                print("  ℹ️  Score column already exists")
            
            # Add feedback column if not exists
            if not feedback_exists:
                print("  Adding feedback column...")
                cursor.execute("""
                    ALTER TABLE interview_messages 
                    ADD COLUMN feedback TEXT NULL COMMENT 'AI feedback for user answers'
                """)
                print("  ✅ Feedback column added")
            else:
                print("  ℹ️  Feedback column already exists")
            
            connection.commit()
            print("\n✅ Migration completed successfully!")
            
            cursor.close()
            connection.close()
            
        except Exception as e:
            print(f"❌ Migration failed: {e}")
            import traceback
            traceback.print_exc()

if __name__ == '__main__':
    migrate()
