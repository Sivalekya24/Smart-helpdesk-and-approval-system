import React, { useState, useMemo } from 'react';
import Topbar from '../components/Topbar';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { timeAgo, statusClass, formatCurrency, searchItems } from '../utils/helpers';
import { APPROVAL_TYPES, PRIORITIES } from '../data/mockData';

const Approvals = () => {
  const { approvals, addApproval, updateApprovalStatus, addApprovalComment, getUserById } = useData();
  const { user, isAdmin, isManager } = useAuth();
  const toast = useToast();

  const [search, setSearch]     = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [view, setView]         = useState('table'); // 'table' | 'kanban'
  const [showCreate, setShowCreate]     = useState(false);
  const [selected, setSelected]         = useState(null);
  const [actionModal, setActionModal]   = useState(null); // { approval, action: 'approve'|'reject' }

  // Form
  const [form, setForm] = useState({ type: 'Software Purchase', title: '', description: '', amount: '', priority: 'Medium' });
  const formChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  // Filtered list
  const displayed = useMemo(() => {
    let list = (isAdmin || isManager) ? approvals : approvals.filter(a => a.requestedBy === user?.id);
    list = searchItems(list, search);
    if (filterStatus !== 'All') list = list.filter(a => a.status === filterStatus);
    return list;
  }, [approvals, search, filterStatus, isAdmin, isManager, user]);

  // Create
  const handleCreate = () => {
    if (!form.title.trim()) return;
    addApproval({ ...form, amount: Number(form.amount) || 0 }, user.id);
    setForm({ type: 'Software Purchase', title: '', description: '', amount: '', priority: 'Medium' });
    setShowCreate(false);
    toast.success('Request Submitted', 'Your approval request has been created.');
  };

  // Approve / Reject
  const handleAction = () => {
    if (!actionModal) return;
    updateApprovalStatus(actionModal.approval.id, actionModal.action === 'approve' ? 'Approved' : 'Rejected', user.id);
    if (actionModal.comment?.trim()) {
      addApprovalComment(actionModal.approval.id, user.id, actionModal.comment);
    }
    toast.success(
      actionModal.action === 'approve' ? 'Approved ✓' : 'Rejected ✕',
      `APR ${actionModal.approval.id} has been ${actionModal.action === 'approve' ? 'approved' : 'rejected'}.`
    );
    setActionModal(null);
  };

  // ---- TABLE ROW ----
  const renderRow = (a) => {
    const requester = getUserById(a.requestedBy);
    return (
      <tr key={a.id} onClick={() => setSelected(a)} style={{ cursor: 'pointer' }}>
        <td><span style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.8rem', color: '#4ade80' }}>{a.id}</span></td>
        <td>
          <div style={{ fontWeight: 600, color: '#f1f5f9', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 220 }}>{a.title}</div>
          <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{a.type}</div>
        </td>
        <td>{a.amount ? formatCurrency(a.amount) : '—'}</td>
        <td>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {requester && <div className="user-avatar" style={{ background: requester.avatarColor, width: 24, height: 24, fontSize: '0.65rem' }}>{requester.avatar}</div>}
            <span>{requester?.name}</span>
          </div>
        </td>
        <td><span className={`badge ${statusClass(a.status)}`}>{a.status}</span></td>
        <td>{timeAgo(a.createdAt)}</td>
        <td>
          {(isAdmin || isManager) && a.status === 'Pending' && (
            <div style={{ display: 'flex', gap: 6 }} onClick={e => e.stopPropagation()}>
              <button className="btn btn-sm" style={{ background: 'rgba(74,222,128,0.15)', color: '#4ade80', border: '1px solid rgba(74,222,128,0.3)' }}
                onClick={() => setActionModal({ approval: a, action: 'approve', comment: '' })}>Approve</button>
              <button className="btn btn-sm btn-danger"
                onClick={() => setActionModal({ approval: a, action: 'reject', comment: '' })}>Reject</button>
            </div>
          )}
        </td>
      </tr>
    );
  };

  // ---- KANBAN ----
  const kanbanCols = ['Pending', 'Approved', 'Rejected'];
  const renderKanban = () => (
    <div className="approval-columns">
      {kanbanCols.map(col => {
        const items = displayed.filter(a => a.status === col);
        return (
          <div key={col}>
            <div className="approval-col-header">
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: col === 'Pending' ? '#fbbf24' : col === 'Approved' ? '#4ade80' : '#f87171', flexShrink: 0 }} />
              <h4>{col}</h4>
              <span className="approval-col-count">{items.length}</span>
            </div>
            <div className="approval-col" style={{ background: 'rgba(255,255,255,0.02)', borderRadius: '0 0 10px 10px', border: '1px solid rgba(255,255,255,0.07)', borderTop: 'none', padding: 8, minHeight: 100 }}>
              {items.length === 0 && <p style={{ fontSize: '0.78rem', color: '#64748b', textAlign: 'center', marginTop: 16 }}>No items</p>}
              {items.map(a => {
                const req = getUserById(a.requestedBy);
                return (
                  <div className="approval-card" key={a.id} onClick={() => setSelected(a)}>
                    <div className="approval-card-header">
                      <span style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.72rem', color: '#4ade80' }}>{a.id}</span>
                      {a.amount ? <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#38bdf8' }}>{formatCurrency(a.amount)}</span> : null}
                    </div>
                    <div className="approval-card-title">{a.title}</div>
                    <div style={{ fontSize: '0.72rem', color: '#64748b', marginTop: 4 }}>{a.type}</div>
                    <div className="approval-card-meta">
                      {req && <span>👤 {req.name}</span>}
                      <span>🕐 {timeAgo(a.createdAt)}</span>
                    </div>
                    {(isAdmin || isManager) && a.status === 'Pending' && (
                      <div style={{ display: 'flex', gap: 6, marginTop: 10 }} onClick={e => e.stopPropagation()}>
                        <button className="btn btn-sm" style={{ background: 'rgba(74,222,128,0.15)', color: '#4ade80', border: '1px solid rgba(74,222,128,0.3)', flex: 1 }}
                          onClick={() => setActionModal({ approval: a, action: 'approve', comment: '' })}>✓ Approve</button>
                        <button className="btn btn-sm btn-danger" style={{ flex: 1 }}
                          onClick={() => setActionModal({ approval: a, action: 'reject', comment: '' })}>✕ Reject</button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );

  // ---- SELECTED DETAIL PANEL ----
  const renderDetail = () => {
    if (!selected) return null;
    const latest = approvals.find(a => a.id === selected.id) || selected;
    const req = getUserById(latest.requestedBy);
    const approver = latest.approvedBy ? getUserById(latest.approvedBy) : null;
    return (
      <div className="modal-overlay" onClick={() => setSelected(null)}>
        <div className="modal" style={{ maxWidth: 600 }} onClick={e => e.stopPropagation()}>
          <div className="modal-header">
            <h2><span style={{ color: '#4ade80', fontFamily: 'Space Mono', fontSize: '0.9rem' }}>{latest.id}</span> — {latest.title}</h2>
            <button className="modal-close" onClick={() => setSelected(null)}>×</button>
          </div>
          <div className="modal-body">
            <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
              <span className={`badge ${statusClass(latest.status)}`}>{latest.status}</span>
              <span style={{ fontSize: '0.78rem', color: '#64748b' }}>{latest.type}</span>
            </div>
            <p style={{ marginBottom: 16, fontSize: '0.9rem' }}>{latest.description || 'No description provided.'}</p>

            {/* Meta */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px 20px', background: 'rgba(255,255,255,0.03)', borderRadius: 10, padding: 16, marginBottom: 16 }}>
              <div><div style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase' }}>Requested By</div><div style={{ fontSize: '0.84rem', color: '#cbd5e1', marginTop: 3 }}>{req?.name}</div></div>
              <div><div style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase' }}>Amount</div><div style={{ fontSize: '0.84rem', color: '#38bdf8', fontWeight: 700, marginTop: 3 }}>{latest.amount ? formatCurrency(latest.amount) : '—'}</div></div>
              <div><div style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase' }}>Decision By</div><div style={{ fontSize: '0.84rem', color: '#cbd5e1', marginTop: 3 }}>{approver?.name || '—'}</div></div>
              <div><div style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase' }}>Submitted</div><div style={{ fontSize: '0.84rem', color: '#cbd5e1', marginTop: 3 }}>{timeAgo(latest.createdAt)}</div></div>
            </div>

            {/* Comments */}
            {latest.comments?.length > 0 && (
              <div>
                <div style={{ fontSize: '0.82rem', color: '#94a3b8', fontWeight: 600, marginBottom: 8 }}>Comments</div>
                {latest.comments.map(c => {
                  const cu = getUserById(c.userId);
                  return (
                    <div style={{ display: 'flex', gap: 10, marginBottom: 12 }} key={c.id}>
                      <div className="user-avatar" style={{ background: cu?.avatarColor, width: 28, height: 28, fontSize: '0.65rem', flexShrink: 0 }}>{cu?.avatar}</div>
                      <div>
                        <div style={{ fontSize: '0.82rem', fontWeight: 600, color: '#f1f5f9' }}>{cu?.name} <span style={{ fontWeight: 400, color: '#64748b', fontSize: '0.72rem' }}>{timeAgo(c.createdAt)}</span></div>
                        <div style={{ fontSize: '0.84rem', color: '#94a3b8' }}>{c.text}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={() => setSelected(null)}>Close</button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <Topbar title="Approvals" search={search} onSearch={setSearch} onNewApproval={() => setShowCreate(true)} />

      <div className="page-body">
        <div className="page-header">
          <div>
            <h1>{(isAdmin || isManager) ? 'All Approvals' : 'My Requests'}</h1>
            <p>{displayed.length} request{displayed.length !== 1 ? 's' : ''} found</p>
          </div>
          {/* View toggle */}
          <div style={{ display: 'flex', gap: 4, background: 'rgba(255,255,255,0.06)', borderRadius: 8, padding: 3 }}>
            <button className={`btn btn-sm ${view === 'table' ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setView('table')}>📋 Table</button>
            <button className={`btn btn-sm ${view === 'kanban' ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setView('kanban')}>⊞ Kanban</button>
          </div>
        </div>

        {/* Filters */}
        <div className="filter-bar">
          <select className="form-select" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
            <option value="All">All Statuses</option>
            {['Pending','Approved','Rejected'].map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          {filterStatus !== 'All' && <button className="btn btn-ghost btn-sm" onClick={() => setFilterStatus('All')}>✕ Clear</button>}
        </div>

        {/* Content */}
        {displayed.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📮</div>
            <p>No approval requests found.</p>
            <button className="btn btn-primary btn-sm" style={{ marginTop: 12 }} onClick={() => setShowCreate(true)}>+ New Request</button>
          </div>
        ) : view === 'kanban' ? renderKanban() : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Amount</th>
                  <th>Requested By</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>{displayed.map(renderRow)}</tbody>
            </table>
          </div>
        )}
      </div>

      {/* ---- CREATE MODAL ---- */}
      {showCreate && (
        <div className="modal-overlay" onClick={() => setShowCreate(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>✓ New Approval Request</h2>
              <button className="modal-close" onClick={() => setShowCreate(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Request Type</label>
                <select className="form-select" name="type" value={form.type} onChange={formChange}>
                  {APPROVAL_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Title <span className="req">*</span></label>
                <input className="form-input" name="title" placeholder="E.g. Adobe Creative Cloud License" value={form.title} onChange={formChange} />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea className="form-textarea" name="description" placeholder="Explain why this is needed…" value={form.description} onChange={formChange} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div className="form-group">
                  <label className="form-label">Amount ($)</label>
                  <input className="form-input" name="amount" type="number" placeholder="0" value={form.amount} onChange={formChange} />
                </div>
                <div className="form-group">
                  <label className="form-label">Priority</label>
                  <select className="form-select" name="priority" value={form.priority} onChange={formChange}>
                    {PRIORITIES.map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowCreate(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleCreate} disabled={!form.title.trim()}>Submit Request</button>
            </div>
          </div>
        </div>
      )}

      {/* ---- APPROVE / REJECT MODAL ---- */}
      {actionModal && (
        <div className="modal-overlay" onClick={() => setActionModal(null)}>
          <div className="modal" style={{ maxWidth: 440 }} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{actionModal.action === 'approve' ? '✓ Approve Request' : '✕ Reject Request'}</h2>
              <button className="modal-close" onClick={() => setActionModal(null)}>×</button>
            </div>
            <div className="modal-body">
              <p style={{ marginBottom: 12, fontSize: '0.88rem' }}>
                Are you sure you want to <strong style={{ color: actionModal.action === 'approve' ? '#4ade80' : '#f87171' }}>{actionModal.action}</strong> the request <strong>{actionModal.approval.title}</strong>?
              </p>
              <div className="form-group">
                <label className="form-label">Comment (optional)</label>
                <textarea className="form-textarea" placeholder="Add a note…" value={actionModal.comment || ''} onChange={e => setActionModal(p => ({ ...p, comment: e.target.value }))} />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setActionModal(null)}>Cancel</button>
              <button className={`btn ${actionModal.action === 'approve' ? 'btn-primary' : 'btn-danger'}`} onClick={handleAction}>
                {actionModal.action === 'approve' ? '✓ Approve' : '✕ Reject'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ---- DETAIL PANEL ---- */}
      {renderDetail()}
    </div>
  );
};

export default Approvals;
