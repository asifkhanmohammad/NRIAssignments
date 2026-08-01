import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import { fetchTables, createTable, updateTable, deleteTable } from '../services/api';
import Loader from '../components/Loader';
import Swal from 'sweetalert2';
import { Plus, Edit, Trash2, Grid, Users, CheckCircle2 } from 'lucide-react';

const ManageTables = () => {
  const [tables, setTables] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form states
  const [tableNumber, setTableNumber] = useState('');
  const [capacity, setCapacity] = useState('2');
  const [status, setStatus] = useState('available');
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadTables();
  }, []);

  const loadTables = async () => {
    setLoading(true);
    try {
      const { data } = await fetchTables();
      if (data.success) {
        setTables(data.tables);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await updateTable(editingId, { table_number: tableNumber, capacity: parseInt(capacity), status });
        Swal.fire({ icon: 'success', title: 'Table Updated', timer: 1500, background: '#0f172a', color: '#f8fafc' });
      } else {
        await createTable({ table_number: tableNumber, capacity: parseInt(capacity), status });
        Swal.fire({ icon: 'success', title: 'Table Added', timer: 1500, background: '#0f172a', color: '#f8fafc' });
      }
      resetForm();
      loadTables();
    } catch (err) {
      Swal.fire({ icon: 'error', title: 'Action Failed', text: err.response?.data?.message || 'Error processing request', background: '#0f172a', color: '#f8fafc' });
    }
  };

  const handleEdit = (table) => {
    setEditingId(table.table_id);
    setTableNumber(table.table_number);
    setCapacity(table.capacity);
    setStatus(table.status);
  };

  const handleDelete = async (id) => {
    const res = await Swal.fire({
      title: 'Delete Table?',
      text: 'Are you sure you want to delete this table?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      background: '#0f172a',
      color: '#f8fafc'
    });

    if (res.isConfirmed) {
      await deleteTable(id);
      loadTables();
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setTableNumber('');
    setCapacity('2');
    setStatus('available');
  };

  return (
    <div className="flex">
      <Sidebar />

      <main className="flex-1 p-6 sm:p-8 space-y-8 overflow-y-auto">
        <div>
          <span className="text-xs uppercase font-semibold text-amber-400 tracking-wider">
            Dining Layout Management
          </span>
          <h1 className="text-3xl font-bold font-serif text-slate-100 mt-1">Manage Restaurant Tables</h1>
        </div>

        {/* Add/Edit Table Form */}
        <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="font-serif font-bold text-slate-100 text-lg">
            {editingId ? 'Edit Table Attributes' : 'Add New Dining Table'}
          </h3>

          <form onSubmit={handleSave} className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-end">
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-300 mb-1">
                Table Name / Number
              </label>
              <input
                type="text"
                placeholder="e.g. T-09 (Terrace)"
                value={tableNumber}
                onChange={(e) => setTableNumber(e.target.value)}
                required
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-amber-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-slate-300 mb-1">
                Capacity (Guests)
              </label>
              <input
                type="number"
                min="1"
                max="20"
                value={capacity}
                onChange={(e) => setCapacity(e.target.value)}
                required
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-amber-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-slate-300 mb-1">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-amber-400"
              >
                <option value="available">Available</option>
                <option value="reserved">Reserved</option>
                <option value="occupied">Occupied</option>
                <option value="maintenance">Maintenance</option>
              </select>
            </div>

            <div className="flex items-center space-x-2">
              <button
                type="submit"
                className="flex-1 py-2.5 rounded-xl gold-gradient-bg text-slate-950 font-bold text-sm shadow-md hover:opacity-95 transition"
              >
                {editingId ? 'Update Table' : 'Add Table'}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 text-sm font-semibold hover:bg-slate-700"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Table List */}
        {loading ? (
          <Loader text="Loading Dining Tables..." />
        ) : (
          <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-4">
            <h3 className="font-serif font-bold text-slate-100 text-lg">Active Table Inventory</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-300">
                <thead className="text-xs uppercase bg-slate-900/80 text-amber-400 border-b border-slate-800">
                  <tr>
                    <th className="py-3 px-4">Table ID</th>
                    <th className="py-3 px-4">Table Number</th>
                    <th className="py-3 px-4">Capacity</th>
                    <th className="py-3 px-4">Current Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {tables.map((t) => (
                    <tr key={t.table_id} className="hover:bg-slate-800/40">
                      <td className="py-3 px-4 font-mono text-slate-400">#{t.table_id}</td>
                      <td className="py-3 px-4 font-semibold text-slate-100">{t.table_number}</td>
                      <td className="py-3 px-4">{t.capacity} Guests</td>
                      <td className="py-3 px-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                          t.status === 'available' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' :
                          t.status === 'reserved' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30' :
                          t.status === 'occupied' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/30' :
                          'bg-slate-500/10 text-slate-400 border border-slate-500/30'
                        }`}>
                          {t.status.toUpperCase()}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right space-x-2">
                        <button
                          onClick={() => handleEdit(t)}
                          className="p-1.5 rounded-lg bg-slate-800 text-amber-400 hover:bg-slate-700"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(t.table_id)}
                          className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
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

export default ManageTables;
