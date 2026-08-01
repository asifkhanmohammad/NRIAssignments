# Movie Ticket Booking System (Full Stack Project) 🎬🎟️

A comprehensive, modern full-stack **Movie Ticket Booking System** built with **React.js (Vite)**, **Node.js**, **Express.js**, and **MySQL**. Featuring real-time seat locking, interactive 2D seating matrix, Razorpay/Stripe sandbox payment integration, instant PDF ticket generation with QR codes, and an Executive Admin Management Dashboard.

---

## 🌟 Key Features

### 👤 User Features
- **Authentication**: Registration, JWT login, Admin portal login, Forgot/Reset password.
- **Movie Browsing**: Filter movies by **City**, **Genre**, **Language**, **Now Showing**, and **Coming Soon** status.
- **Search**: Instant title and keyword search bar.
- **Movie Details**: View movie posters, ratings, synopsis, and watch official trailers.
- **Showtime Schedule**: Pick showtimes grouped by theatre format (IMAX, Dolby 3D, Gold Class) and date.
- **Interactive 2D Seat Selection**: Visual cinema seat map with curved screen, category pricing (Standard, Premium, VIP), and double-booking concurrency prevention.
- **Checkout & Payment**: Order summary breakdown, convenience fee calculation, promo coupon discount applier (`CINEPASS20`), and Razorpay / Stripe sandbox payment checkout.
- **PDF E-Tickets & QR Code**: Instant printable and downloadable PDF tickets with scannable entry gate QR codes.
- **Booking History**: Manage past ticket reservations, view status (Confirmed/Cancelled), and download tickets anytime.
- **User Profile**: Update profile avatar, name, phone, and account details.

### 🛡️ Admin Features
- **Executive Analytics Dashboard**: Real-time KPI statistics for Total Revenue, Confirmed Bookings, Active Movies, Registered Users, Recent Bookings, and Top Performing Movies.
- **Manage Movies**: Add, edit, and delete movies with poster image uploads, trailer embeds, and IMDb ratings.
- **Manage Theatres & Screens**: Add cinema multiplexes, add screens (IMAX 3D, Dolby), and auto-generate 2D seating layouts.
- **Schedule Shows**: Create showtimes linking movies to screens with date/time pickers and pricing.
- **User & Booking Directory**: View platform-wide users, booking history, and sales reports.

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React.js (Vite), Tailwind CSS, Lucide React Icons, React Router v6, Axios, jsPDF, QRCode.react, Canvas Confetti |
| **Backend** | Node.js, Express.js, JWT (`jsonwebtoken`), `bcryptjs`, Multer, CORS, Dotenv |
| **Database** | MySQL (Workbench) with Dual-Mode `mysql2` + automatic SQLite fallback for instant standalone testability |
| **Payment** | Razorpay & Stripe Sandbox Simulation APIs |

---

## 📁 Project Directory Structure

```
Movie-Ticket-Booking-System
├── backend
│   ├── config
│   │   └── db.js
│   ├── controllers
│   │   ├── adminController.js
│   │   ├── authController.js
│   │   ├── bookingController.js
│   │   ├── movieController.js
│   │   ├── paymentController.js
│   │   ├── seatController.js
│   │   ├── showController.js
│   │   └── theatreController.js
│   ├── middleware
│   │   ├── auth.js
│   │   └── upload.js
│   ├── routes
│   ├── server.js
│   ├── package.json
│   └── .env
├── frontend
│   ├── src
│   │   ├── components
│   │   │   ├── Footer.jsx
│   │   │   ├── MovieCard.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProtectedRoutes.jsx
│   │   │   ├── SeatLayout.jsx
│   │   │   └── TicketPDFModal.jsx
│   │   ├── context
│   │   │   ├── AuthContext.jsx
│   │   │   └── BookingContext.jsx
│   │   ├── pages
│   │   │   ├── Admin
│   │   │   ├── Auth
│   │   │   ├── BookingHistory.jsx
│   │   │   ├── BookingSuccess.jsx
│   │   │   ├── Checkout.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── MovieDetails.jsx
│   │   │   ├── Payment.jsx
│   │   │   ├── Profile.jsx
│   │   │   └── SeatSelection.jsx
│   │   ├── services
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
├── database
│   └── movie_booking_db.sql
└── README.md
```

---

## 🔑 Demo Credentials

| Role | Email | Password |
| :--- | :--- | :--- |
| **User** | `john@example.com` | `user123` |
| **Admin** | `admin@cinema.com` | `admin123` |

*Note: The login page includes convenient 1-click **"Fill Demo User"** and **"Fill Demo Admin"** buttons for effortless testing.*

---

## ⚡ Quick Start & Setup Guide

### 1. Database Setup (MySQL)
Execute the SQL script located in `database/movie_booking_db.sql` in MySQL Workbench or terminal:
```sql
SOURCE path/to/database/movie_booking_db.sql;
```

### 2. Backend Server Setup
```bash
cd backend
npm install
npm run dev
```
*Backend API will run at `http://localhost:5000`*

### 3. Frontend Web App Setup
```bash
cd frontend
npm install
npm run dev
```
*Frontend application will run at `http://localhost:3000`*

---

## 🔌 API Endpoints Summary

### Authentication (`/api/auth`)
- `POST /register`: User registration
- `POST /login`: User login
- `POST /admin-login`: Admin portal login
- `GET /profile`: Fetch profile
- `PUT /profile`: Update profile info & avatar

### Movies (`/api/movies`)
- `GET /`: Browse movies with city/genre/language/status filters
- `GET /:id`: Movie details
- `POST /`: Add movie (Admin)
- `PUT /:id`: Update movie (Admin)
- `DELETE /:id`: Delete movie (Admin)

### Seats & Bookings (`/api/seats`, `/api/bookings`)
- `GET /api/seats/show/:showId`: Interactive seat matrix & status
- `POST /api/bookings`: Confirm seat booking with concurrency lock
- `GET /api/bookings/history`: User booking history
- `DELETE /api/bookings/:id`: Cancel ticket reservation

### Admin Analytics (`/api/admin`)
- `GET /dashboard`: Executive stats, revenue, recent sales, top movies
- `GET /users`: Registered user directory
- `GET /bookings`: Master booking log
