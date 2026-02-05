-- ===================================================================
-- INSERT SKILLS theo chuyên ngành (Version 2 - Fixed Duplicates)
-- Date: 2026-01-28
-- Total: 85+ skills
-- ===================================================================

USE cvgo;

-- ===================================================================
-- BƯỚC 1: UPDATE các skills đã tồn tại từ file SQL gốc (SK001-SK008)
-- ===================================================================

UPDATE skills SET major_category = 'Công nghệ thông tin', is_popular = 1 WHERE skill_id = 'SK001';
UPDATE skills SET major_category = 'Công nghệ thông tin', is_popular = 1 WHERE skill_id = 'SK002';
UPDATE skills SET major_category = 'Công nghệ thông tin', is_popular = 1 WHERE skill_id = 'SK003';
UPDATE skills SET major_category = 'Công nghệ thông tin', is_popular = 1 WHERE skill_id = 'SK004';
UPDATE skills SET major_category = 'Công nghệ thông tin', is_popular = 1 WHERE skill_id = 'SK005';
UPDATE skills SET major_category = 'Kỹ năng chung', is_popular = 1 WHERE skill_id = 'SK006';
UPDATE skills SET major_category = 'Kỹ năng chung', is_popular = 1 WHERE skill_id = 'SK007';
UPDATE skills SET major_category = 'Kỹ năng chung', is_popular = 1 WHERE skill_id = 'SK008';

-- ===================================================================
-- BƯỚC 2: INSERT IGNORE các skills mới
-- ===================================================================

-- 1. CÔNG NGHỆ THÔNG TIN (25 skills mới)
INSERT IGNORE INTO skills (skill_id, skill_name, category, major_category, is_popular) VALUES
('SKILL001', 'Java', 'technical', 'Công nghệ thông tin', 1),
('SKILL002', 'TypeScript', 'technical', 'Công nghệ thông tin', 1),
('SKILL003', 'C++', 'technical', 'Công nghệ thông tin', 0),
('SKILL004', 'C#', 'technical', 'Công nghệ thông tin', 0),
('SKILL005', 'PHP', 'technical', 'Công nghệ thông tin', 0),
('SKILL006', 'Go', 'technical', 'Công nghệ thông tin', 0),
('SKILL007', 'Vue.js', 'technical', 'Công nghệ thông tin', 1),
('SKILL008', 'HTML/CSS', 'technical', 'Công nghệ thông tin', 1),
('SKILL009', 'Tailwind CSS', 'technical', 'Công nghệ thông tin', 0),
('SKILL010', 'Bootstrap', 'technical', 'Công nghệ thông tin', 0),
('SKILL011', 'Node.js', 'technical', 'Công nghệ thông tin', 1),
('SKILL012', 'Django', 'technical', 'Công nghệ thông tin', 1),
('SKILL013', 'Flask', 'technical', 'Công nghệ thông tin', 0),
('SKILL014', 'Spring Boot', 'technical', 'Công nghệ thông tin', 0),
('SKILL015', 'PostgreSQL', 'technical', 'Công nghệ thông tin', 0),
('SKILL016', 'MongoDB', 'technical', 'Công nghệ thông tin', 1),
('SKILL017', 'Redis', 'technical', 'Công nghệ thông tin', 0),
('SKILL018', 'Docker', 'technical', 'Công nghệ thông tin', 1),
('SKILL019', 'Kubernetes', 'technical', 'Công nghệ thông tin', 0),
('SKILL020', 'AWS', 'technical', 'Công nghệ thông tin', 1),
('SKILL021', 'Azure', 'technical', 'Công nghệ thông tin', 0),
('SKILL022', 'Git', 'technical', 'Công nghệ thông tin', 1),
('SKILL023', 'CI/CD', 'technical', 'Công nghệ thông tin', 0),
('SKILL024', 'Machine Learning', 'technical', 'Công nghệ thông tin', 1),
('SKILL025', 'TensorFlow', 'technical', 'Công nghệ thông tin', 0);

-- 2. KINH TẾ (12 skills)
INSERT IGNORE INTO skills (skill_id, skill_name, category, major_category, is_popular) VALUES
('SKILL030', 'Phân tích tài chính', 'technical', 'Kinh tế', 1),
('SKILL031', 'Kế toán', 'technical', 'Kinh tế', 1),
('SKILL032', 'Quản trị kinh doanh', 'technical', 'Kinh tế', 1),
('SKILL033', 'Excel nâng cao', 'technical', 'Kinh tế', 1),
('SKILL034', 'Power BI', 'technical', 'Kinh tế', 0),
('SKILL035', 'Tableau', 'technical', 'Kinh tế', 0),
('SKILL036', 'SAP', 'technical', 'Kinh tế', 0),
('SKILL037', 'ERP', 'technical', 'Kinh tế', 0),
('SKILL038', 'Ngân hàng', 'technical', 'Kinh tế', 0),
('SKILL039', 'Đầu tư', 'technical', 'Kinh tế', 0),
('SKILL040', 'Kiểm toán', 'technical', 'Kinh tế', 0),
('SKILL041', 'Thuế', 'technical', 'Kinh tế', 0);

