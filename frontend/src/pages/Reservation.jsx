import React, { useEffect, useState } from 'react';
import { fetchTables } from '../services/api';
import TableCard from '../components/TableCard';
import Loader from '../components/Loader';
import { useReservation } from '../context/ReservationContext';
import { Calendar, Users, Filter, Sparkles } from 'lucide-react';

const Reservation = () => {
  const [tables, setTables] = useState([]);
  const [loading, setLoading] = useState(true);
  const [capacityFilter, setCapacityFilter] = useState('');
  const { openReservationModal, selectedTable } = useReservation();

  useEffect(() => {
    loadTables();
  }, [capacityFilter]);

  const loadTables = async () => {
    setLoading(true);
    try {
      const { data } = await fetchTables({ capacity: capacityFilter });
      if (data.success) {
        setTables(data.tables);
      }
    } catch (err) {
      console.error('Failed to load tables:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs uppercase font-semibold text-amber-400 tracking-wider">
          Real-Time Table Inventory
        </span>
        <h1 className="text-4xl font-bold font-serif text-slate-100">
          Reserve Your <span className="gold-gradient-text">Dining Table</span>
        </h1>
        <p className="text-slate-400 text-sm">
          Select a table directly from our floor plan below or click Quick Reserve for automatic optimal table allocation.
        </p>
      </div>

      {/* Action Bar */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Capacity Filter */}
        <div className="flex items-center space-x-3 w-full md:w-auto">
          <Filter className="w-4 h-4 text-amber-400" />
          <span className="text-xs font-semibold uppercase text-slate-300">Min Capacity:</span>
          <select
            value={capacityFilter}
            onChange={(e) => setCapacityFilter(e.target.value)}
            className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-2 text-xs font-semibold text-slate-100 focus:outline-none focus:border-amber-400"
          >
            <option value="">All Party Sizes</option>
            <option value="2">2+ Guests</option>
            <option value="4">4+ Guests</option>
            <option value="6">6+ Guests</option>
            <option value="8">8+ Guests (VIP)</option>
          </select>
        </div>

        {/* Quick Reserve CTA */}
        <button
          onClick={() => openReservationModal(null)}
          className="w-full md:w-auto px-6 py-3 rounded-2xl gold-gradient-bg text-slate-950 font-bold text-sm shadow-md shadow-amber-500/20 hover:scale-105 transition active:scale-95 flex items-center justify-center space-x-2"
        >
          <Sparkles className="w-4 h-4" />
          <span>Quick Reserve (Auto-Assign Table)</span>
        </button>

      </div>

      {/* Table Cards Grid */}
      {loading ? (
        <Loader text="Inspecting Live Table Availability..." />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tables.map((table) => (
            <TableCard
              key={table.table_id}
              table={table}
              isSelected={selectedTable?.table_id === table.table_id}
              onSelect={(tbl) => {
                if (tbl.status === 'available') {
                  openReservationModal(tbl);
                }
              }}
            />
          ))}
        </div>
      )}

    </div>
  );
};

export default Reservation;
