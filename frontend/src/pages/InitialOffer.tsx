import React, { useState } from 'react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { Search, CheckCircle, ArrowRight, ShieldCheck, Mail, Printer, CreditCard } from 'lucide-react';
import axios from 'axios';
import './Dashboard.css';

export const InitialOffer: React.FC = () => {
  const [appId, setAppId] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [report, setReport] = useState<any>(null);
  const [offerAccepted, setOfferAccepted] = useState(false);
  const [accepting, setAccepting] = useState(false);

  const handleSearch = async () => {
    if (!appId) return;
    setLoading(true);
    setError('');
    setReport(null);
    setOfferAccepted(false);
    
    try {
      const token = localStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const res = await axios.get(`http://localhost:8080/api/bureau/${appId}`, config);
      setReport(res.data);
    } catch (err: any) {
      if (err.response?.status === 404) {
        setError('No bureau report found. Please complete document upload and bureau check first.');
      } else {
        setError('Failed to fetch initial offer data.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAcceptOffer = async () => {
    setAccepting(true);
    try {
      const token = localStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };
      
      // 1. Issue the card (CC Mgmt / Transaction Processing Setup)
      // Assuming user ID 1 for now, or you'd get it from the app details
      await axios.post(`http://localhost:8080/api/cards/issue?userId=1`, {}, config);
      
      // 2. Send the Mail (Mail Manager)
      await axios.post(`http://localhost:8080/api/mail/simulate?recipient=customer_${appId}@ngosbank.com&subject=Credit Card Offer Accepted - Welcome!`, {}, config);
      
      // Print shop is a visual queue, so we assume it gets picked up automatically
      setOfferAccepted(true);
    } catch (err) {
      setError('Failed to accept offer and provision card.');
    } finally {
      setAccepting(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="dashboard-header">
        <h1 className="dashboard-title">Initial Offer & Confirmation</h1>
        <p className="dashboard-subtitle">Review credit decisions and generate initial credit limits</p>
      </div>

      <div style={{ padding: '2rem', backgroundColor: 'white', borderRadius: '12px', boxShadow: 'var(--shadow-sm)', marginTop: '2rem' }}>
        
        {/* Search */}
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', maxWidth: '600px' }}>
          <input 
            type="number" 
            placeholder="Enter Application ID to check offer" 
            value={appId}
            onChange={(e) => setAppId(e.target.value)}
            style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid #ddd', flex: 1 }}
          />
          <button 
            onClick={handleSearch}
            disabled={loading}
            style={{ backgroundColor: 'var(--brand-blue)', color: 'white', padding: '0 1.5rem', borderRadius: '8px', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <Search size={18} /> {loading ? 'Checking...' : 'Check Offer'}
          </button>
        </div>

        {error && <div style={{ color: 'var(--brand-red)', marginBottom: '1.5rem', padding: '1rem', backgroundColor: '#fee2e2', borderRadius: '8px' }}>{error}</div>}

        {/* Offer Details */}
        {report && !offerAccepted && (
          <div className="initial-offer-grid">
            {/* Bureau Result */}
            <div style={{ padding: '2rem', border: '1px solid #e2e8f0', borderRadius: '12px', backgroundColor: '#f8fafc' }}>
              <h3 style={{ marginBottom: '1.5rem', color: 'var(--brand-dark)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <ShieldCheck size={20} color="var(--brand-blue)" /> Bureau Assessment
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#64748b' }}>Application ID:</span>
                  <span style={{ fontWeight: 'bold' }}>{report.applicationId}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: '#64748b' }}>Credit Score:</span>
                  <span style={{ 
                    fontSize: '24px', 
                    fontWeight: 'bold', 
                    color: report.score >= 750 ? 'var(--brand-green)' : (report.score >= 600 ? '#f59e0b' : 'var(--brand-red)') 
                  }}>
                    {report.score}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#64748b' }}>Risk Level:</span>
                  <span style={{ fontWeight: 'bold' }}>{report.riskLevel}</span>
                </div>
              </div>
            </div>

            {/* Offer Decision */}
            <div style={{ padding: '2rem', border: '1px solid #e2e8f0', borderRadius: '12px', backgroundColor: report.score >= 750 ? '#f0fdf4' : '#fef2f2' }}>
              {report.score >= 750 ? (
                <>
                  <h3 style={{ marginBottom: '1.5rem', color: 'var(--brand-green)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <CheckCircle size={20} /> Pre-Approved Offer
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#166534' }}>Assigned Credit Limit:</span>
                      <span style={{ fontWeight: 'bold', fontSize: '18px', color: '#166534' }}>₹2,50,000</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#166534' }}>Interest Rate (p.a.):</span>
                      <span style={{ fontWeight: 'bold', color: '#166534' }}>14.49%</span>
                    </div>
                  </div>
                  <button 
                    onClick={handleAcceptOffer}
                    disabled={accepting}
                    style={{ width: '100%', padding: '1rem', backgroundColor: 'var(--brand-green)', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold', fontSize: '16px', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}
                  >
                    {accepting ? 'Processing...' : 'Accept Offer & Provision'} <ArrowRight size={20} />
                  </button>
                </>
              ) : (
                <>
                  <h3 style={{ marginBottom: '1.5rem', color: 'var(--brand-red)' }}>Application Declined</h3>
                  <p style={{ color: '#991b1b', lineHeight: '1.5' }}>
                    The applicant's credit score ({report.score}) does not meet the minimum requirement of 750 for this premium credit card product. 
                  </p>
                  <p style={{ color: '#991b1b', fontWeight: 'bold', marginTop: '1rem' }}>
                    Reason Code: Improve Credit History and reapply in 6 months.
                  </p>
                </>
              )}
            </div>
          </div>
        )}

        {/* Success / Workflow trigger display */}
        {offerAccepted && (
          <div style={{ padding: '3rem', textAlign: 'center', backgroundColor: '#f8fafc', borderRadius: '12px', border: '1px dashed #cbd5e1' }}>
            <CheckCircle size={64} color="var(--brand-green)" style={{ margin: '0 auto 1rem auto' }} />
            <h2 style={{ color: 'var(--brand-dark)', marginBottom: '0.5rem' }}>Offer Accepted Successfully!</h2>
            <p style={{ color: '#64748b', marginBottom: '2rem' }}>Credit limit of ₹2,50,000 has been confirmed. Automated provisioning initiated.</p>
            
            <div className="workflow-steps">
              <div className="workflow-step green">
                <CreditCard size={32} />
                <span>Card Provisioned</span>
              </div>
              <div className="workflow-line"></div>
              <div className="workflow-step green">
                <Mail size={32} />
                <span>Customer Emailed</span>
              </div>
              <div className="workflow-line"></div>
              <div className="workflow-step blue">
                <Printer size={32} />
                <span>Sent to Print Shop</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};
