import React, { useEffect, useState } from 'react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { ShoppingCart, AlertCircle, CheckCircle, CreditCard as CardIcon } from 'lucide-react';
import axios from 'axios';
import './Dashboard.css';

export const TransactionProcessing: React.FC = () => {
  const [cards, setCards] = useState<any[]>([]);
  const [selectedCard, setSelectedCard] = useState<string>('');
  const [transactions, setTransactions] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [simAmount, setSimAmount] = useState('');
  const [simMerchant, setSimMerchant] = useState('');
  const [simMsg, setSimMsg] = useState({ text: '', type: '' });

  useEffect(() => {
    const fetchCards = async () => {
      try {
        const userStr = localStorage.getItem('user');
        const u = userStr ? JSON.parse(userStr) : { id: 1 };
        const token = localStorage.getItem('token');
        const config = { headers: { Authorization: `Bearer ${token}` } };
        const res = await axios.get(`http://localhost:8080/api/cards/user/${u.id || 1}`, config);
        setCards(res.data);
        if (res.data.length > 0) {
          setSelectedCard(res.data[0].id.toString());
        }
      } catch (error) {
        console.error("Failed to fetch cards", error);
      }
    };
    fetchCards();
  }, []);

  useEffect(() => {
    if (!selectedCard) return;
    const fetchTransactions = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem('token');
        const config = { headers: { Authorization: `Bearer ${token}` } };
        const res = await axios.get(`http://localhost:8080/api/transactions/card/${selectedCard}`, config);
        setTransactions(res.data);
      } catch (error) {
        console.error("Failed to fetch transactions", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTransactions();
  }, [selectedCard]);

  const handleSimulate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCard || !simAmount || !simMerchant) return;
    
    try {
      const token = localStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const payload = {
        cardId: parseInt(selectedCard),
        amount: parseFloat(simAmount),
        merchant: simMerchant
      };
      
      const res = await axios.post('http://localhost:8080/api/transactions/simulate', payload, config);
      setTransactions([res.data, ...transactions]);
      setSimAmount('');
      setSimMerchant('');
      setSimMsg({ text: 'Transaction Approved!', type: 'success' });
      setTimeout(() => setSimMsg({ text: '', type: '' }), 3000);
    } catch (err: any) {
      console.error(err);
      setSimMsg({ text: err.response?.data || 'Transaction Failed!', type: 'error' });
      // Refresh transactions to show the failed one
      const token = localStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const res = await axios.get(`http://localhost:8080/api/transactions/card/${selectedCard}`, config);
      setTransactions(res.data);
      setTimeout(() => setSimMsg({ text: '', type: '' }), 3000);
    }
  };

  const formatCardNumber = (num: string) => {
    if (!num) return '';
    return '**** ' + num.slice(-4);
  };

  return (
    <DashboardLayout>
      <div className="dashboard-header">
        <h1 className="dashboard-title">Transaction Processing</h1>
        <p className="dashboard-subtitle">Simulate purchases and monitor transaction ledgers</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem', marginTop: '2rem' }}>
        
        {/* Left Column: Simulator */}
        <div style={{ padding: '2rem', backgroundColor: 'white', borderRadius: '12px', boxShadow: 'var(--shadow-sm)', height: 'fit-content' }}>
          <h3 style={{ marginBottom: '1rem', color: 'var(--brand-blue)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ShoppingCart size={20} /> Point of Sale Simulator
          </h3>
          
          <form onSubmit={handleSimulate} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '12px', color: '#666', marginBottom: '0.5rem' }}>Select Card</label>
              <select 
                value={selectedCard} 
                onChange={(e) => setSelectedCard(e.target.value)}
                style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #ddd', backgroundColor: '#f9f9f9' }}
                required
              >
                <option value="">-- Select a Card --</option>
                {cards.map(c => (
                  <option key={c.id} value={c.id}>
                    {formatCardNumber(c.cardNumber)} - {c.status} (Limit: ${c.availableCredit})
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label style={{ display: 'block', fontSize: '12px', color: '#666', marginBottom: '0.5rem' }}>Merchant Name</label>
              <input 
                type="text" 
                placeholder="e.g. Amazon, Starbucks" 
                value={simMerchant}
                onChange={(e) => setSimMerchant(e.target.value)}
                style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #ddd' }}
                required
              />
            </div>
            
            <div>
              <label style={{ display: 'block', fontSize: '12px', color: '#666', marginBottom: '0.5rem' }}>Amount ($)</label>
              <input 
                type="number" 
                step="0.01"
                placeholder="0.00" 
                value={simAmount}
                onChange={(e) => setSimAmount(e.target.value)}
                style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #ddd' }}
                required
              />
            </div>

            <button 
              type="submit"
              disabled={!selectedCard}
              style={{ backgroundColor: 'var(--brand-dark)', color: 'white', padding: '1rem', borderRadius: '8px', border: 'none', cursor: selectedCard ? 'pointer' : 'not-allowed', fontWeight: 'bold', marginTop: '0.5rem' }}
            >
              Swipe Card
            </button>
            
            {simMsg.text && (
              <div style={{ padding: '1rem', borderRadius: '8px', backgroundColor: simMsg.type === 'success' ? '#dcfce7' : '#fee2e2', color: simMsg.type === 'success' ? '#166534' : '#991b1b', textAlign: 'center', fontWeight: 'bold', fontSize: '14px' }}>
                {simMsg.text}
              </div>
            )}
          </form>
        </div>

        {/* Right Column: Ledger */}
        <div style={{ padding: '2rem', backgroundColor: 'white', borderRadius: '12px', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid #eee', paddingBottom: '1rem' }}>
            <h3 style={{ margin: 0, color: 'var(--brand-blue)' }}>Transaction Ledger</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#666', fontSize: '14px' }}>
              <CardIcon size={16} /> 
              {selectedCard ? formatCardNumber(cards.find(c => c.id.toString() === selectedCard)?.cardNumber) : 'No card selected'}
            </div>
          </div>
          
          {loading ? (
            <p>Loading ledger...</p>
          ) : !selectedCard ? (
            <p style={{ textAlign: 'center', color: '#888', padding: '2rem' }}>Please select a card to view its ledger.</p>
          ) : transactions.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#888', padding: '2rem' }}>No transactions found for this card.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {transactions.map((tx) => (
                <div key={tx.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', border: '1px solid #eee', borderRadius: '8px', backgroundColor: tx.status === 'FAILED' ? '#fff5f5' : '#fdfdfd' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ color: tx.status === 'SUCCESS' ? 'var(--brand-green)' : (tx.status === 'FAILED' ? 'var(--brand-red)' : '#f59e0b') }}>
                      {tx.status === 'SUCCESS' ? <CheckCircle size={24} /> : <AlertCircle size={24} />}
                    </div>
                    <div>
                      <h4 style={{ margin: 0, color: 'var(--brand-dark)' }}>{tx.merchant}</h4>
                      <p style={{ margin: 0, fontSize: '12px', color: '#666', marginTop: '0.25rem' }}>
                        {new Date(tx.date).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: 'bold', color: 'var(--brand-dark)', fontSize: '1.1rem' }}>
                      ${tx.amount.toFixed(2)}
                    </div>
                    <div style={{ fontSize: '11px', color: tx.status === 'SUCCESS' ? 'var(--brand-green)' : 'var(--brand-red)', fontWeight: 'bold', marginTop: '0.25rem' }}>
                      {tx.status}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};
