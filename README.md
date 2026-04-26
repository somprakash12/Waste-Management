# ♻️ WasteManage — Smart Waste Management System

> A full-stack web application for reporting and tracking waste complaints — built as a CA2 college project.

---

## 🚀 Features

- 📸 **Report Waste** — Upload photo + location of any waste issue
- 📡 **Real-Time Tracking** — Follow your complaint (Pending → In Progress → Completed)
- 🛡️ **JWT Auth** — Secure login/register for citizens and admins
- 🧹 **Admin Panel** — View all reports, update status, add notes, delete entries
- 📊 **Stats Dashboard** — Total, Pending, In Progress, Completed counts
- ♻️ **Waste Categories** — Dry, Wet, Hazardous, Medical, E-Waste, Other

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML, CSS, Vanilla JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongoose) |
| Auth | JWT (jsonwebtoken) + bcryptjs |
| File Uploads | Multer |

---

## ▶️ How to Run

### Prerequisites
- [Node.js](https://nodejs.org) installed
- [MongoDB](https://www.mongodb.com/try/download/community) running locally **OR** a [MongoDB Atlas](https://www.mongodb.com/atlas) free cluster

### Steps

1. **Clone the repo**
   ```bash
   git clone https://github.com/YOUR_USERNAME/waste-manage.git
   cd waste-manage
   ```

2. **Create a `.env` file** in the root folder:
   ```env
   MONGO_URI=mongodb://localhost:27017/waste_manage
   JWT_SECRET=your_secret_key_here
   PORT=5000
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Run the app**
   ```bash
   npm run app
   ```
   Or simply double-click **`RUN.bat`** (Windows only)

5. Open **http://localhost:5000** in your browser

---

## 📁 Project Structure

```
waste-manage/
├── public/              # Frontend (HTML, CSS, JS)
│   ├── index.html       # Home page
│   ├── login.html       # Login page
│   ├── register.html    # Register page
│   ├── report.html      # Submit waste report
│   ├── status.html      # Track report status
│   ├── dashboard.html   # User dashboard
│   ├── admin.html       # Admin panel
│   ├── css/style.css    # Global styles
│   └── js/              # Frontend JS (api.js, app.js)
├── server/              # Backend
│   ├── index.js         # Entry point
│   ├── models/          # Mongoose schemas (User, Report)
│   ├── routes/          # API routes (auth, reports)
│   └── middleware/      # JWT auth guard, file upload
├── .env                 # Environment variables (NOT uploaded)
├── .gitignore
├── package.json
└── RUN.bat              # One-click launcher (Windows)
```

---

## 👤 User Roles

| Role | Capabilities |
|------|-------------|
| **User** | Register, Login, Submit reports, Track own reports |
| **Admin** | All user powers + View all reports, Update status, Delete reports |

> To create an admin: Register with `role: admin` via the API or set it directly in MongoDB.

---

## 📝 API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | ❌ | Register new user |
| POST | `/api/auth/login` | ❌ | Login |
| GET | `/api/auth/me` | ✅ User | Get profile |
| POST | `/api/reports` | ✅ User | Submit report |
| GET | `/api/reports/my` | ✅ User | My reports |
| GET | `/api/reports` | ✅ Admin | All reports |
| GET | `/api/reports/stats` | ✅ Admin | Stats summary |
| PATCH | `/api/reports/:id/status` | ✅ Admin | Update status |
| DELETE | `/api/reports/:id` | ✅ Admin | Delete report |

---

*Built for CA2 Project — Smart Waste Management System*
