import React, { useContext, useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { BookingContext } from '../context/BookingContext';
import api from '../services/api';
import { Film, MapPin, Search, User, LogOut, Shield, Ticket, Menu, X } from 'lucide-react';

export default function Navbar() {
  const { user, logout, isAdmin } = useContext(AuthContext);
  const { selectedCity, setCity } = useContext(BookingContext);
  const [cities, setCities] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCities();
  }, []);

  const fetchCities = async () => {
    try {
      const res = await api.get('/movies/meta/filters');
      if (res.data && res.data.cities) {
        setCities(res.data.cities);
      }
    } catch (err) {
      console.error('Failed to load cities');
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 glass-nav border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-red-600 to-amber-500 flex items-center justify-center glow-red group-hover:scale-105 transition-transform duration-300">
              <Film className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black tracking-wider text-white">
                CINE<span className="text-red-600">PASS</span>
              </span>
              <span className="text-[10px] tracking-widest uppercase text-gray-400 font-semibold -mt-1">
                Cinema Booking System
              </span>
            </div>
          </Link>

          {/* Search & Location Bar (Desktop) */}
          <div className="hidden md:flex items-center space-x-4 flex-1 max-w-xl mx-8">
            
            {/* City Selector */}
            <div className="relative flex items-center bg-[#131b2e] border border-gray-700/60 rounded-xl px-3 py-2 text-sm text-gray-200 focus-within:border-red-500 transition-colors">
              <MapPin className="w-4 h-4 text-red-500 mr-2 flex-shrink-0" />
              <select
                value={selectedCity}
                onChange={(e) => setCity(e.target.value)}
                className="bg-transparent border-none text-gray-200 font-medium focus:outline-none cursor-pointer pr-4"
              >
                {cities.length > 0 ? (
                  cities.map(c => (
                    <option key={c.CityID} value={c.CityID} className="bg-[#131b2e] text-white">
                      {c.CityName}
                    </option>
                  ))
                ) : (
                  <option value="1" className="bg-[#131b2e] text-white">New York</option>
                )}
              </select>
            </div>

            {/* Search Input */}
            <form onSubmit={handleSearchSubmit} className="flex-1 relative">
              <input
                type="text"
                placeholder="Search movies, genres..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#131b2e] border border-gray-700/60 rounded-xl pl-10 pr-4 py-2 text-sm text-gray-200 placeholder-gray-400 focus:outline-none focus:border-red-500 transition-colors"
              />
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
            </form>
          </div>

          {/* Right Navigation & User Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-sm font-semibold text-gray-300 hover:text-white transition-colors">
              Movies
            </Link>

            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center space-x-3 bg-[#131b2e] hover:bg-[#1a253f] border border-gray-700/60 px-3 py-1.5 rounded-xl transition-all"
                >
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-red-600 to-amber-500 text-white font-bold flex items-center justify-center text-sm uppercase">
                    {user.name ? user.name[0] : 'U'}
                  </div>
                  <span className="text-sm font-medium text-gray-200">{user.name}</span>
                </button>

                {userDropdownOpen && (
                  <div className="absolute right-0 mt-3 w-56 glass-card rounded-2xl shadow-2xl py-2 z-50 border border-gray-700/80">
                    <div className="px-4 py-2 border-b border-gray-800">
                      <p className="text-sm font-bold text-white">{user.name}</p>
                      <p className="text-xs text-gray-400 truncate">{user.email}</p>
                      <span className="inline-block mt-1 px-2 py-0.5 text-[10px] uppercase font-bold bg-red-950 text-red-400 rounded-full border border-red-800">
                        {user.role || 'User'}
                      </span>
                    </div>

                    <Link
                      to="/my-bookings"
                      onClick={() => setUserDropdownOpen(false)}
                      className="flex items-center px-4 py-2.5 text-sm text-gray-300 hover:bg-gray-800/60 hover:text-white transition-colors"
                    >
                      <Ticket className="w-4 h-4 mr-3 text-red-500" /> My Bookings
                    </Link>

                    <Link
                      to="/profile"
                      onClick={() => setUserDropdownOpen(false)}
                      className="flex items-center px-4 py-2.5 text-sm text-gray-300 hover:bg-gray-800/60 hover:text-white transition-colors"
                    >
                      <User className="w-4 h-4 mr-3 text-amber-500" /> Account Profile
                    </Link>

                    {isAdmin && (
                      <Link
                        to="/admin"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center px-4 py-2.5 text-sm text-amber-400 font-semibold hover:bg-amber-950/40 transition-colors"
                      >
                        <Shield className="w-4 h-4 mr-3 text-amber-400" /> Admin Dashboard
                      </Link>
                    )}

                    <button
                      onClick={() => {
                        logout();
                        setUserDropdownOpen(false);
                        navigate('/');
                      }}
                      className="w-full flex items-center px-4 py-2.5 text-sm text-red-400 hover:bg-red-950/30 transition-colors text-left border-t border-gray-800 mt-1"
                    >
                      <LogOut className="w-4 h-4 mr-3" /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-xl text-sm font-semibold text-gray-300 hover:text-white hover:bg-gray-800/60 transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="px-5 py-2 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 glow-red transition-all transform hover:-translate-y-0.5"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-[#131b2e] text-gray-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-card border-b border-gray-800 px-4 pt-3 pb-6 space-y-4">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              placeholder="Search movies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#131b2e] border border-gray-700/60 rounded-xl pl-10 pr-4 py-2 text-sm text-white"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
          </form>

          <div className="flex items-center space-x-2 bg-[#131b2e] p-2 rounded-xl">
            <MapPin className="w-4 h-4 text-red-500" />
            <span className="text-xs text-gray-400">City:</span>
            <select
              value={selectedCity}
              onChange={(e) => setCity(e.target.value)}
              className="bg-transparent text-sm text-white focus:outline-none"
            >
              {cities.map(c => (
                <option key={c.CityID} value={c.CityID} className="bg-[#131b2e]">{c.CityName}</option>
              ))}
            </select>
          </div>

          <div className="pt-2 space-y-2">
            <Link to="/" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-sm text-gray-200 hover:bg-gray-800">
              Browse Movies
            </Link>
            {user ? (
              <>
                <Link to="/my-bookings" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-sm text-gray-200 hover:bg-gray-800">
                  My Bookings
                </Link>
                <Link to="/profile" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-sm text-gray-200 hover:bg-gray-800">
                  Profile
                </Link>
                {isAdmin && (
                  <Link to="/admin" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-sm text-amber-400 font-semibold bg-amber-950/30">
                    Admin Dashboard
                  </Link>
                )}
                <button
                  onClick={() => { logout(); setMobileMenuOpen(false); }}
                  className="w-full text-left px-3 py-2 rounded-lg text-sm text-red-400 hover:bg-red-950/30"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2 pt-2">
                <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="text-center px-4 py-2 rounded-xl text-sm font-semibold bg-gray-800 text-white">
                  Sign In
                </Link>
                <Link to="/register" onClick={() => setMobileMenuOpen(false)} className="text-center px-4 py-2 rounded-xl text-sm font-bold bg-red-600 text-white">
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
