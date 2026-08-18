import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { Printer, Settings, CheckCircle, Package } from 'lucide-react';
import './Dashboard.css';

export const PrintShop: React.FC = () => {
  const [queue, setQueue] = useState<any[]>([]);

  useEffect(() => {
    // Simulate fetching a print queue
    const mockQueue = [
      { id: 'PRT-1001', cardType: 'Platinum Rewards', holder: 'John Doe', status: 'PRINTING', progress: 65 },
      { id: 'PRT-1002', cardType: 'Standard Credit', holder: 'Jane Smith', status: 'QUEUED', progress: 0 },
      { id: 'PRT-1003', cardType: 'Travel Elite', holder: 'Robert Johnson', status: 'COMPLETED', progress: 100 },
    ];
    setQueue(mockQueue);

    // Simulate progress
    const interval = setInterval(() => {
      setQueue(prev => prev.map(item => {
        if (item.status === 'PRINTING' && item.progress < 100) {
          const nextProg = item.progress + 15;
          if (nextProg >= 100) {
            return { ...item, progress: 100, status: 'COMPLETED' };
          }
          return { ...item, progress: nextProg };
        }
        if (item.status === 'QUEUED' && Math.random() > 0.5) {
          return { ...item, status: 'PRINTING', progress: 10 };
        }
        return item;
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <DashboardLayout>
      <div className="dashboard-header">
        <h1 className="dashboard-title">Print Shop</h1>
        <p className="dashboard-subtitle">Manage physical card embossing and dispatch queues</p>
      </div>

      <div style={{ padding: '2rem', backgroundColor: 'white', borderRadius: '12px', boxShadow: 'var(--shadow-sm)', marginTop: '2rem' }}>
        <h3 style={{ marginBottom: '1.5rem', color: 'var(--brand-dark)', display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid #eee', paddingBottom: '1rem' }}>
          <Printer size={24} color="var(--brand-blue)" /> Active Printing Queue
        </h3>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {queue.map((job) => (
            <div key={job.id} style={{ padding: '1.5rem', border: '1px solid #e2e8f0', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '2rem', backgroundColor: job.status === 'COMPLETED' ? '#f8fafc' : 'white' }}>
              
              <div style={{ padding: '1rem', backgroundColor: '#f1f5f9', borderRadius: '8px', color: '#64748b' }}>
                {job.status === 'COMPLETED' ? <Package size={32} color="var(--brand-green)" /> : <Settings size={32} className={job.status === 'PRINTING' ? 'spin-animation' : ''} />}
              </div>
              
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ fontWeight: 'bold', fontSize: '1.1rem', color: 'var(--brand-dark)' }}>Job {job.id}</span>
                  <span style={{ 
                    fontSize: '12px', 
                    fontWeight: 'bold', 
                    padding: '0.25rem 0.5rem', 
                    borderRadius: '50px',
                    backgroundColor: job.status === 'COMPLETED' ? '#dcfce7' : (job.status === 'PRINTING' ? '#e0f2fe' : '#fef3c7'),
                    color: job.status === 'COMPLETED' ? '#166534' : (job.status === 'PRINTING' ? '#075985' : '#92400e')
                  }}>
                    {job.status}
                  </span>
                </div>
                
                <div style={{ fontSize: '14px', color: 'var(--brand-darkGray)', marginBottom: '1rem' }}>
                  {job.cardType} &bull; Embossing for {job.holder}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ flex: 1, height: '8px', backgroundColor: '#e2e8f0', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ 
                      width: `${job.progress}%`, 
                      height: '100%', 
                      backgroundColor: job.status === 'COMPLETED' ? 'var(--brand-green)' : 'var(--brand-blue)',
                      transition: 'width 0.5s ease-out'
                    }}></div>
                  </div>
                  <span style={{ fontSize: '12px', fontWeight: 'bold', color: '#64748b', width: '35px' }}>
                    {job.progress}%
                  </span>
                </div>
              </div>
              
              {job.status === 'COMPLETED' && (
                <div style={{ color: 'var(--brand-green)' }}>
                  <CheckCircle size={28} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};
