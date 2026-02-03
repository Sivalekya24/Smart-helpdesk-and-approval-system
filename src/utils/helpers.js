// ============================================
// SMARTDESK — UTILITY FUNCTIONS
// ============================================

/**
 * Format a timestamp into a human-readable relative time
 */
export const timeAgo = (timestamp) => {
  const seconds = Math.floor((Date.now() - timestamp) / 1000);
  if (seconds < 60) return 'Just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

/**
 * Format timestamp as a full date string
 */
export const formatDate = (timestamp) => {
  return new Date(timestamp).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
  });
};

/**
 * Format number as currency
 */
export const formatCurrency = (amount) => {
  if (!amount) return '$0';
  return '$' + amount.toLocaleString('en-US');
};

/**
 * Get CSS class for a status badge
 */
export const statusClass = (status) => {
  const map = {
    'Open': 'badge-open',
    'In Progress': 'badge-in-progress',
    'Pending': 'badge-pending',
    'Approved': 'badge-approved',
    'Rejected': 'badge-rejected',
    'Closed': 'badge-closed',
  };
  return map[status] || 'badge-closed';
};

/**
 * Get CSS class for a priority badge
 */
export const priorityClass = (priority) => {
  const map = { High: 'badge-high', Medium: 'badge-medium', Low: 'badge-low' };
  return map[priority] || 'badge-low';
};

/**
 * Generic text search across object string values
 */
export const searchItems = (items, query) => {
  if (!query?.trim()) return items;
  const q = query.toLowerCase();
  return items.filter(item =>
    Object.values(item).some(val =>
      typeof val === 'string' && val.toLowerCase().includes(q)
    )
  );
};
