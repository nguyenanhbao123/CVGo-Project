import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from app import db
from app.models.matching_score import MatchingScore

class JobStudentMatcher:
    def __init__(self):
        """
        Hệ thống tính điểm phù hợp dựa trên 4 yếu tố chính:
        1. Skill Match Score (40%) - Quan trọng nhất
        2. Text Similarity (25%) - AI phân tích văn bản
        3. Education Score (20%) - Học vấn
        4. Experience Score (15%) - Kinh nghiệm
        """
        self.weights = {
            'skill': 0.40,        # 40% - Kỹ năng
            'text': 0.25,         # 25% - Độ tương đồng văn bản (AI)
            'education': 0.20,    # 20% - Học vấn
            'experience': 0.15    # 15% - Kinh nghiệm
        }

    def calculate_text_similarity(self, text1, text2):
        """
        Tính độ tương đồng văn bản bằng TF-IDF và Cosine Similarity
        
        Trọng số: 25%
        Công nghệ: TF-IDF + Cosine Similarity
        
        Returns: Điểm từ 0-100
        """
        if not text1 or not text2:
            return 0.0
        try:
            # Chuẩn hóa text
            text1 = text1.lower() if text1 else ""
            text2 = text2.lower() if text2 else ""
            
            if not text1.strip() or not text2.strip():
                return 0.0
                
            # Vector hóa bằng TF-IDF
            vectorizer = TfidfVectorizer()
            vectors = vectorizer.fit_transform([text1, text2])
            
            # Tính Cosine Similarity
            similarity = cosine_similarity(vectors)[0][1]
            
            # Chuyển sang điểm 0-100
            return similarity * 100
            
        except Exception as e:
            print(f"⚠️ Lỗi tính text similarity: {str(e)}")
            return 0.0

    def calculate_skill_match(self, student_skills, job_required_skills):
        """
        So khớp kỹ năng sinh viên với yêu cầu công việc
        
        Trọng số: 40% - Quan trọng nhất
        
        Công thức:
        1. Tìm kỹ năng trùng khớp (giao giữa 2 tập hợp)
        2. Tính tỷ lệ: (Số kỹ năng trùng / Tổng kỹ năng yêu cầu) * 70
        3. Cộng điểm thưởng dựa trên proficiency_level
        
        Returns: Điểm từ 0-100
        """
        if not job_required_skills: 
            return 100.0  # Job không yêu cầu kỹ năng -> 100%
            
        # Lấy tập hợp ID skill
        student_skill_map = {s.skill_id: s for s in student_skills}
        job_skill_ids = {j.skill_id for j in job_required_skills}
        
        if not job_skill_ids:
            return 100.0

        # Đếm số skill trùng
        matched_skills = student_skill_map.keys() & job_skill_ids
        matched_count = len(matched_skills)
        
        # Tính điểm đơn giản: (Số trùng / Tổng yêu cầu) * 100
        # Ví dụ: Yêu cầu 5 skill, trùng 3 -> 60 điểm
        total_score = (matched_count / len(job_skill_ids)) * 100
        
        return min(total_score, 100.0)

    def calculate_education_score(self, student, job):
        """
        Đánh giá học vấn dựa trên GPA và chuyên ngành
        
        Trọng số: 20%
        
        Quy tắc:
        - GPA >= 3.5: +60 điểm
        - GPA >= 3.0: +40 điểm
        - GPA >= 2.5: +20 điểm
        - Đúng chuyên ngành: +40 điểm
        - Chuyên ngành liên quan: +20 điểm
        
        Returns: Điểm từ 0-100
        """
        score = 0
        
        # Điểm GPA (Max 60)
        gpa = float(student.gpa) if student.gpa else 0.0
        if gpa >= 3.5:
            score += 60
        elif gpa >= 3.0:
            score += 40
        elif gpa >= 2.5:
            score += 20
        
        # Điểm chuyên ngành (Max 40)
        student_major = (student.major or '').lower()
        job_major = (job.major_required or '').lower()
        
        if job_major and student_major:
            if student_major == job_major:
                # Đúng chuyên ngành
                score += 40
            elif job_major in student_major or student_major in job_major:
                # Chuyên ngành liên quan
                score += 20
        
        return min(score, 100)  # Max 100 điểm

    def calculate_experience_score(self, student, job):
        """
        Đánh giá kinh nghiệm dựa trên yêu cầu công việc
        
        Trọng số: 15%
        
        Quy tắc:
        - So sánh experience_required của job với kinh nghiệm thực tế
        - Mapping: 'no-experience', '0-1', '1-2', '2-3', '3-5', '5+'
        
        Returns: Điểm từ 0-100
        """
        score = 0
        
        # Map experience level sang điểm
        experience_map = {
            'no-experience': 0,
            '0-1': 1,
            '1-2': 2,
            '2-3': 3,
            '3-5': 4,
            '5+': 5
        }
        
        job_exp_required = (job.experience_required or 'no-experience').lower()
        job_exp_level = experience_map.get(job_exp_required, 0)
        
        # Tính tổng số năm kinh nghiệm của sinh viên từ bảng experiences
        total_years = 0
        if hasattr(student, 'experiences') and student.experiences:
            for exp in student.experiences:
                # Giả sử có field duration_months hoặc tính từ start_date và end_date
                if hasattr(exp, 'duration_months'):
                    total_years += exp.duration_months / 12
                # Hoặc nếu có start_date và end_date
                elif hasattr(exp, 'start_date') and hasattr(exp, 'end_date'):
                    if exp.start_date and exp.end_date:
                        delta = exp.end_date - exp.start_date
                        total_years += delta.days / 365
        
        # Map số năm kinh nghiệm sang level
        if total_years >= 5:
            student_exp_level = 5
        elif total_years >= 3:
            student_exp_level = 4
        elif total_years >= 2:
            student_exp_level = 3
        elif total_years >= 1:
            student_exp_level = 2
        elif total_years > 0:
            student_exp_level = 1
        else:
            student_exp_level = 0
        
        # Tính điểm (Max 100)
        if student_exp_level >= job_exp_level:
            # Đủ hoặc vượt yêu cầu
            score = 100
        elif student_exp_level == job_exp_level - 1:
            # Chỉ thiếu 1 cấp
            score = 60
        elif student_exp_level > 0:
            # Có kinh nghiệm nhưng chưa đủ
            score = 30
        else:
            # Không có kinh nghiệm
            score = 0
        
        return score

    def calculate_location_bonus(self, student, job):
        """
        Tính điểm thưởng nếu địa chỉ sinh viên trùng với địa chỉ công việc
        
        Bonus: +10 điểm nếu cùng tỉnh/thành phố
        
        Returns: Điểm từ 0-10
        """
        if not student.province or not job.province:
            return 0.0
        
        # So sánh tỉnh thành (case-insensitive)
        student_province = (student.province or '').strip().lower()
        job_province = (job.province or '').strip().lower()
        
        if student_province == job_province:
            print(f"      🎯 Location Bonus: Cùng tỉnh '{student.province}' +10 điểm")
            return 10.0
        
        return 0.0

    def run_matching_for_student(self, student):
        """
        Hàm chính: Tính điểm phù hợp cho sinh viên với tất cả công việc
        
        Được gọi khi: Sinh viên cập nhật hồ sơ
        
        Công thức tổng:
        Overall Score = (Skill × 0.4) + (Text × 0.25) + (Education × 0.2) + (Experience × 0.15) + Location Bonus
        """
        
        # Import lồng để tránh circular import
        from app.models.job import Job 
        
        print(f"\n🔄 AI đang tính điểm cho SV: {student.full_name}")
        
        active_jobs = Job.query.filter_by(is_active=True).all()
        print(f"📊 Tìm thấy {len(active_jobs)} công việc đang tuyển.")
        
        # Xóa điểm cũ
        MatchingScore.query.filter_by(student_id=student.student_id).delete()

        new_scores = []
        for job in active_jobs:
            # 1. Skill Score (40%) - Quan trọng nhất
            skill_score = self.calculate_skill_match(student.skills, job.required_skills)
            
            # 2. Text Similarity (25%) - AI
            student_text = f"{student.bio or ''} {student.major or ''} {' '.join([s.skill_id for s in student.skills])}"
            job_text = f"{job.description} {job.requirements} {job.title}"
            text_score = self.calculate_text_similarity(student_text, job_text)

            # 3. Education Score (20%)
            education_score = self.calculate_education_score(student, job)
            
            # 4. Experience Score (15%)
            experience_score = self.calculate_experience_score(student, job)
            
            # 5. Location Bonus (0-10 điểm thưởng)
            location_bonus = self.calculate_location_bonus(student, job)

            # Tính điểm tổng (Weighted Average + Bonus)
            overall = (skill_score * self.weights['skill']) + \
                      (text_score * self.weights['text']) + \
                      (education_score * self.weights['education']) + \
                      (experience_score * self.weights['experience']) + \
                      location_bonus

            # Cap tổng điểm ở 100
            overall = min(overall, 100.0)

            # Log để debug
            if overall > 0:
                print(f"   → Job: {job.title[:40]}")
                print(f"      • Skill: {skill_score:.1f}% (×40%) = {skill_score * 0.4:.1f}")
                print(f"      • Text:  {text_score:.1f}% (×25%) = {text_score * 0.25:.1f}")
                print(f"      • Edu:   {education_score:.1f} (×20%) = {education_score * 0.2:.1f}")
                print(f"      • Exp:   {experience_score:.1f} (×15%) = {experience_score * 0.15:.1f}")
                print(f"      • Location: +{location_bonus:.1f} bonus")
                print(f"      ═══════════════════════════════")
                print(f"      📊 TỔNG: {overall:.2f}/100")

            score_entry = MatchingScore(
                student_id=student.student_id,
                job_id=job.job_id,
                overall_score=round(overall, 2),
                skill_match_score=round(skill_score, 2),
                text_similarity_score=round(text_score, 2),
                education_score=round(education_score, 2),
                experience_score=round(experience_score, 2),
                location_bonus=round(location_bonus, 2)  # ✨ Thêm location bonus
            )
            new_scores.append(score_entry)
        
        db.session.add_all(new_scores)
        db.session.commit()
        print("✅ Đã lưu kết quả Matching vào Database.\n")