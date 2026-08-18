import React from 'react';
import { Sidebar } from '../components/Sidebar';
import { Header } from '../components/Header';
import './DashboardLayout.css';

export const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="dashboard-main">
        <Header />
        <main className="dashboard-content">
          {children}
        </main>
      </div>
    </div>
  );
};
