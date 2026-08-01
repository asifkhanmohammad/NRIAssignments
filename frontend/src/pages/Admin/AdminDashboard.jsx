import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { Shield, Film, DollarSign, Ticket, Users, Building, Plus, TrendingUp, ArrowRight } from 'lucide-react';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [recentBookings, setRecentBookings] = useState([]);
  const [topMovies, setTopMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/dashboard');
      if (res.data) {
        setStats(res.data.stats);
        setRecentBookings(res.data.recentBookings || []);
        setTopMovies(res.data.topMovies || []);
      }
    } catch (err) {
      console.error('Failed to load admin dashboard analytics');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 pb-20">
      
      {/* Header with quick add actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-500 shadow-xl">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-white">Executive Admin Dashboard</h1>
            <p className="text-xs text-gray-400">Overview of ticket sales, revenue analytics, movies and cinema operations</p>
          </div>
        </div>

        {/* Navigation Quick Links */}
        <div className="flex flex-wrap gap-2">
          <Link
            to="/admin/movies"
            className="px-4 py-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-200 text-xs font-bold flex items-center space-x-1.5 border border-gray-700"
          >
            <Film className="w-3.5 h-3.5 text-red-500" />
            <span>Manage Movies</span>
          </Link>

          <Link
            to="/admin/theatres"
            className="px-4 py-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-200 text-xs font-bold flex items-center space-x-1.5 border border-gray-700"
          >
            <Building className="w-3.5 h-3.5 text-amber-500" />
            <span>Manage Theatres</span>
          </Link>

          <Link
            to="/admin/shows"
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white text-xs font-extrabold flex items-center space-x-1.5 shadow-md glow-red"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Schedule Show</span>
          </Link>
        </div>
      </div>

      {/* KPI Analytics Metric Cards */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(n => (
            <div key={n} className="h-32 bg-[#131b2e] rounded-3xl animate-pulse border border-gray-800" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="glass-card p-6 rounded-3xl border border-gray-800 space-y-2 shadow-xl">
            <div className="flex items-center justify-between text-emerald-400">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400">Total Revenue</span>
              <DollarSign className="w-5 h-5 p-1 bg-emerald-950 rounded-xl border border-emerald-800" />
            </div>
            <div className="text-3xl font-black text-white">${stats?.totalRevenue || '0.00'}</div>
            <p className="text-[10px] text-emerald-400 font-semibold flex items-center">
              <TrendingUp className="w-3 h-3 mr-1" /> +14.2% from last week
            </p>
          </div>

          <div className="glass-card p-6 rounded-3xl border border-gray-800 space-y-2 shadow-xl">
            <div className="flex items-center justify-between text-red-500">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400">Confirmed Bookings</span>
              <Ticket className="w-5 h-5 p-1 bg-red-950 rounded-xl border border-red-800" />
            </div>
            <div className="text-3xl font-black text-white">{stats?.totalBookings || '0'}</div>
            <p className="text-[10px] text-gray-400">Total ticket reservations</p>
          </div>

          <div className="glass-card p-6 rounded-3xl border border-gray-800 space-y-2 shadow-xl">
            <div className="flex items-center justify-between text-amber-500">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400">Active Movies</span>
              <Film className="w-5 h-5 p-1 bg-amber-950 rounded-xl border border-amber-800" />
            </div>
            <div className="text-3xl font-black text-white">{stats?.totalMovies || '0'}</div>
            <p className="text-[10px] text-gray-400">Currently showing titles</p>
          </div>

          <div className="glass-card p-6 rounded-3xl border border-gray-800 space-y-2 shadow-xl">
            <div className="flex items-center justify-between text-blue-400">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400">Registered Users</span>
              <Users className="w-5 h-5 p-1 bg-blue-950 rounded-xl border border-blue-800" />
            </div>
            <div className="text-3xl font-black text-white">{stats?.totalUsers || '0'}</div>
            <p className="text-[10px] text-gray-400">Total user accounts</p>
          </div>

        </div>
      )}

      {/* Grid: Recent Bookings & Top Performing Movies */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Recent Bookings Table (2 Columns) */}
        <div className="lg:col-span-2 glass-card p-6 rounded-3xl border border-gray-800 space-y-4">
          <div className="flex items-center justify-between border-b border-gray-800 pb-3">
            <h3 className="text-lg font-bold text-white flex items-center">
              <Ticket className="w-4 h-4 text-red-500 mr-2" /> Recent Ticket Bookings
            </h3>
            <Link to="/admin/users" className="text-xs text-amber-400 font-bold hover:underline flex items-center">
              <span>View Users</span> <ArrowRight className="w-3 h-3 ml-1" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-gray-800 text-gray-400 text-[10px] uppercase tracking-wider">
                  <th className="py-2.5 px-3">ID</th>
                  <th className="py-2.5 px-3">Customer</th>
                  <th className="py-2.5 px-3">Movie</th>
                  <th className="py-2.5 px-3">Amount</th>
                  <th className="py-2.5 px-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800/60 text-gray-200">
                {recentBookings.map(b => (
                  <tr key={b.BookingID} className="hover:bg-gray-800/40">
                    <td className="py-3 px-3 font-mono font-bold text-white">#{b.BookingID}</td>
                    <td className="py-3 px-3">
                      <div className="font-semibold text-white">{b.UserName}</div>
                      <div className="text-[10px] text-gray-500">{b.UserEmail}</div>
                    </td>
                    <td className="py-3 px-3 font-medium text-gray-300">{b.MovieTitle}</td>
                    <td className="py-3 px-3 font-black text-amber-400">${b.TotalAmount}</td>
                    <td className="py-3 px-3">
                      <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold ${
                        b.Status === 'Cancelled' ? 'bg-red-950 text-red-400' : 'bg-emerald-950 text-emerald-400'
                      }`}>
                        {b.Status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Movies (1 Column) */}
        <div className="glass-card p-6 rounded-3xl border border-gray-800 space-y-4">
          <h3 className="text-lg font-bold text-white flex items-center border-b border-gray-800 pb-3">
            <Film className="w-4 h-4 text-amber-500 mr-2" /> Top Performing Movies
          </h3>

          <div className="space-y-4">
            {topMovies.map((m, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 rounded-2xl bg-[#0b0f19] border border-gray-800 text-xs">
                <div>
                  <div className="font-bold text-white">{m.Title}</div>
                  <div className="text-[10px] text-gray-400">{m.TotalBookings} Total Reservations</div>
                </div>
                <div className="text-right">
                  <div className="font-black text-emerald-400">${m.TotalRevenue || '0.00'}</div>
                  <div className="text-[9px] text-gray-500">Revenue</div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
