import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { CreateApplication } from './pages/CreateApplication';
import { Applications } from './pages/Applications';
import { ApplicationDetails } from './pages/ApplicationDetails';
import { DocumentManager } from './pages/DocumentManager';
import { Reports } from './pages/Reports';
import { BureauSystem } from './pages/BureauSystem';
import { CardManagement } from './pages/CardManagement';
import { TransactionProcessing } from './pages/TransactionProcessing';
import { MailManager } from './pages/MailManager';
import { PrintShop } from './pages/PrintShop';
import { Profile } from './pages/Profile';
import { InitialOffer } from './pages/InitialOffer';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/manager/dashboard" element={<Dashboard />} />
        <Route path="/applications" element={<Applications />} />
        <Route path="/applications/new" element={<CreateApplication />} />
        <Route path="/applications/:id" element={<ApplicationDetails />} />
        <Route path="/documents" element={<DocumentManager />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/bureau" element={<BureauSystem />} />
        <Route path="/offer" element={<InitialOffer />} />
        <Route path="/card-management" element={<CardManagement />} />
        <Route path="/transactions" element={<TransactionProcessing />} />
        <Route path="/mail" element={<MailManager />} />
        <Route path="/print" element={<PrintShop />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
