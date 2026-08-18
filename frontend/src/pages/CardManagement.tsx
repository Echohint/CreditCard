import React, { useEffect, useState } from 'react';
import { CustomerLayout } from '../layouts/CustomerLayout';
import { CreditCard as CardIcon, ShieldAlert, CheckCircle, RefreshCcw, Lock } from 'lucide-react';
import axios from 'axios';
import './Dashboard.css';

export const CardManagement: React.FC = () => {
  const [cards, setCards] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    const u = userStr ? JSON.parse(userStr) : { id: 1, name: 'Test User' };
    setUser(u);

    const fetchCards = async () => {
      try {
        const token = localStorage.getItem('token');
        const config = { headers: { Authorization: `Bearer ${token}` } };
        // Fetch for user ID (defaulting to 1 if not present)
        const res = await axios.get(`http://localhost:8080/api/cards/user/${u.id || 1}`, config);
        setCards(res.data);
      } catch (error) {
        console.error("Failed to fetch cards", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCards();
  }, []);

  const handleIssueCard = async () => {
    try {
      const token = localStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const userId = user?.id || 1;
      const res = await axios.post(`http://localhost:8080/api/cards/issue/${userId}?creditLimit=5000`, {}, config);
      setCards([...cards, res.data]);
    } catch (error) {
      console.error("Failed to issue card", error);
    }
  };

  const handleToggleStatus = async (cardId: number, currentStatus: string) => {
    try {
      const newStatus = currentStatus === 'ACTIVE' ? 'BLOCKED' : 'ACTIVE';
      const token = localStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const res = await axios.put(`http://localhost:8080/api/cards/${cardId}/status?status=${newStatus}`, {}, config);
      
      setCards(cards.map(c => c.id === cardId ? res.data : c));
    } catch (error) {
      console.error("Failed to update status", error);
    }
  };

  const formatCardNumber = (num: string) => {
    if (!num) return '**** **** **** ****';
    return num.match(/.{1,4}/g)?.join(' ') || num;
  };

  return (
    <CustomerLayout>
      <div className="dashboard-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="dashboard-title">Credit Card Management</h1>
          <p className="dashboard-subtitle">Issue, activate, and manage credit cards</p>
        </div>
        <button 
          onClick={handleIssueCard}
          style={{ backgroundColor: 'var(--brand-green)', color: 'white', padding: '0.75rem 1.5rem', borderRadius: '8px', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold' }}
        >
          <CardIcon size={18} /> Issue New Card
        </button>
      </div>

      <div style={{ marginTop: '2rem' }}>
        {loading ? (
          <p>Loading your cards...</p>
        ) : cards.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem', backgroundColor: 'white', borderRadius: '12px', boxShadow: 'var(--shadow-sm)' }}>
            <CardIcon size={48} style={{ opacity: 0.2, marginBottom: '1rem' }} />
            <h3 style={{ color: 'var(--brand-dark)' }}>No Cards Found</h3>
            <p style={{ color: 'var(--brand-darkGray)' }}>You haven't been issued any credit cards yet.</p>
            <button onClick={handleIssueCard} style={{ marginTop: '1rem', padding: '0.5rem 1rem', backgroundColor: 'var(--brand-blue)', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Issue Your First Card</button>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2rem' }}>
            {cards.map(card => (
              <div key={card.id} style={{ backgroundColor: 'white', borderRadius: '16px', boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
                
                {/* Physical Card Visual */}
                <div style={{ 
                  margin: '1.5rem', 
                  padding: '1.5rem', 
                  background: card.status === 'BLOCKED' ? 'linear-gradient(135deg, #ef4444, #991b1b)' : 'linear-gradient(135deg, #1e3a8a, #3b82f6)',
                  borderRadius: '16px',
                  color: 'white',
                  boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.3), inset 0 1px 1px rgba(255,255,255,0.4)',
                  position: 'relative',
                  overflow: 'hidden',
                  aspectRatio: '1.586',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}>
                  {/* Glassmorphism shine */}
                  <div style={{ position: 'absolute', top: '-50%', left: '-50%', width: '200%', height: '200%', background: 'linear-gradient(to bottom right, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 40%, rgba(255,255,255,0) 100%)', transform: 'rotate(-30deg)', pointerEvents: 'none' }}></div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', zIndex: 1 }}>
                    <div style={{ fontSize: '1.25rem', fontWeight: 'bold', fontStyle: 'italic', textShadow: '1px 1px 2px rgba(0,0,0,0.3)' }}>NGOS Bank</div>
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                       {/* Contactless Icon */}
                       <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.8 }}><path d="M8.5 16.5c-2.3-2.3-2.3-6.1 0-8.4"/><path d="M12 12c-1.1-1.1-1.1-3 0-4.1"/><path d="M15.5 7.5c2.3 2.3 2.3 6.1 0 8.4"/></svg>
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', zIndex: 1 }}>
                    {/* Chip */}
                    <div style={{ width: '45px', height: '35px', backgroundColor: '#ffd700', borderRadius: '6px', background: 'linear-gradient(135deg, #fef08a, #eab308)', border: '1px solid #ca8a04', boxShadow: 'inset 0 0 5px rgba(0,0,0,0.1)' }}></div>
                    
                    <div style={{ fontSize: '1.6rem', letterSpacing: '4px', fontFamily: '"Courier New", Courier, monospace', textShadow: '1px 1px 0px rgba(255,255,255,0.3), -1px -1px 0px rgba(0,0,0,0.5)', fontWeight: 'bold' }}>
                      {formatCardNumber(card.cardNumber)}
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', fontSize: '0.875rem', zIndex: 1, textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}>
                    <div>
                      <div style={{ opacity: 0.7, fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Card Holder</div>
                      <div style={{ textTransform: 'uppercase', letterSpacing: '2px', fontFamily: '"Courier New", Courier, monospace', fontWeight: 'bold' }}>{user?.name || 'Customer'}</div>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end' }}>
                      <div>
                        <div style={{ opacity: 0.7, fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Expires</div>
                        <div style={{ fontFamily: '"Courier New", Courier, monospace', fontWeight: 'bold' }}>{card.expiryDate}</div>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                         <div style={{ display: 'flex' }}>
                           <div style={{ width: '15px', height: '15px', borderRadius: '50%', backgroundColor: '#ff5f00', opacity: 0.9 }}></div>
                           <div style={{ width: '15px', height: '15px', borderRadius: '50%', backgroundColor: '#f79e1b', opacity: 0.9, marginLeft: '-5px' }}></div>
                         </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Details & Controls */}
                <div style={{ padding: '0 1.5rem 1.5rem 1.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1rem', borderBottom: '1px solid #eee', marginBottom: '1rem' }}>
                    <div>
                      <div style={{ fontSize: '12px', color: 'var(--brand-darkGray)' }}>Status</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: 'bold', color: card.status === 'ACTIVE' ? 'var(--brand-green)' : (card.status === 'BLOCKED' ? 'var(--brand-red)' : '#f59e0b') }}>
                        {card.status === 'ACTIVE' && <CheckCircle size={14} />}
                        {card.status === 'BLOCKED' && <ShieldAlert size={14} />}
                        {card.status === 'INACTIVE' && <Lock size={14} />}
                        {card.status}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '12px', color: 'var(--brand-darkGray)' }}>Available Credit</div>
                      <div style={{ fontWeight: 'bold', color: 'var(--brand-dark)' }}>${card.availableCredit.toFixed(2)}</div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button 
                      onClick={() => handleToggleStatus(card.id, card.status)}
                      style={{ 
                        flex: 1, 
                        padding: '0.75rem', 
                        backgroundColor: card.status === 'ACTIVE' ? '#fee' : '#e0f2fe', 
                        color: card.status === 'ACTIVE' ? 'var(--brand-red)' : 'var(--brand-blue)', 
                        border: 'none', 
                        borderRadius: '8px', 
                        cursor: 'pointer',
                        fontWeight: 'bold',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem'
                      }}
                    >
                      {card.status === 'ACTIVE' ? <><Lock size={16} /> Block Card</> : <><CheckCircle size={16} /> Activate Card</>}
                    </button>
                    <button 
                      style={{ padding: '0.75rem', backgroundColor: '#f1f5f9', color: '#475569', border: 'none', borderRadius: '8px', cursor: 'pointer' }}
                      title="Replace Card"
                    >
                      <RefreshCcw size={18} />
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>
    </CustomerLayout>
  );
};
