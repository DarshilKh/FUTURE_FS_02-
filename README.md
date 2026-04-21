# 🚀 Mini CRM — Client Lead Management System

> Built for **Future Interns – Full Stack Web Development Task 2**  
> By: Darshil Khandelwal | CIN: FIT/APR26/FS15010

---

## 📋 Overview

A full-stack Client Lead Management System (Mini CRM) that helps businesses manage leads from website contact forms — track status, add follow-up notes, and monitor conversions through an analytics dashboard.

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19 + Vite |
| Backend | Node.js + Express |
| Database | MongoDB (Mongoose) |
| Auth | JWT (JSON Web Tokens) |
| Charts | Recharts |
| Icons | Lucide React |

---

## ✅ Features

- 🔐 **Secure Admin Login** — JWT-based authentication
- 📋 **Lead Management** — Add, view, edit, delete leads
- 🔄 **Status Tracking** — new → contacted → converted → lost
- 📝 **Notes & Follow-ups** — Add timestamped notes per lead
- 📊 **Analytics Dashboard** — Charts for lead trends, status breakdown, source tracking
- 🔍 **Search & Filter** — Filter by name, email, status, source
- 📅 **Follow-up Dates** — Schedule and track follow-ups
- 🌐 **Public API** — Endpoint to receive leads from any contact form

---

## 🚀 Setup Instructions

### Prerequisites

Make sure these are installed on your machine:

- **Node.js** (v18 or higher) → https://nodejs.org
- **MongoDB** (local) → https://www.mongodb.com/try/download/community  
  OR use **MongoDB Atlas** (free cloud) → https://cloud.mongodb.com
- **Git** → https://git-scm.com

---

### Step 1 — Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/FUTURE_FS_02.git
cd FUTURE_FS_02
```

---

### Step 2 — Backend Setup

```bash
cd backend
npm install
```

Create your `.env` file:

```bash
cp .env.example .env
```

Edit `.env` with your values:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/minicrm
JWT_SECRET=change_this_to_something_secret
JWT_EXPIRES_IN=7d
ADMIN_EMAIL=admin@crm.com
ADMIN_PASSWORD=admin123
```

> **Using MongoDB Atlas?** Replace `MONGO_URI` with your Atlas connection string.

Start the backend:

```bash
npm run dev     # development (with auto-reload)
# or
npm start       # production
```

✅ You should see:
```
✅ MongoDB Connected
✅ Default admin created: admin@crm.com
🚀 Server running on http://localhost:5000
```

---

### Step 3 — Frontend Setup

Open a **new terminal**:

```bash
cd frontend
npm install
npm run dev
```

✅ Open your browser at: **http://localhost:5173**

---

### Step 4 — Login

Use the default admin credentials:

```
Email:    admin@crm.com
Password: admin123
```

> ⚠️ Change these in your `.env` file before deploying!

---

## 📁 Project Structure

```
mini-crm/
├── backend/
│   ├── models/
│   │   ├── Admin.js          # Admin user schema
│   │   └── Lead.js           # Lead schema with notes
│   ├── routes/
│   │   ├── auth.js           # Login & token verification
│   │   ├── leads.js          # Full CRUD + notes API
│   │   └── analytics.js      # Dashboard stats API
│   ├── middleware/
│   │   └── auth.js           # JWT middleware
│   ├── server.js             # Express app entry point
│   ├── .env.example          # Environment variable template
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.jsx    # Sidebar + nav
│   │   │   └── AddLeadModal.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Dashboard.jsx # Analytics + charts
│   │   │   ├── Leads.jsx     # Lead list + filters
│   │   │   └── LeadDetail.jsx # Edit lead + notes
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── utils/
│   │   │   └── api.js        # Axios instance
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   └── vite.config.js
│
└── README.md
```

---

## 🔌 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Admin login |
| GET | `/api/auth/verify` | Verify token |

### Leads (require auth)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/leads` | List leads (search/filter/paginate) |
| POST | `/api/leads` | Create new lead |
| GET | `/api/leads/:id` | Get lead details |
| PUT | `/api/leads/:id` | Update lead |
| PATCH | `/api/leads/:id/status` | Quick status update |
| DELETE | `/api/leads/:id` | Delete lead |
| POST | `/api/leads/:id/notes` | Add note |
| DELETE | `/api/leads/:id/notes/:noteId` | Delete note |

### Public (no auth needed)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/leads/public/submit` | Submit from contact form |

### Analytics (require auth)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/analytics/summary` | Dashboard stats |

---

## 🌐 Using the Public API

You can POST leads from any contact form on any website:

```js
fetch('http://localhost:5000/api/leads/public/submit', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+91 98765 43210',
    source: 'Website',
    message: 'Interested in your services'
  })
});
```

---

## 🔗 GitHub Repository

Repository: `FUTURE_FS_02`  
Naming format: `FUTURE_FS_TaskNumber` (as per Future Interns guidelines)

---

## 👤 Author

**Darshil Khandelwal**  
BCA Student @ VIPS (GGSIPU)  
Full Stack Web Development Intern @ Future Interns  
CIN: FIT/APR26/FS15010
