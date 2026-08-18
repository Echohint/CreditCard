import React, { useEffect, useState } from 'react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { Mail, Send, CheckCircle, Clock } from 'lucide-react';
import axios from 'axios';
import './Dashboard.css';

export const MailManager: React.FC = () => {
  const [logs, setLogs] = useState<any[]>([]);
  const [recipient, setRecipient] = useState('');
  const [subject, setSubject] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchLogs = async () => {
    try {
      const token = localStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const res = await axios.get('http://localhost:8080/api/mail/logs', config);
      setLogs(res.data);
    } catch (error) {
      console.error("Failed to fetch mail logs", error);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  const handleSimulate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipient || !subject) return;
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };
      await axios.post(`http://localhost:8080/api/mail/simulate?recipient=${encodeURIComponent(recipient)}&subject=${encodeURIComponent(subject)}`, {}, config);
      setRecipient('');
      setSubject('');
      fetchLogs();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="dashboard-header">
        <h1 className="dashboard-title">Mail Manager</h1>
        <p className="dashboard-subtitle">Monitor and simulate system email dispatches</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem', marginTop: '2rem' }}>
        
        {/* Simulator Form */}
        <div style={{ padding: '2rem', backgroundColor: 'white', borderRadius: '12px', boxShadow: 'var(--shadow-sm)', height: 'fit-content' }}>
          <h3 style={{ marginBottom: '1.5rem', color: 'var(--brand-blue)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Send size={20} /> Dispatch Email
          </h3>
          
          <form onSubmit={handleSimulate} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '12px', color: '#666', marginBottom: '0.5rem' }}>Recipient Address</label>
              <input 
                type="email" 
                placeholder="customer@example.com" 
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #ddd' }}
                required
              />
            </div>
            
            <div>
              <label style={{ display: 'block', fontSize: '12px', color: '#666', marginBottom: '0.5rem' }}>Subject Line</label>
              <input 
                type="text" 
                placeholder="Your card has been shipped!" 
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #ddd' }}
                required
              />
            </div>

            <button 
              type="submit"
              disabled={loading || !recipient || !subject}
              style={{ backgroundColor: 'var(--brand-blue)', color: 'white', padding: '1rem', borderRadius: '8px', border: 'none', cursor: (loading || !recipient || !subject) ? 'not-allowed' : 'pointer', fontWeight: 'bold', marginTop: '1rem' }}
            >
              {loading ? 'Sending...' : 'Send Simulation'}
            </button>
          </form>
        </div>

        {/* Logs */}
        <div style={{ padding: '2rem', backgroundColor: 'white', borderRadius: '12px', boxShadow: 'var(--shadow-sm)' }}>
          <h3 style={{ marginBottom: '1.5rem', color: 'var(--brand-dark)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Mail size={20} /> Communication History
          </h3>
          
          {logs.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem', color: '#888' }}>
              <Clock size={48} style={{ opacity: 0.2, marginBottom: '1rem' }} />
              <p>No emails have been dispatched yet.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {logs.map((log) => (
                <div key={log.id} style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', padding: '1rem', border: '1px solid #eee', borderRadius: '8px', backgroundColor: '#fafafa' }}>
                  <div style={{ color: log.status === 'SENT' ? 'var(--brand-green)' : '#f59e0b', marginTop: '0.25rem' }}>
                    <CheckCircle size={20} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                      <span style={{ fontWeight: 'bold', color: 'var(--brand-dark)' }}>{log.recipient}</span>
                      <span style={{ fontSize: '12px', color: '#888' }}>{new Date(log.sentAt).toLocaleString()}</span>
                    </div>
                    <div style={{ color: 'var(--brand-darkGray)', fontSize: '14px' }}>
                      Subject: {log.subject}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </DashboardLayout>
  );
};
