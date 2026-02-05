"""
Script để seed skills vào database theo từng chuyên ngành

Usage:
    python backend/scripts/seed_skills.py
"""

from app import create_app, db
from app.models.skill import Skill
import uuid

# Mapping chuyên ngành → danh sách kỹ năng
SKILLS_BY_MAJOR = {
    "Công nghệ thông tin": {
        "programming_languages": [
            "Python", "Java", "JavaScript", "TypeScript", "C++", "C#", "PHP", 
            "Go", "Rust", "Swift", "Kotlin", "Ruby", "Scala"
        ],
        "frontend": [
            "HTML/CSS", "React", "Angular", "Vue.js", "Next.js",  
            "Tailwind CSS", "Bootstrap", "SASS/SCSS", "Webpack"
        ],
        "backend": [
            "Node.js", "Django", "Flask", "Spring Boot", "Express.js",
            "FastAPI", "ASP.NET Core", "Ruby on Rails", "Laravel"
        ],
        "database": [
            "MySQL", "PostgreSQL", "MongoDB", "Redis", "SQL Server",
            "Oracle DB", "SQLite", "Cassandra", "DynamoDB"
        ],
        "devops": [
            "Docker", "Kubernetes", "CI/CD", "Jenkins", "Git", "GitHub",
            "GitLab", "AWS", "Azure", "Google Cloud", "Terraform"
        ],
        "mobile": [
            "React Native", "Flutter", "Android (Java/Kotlin)", 
            "iOS (Swift)", "Ionic", "Xamarin"
        ],
        "data_ai": [
            "Machine Learning", "Deep Learning", "TensorFlow", "PyTorch",
            "Data Analysis", "Pandas", "NumPy", "Scikit-learn", "NLP",
            "Computer Vision", "Big Data", "Spark", "Hadoop"
        ],
        "tools": [
            "VS Code", "IntelliJ IDEA", "Postman", "Jira", "Figma",
            "Adobe XD", "Slack", "Trello"
        ]
    },
    
    "Kinh tế": {
        "finance": [
            "Phân tích tài chính", "Kế toán", "Kiểm toán", "Thuế",
            "Ngân hàng", "Đầu tư", "Quản trị rủi ro", "Excel nâng cao"
        ],
        "business": [
            "Quản trị kinh doanh", "Marketing", "Bán hàng", "Thương mại điện tử",
            "Quản lý dự án", "Lập kế hoạch kinh doanh"
        ],
        "tools": [
            "SAP", "ERP", "CRM", "Power BI", "Tableau", "Excel", "QuickBooks"
        ]
    },
    
    "Marketing": {
        "digital_marketing": [
            "SEO", "SEM", "Google Ads", "Facebook Ads", "Content Marketing",
            "Email Marketing", "Social Media Marketing", "Affiliate Marketing"
        ],
        "analytics": [
            "Google Analytics", "Google Tag Manager", "Facebook Pixel",
            "Data Analysis", "A/B Testing", "Marketing Automation"
        ],
        "content": [
            "Copywriting", "Content Writing", "Video Editing", "Photoshop",
            "Canva", "Premiere Pro", "After Effects"
        ],
        "tools": [
            "HubSpot", "Mailchimp", "Hootsuite", "Buffer", "Semrush", "Ahrefs"
        ]
    },
    
    "Thiết kế đồ họa": {
        "design_tools": [
            "Adobe Photoshop", "Adobe Illustrator", "Adobe InDesign",
            "Figma", "Sketch", "Adobe XD", "Canva", "CorelDRAW"
        ],
        "3d_animation": [
            "Blender", "Maya", "3ds Max", "Cinema 4D", "After Effects",
            "Premiere Pro", "Final Cut Pro"
        ],
        "ui_ux": [
            "UI Design", "UX Design", "Wireframing", "Prototyping",
            "User Research", "Usability Testing", "Information Architecture"
        ]
    },
    
    "Kế toán": {
        "accounting": [
            "Kế toán tài chính", "Kế toán quản trị", "Kế toán thuế",
            "Kiểm toán", "Báo cáo tài chính", "Phân tích tài chính"
        ],
        "software": [
            "MISA", "Fast Accounting", "SAP", "Oracle Financials",
            "QuickBooks", "Xero", "Excel nâng cao"
        ],
        "standards": [
            "VAS (Chuẩn mực Việt Nam)", "IFRS", "GAAP", "Thuế TNCN",
            "Thuế TNDN", "Thuế GTGT"
        ]
    },
    
    # Kỹ năng chung cho tất cả chuyên ngành
    "Kỹ năng chung": {
        "soft_skills": [
            "Giao tiếp", "Làm việc nhóm", "Quản lý thời gian",
            "Giải quyết vấn đề", "Tư duy phản biện", "Lãnh đạo",
            "Trình bày", "Đàm phán", "Sáng tạo", "Linh hoạt"
        ],
        "languages": [
            "Tiếng Anh", "Tiếng Nhật", "Tiếng Hàn", "Tiếng Trung",
            "Tiếng Pháp", "Tiếng Đức"
        ],
        "office": [
            "Microsoft Office", "Microsoft Word", "Microsoft Excel",
            "Microsoft PowerPoint", "Google Workspace", "Google Docs"
        ]
    }
}

def seed_skills():
    """Seed skills vào database"""
    app = create_app()
    with app.app_context():
        print("🌱 Bắt đầu seed skills...")
        
        # Xóa skills cũ (tùy chọn - cẩn thận!)
        # Skill.query.delete()
        
        total_added = 0
        
        for major, categories in SKILLS_BY_MAJOR.items():
            print(f"\n📚 Chuyên ngành: {major}")
            
            for category, skills in categories.items():
                for skill_name in skills:
                    # Check xem skill đã tồn tại chưa
                    existing = Skill.query.filter_by(skill_name=skill_name).first()
                    
                    if not existing:
                        # Xác định category type
                        if category in ['soft_skills']:
                            cat_type = 'soft_skill'
                        elif category in ['languages']:
                            cat_type = 'language'
                        else:
                            cat_type = 'technical'
                        
                        # Tạo skill mới
                        skill = Skill(
                            skill_id=f"SKILL{uuid.uuid4().hex[:8].upper()}",
                            skill_name=skill_name,
                            category=cat_type,
                            major_category=major,
                            description=f"{skill_name} - {category}",
                            is_popular=category in ['programming_languages', 'frontend', 'backend', 'soft_skills']
                        )
                        
                        db.session.add(skill)
                        total_added += 1
                        print(f"  ✅ Thêm: {skill_name}")
                    else:
                        # Cập nhật major_category nếu chưa có
                        if not existing.major_category:
                            existing.major_category = major
                            print(f"  🔄 Cập nhật: {skill_name}")
        
        db.session.commit()
        print(f"\n✅ Seed hoàn tất! Đã thêm {total_added} kỹ năng mới.")
        
        # Thống kê
        total_skills = Skill.query.count()
        print(f"📊 Tổng số kỹ năng trong database: {total_skills}")
        
        # Thống kê theo chuyên ngành
        print("\n📈 Thống kê theo chuyên ngành:")
        for major in SKILLS_BY_MAJOR.keys():
            count = Skill.query.filter_by(major_category=major).count()
            print(f"  - {major}: {count} kỹ năng")

if __name__ == '__main__':
    seed_skills()
