-- ===================================================================
-- MIGRATION: Thêm columns major_category và is_popular vào bảng skills
-- Date: 2026-01-28
-- ===================================================================

USE cvgo;

-- 1. Thêm column major_category
ALTER TABLE skills 
ADD COLUMN major_category VARCHAR(100) NULL COMMENT 'Chuyên ngành liên quan (CNTT, Kinh tế, Marketing, etc.)';

-- 2. Thêm column is_popular  
ALTER TABLE skills 
ADD COLUMN is_popular TINYINT(1) DEFAULT 0 COMMENT 'Đánh dấu kỹ năng phổ biến';

-- 3. Verify schema
DESCRIBE skills;

-- 4. Update existing skills with major_category
UPDATE skills SET major_category = 'Công nghệ thông tin', is_popular = 1 
WHERE skill_id IN ('SK001', 'SK002', 'SK003', 'SK004', 'SK005');

UPDATE skills SET major_category = 'Kỹ năng chung', is_popular = 1
WHERE skill_id IN ('SK006', 'SK007', 'SK008');

-- 5. Verify updates
SELECT skill_id, skill_name, category, major_category, is_popular FROM skills;

-- Done!
SELECT '✅ Migration completed successfully!' AS status;
