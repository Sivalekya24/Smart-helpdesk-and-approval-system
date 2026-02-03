import React from 'react';
import Topbar from '../components/Topbar';
import { USERS, DEPARTMENTS } from '../data/mockData';

const Users = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <Topbar title="Users" />

      <div className="page-body">
        <div className="page-header">
          <div>
            <h1>User Management</h1>
            <p>View and manage all users in the system</p>
          </div>
        </div>

        {/* Role summary cards */}
        <div className="stats-grid" style={{ marginBottom: 24 }}>
          <div className="stat-card blue">
            <div className="stat-label">Total Users</div>
            <div className="stat-value">{USERS.length}</div>
            <div className="stat-change">Active in system</div>
          </div>
          <div className="stat-card green">
            <div className="stat-label">Admins</div>
            <div className="stat-value">{USERS.filter(u => u.role === 'admin').length}</div>
            <div className="stat-change">Full access</div>
          </div>
          <div className="stat-card purple">
            <div className="stat-label">Managers</div>
            <div className="stat-value">{USERS.filter(u => u.role === 'manager').length}</div>
            <div className="stat-change">Can approve</div>
          </div>
          <div className="stat-card amber">
            <div className="stat-label">Employees</div>
            <div className="stat-value">{USERS.filter(u => u.role === 'employee').length}</div>
            <div className="stat-change">Standard access</div>
          </div>
        </div>

        {/* Users table */}
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Department</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {USERS.map((u, i) => (
                <tr key={u.id}>
                  <td style={{ color: '#64748b', fontFamily: 'Space Mono, monospace', fontSize: '0.78rem' }}>{String(i + 1).padStart(2, '0')}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div className="user-avatar" style={{ background: u.avatarColor, width: 34, height: 34, fontSize: '0.78rem' }}>{u.avatar}</div>
                      <div>
                        <div style={{ fontWeight: 600, color: '#f1f5f9' }}>{u.name}</div>
                        <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>{u.email}</td>
                  <td>
                    <span className={`badge ${u.role === 'admin' ? 'badge-open' : u.role === 'manager' ? 'badge-in-progress' : 'badge-pending'}`}>
                      {u.role.charAt(0).toUpperCase() + u.role.slice(1)}
                    </span>
                  </td>
                  <td>{u.department}</td>
                  <td>
                    <span className="badge badge-approved">Active</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Users;
