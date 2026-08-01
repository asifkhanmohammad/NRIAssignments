import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Users, Mail, Phone, Calendar, Ticket } from 'lucide-react';

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/users');
      setUsers(res.data || []);
    } catch (err) {
      console.error('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 pb-20">
      
      <div className="flex items-center space-x-3">
        <div className="w-11 h-11 rounded-2xl bg-blue-500/20 border border-blue-500/40 flex items-center justify-center text-blue-400">
          <Users className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-3xl font-black text-white">Manage System Users</h1>
          <p className="text-xs text-gray-400">List of registered user accounts, contact details and ticket purchase activity</p>
        </div>
      </div>

      {/* Users Data Table */}
      <div className="glass-card rounded-3xl border border-gray-800 overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-gray-800 text-gray-400 text-[10px] uppercase tracking-wider bg-[#0b0f19]">
                <th className="py-4 px-4">User ID</th>
                <th className="py-4 px-4">Full Name</th>
                <th className="py-4 px-4">Email Address</th>
                <th className="py-4 px-4">Phone Number</th>
                <th className="py-4 px-4">Registered Date</th>
                <th className="py-4 px-4">Total Bookings</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/60 text-gray-200">
              {users.map(u => (
                <tr key={u.UserID} className="hover:bg-gray-800/40">
                  <td className="py-3.5 px-4 font-mono font-bold text-white">#{u.UserID}</td>
                  <td className="py-3.5 px-4 font-bold text-white flex items-center space-x-2">
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-red-600 to-amber-500 text-white font-bold flex items-center justify-center text-xs">
                      {u.Name ? u.Name[0] : 'U'}
                    </div>
                    <span>{u.Name}</span>
                  </td>
                  <td className="py-3.5 px-4 font-medium text-gray-300">{u.Email}</td>
                  <td className="py-3.5 px-4 text-gray-400">{u.Phone || 'N/A'}</td>
                  <td className="py-3.5 px-4 font-mono text-gray-400">
                    {u.CreatedAt ? new Date(u.CreatedAt).toLocaleDateString() : 'N/A'}
                  </td>
                  <td className="py-3.5 px-4 font-black text-amber-400">
                    {u.TotalBookings || 0} Tickets
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
