import React, { useState, useMemo } from 'react';
import Topbar from '../components/Topbar';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { timeAgo, statusClass, priorityClass, searchItems } from '../utils/helpers';
import { CATEGORIES, PRIORITIES, USERS } from '../data/mockData';
import TicketDetail from './TicketDetail';

const Tickets = () => {
  const { tickets, addTicket, getUserById } = useData();
  const { user, isAdmin } = useAuth();
  const toast = useToast();

  const [search, setSearch]           = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterPriority, setFilterPriority] = useState('All');
  const [filterCategory, setFilterCategory] = useState('All');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedTicket, setSelectedTicket]   = useState(null);

  // Filter & search
  const displayed = useMemo(() => {
    let list = isAdmin ? tickets : tickets.filter(t => t.createdBy === user?.id);
    list = searchItems(list, search);
    if (filterStatus !== 'All')   list = list.filter(t => t.status === filterStatus);
    if (filterPriority !== 'All') list = list.filter(t => t.priority === filterPriority);
    if (filterCategory !== 'All') list = list.filter(t => t.category === filterCategory);
    return list;
  }, [tickets, search, filterStatus, filterPriority, filterCategory, isAdmin, user]);

  // ---- Create Ticket ----
  const [form, setForm] = useState({ title: '', description: '', category: 'Hardware', priority: 'Medium' });
  const formChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleCreate = () => {
    if (!form.title.trim()) return;
    addTicket(form, user.id);
    setForm({ title: '', description: '', category: 'Hardware', priority: 'Medium' });
    setShowCreateModal(false);
    toast.success('Ticket Created', 'Your new ticket has been submitted.');
  };

  if (selectedTicket) return <TicketDetail ticket={selectedTicket} onBack={() => setSelectedTicket(null)} />;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <Topbar
        title="Tickets"
        search={search}
        onSearch={setSearch}
        onNewTicket={() => setShowCreateModal(true)}
      />

      <div className="page-body">
        <div className="page-header">
          <div>
            <h1>{isAdmin ? 'All Tickets' : 'My Tickets'}</h1>
            <p>{displayed.length} ticket{displayed.length !== 1 ? 's' : ''} found</p>
          </div>
        </div>

        {/* Filters */}
        <div className="filter-bar">
          <select className="form-select" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
            <option value="All">All Statuses</option>
            {['Open','In Progress','Pending','Closed'].map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <select className="form-select" value={filterPriority} onChange={e => setFilterPriority(e.target.value)}>
            <option value="All">All Priorities</option>
            {PRIORITIES.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
          <select className="form-select" value={filterCategory} onChange={e => setFilterCategory(e.target.value)}>
            <option value="All">All Categories</option>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          {(filterStatus !== 'All' || filterPriority !== 'All' || filterCategory !== 'All') && (
            <button className="btn btn-ghost btn-sm" onClick={() => { setFilterStatus('All'); setFilterPriority('All'); setFilterCategory('All'); }}>
              ✕ Clear
            </button>
          )}
        </div>

        {/* Table */}
        {displayed.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <p>No tickets match your filters.</p>
            <button className="btn btn-primary btn-sm" style={{ marginTop: 12 }} onClick={() => setShowCreateModal(true)}>+ Create Ticket</button>
          </div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Created By</th>
                  <th>Updated</th>
                </tr>
              </thead>
              <tbody>
                {displayed.map(t => {
                  const creator = getUserById(t.createdBy);
                  return (
                    <tr key={t.id} onClick={() => setSelectedTicket(t)} style={{ cursor: 'pointer' }}>
                      <td><span style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.8rem', color: '#38bdf8' }}>{t.id}</span></td>
                      <td style={{ maxWidth: 260 }}>
                        <div style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t.title}</div>
                        {t.comments?.length > 0 && <span style={{ fontSize: '0.72rem', color: '#64748b' }}>💬 {t.comments.length} comment{t.comments.length > 1 ? 's' : ''}</span>}
                      </td>
                      <td>{t.category}</td>
                      <td><span className={`badge ${priorityClass(t.priority)}`}>{t.priority}</span></td>
                      <td><span className={`badge ${statusClass(t.status)}`}>{t.status}</span></td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          {creator && <div className="user-avatar" style={{ background: creator.avatarColor, width: 24, height: 24, fontSize: '0.65rem' }}>{creator.avatar}</div>}
                          <span>{creator?.name}</span>
                        </div>
                      </td>
                      <td>{timeAgo(t.updatedAt)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ---- CREATE MODAL ---- */}
      {showCreateModal && (
        <div className="modal-overlay" onClick={() => setShowCreateModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>🎫 Create New Ticket</h2>
              <button className="modal-close" onClick={() => setShowCreateModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Title <span className="req">*</span></label>
                <input className="form-input" name="title" placeholder="Brief summary of the issue" value={form.title} onChange={formChange} />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea className="form-textarea" name="description" placeholder="Provide as much detail as possible…" value={form.description} onChange={formChange} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div className="form-group">
                  <label className="form-label">Category <span className="req">*</span></label>
                  <select className="form-select" name="category" value={form.category} onChange={formChange}>
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Priority <span className="req">*</span></label>
                  <select className="form-select" name="priority" value={form.priority} onChange={formChange}>
                    {PRIORITIES.map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowCreateModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleCreate} disabled={!form.title.trim()}>Submit Ticket</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tickets;
