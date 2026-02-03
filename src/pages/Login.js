import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const { login } = useAuth();
  const [selected, setSelected] = useState(null);

  const roles = [
    { key: 'admin',    label: 'Admin',    icon: '👑', desc: 'Full system access' },
    { key: 'manager',  label: 'Manager',  icon: '📋', desc: 'Approve & manage' },
    { key: 'employee', label: 'Employee', icon: '👤', desc: 'Submit & track' },
  ];

  return (
    <div className="login-page">
      <div className="login-card">
        {/* Logo */}
        <div className="login-logo">
          <div className="logo-icon">💼</div>
          <h1>SmartDesk</h1>
          <p>Helpdesk & Approval System</p>
        </div>

        {/* Role selector */}
        <div style={{ marginBottom: 8 }}>
          <label style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 600, display: 'block', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Select your role
          </label>
          <div className="role-selector">
            {roles.map(r => (
              <button
                key={r.key}
                className={`role-btn ${selected === r.key ? 'active' : ''}`}
                onClick={() => setSelected(r.key)}
              >
                <span className="role-icon">{r.icon}</span>
                {r.label}
                <div style={{ fontSize: '0.66rem', fontWeight: 400, color: selected === r.key ? '#38bdf8' : '#64748b', marginTop: 3 }}>{r.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Login button */}
        <button
          className="btn btn-primary"
          onClick={() => selected && login(selected)}
          disabled={!selected}
          style={{ opacity: selected ? 1 : 0.5, cursor: selected ? 'pointer' : 'not-allowed' }}
        >
          {selected ? `Sign In as ${roles.find(r => r.key === selected)?.label}` : 'Select a Role'}
        </button>

        {/* Footer hint */}
        <div style={{ marginTop: 24, textAlign: 'center' }}>
          <p style={{ fontSize: '0.72rem', color: '#64748b', lineHeight: 1.6 }}>
            This is a demo application.<br />
            Each role shows a different view of the system.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
