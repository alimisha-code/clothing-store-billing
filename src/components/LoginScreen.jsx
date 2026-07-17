import React, { useState } from 'react';
import { Store, Lock, User, Key, Eye, EyeOff, LogIn, ShieldCheck } from 'lucide-react';

export default function LoginScreen({ onLogin, shopSettings }) {
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Preset demo accounts
  const DEFAULT_USERS = [
    { id: 'admin', password: 'admin123', name: 'Store Admin', role: 'Admin' },
    { id: 'biller', password: 'biller123', name: 'Cashier Biller', role: 'Biller' }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    const matchedUser = DEFAULT_USERS.find(
      u => u.id.toLowerCase() === userId.trim().toLowerCase() && u.password === password
    );

    if (matchedUser) {
      onLogin(matchedUser);
    } else {
      setErrorMsg('Invalid User ID or Password. Try admin / admin123 or biller / biller123');
    }
  };

  const fillDemoUser = (userObj) => {
    setUserId(userObj.id);
    setPassword(userObj.password);
    setErrorMsg('');
  };

  return (
    <div style={{
      minHeight: '100vh',
      width: '100vw',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'radial-gradient(circle at top left, #1e1b4b, #0f172a, #020617)',
      padding: '1.5rem'
    }}>
      <div style={{
        background: 'rgba(30, 41, 59, 0.85)',
        backdropFilter: 'blur(16px)',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius-lg)',
        padding: '2.5rem',
        width: '100%',
        maxWidth: '440px',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.6)'
      }}>
        {/* Brand Header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{
            width: '60px',
            height: '60px',
            background: 'linear-gradient(135deg, #6366f1, #a855f7)',
            borderRadius: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1rem auto',
            color: '#ffffff',
            boxShadow: '0 10px 25px rgba(99, 102, 241, 0.4)'
          }}>
            <Store size={32} />
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#f8fafc', marginBottom: '0.25rem' }}>
            {shopSettings.shopName || 'CLOTHING STORE POS'}
          </h2>
          <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
            Sign in to access billing & store management
          </p>
        </div>

        {errorMsg && (
          <div style={{
            background: 'rgba(239, 68, 68, 0.15)',
            border: '1px solid var(--danger)',
            color: '#fca5a5',
            padding: '0.75rem',
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.8rem',
            marginBottom: '1.25rem',
            textAlign: 'center'
          }}>
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group" style={{ marginBottom: '1.25rem' }}>
            <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <User size={15} color="var(--accent-primary)" />
              User ID / Username
            </label>
            <input
              type="text"
              className="input-field"
              placeholder="e.g., admin or biller"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              required
              style={{ padding: '0.75rem 1rem' }}
            />
          </div>

          <div className="form-group" style={{ marginBottom: '1.5rem' }}>
            <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Lock size={15} color="var(--accent-primary)" />
              Password
            </label>
            <div style={{ position: 'relative' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                className="input-field"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{ padding: '0.75rem 2.5rem 0.75rem 1rem' }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '10px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  color: 'var(--text-muted)',
                  cursor: 'pointer'
                }}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="checkout-btn"
            style={{ width: '100%', marginBottom: '1.5rem' }}
          >
            <LogIn size={20} />
            Login to POS System
          </button>
        </form>

        {/* Demo Credentials Helper */}
        <div style={{
          borderTop: '1px solid var(--border-color)',
          paddingTop: '1.25rem',
          textAlign: 'center'
        }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.75rem' }}>
            Quick Demo Login Accounts:
          </span>
          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
            <button
              type="button"
              className="cat-pill active"
              onClick={() => fillDemoUser(DEFAULT_USERS[0])}
              style={{ fontSize: '0.75rem', padding: '0.4rem 0.8rem' }}
            >
              👑 Admin (admin / admin123)
            </button>
            <button
              type="button"
              className="cat-pill"
              onClick={() => fillDemoUser(DEFAULT_USERS[1])}
              style={{ fontSize: '0.75rem', padding: '0.4rem 0.8rem' }}
            >
              💳 Biller (biller / biller123)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
