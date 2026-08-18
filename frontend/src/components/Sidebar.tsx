import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Files, 
  PlusCircle, 
  FolderOpen, 
  BarChart2, 
  Landmark, 
  CreditCard, 
  RefreshCw, 
  Mail, 
  Printer, 
  User, 
  LogOut 
} from 'lucide-react';
import { Logo } from './Logo';
import './Sidebar.css';

export const Sidebar: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'CC Applications', path: '/applications/new', icon: Files },
    { name: 'Document Manager', path: '/documents', icon: FolderOpen },
    { name: 'Reports', path: '/reports', icon: BarChart2 },
    { name: 'Bureau System', path: '/bureau', icon: Landmark },
    { name: 'Initial Offer', path: '/offer', icon: PlusCircle }, // Assuming PlusCircle or similar icon for now
    { name: 'Credit Card Management', path: '/card-management', icon: CreditCard },
    { name: 'Transaction Processing', path: '/transactions', icon: RefreshCw },
    { name: 'Mail Manager', path: '/mail', icon: Mail },
    { name: 'Print Shop', path: '/print', icon: Printer },
    { name: 'Profile', path: '/profile', icon: User },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <Logo darkBg={true} />
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) => 
              `nav-item ${isActive ? 'active' : ''}`
            }
          >
            <item.icon className="nav-icon" />
            {item.name}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button onClick={handleLogout} className="logout-btn">
          <LogOut className="nav-icon" />
          Logout
        </button>
      </div>
    </aside>
  );
};
