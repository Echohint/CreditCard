import React, { useEffect, useState } from 'react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { Search, Filter, User, ChevronDown, ChevronUp, Eye } from 'lucide-react';
import axios from 'axios';
import { ApplicationTracker } from '../components/ApplicationTracker';
import './Dashboard.css';

export const Applications: React.FC = () => {
  const [applications, setApplications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedRow, setExpandedRow] = useState<number | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    
    const fetchApps = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${token}` } };
        const res = await axios.get('http://localhost:8080/api/applications', config);
        setApplications(res.data);
      } catch (error) {
        console.error("Failed to fetch applications", error);
      } finally {
        setLoading(false);
      }
    };

    fetchApps();
  }, []);

  const toggleRow = (index: number) => {
    if (expandedRow === index) {
      setExpandedRow(null);
    } else {
      setExpandedRow(index);
    }
  };

  return (
    <DashboardLayout>
      <div className="dashboard-header">
        <h1 className="dashboard-title">CC Applications</h1>
        <p className="dashboard-subtitle">Manage all credit card applications</p>
      </div>
      
      <div className="data-table-container" style={{ marginTop: '2rem' }}>
        <div className="data-table-header">
          <h2 className="data-table-title">All Applications</h2>
          <div className="data-table-actions">
            <div className="search-box">
              <Search className="search-icon-small" />
              <input type="text" placeholder="Search by Name or ID" />
            </div>
            <button className="filter-btn">
              <Filter size={16} /> Filter
            </button>
          </div>
        </div>

        {loading ? (
          <p style={{ padding: '2rem' }}>Loading applications...</p>
        ) : applications.length === 0 ? (
          <p style={{textAlign: 'center', padding: '2rem', color: 'var(--brand-darkGray)'}}>No applications found.</p>
        ) : (
          <table style={{ borderCollapse: 'collapse', width: '100%' }}>
            <thead>
              <tr>
                <th>App ID</th>
                <th>Name</th>
                <th>Status</th>
                <th>Age</th>
                <th>Handled By</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app, index) => (
                <React.Fragment key={index}>
                  <tr style={{ borderBottom: expandedRow === index ? 'none' : '1px solid #e2e8f0', backgroundColor: expandedRow === index ? '#f8fafc' : 'white' }}>
                    <td className="app-id">{app.id}</td>
                    <td>{app.name}</td>
                    <td>
                      <span className={`status-badge ${app.status.toLowerCase().replace(' ', '-')}`}>
                        {app.status}
                      </span>
                    </td>
                    <td style={{ color: app.age.includes('5') || app.age.includes('6') ? 'var(--brand-red)' : 'inherit' }}>
                      {app.age}
                    </td>
                    <td>
                      {app.handler ? (
                        <div className="handled-by">
                          <div style={{width: 24, height: 24, borderRadius: '50%', backgroundColor: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 'bold'}}>{app.handler.charAt(0).toUpperCase()}</div>
                          {app.handler}
                        </div>
                      ) : (
                        <div className="handled-by unassigned">
                          <User size={16} /> Unassigned
                        </div>
                      )}
                    </td>
                    <td>{app.date}</td>
                    <td>
                      <button 
                        onClick={() => toggleRow(index)}
                        style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', padding: '0.5rem', backgroundColor: 'transparent', border: '1px solid #cbd5e1', borderRadius: '4px', cursor: 'pointer', color: 'var(--brand-blue)', fontWeight: 'bold' }}
                      >
                        <Eye size={16} /> Track {expandedRow === index ? <ChevronUp size={16}/> : <ChevronDown size={16}/>}
                      </button>
                    </td>
                  </tr>
                  {expandedRow === index && (
                    <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                      <td colSpan={7} style={{ padding: '0 2rem 2rem 2rem' }}>
                        <ApplicationTracker status={app.status.replace(' ', '_').toUpperCase()} />
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </DashboardLayout>
  );
};
