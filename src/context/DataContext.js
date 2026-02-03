import React, { createContext, useContext, useState, useCallback } from 'react';
import { INITIAL_TICKETS, INITIAL_APPROVALS, USERS } from '../data/mockData';
import { v4 as uuid } from 'uuid';

const DataContext = createContext(null);
export const useData = () => useContext(DataContext);

export const DataProvider = ({ children }) => {
  const [tickets,   setTickets]   = useState(INITIAL_TICKETS);
  const [approvals, setApprovals] = useState(INITIAL_APPROVALS);

  // ---- helpers ----
  const getUserName = useCallback((id) => {
    const u = USERS.find(u => u.id === id);
    return u ? u.name : 'Unknown';
  }, []);

  const getUserById = useCallback((id) => USERS.find(u => u.id === id), []);

  // ============ TICKETS ============
  const addTicket = useCallback((ticket, userId) => {
    const newTicket = {
      ...ticket,
      id: `TK-${1000 + tickets.length + 1}`,
      status: 'Open',
      createdBy: userId,
      assignedTo: null,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      comments: [],
    };
    setTickets(prev => [newTicket, ...prev]);
    return newTicket;
  }, [tickets.length]);

  const updateTicketStatus = useCallback((ticketId, status) => {
    setTickets(prev =>
      prev.map(t => t.id === ticketId ? { ...t, status, updatedAt: Date.now() } : t)
    );
  }, []);

  const assignTicket = useCallback((ticketId, assignedTo) => {
    setTickets(prev =>
      prev.map(t => t.id === ticketId ? { ...t, assignedTo, updatedAt: Date.now() } : t)
    );
  }, []);

  const addTicketComment = useCallback((ticketId, userId, text) => {
    setTickets(prev =>
      prev.map(t =>
        t.id === ticketId
          ? { ...t, comments: [...t.comments, { id: Date.now(), userId, text, createdAt: Date.now() }], updatedAt: Date.now() }
          : t
      )
    );
  }, []);

  // ============ APPROVALS ============
  const addApproval = useCallback((approval, userId) => {
    const newApproval = {
      ...approval,
      id: `APR-${2000 + approvals.length + 1}`,
      status: 'Pending',
      requestedBy: userId,
      approvedBy: null,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      comments: [],
    };
    setApprovals(prev => [newApproval, ...prev]);
    return newApproval;
  }, [approvals.length]);

  const updateApprovalStatus = useCallback((approvalId, status, approverUserId) => {
    setApprovals(prev =>
      prev.map(a =>
        a.id === approvalId
          ? { ...a, status, approvedBy: approverUserId, updatedAt: Date.now() }
          : a
      )
    );
  }, []);

  const addApprovalComment = useCallback((approvalId, userId, text) => {
    setApprovals(prev =>
      prev.map(a =>
        a.id === approvalId
          ? { ...a, comments: [...a.comments, { id: Date.now(), userId, text, createdAt: Date.now() }], updatedAt: Date.now() }
          : a
      )
    );
  }, []);

  return (
    <DataContext.Provider value={{
      tickets, approvals,
      getUserName, getUserById,
      addTicket, updateTicketStatus, assignTicket, addTicketComment,
      addApproval, updateApprovalStatus, addApprovalComment,
    }}>
      {children}
    </DataContext.Provider>
  );
};
