ALTER TABLE companies ADD COLUMN tax_image_url VARCHAR(255);
ALTER TABLE companies ADD COLUMN contract_image_url VARCHAR(255);
ALTER TABLE companies ADD COLUMN verification_status ENUM('none', 'pending', 'approved', 'rejected') DEFAULT 'none';
ALTER TABLE companies ADD COLUMN rejection_reason TEXT;
