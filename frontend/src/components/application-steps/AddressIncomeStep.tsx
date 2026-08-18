import React from 'react';

interface AddressIncomeStepProps {
  formData: any;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
}

export const AddressIncomeStep: React.FC<AddressIncomeStepProps> = ({ formData, onChange }) => {
  return (
    <div>
      <h2 className="form-section-title">Address Details</h2>
      <div className="form-grid">
        <div className="form-field" style={{ gridColumn: 'span 2' }}>
          <label>Address Line 1 <span className="required-asterisk">*</span></label>
          <input type="text" name="addressLine1" value={formData.addressLine1} onChange={onChange} className="form-input" placeholder="Flat, House no., Building, Company, Apartment" />
        </div>
        <div className="form-field">
          <label>City <span className="required-asterisk">*</span></label>
          <input type="text" name="city" value={formData.city} onChange={onChange} className="form-input" placeholder="City" />
        </div>
        <div className="form-field">
          <label>State <span className="required-asterisk">*</span></label>
          <input type="text" name="state" value={formData.state} onChange={onChange} className="form-input" placeholder="State" />
        </div>
        <div className="form-field">
          <label>Pincode <span className="required-asterisk">*</span></label>
          <input type="text" name="pincode" value={formData.pincode} onChange={onChange} className="form-input" placeholder="6-digit Pincode" pattern="[0-9]{6}" />
        </div>
      </div>

      <h2 className="form-section-title" style={{ marginTop: '2rem' }}>Employment & Income</h2>
      <div className="form-grid">
        <div className="form-field">
          <label>Occupation Type <span className="required-asterisk">*</span></label>
          <select name="occupation" value={formData.occupation} onChange={onChange} className="form-select">
            <option value="">Select occupation</option>
            <option value="Salaried">Salaried</option>
            <option value="Self-Employed">Self-Employed</option>
            <option value="Business Owner">Business Owner</option>
            <option value="Retired">Retired</option>
          </select>
        </div>
        <div className="form-field">
          <label>Company Name <span className="required-asterisk">*</span></label>
          <input type="text" name="companyName" value={formData.companyName} onChange={onChange} className="form-input" placeholder="Employer name" />
        </div>
        <div className="form-field">
          <label>Annual Income (₹) <span className="required-asterisk">*</span></label>
          <input type="number" name="annualIncome" value={formData.annualIncome} onChange={onChange} className="form-input" placeholder="e.g. 500000" />
        </div>
      </div>
    </div>
  );
};
