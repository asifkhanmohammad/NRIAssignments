import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import { fetchReservations, updateReservationStatus } from '../services/api';
import Loader from '../components/Loader';
import Swal from 'sweetalert2';
import { Calendar, Clock, Users, CheckCircle2, XCircle, CheckSquare } from 'lucide-react';

const ManageReservations = () => {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => {
    loadReservations();
  }, [statusFilter]);

  const loadReservations = async () => {
    setLoading(true);
    try {
      const { data } = await fetchReservations({ status: statusFilter });
      if (data.success) {
        setReservations(data.reservations);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      const { data } = await updateReservationStatus(id, status);
      if (data.success) {
        Swal.fire({
          icon: 'success',
          title: 'Status Updated',
          text: `Reservation status changed to ${status}`,
          timer: 1500,
          background: '#0f172a',
          color: '#f8fafc'
        });
        loadReservations();
      }
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'Update Failed',
        text: err.response?.data?.message || 'Error updating status',
        background: '#0f172a',
        color: '#f8fafc'
      });
    }
  };

  return (
    <div className="flex">
      <Sidebar />

      <main className="flex-1 p-6 sm:p-8 space-y-8 overflow-y-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs uppercase font-semibold text-amber-400 tracking-wider">
              Booking Operations
            </span>
            <h1 className="text-3xl font-bold font-serif text-slate-100 mt-1">Manage Reservations</h1>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold uppercase text-slate-400">Filter Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-2 text-xs font-semibold text-slate-100 focus:outline-none focus:border-amber-400"
            >
              <option value="">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        {loading ? (
          <Loader text="Loading Reservations Queue..." />
        ) : (
          <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-4">
            <h3 className="font-serif font-bold text-slate-100 text-lg">
              Reservations Queue ({reservations.length})
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-300">
                <thead className="text-xs uppercase bg-slate-900/80 text-amber-400 border-b border-slate-800">
                  <tr>
                    <th className="py-3 px-4">ID</th>
                    <th className="py-3 px-4">Customer</th>
                    <th className="py-3 px-4">Date & Time</th>
                    <th className="py-3 px-4">Party Size</th>
                    <th className="py-3 px-4">Assigned Table</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {reservations.map((r) => (
                    <tr key={r.reservation_id} className="hover:bg-slate-800/40">
                      <td className="py-3 px-4 font-mono text-slate-400">#{r.reservation_id}</td>
                      <td className="py-3 px-4 font-semibold text-slate-100">
                        {r.customer_name}
                        <span className="block text-xs font-normal text-slate-400">{r.phone || r.email}</span>
                      </td>
                      <td className="py-3 px-4">
                        {r.reservation_date}
                        <span className="block text-xs text-amber-400">{r.reservation_time}</span>
                      </td>
                      <td className="py-3 px-4">{r.number_of_people} Guests</td>
                      <td className="py-3 px-4 font-medium text-slate-200">{r.table_number || `Table #${r.table_id}`}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                          r.status === 'confirmed' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' :
                          r.status === 'completed' ? 'bg-sky-500/10 text-sky-400 border border-sky-500/30' :
                          r.status === 'cancelled' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/30' :
                          'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                        }`}>
                          {r.status.toUpperCase()}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right space-x-1.5">
                        {r.status !== 'confirmed' && r.status !== 'completed' && (
                          <button
                            onClick={() => handleStatusChange(r.reservation_id, 'confirmed')}
                            title="Confirm Booking"
                            className="px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-semibold hover:bg-emerald-500/20"
                          >
                            Confirm
                          </button>
                        )}
                        {r.status === 'confirmed' && (
                          <button
                            onClick={() => handleStatusChange(r.reservation_id, 'completed')}
                            title="Mark Completed"
                            className="px-3 py-1 rounded-lg bg-sky-500/10 text-sky-400 border border-sky-500/30 text-xs font-semibold hover:bg-sky-500/20"
                          >
                            Complete
                          </button>
                        )}
                        {r.status !== 'cancelled' && (
                          <button
                            onClick={() => handleStatusChange(r.reservation_id, 'cancelled')}
                            title="Cancel Booking"
                            className="px-3 py-1 rounded-lg bg-rose-500/10 text-rose-400 border border-rose-500/30 text-xs font-semibold hover:bg-rose-500/20"
                          >
                            Cancel
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default ManageReservations;
