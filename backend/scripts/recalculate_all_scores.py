from app import create_app, db
from app.models.student import Student
from app.ai.matcher import JobStudentMatcher

app = create_app()

def recalculate():
    with app.app_context():
        matcher = JobStudentMatcher()
        students = Student.query.all()
        print(f"Found {len(students)} students.")
        for student in students:
            print(f"Calculating for {student.full_name}...")
            matcher.run_matching_for_student(student)

if __name__ == "__main__":
    recalculate()
