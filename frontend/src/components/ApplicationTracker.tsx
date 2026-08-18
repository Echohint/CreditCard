import React from 'react';
import { CheckCircle, Circle, Printer, ShieldCheck, FileText, Upload } from 'lucide-react';

interface ApplicationTrackerProps {
  status: string; // e.g., 'IN_PROGRESS', 'BUREAU_CHECKED', 'OFFER_ACCEPTED', 'CARD_SHIPPED', 'REJECTED'
}

export const ApplicationTracker: React.FC<ApplicationTrackerProps> = ({ status }) => {
  const steps = [
    { key: 'SUBMITTED', label: 'Submitted', icon: <FileText size={20} /> },
    { key: 'DOCS_UPLOADED', label: 'Documents Uploaded', icon: <Upload size={20} /> },
    { key: 'BUREAU_CHECKED', label: 'Bureau Checked', icon: <ShieldCheck size={20} /> },
    { key: 'OFFER_ACCEPTED', label: 'Offer Accepted', icon: <CheckCircle size={20} /> },
    { key: 'CARD_SHIPPED', label: 'Card Shipped', icon: <Printer size={20} /> }
  ];

  let currentStepIndex = 0;
  
  if (status === 'IN_PROGRESS') currentStepIndex = 0;
  if (status === 'DOCS_UPLOADED') currentStepIndex = 1;
  if (status === 'BUREAU_CHECKED') currentStepIndex = 2;
  if (status === 'OFFER_ACCEPTED') currentStepIndex = 3;
  if (status === 'CARD_SHIPPED') currentStepIndex = 4;
  if (status === 'REJECTED') currentStepIndex = 2; // Failed at bureau

  return (
    <div style={{ padding: '2rem', backgroundColor: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
      <h3 style={{ marginBottom: '2rem', color: 'var(--brand-dark)' }}>Application Tracking</h3>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative' }}>
        {/* Progress Line */}
        <div style={{ position: 'absolute', top: '15px', left: '5%', right: '5%', height: '2px', backgroundColor: '#cbd5e1', zIndex: 0 }}>
          <div style={{ 
            width: `${(currentStepIndex / (steps.length - 1)) * 100}%`, 
            height: '100%', 
            backgroundColor: status === 'REJECTED' ? 'var(--brand-red)' : 'var(--brand-green)', 
            transition: 'width 0.5s ease-out' 
          }}></div>
        </div>

        {/* Steps */}
        {steps.map((step, index) => {
          const isCompleted = index <= currentStepIndex;
          const isCurrent = index === currentStepIndex;
          const isRejected = status === 'REJECTED' && isCurrent;

          let iconColor = isCompleted ? 'white' : '#cbd5e1';
          let bgColor = isCompleted ? 'var(--brand-green)' : 'white';
          let borderColor = isCompleted ? 'var(--brand-green)' : '#cbd5e1';

          if (isRejected) {
            bgColor = 'var(--brand-red)';
            borderColor = 'var(--brand-red)';
          } else if (isCurrent && status !== 'CARD_SHIPPED') {
            bgColor = 'var(--brand-blue)';
            borderColor = 'var(--brand-blue)';
          }

          return (
            <div key={step.key} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', zIndex: 1, width: '100px' }}>
              <div style={{ 
                width: '32px', height: '32px', borderRadius: '50%', 
                backgroundColor: bgColor,
                border: `2px solid ${borderColor}`,
                color: iconColor,
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                {isCompleted ? <CheckCircle size={18} /> : <Circle size={18} />}
              </div>
              <span style={{ fontSize: '12px', textAlign: 'center', color: isCurrent ? 'var(--brand-dark)' : '#64748b', fontWeight: isCurrent ? 'bold' : 'normal' }}>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
