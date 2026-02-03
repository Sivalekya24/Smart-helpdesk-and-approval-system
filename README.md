# 💼 SmartDesk — Helpdesk & Approval System

A fully functional, role-based **Helpdesk & Approval System** web application built with React. Features a polished dark-themed UI with dashboards, ticket management, approval workflows, user management, and analytics reports.

---

## 📂 Folder Structure

```
smartdesk/
├── public/
│   └── index.html                 # HTML entry point (loads fonts)
├── src/
│   ├── App.js                     # Root component — providers + routing
│   ├── index.js                   # React DOM entry point
│   ├── components/
│   │   ├── Sidebar.js             # Left navigation sidebar
│   │   └── Topbar.js              # Top search & action bar
│   ├── context/
│   │   ├── AuthContext.js         # Auth state (login / logout / role)
│   │   ├── DataContext.js         # Global data (tickets, approvals, CRUD)
│   │   └── ToastContext.js        # Toast notification system
│   ├── data/
│   │   └── mockData.js            # All seed data (users, tickets, approvals)
│   ├── pages/
│   │   ├── Login.js               # Role-selector login screen
│   │   ├── Dashboard.js           # Stats, charts, recent activity
│   │   ├── Tickets.js             # Ticket list + create modal
│   │   ├── TicketDetail.js        # Full ticket view + comments
│   │   ├── Approvals.js           # Approval list/kanban + actions
│   │   ├── Users.js               # Admin user management
│   │   └── Reports.js             # Analytics & charts
│   ├── styles/
│   │   └── global.css             # Full design system (all styles)
│   └── utils/
│       └── helpers.js             # Utility functions
├── package.json                   # Dependencies & scripts
├── setup.ps1                      # PowerShell auto-setup script
└── README.md                      # This file
```

---

## 🚀 Setup in VS Code (PowerShell)

### Option A — One-Command Setup (Recommended)
```powershell
# Open VS Code → Terminal → New Terminal (make sure it's PowerShell)
# Navigate to the project folder, then run:

powershell -ExecutionPolicy Bypass -File .\setup.ps1
```

### Option B — Manual Step-by-Step
```powershell
# 1. Open VS Code
# 2. Open the project folder: File → Open Folder → select smartdesk/
# 3. Open Terminal: Ctrl + ` (backtick)
# 4. Make sure terminal is PowerShell (click the dropdown if needed)

# 5. Install dependencies
npm install

# 6. Start the app
npm start

# 7. Browser auto-opens: http://localhost:3000
```

### Prerequisites
- **Node.js** (v16+) — download from [https://nodejs.org](https://nodejs.org)
- **VS Code** — download from [https://code.visualstudio.com](https://code.visualstudio.com)

---

## 👥 Role-Based Access

| Role       | Dashboard | Tickets          | Approvals              | Users | Reports |
|------------|-----------|------------------|------------------------|-------|---------|
| **Admin**  | ✓ Full    | ✓ All + manage   | ✓ All + approve/reject | ✓     | ✓       |
| **Manager**| ✓ Team    | ✓ Team tickets   | ✓ All + approve/reject | ✗     | ✓       |
| **Employee**| ✓ Own    | ✓ Own tickets    | ✓ Own requests only    | ✗     | ✗       |

---

## ✨ Features

### 🎫 Helpdesk (Tickets)
- **Create** tickets with title, description, category, and priority
- **Filter** by status, priority, and category
- **Search** across all ticket fields
- **Ticket Detail** view with full description, metadata, and comment thread
- **Status management** (Open → In Progress → Pending → Closed) — Admin only
- **Assign** tickets to team members — Admin only
- **Comments** — anyone can add comments on a ticket

### ✓ Approval Workflow
- **Create** approval requests (Software, Hardware, Travel, Budget, Leave, Training)
- **Table & Kanban views** — toggle between list and board layout
- **Approve / Reject** with optional comment — Manager & Admin
- **Detail panel** — click any request to see full info, amount, comments
- **Toast notifications** on every action

### 📊 Dashboard
- Real-time stat cards (Open Tickets, In Progress, Pending Approvals, Approved)
- **Category bar chart** with animated bars
- **Recent activity feed** showing latest updates across tickets & approvals
- Cards are clickable — navigate directly to relevant sections

### 📈 Reports
- Ticket breakdown by Status, Priority, and Category
- Approval breakdown by Type and Status
- Financial summary (Approved Spend vs Pending)
- All charts are live — update as you create/update tickets

### 👥 User Management (Admin)
- View all users with role, department, email
- Role summary cards (Total, Admins, Managers, Employees)

### 🌐 UI/UX
- Collapsible sidebar with active state indicators
- Global search in the top bar
- Toast notification system (success / error / info)
- Smooth page transitions and micro-interactions
- Fully responsive layout

---

## 🛠 Tech Stack

| Technology       | Purpose                          |
|------------------|----------------------------------|
| React 18         | UI framework                     |
| React Context    | State management (no Redux needed)|
| CSS Variables    | Design system / theming          |
| uuid             | Unique ID generation             |
| react-scripts    | Dev server + build tooling       |

---

## 📝 How to Customize

- **Add users** → Edit `src/data/mockData.js` → `USERS` array
- **Add tickets/approvals** → Edit the same file's `INITIAL_TICKETS` / `INITIAL_APPROVALS`
- **Change colors** → Edit CSS variables in `src/styles/global.css` (`:root`)
- **Add new pages** → Create in `src/pages/`, import in `App.js`, add nav item in `Sidebar.js`
- **Connect a backend** → Replace context functions in `DataContext.js` with API calls

---

*Built with React · No backend required · All data is in-memory*
