import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { timeAgo, statusClass, priorityClass, formatDate } from '../utils/helpers';
import { USERS } from '../data/mockData';

const TicketDetail = ({ ticket: initialTicket, onBack }) => {
  const { tickets, updateTicketStatus, assignTicket, addTicketComment, getUserById } = useData();
  const { user, isAdmin } = useAuth();
  const toast = useToast();
  const [comment, setComment] = useState('');

  // Always read from latest state
  const ticket = tickets.find(t => t.id === initialTicket.id) || initialTicket;

  const creator  = getUserById(ticket.createdBy);
  const assignee = ticket.assignedTo ? getUserById(ticket.assignedTo) : null;

  const handleStatusChange = (newStatus) => {
    updateTicketStatus(ticket.id, newStatus);
    toast.success('Status Updated', `Ticket ${ticket.id} is now "${newStatus}".`);
  };

  const handleAssign = (e) => {
    const val = e.target.value;
    assignTicket(ticket.id, val ? Number(val) : null);
    toast.info('Assigned', val ? `Assigned to ${getUserById(Number(val))?.name}` : 'Unassigned');
  };

  const handleComment = () => {
    if (!comment.trim()) return;
    addTicketComment(ticket.id, user.id, comment.trim());
    setComment('');
    toast.success('Comment Added', 'Your comment has been posted.');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      {/* Mini topbar */}
      <header className="topbar">
        <button className="btn btn-ghost btn-sm" onClick={onBack}>← Back</button>
        <span className="topbar-title" style={{ marginLeft: 8 }}>{ticket.id}</span>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 8, alignItems: 'center' }}>
          <span className={`badge ${statusClass(ticket.status)}`}>{ticket.status}</span>
          <span className={`badge ${priorityClass(ticket.priority)}`}>{ticket.priority}</span>
        </div>
      </header>

      <div className="page-body">
        <div className="detail-grid">
          {/* Left — main content */}
          <div>
            <h1 style={{ fontSize: '1.45rem', marginBottom: 8 }}>{ticket.title}</h1>
            <p style={{ color: '#94a3b8', lineHeight: 1.7, fontSize: '0.92rem' }}>{ticket.description}</p>

            {/* Status action buttons */}
            {isAdmin && (
              <div style={{ display: 'flex', gap: 8, marginTop: 20, flexWrap: 'wrap' }}>
                {['Open', 'In Progress', 'Pending', 'Closed'].map(s => (
                  <button
                    key={s}
                    className={`btn btn-sm ${ticket.status === s ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => handleStatusChange(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {/* Comments section */}
            <div style={{ marginTop: 32 }}>
              <h3 style={{ fontSize: '0.95rem', marginBottom: 12 }}>💬 Comments ({ticket.comments?.length || 0})</h3>

              <div className="comment-list">
                {ticket.comments?.length === 0 && (
                  <p style={{ color: '#64748b', fontSize: '0.85rem' }}>No comments yet.</p>
                )}
                {ticket.comments?.map(c => {
                  const cUser = getUserById(c.userId);
                  return (
                    <div className="comment" key={c.id}>
                      <div className="comment-avatar" style={{ background: cUser?.avatarColor || '#6366f1' }}>{cUser?.avatar || '?'}</div>
                      <div className="comment-body">
                        <div className="comment-meta">
                          <span className="comment-author">{cUser?.name || 'Unknown'}</span>
                          <span className="comment-time">{timeAgo(c.createdAt)}</span>
                        </div>
                        <div className="comment-text">{c.text}</div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Add comment */}
              <div className="comment-input-row" style={{ marginTop: 20 }}>
                <div className="comment-avatar" style={{ background: user?.avatarColor, flexShrink: 0 }}>{user?.avatar}</div>
                <input
                  className="form-input"
                  placeholder="Write a comment…"
                  value={comment}
                  onChange={e => setComment(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleComment()}
                />
                <button className="btn btn-primary btn-sm" onClick={handleComment}>Post</button>
              </div>
            </div>
          </div>

          {/* Right — meta sidebar */}
          <div className="detail-meta">
            <div className="card">
              <div className="card-header"><h3>Details</h3></div>
              <div>
                <div className="meta-item">
                  <span className="meta-label">Status</span>
                  <span className={`badge ${statusClass(ticket.status)}`}>{ticket.status}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">Priority</span>
                  <span className={`badge ${priorityClass(ticket.priority)}`}>{ticket.priority}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">Category</span>
                  <span style={{ fontSize: '0.85rem', color: '#cbd5e1' }}>{ticket.category}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">Created By</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <div className="user-avatar" style={{ background: creator?.avatarColor, width: 24, height: 24, fontSize: '0.65rem' }}>{creator?.avatar}</div>
                    <span style={{ fontSize: '0.84rem', color: '#cbd5e1' }}>{creator?.name}</span>
                  </div>
                </div>

                {/* Assignee (admin only) */}
                {isAdmin && (
                  <div className="meta-item" style={{ alignItems: 'flex-start', flexDirection: 'column', gap: 6 }}>
                    <span className="meta-label">Assigned To</span>
                    <select className="form-select" value={ticket.assignedTo || ''} onChange={handleAssign} style={{ fontSize: '0.82rem', padding: '6px 10px' }}>
                      <option value="">— Unassigned</option>
                      {USERS.filter(u => u.role === 'admin').map(u => (
                        <option key={u.id} value={u.id}>{u.name}</option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="meta-item">
                  <span className="meta-label">Created</span>
                  <span style={{ fontSize: '0.78rem', color: '#94a3b8' }}>{formatDate(ticket.createdAt)}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">Updated</span>
                  <span style={{ fontSize: '0.78rem', color: '#94a3b8' }}>{formatDate(ticket.updatedAt)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicketDetail;
