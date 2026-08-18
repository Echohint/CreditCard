import React from 'react';

interface OfferStepProps {
  formData: any;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
}

export const OfferStep: React.FC<OfferStepProps> = () => {
  return (
    <div>
      <h2 className="form-section-title">Offers</h2>
      <div className="form-grid">
        <div className="form-field" style={{ gridColumn: 'span 2' }}>
          <p>This section is handled by Vipul. Please select your preferred card offer below once implemented.</p>
          {/* VIPUL: Add your offer logic and UI here */}
        </div>
      </div>
    </div>
  );
};
