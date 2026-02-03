// ============================================
// SMARTDESK — MOCK DATA STORE
// ============================================

export const USERS = [
  { id: 1, name: "Alex Richardson", role: "admin", email: "alex.r@company.com", avatar: "AR", avatarColor: "#6366f1", department: "IT Operations" },
  { id: 2, name: "Sarah Mitchell", role: "manager", email: "sarah.m@company.com", avatar: "SM", avatarColor: "#ec4899", department: "Engineering" },
  { id: 3, name: "James Chen",     role: "employee", email: "james.c@company.com", avatar: "JC", avatarColor: "#14b8a6", department: "Marketing" },
  { id: 4, name: "Priya Patel",    role: "employee", email: "priya.p@company.com", avatar: "PP", avatarColor: "#f59e0b", department: "Sales" },
  { id: 5, name: "Mark Torres",    role: "employee", email: "mark.t@company.com", avatar: "MT", avatarColor: "#8b5cf6", department: "Engineering" },
  { id: 6, name: "Linda Zhao",     role: "manager", email: "linda.z@company.com", avatar: "LZ", avatarColor: "#06b6d4", department: "Sales" },
  { id: 7, name: "Tom Garcia",     role: "employee", email: "tom.g@company.com", avatar: "TG", avatarColor: "#10b981", department: "HR" },
  { id: 8, name: "Nina Wang",      role: "employee", email: "nina.w@company.com", avatar: "NW", avatarColor: "#f43f5e", department: "Marketing" },
];

export const DEPARTMENTS = ["IT Operations", "Engineering", "Marketing", "Sales", "HR", "Finance", "Legal", "Design"];
export const CATEGORIES = ["Hardware", "Software", "Network", "Access & Permissions", "Email & Communication", "Billing", "Other"];
export const PRIORITIES = ["High", "Medium", "Low"];

// ============================================
// TICKETS
// ============================================
const now = Date.now();
const day = 86400000;

export const INITIAL_TICKETS = [
  {
    id: "TK-1001",
    title: "Laptop screen flickering on Dell XPS",
    description: "My Dell XPS 15 screen has been flickering intermittently since yesterday morning. It happens every 10–15 minutes and lasts about 3 seconds. Already tried restarting — no luck.",
    category: "Hardware",
    priority: "High",
    status: "Open",
    createdBy: 3,
    assignedTo: null,
    createdAt: now - 2 * day,
    updatedAt: now - 1 * day,
    comments: [
      { id: 1, userId: 1, text: "Assigned to tier-2 hardware team. Will follow up by EOD.", createdAt: now - 18 * 3600000 },
    ]
  },
  {
    id: "TK-1002",
    title: "VPN disconnecting every 30 minutes",
    description: "The corporate VPN (Cisco AnyConnect) keeps dropping after about 30 minutes of usage. This started happening after the firmware update on Monday.",
    category: "Network",
    priority: "High",
    status: "In Progress",
    createdBy: 5,
    assignedTo: 1,
    createdAt: now - 5 * day,
    updatedAt: now - 6 * 3600000,
    comments: [
      { id: 2, userId: 1, text: "Investigating the AnyConnect session logs. Seems like a token refresh issue.", createdAt: now - 4 * day },
      { id: 3, userId: 5, text: "Still happening. Happened 3 times during the call this morning.", createdAt: now - 1 * day },
    ]
  },
  {
    id: "TK-1003",
    title: "Need admin access to staging environment",
    description: "Require admin-level access to the staging server for the upcoming product launch testing. My current access is read-only.",
    category: "Access & Permissions",
    priority: "Medium",
    status: "Pending",
    createdBy: 7,
    assignedTo: 1,
    createdAt: now - 3 * day,
    updatedAt: now - 2 * day,
    comments: []
  },
  {
    id: "TK-1004",
    title: "Outlook not syncing emails on mobile",
    description: "Outlook app on iPhone stopped syncing new emails. The desktop version works fine. Tried removing and re-adding the account — same issue.",
    category: "Email & Communication",
    priority: "Medium",
    status: "Open",
    createdBy: 4,
    assignedTo: null,
    createdAt: now - 1 * day,
    updatedAt: now - 1 * day,
    comments: []
  },
  {
    id: "TK-1005",
    title: "Printer on 3rd floor not working",
    description: "The color printer (HP LaserJet Pro) on the 3rd floor is showing a paper jam error even though the tray is empty and clear.",
    category: "Hardware",
    priority: "Low",
    status: "Closed",
    createdBy: 8,
    assignedTo: 1,
    createdAt: now - 8 * day,
    updatedAt: now - 6 * day,
    comments: [
      { id: 4, userId: 1, text: "Fixed. There was a small piece of torn paper stuck in the rear feed tray.", createdAt: now - 6 * day },
    ]
  },
  {
    id: "TK-1006",
    title: "License renewal for Adobe Creative Cloud",
    description: "Our Adobe CC team license (10 users) expires on Feb 28. Need to initiate the renewal process before it lapses.",
    category: "Software",
    priority: "High",
    status: "Pending",
    createdBy: 8,
    assignedTo: 1,
    createdAt: now - 2 * day,
    updatedAt: now - 2 * day,
    comments: [
      { id: 5, userId: 1, text: "Escalated to procurement. Will update once renewal quote is received.", createdAt: now - 1.5 * day },
    ]
  },
  {
    id: "TK-1007",
    title: "Zoom meetings dropping for entire team",
    description: "All Zoom meetings with the design team drop after 20 minutes. This is affecting cross-team collaboration badly.",
    category: "Network",
    priority: "High",
    status: "In Progress",
    createdBy: 4,
    assignedTo: 1,
    createdAt: now - 4 * day,
    updatedAt: now - 12 * 3600000,
    comments: [
      { id: 6, userId: 1, text: "Network team is looking into bandwidth allocation for video calls.", createdAt: now - 3 * day },
    ]
  },
  {
    id: "TK-1008",
    title: "Request new monitor — dual setup",
    description: "Need a second monitor for my workstation. Currently only have a single 24-inch display which makes multitasking difficult.",
    category: "Hardware",
    priority: "Low",
    status: "Open",
    createdBy: 5,
    assignedTo: null,
    createdAt: now - 1 * day,
    updatedAt: now - 1 * day,
    comments: []
  },
];

