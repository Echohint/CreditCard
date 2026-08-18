import React, { useState } from 'react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { Search, ShieldAlert, ShieldCheck, Activity } from 'lucide-react';
import axios from 'axios';
import './Dashboard.css';

export const BureauSystem: React.FC = () => {
  const [appId, setAppId] = useState('');
  const [report, setReport] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFetchReport = async (generate: boolean = false) => {
    if (!appId) return;
    setLoading(true);
    setError('');
    setReport(null);
    try {
      const token = localStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };
      let res;
      if (generate) {
        res = await axios.post(`http://localhost:8080/api/bureau/generate/${appId}`, {}, config);
      } else {
        res = await axios.get(`http://localhost:8080/api/bureau/report/${appId}`, config);
      }
      setReport(res.data);
    } catch (err: any) {
      if (err.response && err.response.status === 404) {
        setError('No report found for this application. Try generating one.');
      } else {
        setError('An error occurred while fetching the report.');
      }
    } finally {
      setLoading(false);
    }
  };

  const getRiskColor = (level: string) => {
    if (level === 'LOW') return 'var(--brand-green)';
    if (level === 'MEDIUM') return '#f59e0b';
    return 'var(--brand-red)';
  };

  return (
    <DashboardLayout>
      <div className="dashboard-header">
        <h1 className="dashboard-title">Bureau System</h1>
        <p className="dashboard-subtitle">Perform credit checks and view bureau reports</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem', marginTop: '2rem' }}>
        
        {/* Left Column: Search & Action */}
        <div style={{ padding: '2rem', backgroundColor: 'white', borderRadius: '12px', boxShadow: 'var(--shadow-sm)', height: 'fit-content' }}>
          <h3 style={{ marginBottom: '1rem', color: 'var(--brand-blue)' }}>Credit Inquiry</h3>
          <p style={{ color: 'var(--brand-darkGray)', marginBottom: '1.5rem', fontSize: '14px' }}>
            Enter an Application ID to view their credit report or generate a new mock report via external bureau APIs.
          </p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <input 
              type="number" 
              placeholder="Application ID" 
              value={appId}
              onChange={(e) => setAppId(e.target.value)}
              style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid #ddd' }}
            />
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button 
                onClick={() => handleFetchReport(false)}
                disabled={!appId || loading}
                style={{ flex: 1, backgroundColor: 'var(--brand-blue)', color: 'white', padding: '0.75rem', borderRadius: '8px', border: 'none', cursor: !appId ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
              >
                <Search size={16} /> View Report
              </button>
              <button 
                onClick={() => handleFetchReport(true)}
                disabled={!appId || loading}
                style={{ flex: 1, backgroundColor: 'var(--brand-dark)', color: 'white', padding: '0.75rem', borderRadius: '8px', border: 'none', cursor: !appId ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
              >
                <Activity size={16} /> Generate Mock
              </button>
            </div>
          </div>
          {error && <p style={{ color: 'var(--brand-red)', marginTop: '1rem', fontSize: '14px', padding: '1rem', backgroundColor: '#fee', borderRadius: '8px' }}>{error}</p>}
        </div>

        {/* Right Column: Results */}
        <div style={{ padding: '2rem', backgroundColor: 'white', borderRadius: '12px', boxShadow: 'var(--shadow-sm)' }}>
          <h3 style={{ marginBottom: '1.5rem', color: 'var(--brand-blue)', borderBottom: '1px solid #eee', paddingBottom: '1rem' }}>
            Bureau Report Details
          </h3>
          
          {loading ? (
            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--brand-blue)' }}>
              <Activity size={48} className="spin-animation" style={{ marginBottom: '1rem' }} />
              <p>Communicating with Bureau...</p>
            </div>
          ) : report ? (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
                <div>
                  <h2 style={{ fontSize: '2rem', margin: 0, color: 'var(--brand-dark)' }}>Score: {report.score}</h2>
                  <p style={{ color: 'var(--brand-darkGray)', margin: '0.5rem 0' }}>
                    Generated on {new Date(report.generatedAt).toLocaleString()}
                  </p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', borderRadius: '50px', backgroundColor: `${getRiskColor(report.riskLevel)}20`, color: getRiskColor(report.riskLevel), fontWeight: 'bold' }}>
                  {report.riskLevel === 'LOW' ? <ShieldCheck size={20} /> : <ShieldAlert size={20} />}
                  {report.riskLevel} RISK
                </div>
              </div>

              {/* Score Meter */}
              <div style={{ marginBottom: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '12px', color: '#888' }}>
                  <span>300 (Poor)</span>
                  <span>580 (Fair)</span>
                  <span>670 (Good)</span>
                  <span>740 (V. Good)</span>
                  <span>800+ (Exceptional)</span>
                </div>
                <div style={{ width: '100%', height: '12px', borderRadius: '6px', background: 'linear-gradient(90deg, #ef4444 0%, #f59e0b 50%, #10b981 100%)', position: 'relative' }}>
                  <div style={{ 
                    position: 'absolute', 
                    top: '-6px', 
                    left: `${Math.max(0, Math.min(100, ((report.score - 300) / 550) * 100))}%`, 
                    width: '4px', 
                    height: '24px', 
                    backgroundColor: '#1e293b', 
                    borderRadius: '2px',
                    boxShadow: '0 0 4px rgba(0,0,0,0.3)',
                    transform: 'translateX(-50%)'
                  }}></div>
                </div>
              </div>

              <div style={{ padding: '1.5rem', backgroundColor: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                <h4 style={{ margin: '0 0 1rem 0', color: '#334155' }}>Summary</h4>
                <p style={{ color: '#475569', lineHeight: 1.6, margin: 0 }}>
                  {report.reportData}
                </p>
              </div>
            </div>
          ) : (
             <div style={{ textAlign: 'center', padding: '3rem', color: '#888' }}>
              <ShieldCheck size={48} style={{ opacity: 0.2, marginBottom: '1rem' }} />
              <p>No report data to display.</p>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};
