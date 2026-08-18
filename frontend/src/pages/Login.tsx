import React, { useState } from 'react';
import { Logo } from '../components/Logo';
import { Lock, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Login.css';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await axios.post('http://localhost:8080/api/auth/login', { username, password });
      if (res.data && res.data.accessToken) {
        localStorage.setItem('token', res.data.accessToken);
        localStorage.setItem('user', JSON.stringify(res.data.user));
        if (res.data.user.role === 'ROLE_MANAGER') {
          navigate('/manager/dashboard');
        } else {
          navigate('/dashboard');
        }
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Invalid username or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      {/* Left visual side */}
      <div className="login-left">
        <div className="login-left-bg"></div>
        {/* Subtle decorative circles */}
        <div className="login-circle-1"></div>
        <div className="login-circle-2"></div>
        <div className="login-left-content">
          <Logo className="login-logo-dark" darkBg={true} />
          <h1 className="login-title">Next Gen Onboarding System</h1>
          <p className="login-subtitle">
            Streamlined credit card processing for Sales Users and Managers.
          </p>
        </div>
      </div>

      {/* Right form side */}
      <div className="login-right">
        <div className="login-form-container">
          <div className="login-mobile-logo">
             <Logo />
          </div>
          
          <h2 className="login-form-title">Welcome Back</h2>
          <p className="login-form-subtitle">Please enter your details to sign in.</p>
          
          {error && (
            <div className="login-error">
              <p>{error}</p>
            </div>
          )}

          <form onSubmit={handleLogin} className="login-form">
            <div className="form-group">
              <label>Username</label>
              <div className="input-container">
                <div className="input-icon">
                  <User />
                </div>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="form-input"
                  placeholder="Enter your username"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Password</label>
              <div className="input-container">
                <div className="input-icon">
                  <Lock />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="form-input"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="login-submit"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
          
          <div className="login-footer">
            &copy; 2026 Standard Chartered. All rights reserved.
          </div>
        </div>
      </div>
    </div>
  );
};
