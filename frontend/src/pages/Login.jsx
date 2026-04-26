import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../api/client';

const ROLES = ['admin', 'manager', 'responder'];
const CREDS = {
  admin:     { email:'admin@disasteraid.in',   password:'admin123' },
  manager:   { email:'manager@disasteraid.in', password:'manager123' },
  responder: { email:'kiran@gov.in',           password:'resp123' },
};

export default function Login() {
  const { login } = useAuth();
  const navigate  = useNavigate();
  const [role,     setRole]     = useState('admin');
  const [email,    setEmail]    = useState(CREDS.admin.email);
  const [password, setPassword] = useState(CREDS.admin.password);
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState('');

  const handleRoleSelect = (r) => {
    setRole(r);
    setEmail(CREDS[r].email);
    setPassword(CREDS[r].password);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      const { data } = await API.post('/auth/login', { email, password });
      login(data.token, data.user);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-wrap">
      <div className="login-card">
        <div className="login-logo">
          <div className="login-logo-icon">🛡</div>
        </div>
        <h1 className="login-title">DisasterAid Portal</h1>
        <p className="login-sub">Secured by JWT · AES-256 · Zero Trust</p>

        <div className="role-select">
          {ROLES.map(r => (
            <button
              key={r}
              type="button"
              className={`role-btn ${role === r ? 'active' : ''}`}
              onClick={() => handleRoleSelect(r)}
            >
              {r.charAt(0).toUpperCase() + r.slice(1)}
            </button>
          ))}
        </div>

        {error && <div className="error-box">⚠ {error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-field">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className="form-input"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@disasteraid.in"
              required
            />
          </div>
          <div className="form-field">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-input"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width:'100%', padding:'11px', fontSize:'13px' }} disabled={loading}>
            {loading ? '🔄 Signing in…' : 'Sign In Securely'}
          </button>
        </form>

        <div className="security-tags">
          <span className="sec-tag">🔐 JWT Token</span>
          <span className="sec-tag">🔒 AES-256</span>
          <span className="sec-tag">🛡 HTTPS/TLS</span>
          <span className="sec-tag">✅ MFA Ready</span>
        </div>
      </div>
    </div>
  );
}
