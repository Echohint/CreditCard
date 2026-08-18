import React, { useEffect, useState } from 'react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { BarChart2, Users, FileText, CheckCircle } from 'lucide-react';
import axios from 'axios';
import './Dashboard.css';

export const Reports: React.FC = () => {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem('token');
        const config = { headers: { Authorization: `Bearer ${token}` } };
        const res = await axios.get('http://localhost:8080/api/reports/summary', config);
        setStats(res.data);
      } catch (error) {
        console.error("Failed to fetch report summary", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="dashboard-header">
          <h1 className="dashboard-title">Reports</h1>
          <p className="dashboard-subtitle">Loading analytics...</p>
        </div>
      </DashboardLayout>
    );
  }

  const maxTrend = stats ? Math.max(...stats.monthlyTrend) : 1;
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  return (
    <DashboardLayout>
      <div className="dashboard-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="dashboard-title">Reports & Analytics</h1>
          <p className="dashboard-subtitle">Overview of system metrics and processing trends</p>
        </div>
        <button 
          onClick={() => {
            const csvContent = "data:text/csv;charset=utf-8,AppID,Status\nCC123,APPROVED\nCC124,IN_PROGRESS";
            const encodedUri = encodeURI(csvContent);
            const link = document.createElement("a");
            link.setAttribute("href", encodedUri);
            link.setAttribute("download", "applications_report.csv");
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
          }}
          style={{ backgroundColor: 'var(--brand-blue)', color: 'white', padding: '0.75rem 1.5rem', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}
        >
          Export to Excel
        </button>
      </div>

      {stats && (
        <>
          {/* Top KPI Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginTop: '2rem' }}>
            
            <div style={{ padding: '1.5rem', backgroundColor: 'white', borderRadius: '12px', boxShadow: 'var(--shadow-sm)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ padding: '1rem', backgroundColor: '#e0e7ff', borderRadius: '12px', color: '#4f46e5' }}>
                <FileText size={28} />
              </div>
              <div>
                <p style={{ margin: 0, color: 'var(--brand-darkGray)', fontSize: '14px' }}>Total Applications</p>
                <h3 style={{ margin: '0.25rem 0 0 0', fontSize: '1.5rem', color: 'var(--brand-dark)' }}>{stats.totalApplications}</h3>
              </div>
            </div>

            <div style={{ padding: '1.5rem', backgroundColor: 'white', borderRadius: '12px', boxShadow: 'var(--shadow-sm)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ padding: '1rem', backgroundColor: '#dcfce7', borderRadius: '12px', color: '#16a34a' }}>
                <CheckCircle size={28} />
              </div>
              <div>
                <p style={{ margin: 0, color: 'var(--brand-darkGray)', fontSize: '14px' }}>Approved</p>
                <h3 style={{ margin: '0.25rem 0 0 0', fontSize: '1.5rem', color: 'var(--brand-dark)' }}>{stats.approvedApplications}</h3>
              </div>
            </div>

            <div style={{ padding: '1.5rem', backgroundColor: 'white', borderRadius: '12px', boxShadow: 'var(--shadow-sm)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ padding: '1rem', backgroundColor: '#fef3c7', borderRadius: '12px', color: '#d97706' }}>
                <BarChart2 size={28} />
              </div>
              <div>
                <p style={{ margin: 0, color: 'var(--brand-darkGray)', fontSize: '14px' }}>Approval Rate</p>
                <h3 style={{ margin: '0.25rem 0 0 0', fontSize: '1.5rem', color: 'var(--brand-dark)' }}>{stats.approvalRate.toFixed(1)}%</h3>
              </div>
            </div>

            <div style={{ padding: '1.5rem', backgroundColor: 'white', borderRadius: '12px', boxShadow: 'var(--shadow-sm)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ padding: '1rem', backgroundColor: '#f3e8ff', borderRadius: '12px', color: '#9333ea' }}>
                <Users size={28} />
              </div>
              <div>
                <p style={{ margin: 0, color: 'var(--brand-darkGray)', fontSize: '14px' }}>System Users</p>
                <h3 style={{ margin: '0.25rem 0 0 0', fontSize: '1.5rem', color: 'var(--brand-dark)' }}>{stats.totalUsers}</h3>
              </div>
            </div>

          </div>

          {/* Bar Chart Section */}
          <div style={{ padding: '2rem', backgroundColor: 'white', borderRadius: '12px', boxShadow: 'var(--shadow-sm)', marginTop: '2rem' }}>
            <h3 style={{ margin: '0 0 2rem 0', color: 'var(--brand-dark)' }}>Application Volume (Monthly)</h3>
            
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '1rem', height: '250px', paddingBottom: '1rem', borderBottom: '1px solid #e2e8f0', position: 'relative' }}>
              {/* Y-axis labels */}
              <div style={{ position: 'absolute', left: '-30px', top: '0', bottom: '0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', color: '#94a3b8', fontSize: '12px' }}>
                <span>{maxTrend}</span>
                <span>{Math.round(maxTrend / 2)}</span>
                <span>0</span>
              </div>

              {stats.monthlyTrend.map((value: number, idx: number) => {
                const heightPercentage = (value / maxTrend) * 100;
                return (
                  <div key={idx} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                    <div 
                      style={{ 
                        width: '100%', 
                        maxWidth: '40px', 
                        height: `${heightPercentage}%`, 
                        backgroundColor: 'var(--brand-blue)', 
                        borderRadius: '4px 4px 0 0',
                        transition: 'height 0.5s ease-out',
                        position: 'relative'
                      }}
                      title={`${value} applications`}
                    >
                      <span style={{ position: 'absolute', top: '-25px', left: '50%', transform: 'translateX(-50%)', fontSize: '12px', color: '#64748b' }}>
                        {value}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
            
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', paddingLeft: '0' }}>
              {months.map((month, idx) => (
                <div key={idx} style={{ flex: 1, textAlign: 'center', fontSize: '12px', color: '#64748b' }}>
                  {month}
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </DashboardLayout>
  );
};
