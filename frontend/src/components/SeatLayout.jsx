import React from 'react';
import { Armchair, CheckCircle2 } from 'lucide-react';

export default function SeatLayout({ seats, selectedSeatIds, onToggleSeat }) {
  // Group seats by Row (e.g. A, B, C, D, E)
  const rowsMap = {};
  seats.forEach(seat => {
    const rowName = seat.SeatNumber ? seat.SeatNumber.charAt(0) : 'A';
    if (!rowsMap[rowName]) {
      rowsMap[rowName] = [];
    }
    rowsMap[rowName].push(seat);
  });

  // Sorted rows
  const sortedRowKeys = Object.keys(rowsMap).sort();

  return (
    <div className="flex flex-col items-center w-full max-w-4xl mx-auto space-y-8">
      
      {/* Cinema Screen Indicator */}
      <div className="w-full flex flex-col items-center space-y-2">
        <div className="w-3/4 h-3 bg-gradient-to-r from-red-600 via-amber-400 to-red-600 rounded-t-full curved-screen shadow-lg shadow-red-600/30" />
        <span className="text-[11px] font-bold uppercase tracking-widest text-gray-400">
          SCREEN THIS WAY
        </span>
      </div>

      {/* Legend Bar */}
      <div className="flex flex-wrap items-center justify-center gap-6 py-3 px-6 glass-card rounded-2xl border border-gray-800 text-xs font-semibold">
        <div className="flex items-center space-x-2">
          <div className="w-5 h-5 rounded-md bg-gray-800 border border-gray-700 flex items-center justify-center text-gray-400">
            <Armchair className="w-3 h-3" />
          </div>
          <span className="text-gray-300">Available</span>
        </div>

        <div className="flex items-center space-x-2">
          <div className="w-5 h-5 rounded-md bg-gradient-to-r from-red-600 to-red-700 border border-red-500 flex items-center justify-center text-white shadow-sm shadow-red-600">
            <CheckCircle2 className="w-3.5 h-3.5" />
          </div>
          <span className="text-white font-bold">Selected</span>
        </div>

        <div className="flex items-center space-x-2">
          <div className="w-5 h-5 rounded-md bg-gray-900 border border-gray-800 text-gray-600 flex items-center justify-center cursor-not-allowed opacity-60">
            <Armchair className="w-3 h-3" />
          </div>
          <span className="text-gray-500">Booked</span>
        </div>

        <div className="flex items-center space-x-2 pl-4 border-l border-gray-800">
          <span className="text-emerald-400 font-bold">Standard ($)</span>
          <span className="text-amber-400 font-bold">Premium ($$)</span>
          <span className="text-purple-400 font-bold">VIP ($$$)</span>
        </div>
      </div>

      {/* Seating Grid Container */}
      <div className="w-full bg-[#131b2e]/60 p-6 md:p-10 rounded-3xl border border-gray-800/80 space-y-4 shadow-2xl">
        {sortedRowKeys.map(rowKey => {
          const rowSeats = rowsMap[rowKey].sort((a, b) => {
            const numA = parseInt(a.SeatNumber.slice(1)) || 0;
            const numB = parseInt(b.SeatNumber.slice(1)) || 0;
            return numA - numB;
          });

          const seatType = rowSeats[0]?.SeatType || 'Standard';

          return (
            <div key={rowKey} className="flex items-center justify-center space-x-3 md:space-x-4">
              
              {/* Row Label Left */}
              <div className="w-6 text-center font-bold text-sm text-gray-500 uppercase">
                {rowKey}
              </div>

              {/* Row Seats Grid */}
              <div className="flex items-center space-x-2 md:space-x-3">
                {rowSeats.map(seat => {
                  const isSelected = selectedSeatIds.includes(seat.SeatID);
                  const isBooked = seat.isBooked || seat.status === 'Booked';

                  // Dynamic seat border/color by category
                  let categoryColorClass = 'border-gray-700 bg-[#1e293b] text-gray-300 hover:border-red-500 hover:bg-gray-800';
                  if (seat.SeatType === 'Premium') {
                    categoryColorClass = 'border-amber-500/40 bg-amber-950/20 text-amber-300 hover:border-amber-400';
                  }
                  if (seat.SeatType === 'VIP') {
                    categoryColorClass = 'border-purple-500/40 bg-purple-950/20 text-purple-300 hover:border-purple-400';
                  }

                  if (isSelected) {
                    categoryColorClass = 'bg-gradient-to-tr from-red-600 to-red-700 border-red-400 text-white shadow-md shadow-red-600/50 scale-105';
                  }

                  if (isBooked) {
                    categoryColorClass = 'bg-gray-900 border-gray-800 text-gray-600 opacity-40 cursor-not-allowed';
                  }

                  return (
                    <button
                      key={seat.SeatID}
                      disabled={isBooked}
                      onClick={() => onToggleSeat(seat)}
                      className={`w-9 h-9 md:w-11 md:h-11 rounded-xl border font-bold text-xs md:text-sm flex flex-col items-center justify-center transition-all duration-200 ${categoryColorClass}`}
                      title={`${seat.SeatNumber} (${seat.SeatType}) - $${seat.Price}`}
                    >
                      <Armchair className="w-3.5 h-3.5 md:w-4 md:h-4 mb-0.5" />
                      <span className="text-[10px] md:text-xs leading-none">{seat.SeatNumber}</span>
                    </button>
                  );
                })}
              </div>

              {/* Row Label Right */}
              <div className="w-6 text-center font-bold text-sm text-gray-500 uppercase">
                {rowKey}
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
