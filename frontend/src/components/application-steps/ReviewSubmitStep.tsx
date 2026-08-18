import React from 'react';

interface ReviewSubmitStepProps {
  formData: any;
}

export const ReviewSubmitStep: React.FC<ReviewSubmitStepProps> = ({ formData }) => {
  return (
    <div>
      <h2 className="form-section-title">Review & Submit</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', backgroundColor: '#f8fafc', padding: '1.5rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
        <div>
          <p style={{ margin: '0 0 0.5rem 0', fontSize: '12px', color: '#64748b' }}>Full Name</p>
          <p style={{ margin: '0 0 1rem 0', fontWeight: 'bold', color: 'var(--brand-dark)' }}>{formData.fullName}</p>
        </div>
        <div>
          <p style={{ margin: '0 0 0.5rem 0', fontSize: '12px', color: '#64748b' }}>PAN Number</p>
          <p style={{ margin: '0 0 1rem 0', fontWeight: 'bold', color: 'var(--brand-dark)' }}>{formData.panNumber}</p>
        </div>
        <div>
          <p style={{ margin: '0 0 0.5rem 0', fontSize: '12px', color: '#64748b' }}>Mobile Number</p>
          <p style={{ margin: '0 0 1rem 0', fontWeight: 'bold', color: 'var(--brand-dark)' }}>{formData.mobileNumber}</p>
        </div>
        <div>
          <p style={{ margin: '0 0 0.5rem 0', fontSize: '12px', color: '#64748b' }}>Email</p>
          <p style={{ margin: '0 0 1rem 0', fontWeight: 'bold', color: 'var(--brand-dark)' }}>{formData.emailAddress}</p>
        </div>
        <div>
          <p style={{ margin: '0 0 0.5rem 0', fontSize: '12px', color: '#64748b' }}>Occupation</p>
          <p style={{ margin: '0 0 1rem 0', fontWeight: 'bold', color: 'var(--brand-dark)' }}>{formData.occupation || 'N/A'}</p>
        </div>
      </div>
      <p style={{ fontSize: '14px', color: '#64748b', marginTop: '1rem', fontStyle: 'italic' }}>
        By submitting this application, you confirm that all provided information is accurate and you authorize NGOS to initiate credit checks.
      </p>
    </div>
  );
};
