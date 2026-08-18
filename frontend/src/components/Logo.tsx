import React from 'react';
import logoImg from '../assets/logo.png';
import './Logo.css';

export const Logo: React.FC<{ className?: string, darkBg?: boolean }> = ({ className = '', darkBg = false }) => {
  return (
    <div className={`logo-container ${className}`}>
      <div className={`logo-wrapper ${darkBg ? 'dark-bg' : ''}`}>
        <img src={logoImg} alt="Standard Chartered Logo" className="logo-img" />
      </div>
    </div>
  );
};
