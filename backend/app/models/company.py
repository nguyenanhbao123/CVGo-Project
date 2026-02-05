from app import db
from datetime import datetime

class Company(db.Model):
    __tablename__ = 'companies'
    
    company_id = db.Column(db.String(50), primary_key=True)
    user_id = db.Column(db.String(50), db.ForeignKey('users.user_id', ondelete='CASCADE'), unique=True, nullable=False)
    company_name = db.Column(db.String(150), nullable=False)
    industry = db.Column(db.String(100))
    company_size = db.Column(db.Enum('1-50', '51-200', '201-500', '501-1000', '1000+'))
    tax_code = db.Column(db.String(20), unique=True)
    website = db.Column(db.String(255))
    description = db.Column(db.Text)
    logo_url = db.Column(db.String(255))
    province = db.Column(db.String(100))
    district = db.Column(db.String(100))
    address_detail = db.Column(db.Text)
    phone = db.Column(db.String(15))
    is_verified = db.Column(db.Boolean, default=False)
    
    # New Verification Columns
    tax_image_url = db.Column(db.String(255))
    contract_image_url = db.Column(db.String(255))
    verification_status = db.Column(db.Enum('none', 'pending', 'approved', 'rejected'), default='none')
    rejection_reason = db.Column(db.Text)
    
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Relationships
    jobs = db.relationship('Job', backref='company', cascade='all, delete-orphan')
    
    def to_dict(self):
        return {
            'company_id': self.company_id,
            'user_id': self.user_id,
            'company_name': self.company_name,
            'industry': self.industry,
            'company_size': self.company_size,
            'tax_code': self.tax_code,
            'website': self.website,
            'description': self.description,
            'logo_url': self.logo_url,
            'province': self.province,
            'district': self.district,
            'address_detail': self.address_detail,
            'phone': self.phone,
            'is_verified': self.is_verified,
            'tax_image_url': self.tax_image_url,
            'contract_image_url': self.contract_image_url,
            'verification_status': self.verification_status,
            'rejection_reason': self.rejection_reason,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }