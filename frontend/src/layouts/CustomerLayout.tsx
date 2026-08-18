import React, { type ReactNode } from 'react';
import { Logo } from '../components/Logo';
import { LogOut, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface CustomerLayoutProps {
  children: ReactNode;
}

export const CustomerLayout: React.FC<CustomerLayoutProps> = ({ children }) => {
  const navigate = useNavigate();
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f4f6fb', display: 'flex', flexDirection: 'column' }}>
      {/* Top Navbar */}
      <header style={{ 
        height: '70px', 
        backgroundColor: 'var(--brand-white)', 
        boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 2rem',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <Logo />
          <nav style={{ display: 'flex', gap: '1.5rem', marginLeft: '2rem' }}>
            <span style={{ fontWeight: '600', color: 'var(--brand-blue)', cursor: 'pointer' }}>My Cards</span>
            <span style={{ color: 'var(--brand-darkGray)', cursor: 'pointer' }}>Transactions</span>
            <span style={{ color: 'var(--brand-darkGray)', cursor: 'pointer' }}>Rewards</span>
          </nav>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--brand-darkNavy)' }}>
            <div style={{ width: 36, height: 36, borderRadius: '50%', backgroundColor: 'var(--brand-lightGray)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <User size={18} />
            </div>
            <span style={{ fontWeight: '600' }}>{user?.name || 'Customer'}</span>
          </div>
          <button 
            onClick={handleLogout}
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', border: 'none', background: 'transparent', color: 'var(--brand-red)', cursor: 'pointer', fontWeight: '500' }}
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ flex: 1, padding: '2rem', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        {children}
      </main>
    </div>
  );
};
