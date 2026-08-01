import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ReservationProvider } from './context/ReservationContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ReservationModal from './components/ReservationModal';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Menu from './pages/Menu';
import Reservation from './pages/Reservation';
import MyReservations from './pages/MyReservations';
import Reviews from './pages/Reviews';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ManageTables from './pages/ManageTables';
import ManageMenu from './pages/ManageMenu';
import ManageReservations from './pages/ManageReservations';
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';

function App() {
  return (
    <AuthProvider>
      <ReservationProvider>
        <Router>
          <div className="min-h-screen flex flex-col justify-between bg-slate-950 text-slate-100">
            <Navbar />
            
            <div className="flex-1">
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/menu" element={<Menu />} />
                <Route path="/reservation" element={<Reservation />} />
                <Route path="/reviews" element={<Reviews />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Customer Protected Routes */}
                <Route
                  path="/my-reservations"
                  element={
                    <ProtectedRoute>
                      <MyReservations />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/profile"
                  element={
                    <ProtectedRoute>
                      <Profile />
                    </ProtectedRoute>
                  }
                />

                {/* Admin & Manager Dashboard Protected Routes */}
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute requireAdmin>
                      <Dashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/dashboard/tables"
                  element={
                    <ProtectedRoute requireAdmin>
                      <ManageTables />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/dashboard/menu"
                  element={
                    <ProtectedRoute requireAdmin>
                      <ManageMenu />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/dashboard/reservations"
                  element={
                    <ProtectedRoute requireAdmin>
                      <ManageReservations />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/dashboard/reviews"
                  element={
                    <ProtectedRoute requireAdmin>
                      <Reviews />
                    </ProtectedRoute>
                  }
                />

                {/* 404 Route */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </div>

            <Footer />
            <ReservationModal />
          </div>
        </Router>
      </ReservationProvider>
    </AuthProvider>
  );
}

export default App;
