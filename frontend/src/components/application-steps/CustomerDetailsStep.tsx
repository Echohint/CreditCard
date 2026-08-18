import React from 'react';

interface CustomerDetailsStepProps {
  formData: any;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
}

export const CustomerDetailsStep: React.FC<CustomerDetailsStepProps> = ({ formData, onChange }) => {
  return (
    <div>
      <h2 className="form-section-title">Customer Details</h2>
      <div className="form-grid">
        <div className="form-field">
          <label>Full Name <span className="required-asterisk">*</span></label>
          <input type="text" name="fullName" value={formData.fullName} onChange={onChange} className="form-input" placeholder="As per official documents" required />
        </div>
        <div className="form-field">
          <label>Date of Birth <span className="required-asterisk">*</span></label>
          <input type="date" name="dateOfBirth" value={formData.dateOfBirth} onChange={onChange} className="form-input" required />
        </div>
        <div className="form-field">
          <label>Mobile Number <span className="required-asterisk">*</span></label>
          <div className="phone-input-group">
            <span className="phone-prefix">+91</span>
            <input type="tel" name="mobileNumber" value={formData.mobileNumber} onChange={onChange} className="phone-input" placeholder="10-digit number" required pattern="[0-9]{10}" />
          </div>
        </div>
        <div className="form-field">
          <label>Email Address <span className="required-asterisk">*</span></label>
          <input type="email" name="emailAddress" value={formData.emailAddress} onChange={onChange} className="form-input" placeholder="example@domain.com" required />
        </div>
        <div className="form-field">
          <label>PAN Number <span className="required-asterisk">*</span></label>
          <input type="text" name="panNumber" value={formData.panNumber} onChange={onChange} className="form-input" placeholder="ABCDE1234F" required style={{textTransform: 'uppercase'}} />
        </div>
        <div className="form-field">
          <label>Aadhaar Number <span className="required-asterisk">*</span></label>
          <input type="text" name="aadhaarNumber" value={formData.aadhaarNumber} onChange={onChange} className="form-input" placeholder="XXXX XXXX XXXX" required />
        </div>
        <div className="form-field">
          <label>Mother's Full Name <span className="required-asterisk">*</span></label>
          <input type="text" name="mothersFullName" value={formData.mothersFullName} onChange={onChange} className="form-input" placeholder="Mother's maiden name" required />
        </div>
        <div className="form-field">
          <label>Marital Status</label>
          <select name="maritalStatus" value={formData.maritalStatus} onChange={onChange} className="form-select">
            <option value="">Select status</option>
            <option value="Single">Single</option>
            <option value="Married">Married</option>
            <option value="Divorced">Divorced</option>
            <option value="Widowed">Widowed</option>
          </select>
        </div>
        <div className="form-field">
          <label>Nationality</label>
          <select name="nationality" value={formData.nationality} onChange={onChange} className="form-select">
            <option value="Indian (Resident)">Indian (Resident)</option>
            <option value="Non-Resident Indian (NRI)">Non-Resident Indian (NRI)</option>
            <option value="Foreign National">Foreign National</option>
          </select>
        </div>
      </div>
    </div>
  );
};
