import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { ArrowLeft, CheckCircle, XCircle, ShieldCheck, FileText } from 'lucide-react';
import './ApplicationDetails.css';

export const ApplicationDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [loading, setLoading] = useState(true);
  const [actionStatus, setActionStatus] = useState<string | null>(null);

  // Mock application data
  const application = {
    id: id || '#APP-B7C06194',
    name: 'SUKHDEV',
    status: 'Open',
    date: 'Aug 17, 2026',
    age: 'Today',
    handler: 'Unassigned',
    email: 'sukhdev@example.com',
    phone: '+91 9876543210',
    pan: 'ABCDE1234F',
    income: '₹ 8,50,000',
    occupation: 'Salaried',
    company: 'Tech Corp India',
    address: '123 Tech Park, Sector 45, Gurugram, Haryana 122003',
  };

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, [id]);

  const handleAction = (action: string) => {
    setActionStatus(`Processing ${action}...`);
    setTimeout(() => {
      setActionStatus(null);
      alert(`${action} successful for application ${id}`);
    }, 1500);
  };

  return (
    <DashboardLayout>
      <div className="app-details-header">
        <div className="breadcrumb">
          <Link to="/dashboard" className="breadcrumb-link"><ArrowLeft size={16} /> Back to Dashboard</Link>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 className="page-title">Card Application Details</h1>
          <span className={`status-badge ${application.status.toLowerCase()}`}>{application.status}</span>
        </div>
      </div>

      {loading ? (
        <div className="loading-state">Loading application details...</div>
      ) : (
        <div className="app-details-container">
          
          {/* Top Section: Application Details */}
          <div className="details-card main-details">
            <h2>Application Details</h2>
            <div className="details-grid">
              <div className="detail-item">
                <label>Application ID</label>
                <p>{application.id}</p>
              </div>
              <div className="detail-item">
                <label>Applicant Name</label>
                <p>{application.name}</p>
              </div>
              <div className="detail-item">
                <label>Date Submitted</label>
                <p>{application.date}</p>
              </div>
              <div className="detail-item">
                <label>Email Address</label>
                <p>{application.email}</p>
              </div>
              <div className="detail-item">
                <label>Phone Number</label>
                <p>{application.phone}</p>
              </div>
              <div className="detail-item">
                <label>PAN Number</label>
                <p>{application.pan}</p>
              </div>
              <div className="detail-item">
                <label>Occupation</label>
                <p>{application.occupation} ({application.company})</p>
              </div>
              <div className="detail-item">
                <label>Annual Income</label>
                <p>{application.income}</p>
              </div>
              <div className="detail-item full-width">
                <label>Address</label>
                <p>{application.address}</p>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="bottom-layout">
            
            {/* Left: Doc Preview */}
            <div className="details-card doc-preview-section">
              <h2>Document Preview</h2>
              <div className="doc-placeholder">
                <FileText size={48} color="#cbd5e1" />
                <p>Identity Proof (Aadhaar.pdf)</p>
                <button className="btn-secondary btn-small">View Full Document</button>
              </div>
            </div>

            {/* Middle: Actions */}
            <div className="details-card actions-section">
              <h2>Decision</h2>
              <p className="action-desc">Review the application and documents carefully before making a decision.</p>
              
              <div className="decision-buttons">
                <button 
                  className="btn-decision accept" 
                  onClick={() => handleAction('Accept')}
                  disabled={!!actionStatus}
                >
                  <CheckCircle size={20} />
                  Accept
                </button>
                <button 
                  className="btn-decision reject" 
                  onClick={() => handleAction('Reject')}
                  disabled={!!actionStatus}
                >
                  <XCircle size={20} />
                  Reject
                </button>
              </div>
              {actionStatus && <p className="action-status">{actionStatus}</p>}
            </div>

            {/* Right: Bureau Check */}
            <div className="details-card bureau-section">
              <h2>Verification</h2>
              <div className="bureau-content">
                <ShieldCheck size={40} color="var(--brand-blue)" />
                <div>
                  <p className="bureau-score">Score: <strong>780</strong></p>
                  <p className="bureau-status text-success">Excellent</p>
                </div>
              </div>
              <button 
                className="btn-primary w-100 mt-4" 
                onClick={() => handleAction('Bureau Check')}
                disabled={!!actionStatus}
              >
                Run Bureau Check
              </button>
            </div>
          </div>
          
        </div>
      )}
    </DashboardLayout>
  );
};
