import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { BookingProvider } from './context/BookingContext';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { ProtectedRoute, AdminRoute } from './components/ProtectedRoutes';

import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';
import SeatSelection from './pages/SeatSelection';
import Checkout from './pages/Checkout';
import Payment from './pages/Payment';
import BookingSuccess from './pages/BookingSuccess';
import BookingHistory from './pages/BookingHistory';
import Profile from './pages/Profile';

import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import ForgotPassword from './pages/Auth/ForgotPassword';

import AdminDashboard from './pages/Admin/AdminDashboard';
import ManageMovies from './pages/Admin/ManageMovies';
import ManageTheatres from './pages/Admin/ManageTheatres';
import ManageShows from './pages/Admin/ManageShows';
import ManageUsers from './pages/Admin/ManageUsers';

export default function App() {
  return (
    <AuthProvider>
      <BookingProvider>
        <Router>
          <div className="flex flex-col min-h-screen bg-[#0b0f19] text-gray-100 selection:bg-red-600 selection:text-white">
            <Navbar />
            
            <main className="flex-1">
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/movie/:id" element={<MovieDetails />} />
                <Route path="/seats/:showId" element={<SeatSelection />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />

                {/* Protected User Routes */}
                <Route element={<ProtectedRoute />}>
                  <Route path="/checkout" element={<Checkout />} />
                  <Route path="/payment" element={<Payment />} />
                  <Route path="/booking-success" element={<BookingSuccess />} />
                  <Route path="/my-bookings" element={<BookingHistory />} />
                  <Route path="/profile" element={<Profile />} />
                </Route>

                {/* Protected Admin Routes */}
                <Route element={<AdminRoute />}>
                  <Route path="/admin" element={<AdminDashboard />} />
                  <Route path="/admin/movies" element={<ManageMovies />} />
                  <Route path="/admin/theatres" element={<ManageTheatres />} />
                  <Route path="/admin/shows" element={<ManageShows />} />
                  <Route path="/admin/users" element={<ManageUsers />} />
                </Route>
              </Routes>
            </main>

            <Footer />
          </div>
        </Router>
      </BookingProvider>
    </AuthProvider>
  );
}
