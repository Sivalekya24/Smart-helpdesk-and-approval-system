import React from 'react';
import Topbar from '../components/Topbar';
import { useData } from '../context/DataContext';

const Reports = () => {
  const { tickets, approvals } = useData();

  // ---- Ticket Stats ----
  const ticketByStatus = {};
  tickets.forEach(t => { ticketByStatus[t.status] = (ticketByStatus[t.status] || 0) + 1; });

  const ticketByPriority = {};
  tickets.forEach(t => { ticketByPriority[t.priority] = (ticketByPriority[t.priority] || 0) + 1; });

  const ticketByCategory = {};
  tickets.forEach(t => { ticketByCategory[t.category] = (ticketByCategory[t.category] || 0) + 1; });

  // ---- Approval Stats ----
  const approvalByStatus = {};
  approvals.forEach(a => { approvalByStatus[a.status] = (approvalByStatus[a.status] || 0) + 1; });

  const approvalByType = {};
  approvals.forEach(a => { approvalByType[a.type] = (approvalByType[a.type] || 0) + 1; });

  const totalApprovalAmount = approvals.filter(a => a.status === 'Approved').reduce((s, a) => s + (a.amount || 0), 0);
  const pendingApprovalAmount = approvals.filter(a => a.status === 'Pending').reduce((s, a) => s + (a.amount || 0), 0);

  // ---- Chart helpers ----
  const BarChart = ({ data, colors, maxVal }) => {
    const max = maxVal || Math.max(...Object.values(data), 1);
    return Object.entries(data).sort((a, b) => b[1] - a[1]).map(([label, value]) => (
      <div className="chart-row" key={label}>
        <span className="chart-label" title={label}>{label.length > 12 ? label.slice(0, 11) + '…' : label}</span>
        <div className="chart-bar-bg">
          <div className="chart-bar" style={{ width: `${(value / max) * 100}%`, background: (colors && colors[label]) || '#38bdf8' }} />
        </div>
        <span className="chart-value">{value}</span>
      </div>
    ));
  };

  const statusColors = { Open: '#38bdf8', 'In Progress': '#c084fc', Pending: '#fbbf24', Closed: '#94a3b8' };
  const priorityColors = { High: '#f87171', Medium: '#fbbf24', Low: '#4ade80' };
  const catColors = { Hardware: '#38bdf8', Software: '#c084fc', Network: '#f472b6', 'Access & Permissions': '#4ade80', 'Email & Communication': '#fbbf24', Billing: '#fb923c', Other: '#94a3b8' };
  const approvalStatusColors = { Pending: '#fbbf24', Approved: '#4ade80', Rejected: '#f87171' };
  const typeColors = { 'Software Purchase': '#38bdf8', 'Hardware Request': '#c084fc', 'Travel Expense': '#fb923c', 'Budget Allocation': '#4ade80', 'Leave Request': '#fbbf24', 'Training Course': '#f472b6' };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <Topbar title="Reports" />

      <div className="page-body">
        <div className="page-header">
          <div>
            <h1>📊 Reports & Analytics</h1>
            <p>Overview of helpdesk and approval performance</p>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="stats-grid" style={{ marginBottom: 24 }}>
          <div className="stat-card blue">
            <div className="stat-label">Total Tickets</div>
            <div className="stat-value">{tickets.length}</div>
            <div className="stat-change">All time</div>
          </div>
          <div className="stat-card green">
            <div className="stat-label">Resolution Rate</div>
            <div className="stat-value">{tickets.length ? Math.round((ticketByStatus['Closed'] || 0) / tickets.length * 100) : 0}%</div>
            <div className="stat-change">Closed / Total</div>
          </div>
          <div className="stat-card purple">
            <div className="stat-label">Total Requests</div>
            <div className="stat-value">{approvals.length}</div>
            <div className="stat-change">All time</div>
          </div>
          <div className="stat-card amber">
            <div className="stat-label">Approved Spend</div>
            <div className="stat-value">${(totalApprovalAmount / 1000).toFixed(1)}k</div>
            <div className="stat-change">${(pendingApprovalAmount / 1000).toFixed(1)}k pending</div>
          </div>
        </div>

        {/* 2x2 Chart Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <div className="card">
            <div className="card-header"><h3>Tickets by Status</h3></div>
            <BarChart data={ticketByStatus} colors={statusColors} />
          </div>
          <div className="card">
            <div className="card-header"><h3>Tickets by Priority</h3></div>
            <BarChart data={ticketByPriority} colors={priorityColors} />
          </div>
          <div className="card">
            <div className="card-header"><h3>Tickets by Category</h3></div>
            <BarChart data={ticketByCategory} colors={catColors} />
          </div>
          <div className="card">
            <div className="card-header"><h3>Approvals by Type</h3></div>
            <BarChart data={approvalByType} colors={typeColors} />
          </div>
        </div>

        {/* Approval status pie-like summary */}
        <div className="card" style={{ marginTop: 20 }}>
          <div className="card-header"><h3>Approval Breakdown</h3></div>
          <div style={{ display: 'flex', gap: 40, flexWrap: 'wrap', marginTop: 8 }}>
            {Object.entries(approvalByStatus).map(([status, count]) => (
              <div key={status} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 48, height: 48, borderRadius: '50%', background: approvalStatusColors[status] + '22', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ color: approvalStatusColors[status], fontWeight: 700, fontFamily: 'Space Mono', fontSize: '0.9rem' }}>{count}</span>
                </div>
                <div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 600, color: '#f1f5f9' }}>{status}</div>
                  <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{Math.round(count / approvals.length * 100)}% of total</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
