-- Add education_level to jobs table
ALTER TABLE jobs ADD COLUMN education_level VARCHAR(100) DEFAULT NULL;

-- Create table for job images
CREATE TABLE job_images (
    image_id INT AUTO_INCREMENT PRIMARY KEY,
    job_id VARCHAR(50) NOT NULL,
    image_url VARCHAR(255) NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (job_id) REFERENCES jobs(job_id) ON DELETE CASCADE
);
