import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';

const NAV = {
  admin: [
    { section: 'Overview', items: [
      { key: 'dashboard',    label: 'Dashboard',       icon: '⊞' },
    ]},
    { section: 'Helpdesk', items: [
      { key: 'tickets',      label: 'All Tickets',     icon: '🎫', badge: 'tickets' },
      { key: 'ticket-detail',label: 'Ticket Detail',   icon: null }, // hidden nav
    ]},
    { section: 'Approvals', items: [
      { key: 'approvals',    label: 'All Approvals',   icon: '✓', badge: 'approvals' },
    ]},
    { section: 'System', items: [
      { key: 'users',        label: 'Users',           icon: '👥' },
      { key: 'reports',      label: 'Reports',         icon: '📊' },
    ]},
  ],
  manager: [
    { section: 'Overview', items: [
      { key: 'dashboard',    label: 'Dashboard',       icon: '⊞' },
    ]},
    { section: 'Helpdesk', items: [
      { key: 'tickets',      label: 'Team Tickets',    icon: '🎫', badge: 'tickets' },
    ]},
    { section: 'Approvals', items: [
      { key: 'approvals',    label: 'Approvals',       icon: '✓', badge: 'approvals' },
    ]},
    { section: 'Reports', items: [
      { key: 'reports',      label: 'Reports',         icon: '📊' },
    ]},
  ],
  employee: [
    { section: 'Overview', items: [
      { key: 'dashboard',    label: 'Dashboard',       icon: '⊞' },
    ]},
    { section: 'Helpdesk', items: [
      { key: 'tickets',      label: 'My Tickets',      icon: '🎫' },
    ]},
    { section: 'Approvals', items: [
      { key: 'approvals',    label: 'My Approvals',    icon: '✓' },
    ]},
  ],
};

const Sidebar = ({ collapsed, onToggle, activePage, onNavigate }) => {
  const { user, logout } = useAuth();
  const { tickets, approvals } = useData();

  const pendingTickets  = tickets.filter(t => t.status === 'Open' || t.status === 'Pending').length;
  const pendingApprovals = approvals.filter(a => a.status === 'Pending').length;

  const badgeCounts = { tickets: pendingTickets, approvals: pendingApprovals };

  const sections = NAV[user?.role] || NAV.employee;

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="logo-icon">💼</div>
        <span className="logo-text">SmartDesk</span>
      </div>

      {/* Collapse toggle */}
      <button className="sidebar-toggle" onClick={onToggle}>
        {collapsed ? '›' : '‹'}
      </button>

      {/* Navigation */}
      <nav className="sidebar-nav">
        {sections.map((section) => (
          <React.Fragment key={section.section}>
            <div className="nav-section-label">{section.section}</div>
            {section.items
              .filter(item => item.icon) // hide detail routes
              .map(item => (
                <div
                  key={item.key}
                  className={`nav-item ${activePage === item.key ? 'active' : ''}`}
                  onClick={() => onNavigate(item.key)}
                >
                  <span className="nav-icon">{item.icon}</span>
                  <span className="nav-label">{item.label}</span>
                  {item.badge && badgeCounts[item.badge] > 0 && (
                    <span className="nav-badge">{badgeCounts[item.badge]}</span>
                  )}
                </div>
              ))
            }
          </React.Fragment>
        ))}
      </nav>

      {/* User footer */}
      <footer className="sidebar-footer">
        <div className="user-card" onClick={logout}>
          <div className="user-avatar" style={{ background: user?.avatarColor }}>
            {user?.avatar}
          </div>
          <div className="user-info">
            <div className="user-name">{user?.name}</div>
            <div className="user-role">{user?.role?.charAt(0).toUpperCase() + user?.role?.slice(1)} · Logout</div>
          </div>
        </div>
      </footer>
    </aside>
  );
};

export default Sidebar;
