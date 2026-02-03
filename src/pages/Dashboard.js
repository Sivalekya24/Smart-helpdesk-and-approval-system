import React from 'react';
import Topbar from '../components/Topbar';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { timeAgo, formatCurrency } from '../utils/helpers';

const Dashboard = ({ onNavigate }) => {
  const { tickets, approvals, getUserName } = useData();
  const { user, isAdmin } = useAuth();

  // ---- Stats computation ----
  const myTickets     = isAdmin ? tickets : tickets.filter(t => t.createdBy === user?.id);
  const myApprovals   = isAdmin ? approvals : approvals.filter(a => a.requestedBy === user?.id);

  const openCount     = myTickets.filter(t => t.status === 'Open').length;
  const inProgressCnt = myTickets.filter(t => t.status === 'In Progress').length;
  const pendingAppr   = myApprovals.filter(a => a.status === 'Pending').length;
  const approvedCnt   = myApprovals.filter(a => a.status === 'Approved').length;

  // ---- Category breakdown (all tickets) ----
  const catCounts = {};
  tickets.forEach(t => { catCounts[t.category] = (catCounts[t.category] || 0) + 1; });
  const maxCat = Math.max(...Object.values(catCounts), 1);
  const catColors = { Hardware: '#38bdf8', Software: '#c084fc', Network: '#f472b6', 'Access & Permissions': '#4ade80', 'Email & Communication': '#fbbf24', Billing: '#fb923c', Other: '#94a3b8' };

  // ---- Recent activity (latest tickets + approvals merged) ----
  const recentItems = [
    ...tickets.map(t => ({ ...t, _type: 'ticket' })),
    ...approvals.map(a => ({ ...a, _type: 'approval', createdBy: a.requestedBy })),
  ]
    .sort((a, b) => b.updatedAt - a.updatedAt)
    .slice(0, 7);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <Topbar title="Dashboard" />

      <div className="page-body">
        {/* Header */}
        <div className="page-header">
          <div>
            <h1>Welcome back, {user?.name?.split(' ')[0]} 👋</h1>
            <p>Here's what's happening across {isAdmin ? 'the organization' : 'your workspace'} today.</p>
          </div>
        </div>

        {/* Stat Cards */}
        <div className="stats-grid">
          <div className="stat-card blue" onClick={() => onNavigate('tickets')} style={{ cursor: 'pointer' }}>
            <div className="stat-label">Open Tickets</div>
            <div className="stat-value">{openCount}</div>
            <div className="stat-change">🎫 Awaiting attention</div>
          </div>
          <div className="stat-card purple">
            <div className="stat-label">In Progress</div>
            <div className="stat-value">{inProgressCnt}</div>
            <div className="stat-change">🔄 Being worked on</div>
          </div>
          <div className="stat-card amber" onClick={() => onNavigate('approvals')} style={{ cursor: 'pointer' }}>
            <div className="stat-label">Pending Approvals</div>
            <div className="stat-value">{pendingAppr}</div>
            <div className="stat-change">⏳ Waiting decision</div>
          </div>
          <div className="stat-card green">
            <div className="stat-label">Approved</div>
            <div className="stat-value">{approvedCnt}</div>
            <div className="stat-change">✓ Completed</div>
          </div>
        </div>

        {/* Two-column: Chart + Recent Activity */}
        <div className="two-col">
          {/* Category Chart */}
          <div className="card">
            <div className="card-header">
              <h3>Tickets by Category</h3>
              <span style={{ fontSize: '0.75rem', color: '#64748b' }}>{tickets.length} total</span>
            </div>
            <div style={{ marginTop: 4 }}>
              {Object.entries(catCounts)
                .sort((a, b) => b[1] - a[1])
                .map(([cat, count]) => (
                  <div className="chart-row" key={cat}>
                    <span className="chart-label" title={cat}>{cat.length > 12 ? cat.slice(0, 11) + '…' : cat}</span>
                    <div className="chart-bar-bg">
                      <div className="chart-bar" style={{ width: `${(count / maxCat) * 100}%`, background: catColors[cat] || '#94a3b8' }} />
                    </div>
                    <span className="chart-value">{count}</span>
                  </div>
                ))
              }
            </div>
          </div>

          {/* Recent Activity */}
          <div className="card">
            <div className="card-header">
              <h3>Recent Activity</h3>
              <button className="btn btn-ghost btn-sm" onClick={() => onNavigate('tickets')}>View All →</button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {recentItems.map((item, i) => (
                <div
                  key={item.id + i}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 12,
                    padding: '11px 0',
                    borderBottom: i < recentItems.length - 1 ? '1px solid rgba(255,255,255,0.07)' : 'none',
                    cursor: 'pointer'
                  }}
                  onClick={() => onNavigate(item._type === 'ticket' ? 'tickets' : 'approvals')}
                >
                  <div style={{
                    width: 36, height: 36, borderRadius: 8,
                    background: item._type === 'ticket' ? 'rgba(56,189,248,0.12)' : 'rgba(74,222,128,0.12)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', flexShrink: 0
                  }}>
                    {item._type === 'ticket' ? '🎫' : '✓'}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: '0.84rem', color: '#f1f5f9', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {item.id} — {item.title}
                    </div>
                    <div style={{ fontSize: '0.73rem', color: '#64748b', marginTop: 2 }}>
                      by {getUserName(item.createdBy)} · {timeAgo(item.updatedAt)}
                    </div>
                  </div>
                  <span className={`badge ${item._type === 'ticket' ? (item.status === 'Open' ? 'badge-open' : item.status === 'In Progress' ? 'badge-in-progress' : 'badge-closed') : (item.status === 'Pending' ? 'badge-pending' : item.status === 'Approved' ? 'badge-approved' : 'badge-rejected')}`}>
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
