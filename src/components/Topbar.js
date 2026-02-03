import React, { useState } from 'react';

const Topbar = ({ title, search, onSearch, onNewTicket, onNewApproval, activePage }) => {
  const [notifOpen, setNotifOpen] = useState(false);

  return (
    <header className="topbar">
      <span className="topbar-title">{title}</span>

      {/* Search */}
      <div className="topbar-search">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search tickets, requests..."
          value={search || ''}
          onChange={e => onSearch && onSearch(e.target.value)}
        />
      </div>

      {/* Actions */}
      <div className="topbar-actions">
        {/* Notifications */}
        <button className="topbar-btn" onClick={() => setNotifOpen(!notifOpen)} style={{ position: 'relative' }}>
          🔔
          <span className="notif-dot" />
          {notifOpen && (
            <div style={{
              position: 'absolute', top: '100%', right: 0, marginTop: 8,
              width: 280, background: '#111827', border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: 12, boxShadow: '0 8px 32px rgba(0,0,0,0.4)', padding: 12, zIndex: 200
            }}>
              <div style={{ fontWeight: 600, fontSize: '0.82rem', marginBottom: 10, color: '#f1f5f9' }}>Notifications</div>
              {[
                { text: 'TK-1002 updated by Admin', time: '2h ago', color: '#38bdf8' },
                { text: 'APR-2002 has been Approved', time: '1d ago', color: '#4ade80' },
                { text: 'TK-1006 awaiting your action', time: '2d ago', color: '#fbbf24' },
              ].map((n, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'flex-start', gap: 8,
                  padding: '8px 0', borderBottom: i < 2 ? '1px solid rgba(255,255,255,0.07)' : 'none'
                }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: n.color, marginTop: 6, flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>{n.text}</div>
                    <div style={{ fontSize: '0.7rem', color: '#64748b', marginTop: 2 }}>{n.time}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </button>

        {/* New Ticket */}
        {onNewTicket && (
          <button className="btn btn-primary btn-sm" onClick={onNewTicket}>
            + New Ticket
          </button>
        )}
        {/* New Approval */}
        {onNewApproval && (
          <button className="btn btn-primary btn-sm" onClick={onNewApproval}>
            + New Request
          </button>
        )}
      </div>
    </header>
  );
};

export default Topbar;
