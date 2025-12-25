import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from app import db
from app.models.matching_score import MatchingScore

class JobStudentMatcher:
    def __init__(self):
        # Trọng số (Tổng = 1.0)
        self.weights = {
            'skill': 0.5,      # Tăng trọng số skill
            'text': 0.3,       # Độ tương đồng văn bản
            'education': 0.2   # Học vấn (Tạm thời chưa tính kỹ)
        }

    def calculate_text_similarity(self, text1, text2):
        """Tính độ tương đồng Cosine giữa 2 đoạn văn bản"""
        if not text1 or not text2:
            return 0.0
        try:
            # Xử lý text đơn giản
            text1 = text1.lower() if text1 else ""
            text2 = text2.lower() if text2 else ""
            
            if not text1.strip() or not text2.strip():
                return 0.0
                
            vectorizer = TfidfVectorizer().fit_transform([text1, text2])
            vectors = vectorizer.toarray()
            return cosine_similarity(vectors)[0][1] * 100
        except:
            return 0.0

    def calculate_skill_match(self, student_skills, job_required_skills):
        """So khớp kỹ năng sinh viên với yêu cầu công việc"""
        if not job_required_skills: 
            return 100.0 # Job không yêu cầu kỹ năng thì mặc định 100%
            
        # Lấy tập hợp ID skill của sinh viên
        student_skill_ids = {s.skill_id for s in student_skills}
        
        # Lấy tập hợp ID skill của job
        job_skill_ids = {j.skill_id for j in job_required_skills}
        
        if not job_skill_ids:
            return 100.0

        # Đếm số skill trùng
        matched_count = len(student_skill_ids.intersection(job_skill_ids))
        
        # Tính phần trăm
        return (matched_count / len(job_skill_ids)) * 100

    def run_matching_for_student(self, student):
        """Hàm này sẽ được gọi khi Sinh viên cập nhật hồ sơ (Step 4)"""
        
        # Import lồng vào trong hàm để tránh lỗi Circular Import
        from app.models.job import Job 
        
        print(f"🔄 AI đang tính điểm cho SV: {student.full_name}")
        
        active_jobs = Job.query.filter_by(is_active=True).all()
        print(f"📊 Tìm thấy {len(active_jobs)} công việc đang tuyển.")
        
        # Xóa điểm cũ của sinh viên này
        MatchingScore.query.filter_by(student_id=student.student_id).delete()

        new_scores = []
        for job in active_jobs:
            # 1. Skill Score (Truyền vào required_skills từ model Job)
            skill_score = self.calculate_skill_match(student.skills, job.required_skills)
            
            # 2. Text Score (So sánh Bio/Ngành học với Mô tả/Yêu cầu)
            student_text = f"{student.bio or ''} {student.major or ''}"
            job_text = f"{job.description} {job.requirements}"
            text_score = self.calculate_text_similarity(student_text, job_text)

            # 3. Tính điểm tổng (Weighted Average)
            # Hiện tại education_score tạm để 0 hoặc mặc định, bạn có thể phát triển thêm logic sau
            education_score = 50.0 # Điểm cơ bản
            
            overall = (skill_score * self.weights['skill']) + \
                      (text_score * self.weights['text']) + \
                      (education_score * self.weights['education'])

            # Log để debug
            if overall > 0:
                print(f"   -> Job: {job.title} | Skill: {skill_score}% | Text: {text_score}% | ==> TỔNG: {overall:.2f}")

            score_entry = MatchingScore(
                student_id=student.student_id,
                job_id=job.job_id,
                overall_score=round(overall, 2),
                skill_match_score=round(skill_score, 2),
                text_similarity_score=round(text_score, 2),
                education_score=round(education_score, 2)
            )
            new_scores.append(score_entry)
        
        db.session.add_all(new_scores)
        db.session.commit()
        print("✅ Đã lưu kết quả Matching vào Database.")