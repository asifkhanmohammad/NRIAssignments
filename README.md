# 🍽️ L'Étoile Gourmet Bistro - Restaurant Table Reservation System

A full-stack **Restaurant Table Reservation System** built with React.js (Vite), Tailwind CSS, Node.js, Express.js, and MySQL.

---

## 🌟 Key Features

* **🔐 Authentication & RBAC**: JWT authentication with Role-Based Access Control (`Admin`, `Manager`, `Customer`).
* **🪑 Real-Time Table Availability**: Interactive dining table picker, capacity validation, status updates (`Available`, `Reserved`, `Occupied`, `Maintenance`).
* **📅 Reservation Engine**: Time-slot picker, guest count selection, double-booking conflict prevention, and automatic table assignment.
* **🧾 PDF Receipts & QR Codes**: Dynamic PDF receipt generation containing QR codes for host station check-ins.
* **📧 Automated Email Confirmations**: Nodemailer email dispatch for instant booking confirmations.
* **📊 Executive Dashboard**: Manager dashboard featuring Chart.js weekly trend lines, table status distribution dough-nuts, and KPI statistics.
* **🍽️ Food Menu Catalog**: Categorized menu, price search, availability toggles, and file uploads powered by Multer.
* **⭐ Customer Reviews & Ratings**: Star rating system, guest testimonials, and moderation controls.
* **⚡ Seamless Dual-Database Layer**: Native MySQL database scripts (`schema.sql` and `seed.sql`) with dynamic in-memory store fallback for out-of-the-box local execution.

---

## 🛠️ Tech Stack

### Frontend
* **Core**: React 18, Vite
* **Styling**: Tailwind CSS v4, Glassmorphism design system
* **Routing & Icons**: React Router DOM v6, Lucide React
* **HTTP & Notifications**: Axios, SweetAlert2
* **Charts & Analytics**: Chart.js, React-ChartJS-2

### Backend
* **Runtime**: Node.js, Express.js
* **Auth**: JWT (JSON Web Tokens), bcryptjs
* **Database**: MySQL (`mysql2` pool with fallback store)
* **File Processing**: Multer (Images), PDFKit & QRCode (Receipt generation)
* **Email Service**: Nodemailer

---

## 📁 Project Structure

```text
Restarunt Table Reservation System/
├── backend/
│   ├── config/          # Database configuration & dynamic fallback
│   ├── controllers/     # Auth, Tables, Reservations, Menu, Reviews, Dashboard
│   ├── middlewares/     # Auth, Multer upload, Error handling
│   ├── routes/          # Express router modules
│   ├── services/        # Email confirmation & PDF receipt generation
│   ├── uploads/         # Uploaded images storage
│   ├── .env             # Environment variables configuration
│   ├── server.js        # Express application bootstrap
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/  # Navbar, Footer, Sidebar, TableCard, MenuItemCard, Modals
│   │   ├── context/     # AuthContext & ReservationContext
│   │   ├── pages/       # Home, Menu, Reservation, MyReservations, Dashboard, Admin
│   │   ├── services/    # Axios API client
│   │   ├── styles/      # Tailwind CSS styling directives
│   │   └── App.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── database/
│   ├── schema.sql       # MySQL database structure & foreign keys
│   └── seed.sql         # Initial sample data seed script
├── postman/
│   └── restaurant_api.postman_collection.json
└── README.md
```

---

## 🚀 Quick Start Guide

### 1. Database Setup (MySQL)
Open your MySQL Workbench or MySQL CLI:
```sql
SOURCE database/schema.sql;
SOURCE database/seed.sql;
```

### 2. Backend Setup
Navigate to the `backend/` directory and install dependencies:
```bash
cd backend
npm install
npm run dev
```
The backend server runs on `http://localhost:5000`.

### 3. Frontend Setup
Open a new terminal, navigate to `frontend/` directory and start Vite:
```bash
cd frontend
npm install
npm run dev
```
The application will launch on `http://localhost:5173`.

---

## 🔑 Demo Accounts

| Role | Email | Password |
| :--- | :--- | :--- |
| **System Admin** | `admin@gourmetbistro.com` | `password123` |
| **Manager** | `manager@gourmetbistro.com` | `password123` |
| **Customer** | `john@example.com` | `password123` |

---

## 📡 API Endpoints Reference

### Authentication
* `POST /api/auth/register` - Create new user account
* `POST /api/auth/login` - Sign in and receive JWT token
* `GET /api/auth/profile` - Fetch current user info

### Tables
* `GET /api/tables` - List dining tables (filter by capacity/status)
* `POST /api/tables` - Add new table (Admin)
* `PUT /api/tables/:id` - Update table status/capacity (Admin)
* `DELETE /api/tables/:id` - Remove table (Admin)

### Reservations
* `GET /api/reservations` - List reservations (Customer or Admin)
* `POST /api/reservations` - Reserve table with conflict checks
* `PUT /api/reservations/:id` - Update status (`confirmed`, `completed`, `cancelled`)
* `GET /api/reservations/:id/receipt` - Download PDF receipt with QR Code

### Menu & Reviews
* `GET /api/menu` - Retrieve menu items with category filtering
* `POST /api/menu` - Add menu item with Multer image upload (Admin)
* `GET /api/reviews` - Fetch customer ratings
* `POST /api/reviews` - Submit review (Customer)

---

## 📜 License
This project is open-source and available under the ISC License.
