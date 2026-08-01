import React from 'react';
import { Users, CheckCircle2, XCircle, Clock, Wrench } from 'lucide-react';

const TableCard = ({ table, onSelect, isSelected = false }) => {
  const getStatusBadge = (status) => {
    switch (status) {
      case 'available':
        return (
          <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Available</span>
          </span>
        );
      case 'reserved':
        return (
          <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/30">
            <Clock className="w-3.5 h-3.5" />
            <span>Reserved</span>
          </span>
        );
      case 'occupied':
        return (
          <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/30">
            <XCircle className="w-3.5 h-3.5" />
            <span>Occupied</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-500/10 text-slate-400 border border-slate-500/30">
            <Wrench className="w-3.5 h-3.5" />
            <span>Maintenance</span>
          </span>
        );
    }
  };

  return (
    <div
      onClick={() => onSelect && onSelect(table)}
      className={`glass-card rounded-2xl p-5 border transition-all duration-300 cursor-pointer ${
        isSelected
          ? 'border-amber-400 shadow-lg shadow-amber-500/10 ring-2 ring-amber-400/20 bg-amber-500/5'
          : 'border-slate-800 hover:border-slate-700 hover:scale-[1.02]'
      }`}
    >
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-semibold text-slate-100 text-base">{table.table_number}</h3>
          <div className="flex items-center space-x-2 text-slate-400 text-sm mt-1">
            <Users className="w-4 h-4 text-amber-400" />
            <span>Capacity: {table.capacity} Guests</span>
          </div>
        </div>
        {getStatusBadge(table.status)}
      </div>

      <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
        <span>Table ID: #{table.table_id}</span>
        <span className="text-amber-400 font-medium">
          {table.status === 'available' ? 'Click to select' : 'Booked / Unavailable'}
        </span>
      </div>
    </div>
  );
};

export default TableCard;