-- 3. MARKETING (15 skills)
INSERT IGNORE INTO skills (skill_id, skill_name, category, major_category, is_popular) VALUES
('SKILL042', 'SEO', 'technical', 'Marketing', 1),
('SKILL043', 'SEM', 'technical', 'Marketing', 1),
('SKILL044', 'Google Ads', 'technical', 'Marketing', 1),
('SKILL045', 'Facebook Ads', 'technical', 'Marketing', 1),
('SKILL046', 'Content Marketing', 'technical', 'Marketing', 1),
('SKILL047', 'Email Marketing', 'technical', 'Marketing', 0),
('SKILL048', 'Social Media Marketing', 'technical', 'Marketing', 1),
('SKILL049', 'Google Analytics', 'technical', 'Marketing', 1),
('SKILL050', 'Copywriting', 'technical', 'Marketing', 1),
('SKILL051', 'Content Writing', 'technical', 'Marketing', 0),
('SKILL052', 'Photoshop', 'technical', 'Marketing', 1),
('SKILL053', 'Canva', 'technical', 'Marketing', 1),
('SKILL054', 'Video Editing', 'technical', 'Marketing', 0),
('SKILL055', 'HubSpot', 'technical', 'Marketing', 0),
('SKILL056', 'Mailchimp', 'technical', 'Marketing', 0);

-- 4. THIẾT KẾ ĐỒ HỌA (12 skills)
INSERT IGNORE INTO skills (skill_id, skill_name, category, major_category, is_popular) VALUES
('SKILL057', 'Adobe Photoshop', 'technical', 'Thiết kế đồ họa', 1),
('SKILL058', 'Adobe Illustrator', 'technical', 'Thiết kế đồ họa', 1),
('SKILL059', 'Adobe InDesign', 'technical', 'Thiết kế đồ họa', 0),
('SKILL060', 'Figma', 'technical', 'Thiết kế đồ họa', 1),
('SKILL061', 'Sketch', 'technical', 'Thiết kế đồ họa', 0),
('SKILL062', 'Adobe XD', 'technical', 'Thiết kế đồ họa', 0),
('SKILL063', 'UI Design', 'technical', 'Thiết kế đồ họa', 1),
('SKILL064', 'UX Design', 'technical', 'Thiết kế đồ họa', 1),
('SKILL065', 'Blender', 'technical', 'Thiết kế đồ họa', 0),
('SKILL066', 'After Effects', 'technical', 'Thiết kế đồ họa', 0),
('SKILL067', 'Premiere Pro', 'technical', 'Thiết kế đồ họa', 0),
('SKILL068', 'CorelDRAW', 'technical', 'Thiết kế đồ họa', 0);

-- 5. KẾ TOÁN (10 skills)
INSERT IGNORE INTO skills (skill_id, skill_name, category, major_category, is_popular) VALUES
('SKILL069', 'Kế toán tài chính', 'technical', 'Kế toán', 1),
('SKILL070', 'Kế toán quản trị', 'technical', 'Kế toán', 1),
('SKILL071', 'Kế toán thuế', 'technical', 'Kế toán', 1),
('SKILL072', 'Kiểm toán tài chính', 'technical', 'Kế toán', 0),
('SKILL073', 'MISA', 'technical', 'Kế toán', 1),
('SKILL074', 'Fast Accounting', 'technical', 'Kế toán', 0),
('SKILL075', 'QuickBooks', 'technical', 'Kế toán', 0),
('SKILL076', 'VAS', 'technical', 'Kế toán', 0),
('SKILL077', 'IFRS', 'technical', 'Kế toán', 0),
('SKILL078', 'Excel kế toán', 'technical', 'Kế toán', 1);

-- 6. KỸ NĂNG CHUNG (11 skills mới)
INSERT IGNORE INTO skills (skill_id, skill_name, category, major_category, is_popular) VALUES
('SKILL079', 'Giao tiếp', 'soft_skill', 'Kỹ năng chung', 1),
('SKILL080', 'Làm việc nhóm', 'soft_skill', 'Kỹ năng chung', 1),
('SKILL081', 'Quản lý thời gian', 'soft_skill', 'Kỹ năng chung', 1),
('SKILL082', 'Giải quyết vấn đề', 'soft_skill', 'Kỹ năng chung', 1),
('SKILL083', 'Tư duy phản biện', 'soft_skill', 'Kỹ năng chung', 0),
('SKILL084', 'Lãnh đạo', 'soft_skill', 'Kỹ năng chung', 0),
('SKILL085', 'Tiếng Anh giao tiếp', 'language', 'Kỹ năng chung', 1),
('SKILL086', 'Tiếng Nhật', 'language', 'Kỹ năng chung', 0),
('SKILL087', 'Tiếng Hàn', 'language', 'Kỹ năng chung', 0),
('SKILL088', 'Tiếng Trung', 'language', 'Kỹ năng chung', 0),
('SKILL089', 'Microsoft Office', 'technical', 'Kỹ năng chung', 1);

-- ===================================================================
-- VERIFY
-- ===================================================================

SELECT '✅ DONE! Updated và Inserted skills' AS status;

-- Đếm skills theo major
SELECT 
    major_category, 
    COUNT(*) as total_skills,
    SUM(is_popular) as popular_skills
FROM skills 
WHERE major_category IS NOT NULL
GROUP BY major_category
ORDER BY total_skills DESC;

-- Show total
SELECT COUNT(*) as total_all_skills FROM skills;
