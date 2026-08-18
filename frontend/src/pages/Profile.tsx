import React, { useEffect, useState } from 'react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { User, Mail, Shield, Key, Bell, CreditCard } from 'lucide-react';
import './Dashboard.css';

export const Profile: React.FC = () => {
  const [user, setUser] = useState<any>({ name: 'Loading...', role: '' });

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      setUser(JSON.parse(userStr));
    }
  }, []);

  return (
    <DashboardLayout>
      <div className="dashboard-header">
        <h1 className="dashboard-title">My Profile</h1>
        <p className="dashboard-subtitle">Manage your account settings and preferences</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem', marginTop: '2rem' }}>
        
        {/* Left Column: Avatar & Basic Info */}
        <div style={{ padding: '2rem', backgroundColor: 'white', borderRadius: '12px', boxShadow: 'var(--shadow-sm)', height: 'fit-content', textAlign: 'center' }}>
          <div style={{ 
            width: '120px', 
            height: '120px', 
            backgroundColor: 'var(--brand-blue)', 
            borderRadius: '50%', 
            margin: '0 auto 1.5rem auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '3rem',
            fontWeight: 'bold'
          }}>
            {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </div>
          <h2 style={{ margin: '0 0 0.5rem 0', color: 'var(--brand-dark)' }}>{user.name}</h2>
          <span style={{ 
            display: 'inline-block',
            padding: '0.25rem 1rem', 
            backgroundColor: '#e0e7ff', 
            color: '#4f46e5', 
            borderRadius: '50px',
            fontSize: '12px',
            fontWeight: 'bold'
          }}>
            {user.role ? user.role.replace('ROLE_', '').replace('_', ' ') : 'USER'}
          </span>

          <div style={{ marginTop: '2rem', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#64748b', fontSize: '14px' }}>
              <User size={18} /> @{user.username || user.name?.toLowerCase().replace(' ', '')}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#64748b', fontSize: '14px' }}>
              <Mail size={18} /> {user.username || 'user'}@ngosbank.com
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#64748b', fontSize: '14px' }}>
              <Shield size={18} /> Multi-Factor Auth: Enabled
            </div>
          </div>
        </div>

        {/* Right Column: Settings */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          <div style={{ padding: '2rem', backgroundColor: 'white', borderRadius: '12px', boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ margin: '0 0 1.5rem 0', color: 'var(--brand-dark)', borderBottom: '1px solid #eee', paddingBottom: '1rem' }}>Security Settings</h3>
            
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 0', borderBottom: '1px solid #f1f5f9' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ padding: '0.5rem', backgroundColor: '#f1f5f9', borderRadius: '8px', color: '#64748b' }}><Key size={20} /></div>
                <div>
                  <h4 style={{ margin: '0 0 0.25rem 0' }}>Password</h4>
                  <p style={{ margin: 0, fontSize: '12px', color: '#94a3b8' }}>Last changed 30 days ago</p>
                </div>
              </div>
              <button style={{ padding: '0.5rem 1rem', border: '1px solid #e2e8f0', backgroundColor: 'transparent', borderRadius: '6px', cursor: 'pointer' }}>Update</button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ padding: '0.5rem', backgroundColor: '#f1f5f9', borderRadius: '8px', color: '#64748b' }}><Shield size={20} /></div>
                <div>
                  <h4 style={{ margin: '0 0 0.25rem 0' }}>Two-Factor Authentication</h4>
                  <p style={{ margin: 0, fontSize: '12px', color: '#94a3b8' }}>Add an extra layer of security</p>
                </div>
              </div>
              <button style={{ padding: '0.5rem 1rem', border: 'none', backgroundColor: '#e0f2fe', color: '#0369a1', fontWeight: 'bold', borderRadius: '6px', cursor: 'pointer' }}>Manage</button>
            </div>
          </div>

          <div style={{ padding: '2rem', backgroundColor: 'white', borderRadius: '12px', boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ margin: '0 0 1.5rem 0', color: 'var(--brand-dark)', borderBottom: '1px solid #eee', paddingBottom: '1rem' }}>Preferences</h3>
            
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 0', borderBottom: '1px solid #f1f5f9' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ padding: '0.5rem', backgroundColor: '#f1f5f9', borderRadius: '8px', color: '#64748b' }}><Bell size={20} /></div>
                <div>
                  <h4 style={{ margin: '0 0 0.25rem 0' }}>Email Notifications</h4>
                  <p style={{ margin: 0, fontSize: '12px', color: '#94a3b8' }}>Receive daily summaries</p>
                </div>
              </div>
              {/* Fake Toggle Switch */}
              <div style={{ width: '40px', height: '24px', backgroundColor: 'var(--brand-green)', borderRadius: '12px', position: 'relative', cursor: 'pointer' }}>
                <div style={{ width: '20px', height: '20px', backgroundColor: 'white', borderRadius: '50%', position: 'absolute', top: '2px', right: '2px', boxShadow: '0 1px 3px rgba(0,0,0,0.3)' }}></div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ padding: '0.5rem', backgroundColor: '#f1f5f9', borderRadius: '8px', color: '#64748b' }}><CreditCard size={20} /></div>
                <div>
                  <h4 style={{ margin: '0 0 0.25rem 0' }}>Default View</h4>
                  <p style={{ margin: 0, fontSize: '12px', color: '#94a3b8' }}>Start page on login</p>
                </div>
              </div>
              <select style={{ padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '6px', color: '#334155' }}>
                <option>Dashboard</option>
                <option>Applications</option>
                <option>Card Management</option>
              </select>
            </div>
          </div>

        </div>

      </div>
    </DashboardLayout>
  );
};
