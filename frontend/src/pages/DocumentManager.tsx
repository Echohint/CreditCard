import React, { useState } from 'react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { FileText, Link as LinkIcon, Plus, Trash2, Search, CheckCircle, AlertTriangle } from 'lucide-react';
import axios from 'axios';
import './Dashboard.css';

export const DocumentManager: React.FC = () => {
  const [appId, setAppId] = useState('');
  const [documents, setDocuments] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [newDocName, setNewDocName] = useState('');
  const [newDocUrl, setNewDocUrl] = useState('');

  const [bureauStatus, setBureauStatus] = useState<{status: 'pending' | 'success' | 'error', message?: string} | null>(null);

  const checkBureauTrigger = async (docs: any[], currentAppId: string) => {
    // If we have 3 or more documents, automatically trigger the Bureau Check (Simulating ID, Address, Income proofs)
    if (docs.length >= 3) {
      setBureauStatus({ status: 'pending', message: 'Initiating automated Bureau Credit Check...' });
      try {
        const token = localStorage.getItem('token');
        const config = { headers: { Authorization: `Bearer ${token}` } };
        // Trigger bureau generation
        await axios.post(`http://localhost:8080/api/bureau/generate/${currentAppId}`, {}, config);
        setBureauStatus({ status: 'success', message: 'Bureau Credit Check completed successfully!' });
      } catch (err: any) {
        // If it already exists, it will throw an error (400), which is fine
        if (err.response?.status === 400 && err.response?.data?.error?.includes('already exists')) {
            setBureauStatus({ status: 'success', message: 'Bureau Credit Check already completed.' });
        } else {
            setBureauStatus({ status: 'error', message: 'Failed to communicate with Bureau System. Will retry.' });
        }
      }
    } else {
        setBureauStatus(null);
    }
  };

  const handleSearch = async () => {
    if (!appId) return;
    setLoading(true);
    setError('');
    setBureauStatus(null);
    try {
      const token = localStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const res = await axios.get(`http://localhost:8080/api/documents/application/${appId}`, config);
      setDocuments(res.data);
      checkBureauTrigger(res.data, appId);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch documents. Make sure the App ID exists.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddDocument = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!appId || !newDocName || !newDocUrl) return;
    
    try {
      const token = localStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const payload = {
        applicationId: parseInt(appId),
        fileName: newDocName,
        documentUrl: newDocUrl
      };
      
      const res = await axios.post('http://localhost:8080/api/documents', payload, config);
      const updatedDocs = [...documents, res.data];
      setDocuments(updatedDocs);
      setNewDocName('');
      setNewDocUrl('');
      
      checkBureauTrigger(updatedDocs, appId);
    } catch (err) {
      console.error(err);
      setError('Failed to add document.');
    }
  };

  const handleDelete = async (id: number) => {
    try {
      const token = localStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };
      await axios.delete(`http://localhost:8080/api/documents/${id}`, config);
      const updatedDocs = documents.filter(doc => doc.id !== id);
      setDocuments(updatedDocs);
      checkBureauTrigger(updatedDocs, appId);
    } catch (err) {
      console.error(err);
      setError('Failed to delete document.');
    }
  };

  return (
    <DashboardLayout>
      <div className="dashboard-header">
        <h1 className="dashboard-title">Document Manager</h1>
        <p className="dashboard-subtitle">Manage external document links for applications</p>
      </div>

      {bureauStatus && (
        <div style={{
          padding: '1rem 1.5rem',
          borderRadius: '8px',
          marginTop: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          backgroundColor: bureauStatus.status === 'success' ? '#dcfce7' : (bureauStatus.status === 'error' ? '#fee2e2' : '#e0f2fe'),
          color: bureauStatus.status === 'success' ? '#166534' : (bureauStatus.status === 'error' ? '#991b1b' : '#0369a1'),
          border: `1px solid ${bureauStatus.status === 'success' ? '#bbf7d0' : (bureauStatus.status === 'error' ? '#fecaca' : '#bae6fd')}`
        }}>
          {bureauStatus.status === 'success' ? <CheckCircle size={24} /> : (bureauStatus.status === 'error' ? <AlertTriangle size={24} /> : <div className="spin-animation"><FileText size={24} /></div>)}
          <span style={{ fontWeight: 'bold' }}>{bureauStatus.message}</span>
        </div>
      )}

      <div className="doc-manager-grid">
        
        {/* Left Column: Controls */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Search App */}
          <div style={{ padding: '2rem', backgroundColor: 'white', borderRadius: '12px', boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ marginBottom: '1rem', color: 'var(--brand-blue)' }}>Find Application</h3>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <input 
                type="number" 
                placeholder="Enter App ID" 
                value={appId}
                onChange={(e) => setAppId(e.target.value)}
                style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid #ddd', flex: 1 }}
              />
              <button 
                onClick={handleSearch}
                style={{ backgroundColor: 'var(--brand-blue)', color: 'white', padding: '0 1rem', borderRadius: '8px', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
              >
                <Search size={18} /> Search
              </button>
            </div>
            {error && <p style={{ color: 'var(--brand-red)', marginTop: '1rem', fontSize: '14px' }}>{error}</p>}
          </div>

          {/* Add Document Link */}
          <div style={{ padding: '2rem', backgroundColor: 'white', borderRadius: '12px', boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ marginBottom: '1rem', color: 'var(--brand-blue)' }}>Add Document Link</h3>
            <form onSubmit={handleAddDocument} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <select
                value={newDocName}
                onChange={(e) => setNewDocName(e.target.value)}
                style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid #ddd' }}
                required
              >
                <option value="">Select Document Type</option>
                <option value="Identity Proof">Identity Proof</option>
                <option value="Address Proof">Address Proof</option>
                <option value="Income Proof">Income Proof</option>
                <option value="Other">Other</option>
              </select>
              <input 
                type="url" 
                placeholder="Google Drive/Dropbox URL" 
                value={newDocUrl}
                onChange={(e) => setNewDocUrl(e.target.value)}
                style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid #ddd' }}
                required
              />
              <button 
                type="submit"
                disabled={!appId}
                style={{ 
                  backgroundColor: appId ? 'var(--brand-green)' : '#ccc', 
                  color: 'white', 
                  padding: '0.75rem', 
                  borderRadius: '8px', 
                  border: 'none', 
                  cursor: appId ? 'pointer' : 'not-allowed',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  fontWeight: 'bold'
                }}
              >
                <Plus size={18} /> Add Link
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Document List */}
        <div style={{ padding: '2rem', backgroundColor: 'white', borderRadius: '12px', boxShadow: 'var(--shadow-sm)' }}>
          <h3 style={{ marginBottom: '1.5rem', color: 'var(--brand-blue)', borderBottom: '1px solid #eee', paddingBottom: '1rem' }}>
            {appId ? `Documents for App ID: ${appId}` : 'Search an App ID to view documents'}
          </h3>
          
          <div style={{ marginBottom: '1.5rem', fontSize: '14px', color: '#64748b', display: 'flex', justifyContent: 'space-between' }}>
            <span>Uploaded: {documents.length}/3 Required</span>
            {documents.length >= 3 && <span style={{ color: 'var(--brand-green)', fontWeight: 'bold' }}>Requirements Met</span>}
          </div>

          {loading ? (
            <p>Loading documents...</p>
          ) : documents.length === 0 && appId && !loading ? (
            <div style={{ textAlign: 'center', padding: '3rem', color: '#888' }}>
              <FileText size={48} style={{ opacity: 0.2, marginBottom: '1rem' }} />
              <p>No document links found for this application.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {documents.map((doc) => (
                <div key={doc.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', border: '1px solid #eee', borderRadius: '8px', backgroundColor: '#fdfdfd' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ backgroundColor: '#e3f2fd', padding: '0.75rem', borderRadius: '8px', color: 'var(--brand-blue)' }}>
                      <LinkIcon size={24} />
                    </div>
                    <div>
                      <h4 style={{ margin: 0, color: 'var(--brand-dark)' }}>{doc.fileName}</h4>
                      <p style={{ margin: 0, fontSize: '12px', color: '#666', marginTop: '0.25rem' }}>
                        Added: {new Date(doc.uploadedAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <a 
                      href={doc.documentUrl} 
                      target="_blank" 
                      rel="noreferrer"
                      style={{ padding: '0.5rem 1rem', backgroundColor: 'var(--brand-blue)', color: 'white', textDecoration: 'none', borderRadius: '6px', fontSize: '14px' }}
                    >
                      Open Link
                    </a>
                    <button 
                      onClick={() => handleDelete(doc.id)}
                      style={{ padding: '0.5rem', backgroundColor: '#fee', color: 'var(--brand-red)', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
                    >
                      <Trash2 size={18} />
                    </button>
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
