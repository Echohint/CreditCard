import React, { useEffect, useState } from 'react';
import { Search, Bell } from 'lucide-react';
import './Header.css';

export const Header: React.FC = () => {
  const [user, setUser] = useState<{name: string, role: string} | null>(null);

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      setUser(JSON.parse(userStr));
    }
  }, []);

  return (
    <header className="header">
      <div className="header-search">
        <Search className="search-icon" />
        <input 
          type="text" 
          placeholder="Search applications, ID, etc..." 
          className="search-input"
        />
      </div>

      <div className="header-actions">
        <button className="notification-btn">
          <Bell size={20} />
          <span className="notification-badge"></span>
        </button>

        <div className="user-profile">
          <div className="user-info">
            <span className="user-name">{user ? user.name : 'User'}</span>
            <span className="user-role">
              {user?.role === 'ROLE_MANAGER' ? 'Manager' : 'Sales Representative'}
            </span>
          </div>
          <div className="user-avatar">
            {user ? user.name.charAt(0).toUpperCase() : 'U'}
          </div>
        </div>
      </div>
    </header>
  );
};