// ============================================
// APPROVAL REQUESTS
// ============================================
export const APPROVAL_TYPES = ["Software Purchase", "Hardware Request", "Travel Expense", "Budget Allocation", "Leave Request", "Training Course"];

export const INITIAL_APPROVALS = [
  {
    id: "APR-2001",
    type: "Software Purchase",
    title: "Slack Business+ Subscription (Annual)",
    description: "Upgrading from Free to Business+ plan for the entire org. Includes unlimited integrations, screen sharing, and compliance features.",
    requestedBy: 3,
    approvedBy: null,
    amount: 12600,
    status: "Pending",
    priority: "Medium",
    createdAt: now - 3 * day,
    updatedAt: now - 3 * day,
    comments: []
  },
  {
    id: "APR-2002",
    type: "Hardware Request",
    title: "MacBook Pro 16\" for New Hire",
    description: "New engineering hire starting next Monday needs a MacBook Pro 16\" with M3 Pro chip, 32GB RAM.",
    requestedBy: 5,
    approvedBy: 2,
    amount: 2499,
    status: "Approved",
    priority: "High",
    createdAt: now - 5 * day,
    updatedAt: now - 4 * day,
    comments: [
      { id: 10, userId: 2, text: "Approved. Please coordinate with procurement.", createdAt: now - 4 * day }
    ]
  },
  {
    id: "APR-2003",
    type: "Travel Expense",
    title: "SF Tech Summit — March 2026",
    description: "Attending the annual SF Tech Summit. Includes flight, hotel (2 nights), and registration fee.",
    requestedBy: 7,
    approvedBy: null,
    amount: 3200,
    status: "Pending",
    priority: "Low",
    createdAt: now - 2 * day,
    updatedAt: now - 2 * day,
    comments: []
  },
  {
    id: "APR-2004",
    type: "Budget Allocation",
    title: "Q1 Marketing Campaign Budget",
    description: "Request $15,000 allocation for the Q1 digital marketing campaign including ads, content creation, and analytics tools.",
    requestedBy: 8,
    approvedBy: 6,
    amount: 15000,
    status: "Approved",
    priority: "High",
    createdAt: now - 7 * day,
    updatedAt: now - 5 * day,
    comments: [
      { id: 11, userId: 6, text: "Approved. Ensure monthly spend reports are submitted.", createdAt: now - 5 * day }
    ]
  },
  {
    id: "APR-2005",
    type: "Training Course",
    title: "AWS Solutions Architect Certification",
    description: "Enrolling in the AWS Solutions Architect Associate certification program (online, self-paced, 3 months).",
    requestedBy: 5,
    approvedBy: null,
    amount: 800,
    status: "Pending",
    priority: "Medium",
    createdAt: now - 1 * day,
    updatedAt: now - 1 * day,
    comments: []
  },
  {
    id: "APR-2006",
    type: "Leave Request",
    title: "Annual Leave — Feb 20–24",
    description: "Requesting 5 days of annual leave for personal travel. All current tasks will be handed over before departure.",
    requestedBy: 4,
    approvedBy: 6,
    amount: 0,
    status: "Rejected",
    priority: "Low",
    createdAt: now - 4 * day,
    updatedAt: now - 3 * day,
    comments: [
      { id: 12, userId: 6, text: "Rejected due to critical project deadline in the same period. Please reschedule.", createdAt: now - 3 * day }
    ]
  },
  {
    id: "APR-2007",
    type: "Software Purchase",
    title: "Figma Enterprise License",
    description: "Upgrading the design team's Figma license from Professional to Enterprise for advanced security and admin controls.",
    requestedBy: 8,
    approvedBy: null,
    amount: 5400,
    status: "Pending",
    priority: "High",
    createdAt: now - 1 * day,
    updatedAt: now - 1 * day,
    comments: []
  },
];
