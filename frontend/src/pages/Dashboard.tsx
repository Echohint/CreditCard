import React, { useEffect, useState } from 'react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { Link } from 'react-router-dom';
import { Files, Clock, CheckCircle, XCircle, Search, Filter, User } from 'lucide-react';
import axios from 'axios';
import './Dashboard.css';

export const Dashboard: React.FC = () => {
  const [user, setUser] = useState<{name: string, role: string} | null>(null);
  const [statsData, setStatsData] = useState({ total: 0, open: 0, inProgress: 0, approved: 0, rejected: 0 });
  const [applications, setApplications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    
    if (userStr) {
      setUser(JSON.parse(userStr));
    }

    const fetchData = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${token}` } };
        const [statsRes, appsRes] = await Promise.all([
          axios.get('http://localhost:8080/api/applications/stats', config),
          axios.get('http://localhost:8080/api/applications', config)
        ]);
        
        setStatsData(statsRes.data);
        setApplications(appsRes.data);
      } catch (error) {
        console.error("Failed to fetch dashboard data", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const stats = [
    { label: 'Total', value: statsData.total, icon: Files, className: 'total' },
    { label: 'Open', value: statsData.open, icon: Clock, className: 'open' },
    { label: 'In Progress', value: statsData.inProgress, icon: Clock, className: 'in-progress' },
    { label: 'Approved', value: statsData.approved, icon: CheckCircle, className: 'approved' },
    { label: 'Rejected', value: statsData.rejected, icon: XCircle, className: 'rejected' },
  ];

  return (
    <DashboardLayout>
      <div className="dashboard-header">
        <h1 className="dashboard-title">Welcome back, {user ? user.name : 'User'}</h1>
        <p className="dashboard-subtitle">Here's an overview of your credit card applications.</p>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className={`stat-card ${stat.className}`}>
            <div className="stat-card-header">
              <stat.icon className="stat-icon" />
              {stat.label}
            </div>
            <div className="stat-value">{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="data-table-container">
        <div className="data-table-header">
          <h2 className="data-table-title">Credit Card Applications</h2>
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
          <p>Loading applications...</p>
        ) : applications.length === 0 ? (
          <p style={{textAlign: 'center', padding: '2rem', color: 'var(--brand-darkGray)'}}>No applications found.</p>
        ) : (
          <table>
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
                <tr key={index}>
                  <td className="app-id">
                    <Link to={`/applications/${app.id.replace('#', '')}`} style={{ color: 'var(--brand-dark)', textDecoration: 'none' }}>
                      {app.id}
                    </Link>
                  </td>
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
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button className="action-btn" onClick={() => window.location.href = '/applications/create'} title="Edit Application">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                      </button>
                      <button 
                        className="action-btn delete" 
                        title="Delete Application"
                        onClick={() => {
                          if (window.confirm('Are you sure you want to delete this application?')) {
                            // Mock delete for static UI demo
                            setApplications(applications.filter(a => a.id !== app.id));
                            setStatsData({...statsData, total: statsData.total - 1});
                          }
                        }}
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {!loading && applications.length > 0 && (
          <div className="pagination">
            <span>Showing 1 to {applications.length} of {statsData.total} applications</span>
            <div className="page-controls">
              <button className="page-btn">&lt;</button>
              <button className="page-btn active">1</button>
              <button className="page-btn">&gt;</button>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};
