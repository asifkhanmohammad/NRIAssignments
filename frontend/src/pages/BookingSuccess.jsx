import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import TicketPDFModal from '../components/TicketPDFModal';
import { CheckCircle2, Ticket, Download, Home, Calendar, MapPin, Clock } from 'lucide-react';

export default function BookingSuccess() {
  const location = useLocation();
  const { bookingId, transactionId, show, seats, totalAmount } = location.state || {};
  const [showPDFModal, setShowPDFModal] = useState(false);

  useEffect(() => {
    // Launch celebratory confetti burst
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  }, []);

  const bookingData = {
    BookingID: bookingId || '1001',
    TransactionID: transactionId || 'TXN_SANDBOX',
    MovieTitle: show?.MovieTitle || 'Movie Ticket',
    TheatreName: show?.TheatreName || 'Cinema Screen',
    CityName: show?.CityName || 'New York',
    ScreenName: show?.ScreenName || 'Screen 1',
    ShowDate: show?.ShowDate || 'Today',
    StartTime: show?.StartTime || '10:00 AM',
    TotalAmount: totalAmount || 30.00,
    seats: seats || []
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-14 space-y-8 text-center">
      
      {/* Animated Success Badge */}
      <div className="w-20 h-20 bg-gradient-to-tr from-emerald-500 to-teal-400 rounded-3xl flex items-center justify-center text-white mx-auto shadow-2xl shadow-emerald-500/30 animate-bounce">
        <CheckCircle2 className="w-10 h-10" />
      </div>

      <div className="space-y-2">
        <span className="text-xs font-black uppercase tracking-widest text-emerald-400">
          BOOKING CONFIRMED & PAID
        </span>
        <h1 className="text-3xl md:text-4xl font-black text-white">Your Tickets Are Ready!</h1>
        <p className="text-xs text-gray-400 max-w-md mx-auto">
          Confirmation email with ticket PDF has been sent. Scan QR code at the cinema entry gate.
        </p>
      </div>

      {/* Ticket Brief Card */}
      <div className="glass-card p-6 md:p-8 rounded-3xl border border-gray-800 text-left space-y-5 shadow-2xl">
        <div className="flex items-center justify-between border-b border-gray-800 pb-4">
          <div>
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">BOOKING REF ID</span>
            <div className="text-base font-black text-white font-mono">#{bookingData.BookingID}</div>
          </div>
          <div className="text-right">
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">TOTAL AMOUNT</span>
            <div className="text-base font-black text-emerald-400">${bookingData.TotalAmount}</div>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-black text-white">{bookingData.MovieTitle}</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-gray-300">
            <p className="flex items-center">
              <MapPin className="w-4 h-4 text-red-500 mr-2 flex-shrink-0" />
              <span>{bookingData.TheatreName} ({bookingData.CityName})</span>
            </p>

            <p className="flex items-center">
              <Ticket className="w-4 h-4 text-amber-500 mr-2 flex-shrink-0" />
              <span>{bookingData.ScreenName}</span>
            </p>

            <p className="flex items-center">
              <Calendar className="w-4 h-4 text-blue-400 mr-2 flex-shrink-0" />
              <span>{bookingData.ShowDate}</span>
            </p>

            <p className="flex items-center">
              <Clock className="w-4 h-4 text-purple-400 mr-2 flex-shrink-0" />
              <span>{bookingData.StartTime}</span>
            </p>
          </div>
        </div>

        <div className="pt-3 border-t border-gray-800">
          <span className="text-xs text-gray-400 block mb-1">Seats Allocated:</span>
          <div className="flex flex-wrap gap-1.5">
            {bookingData.seats.map((s, idx) => (
              <span key={idx} className="px-3 py-1 bg-amber-950/60 border border-amber-500/40 text-amber-300 rounded-xl text-xs font-bold">
                {s.SeatNumber || s}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Primary Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
        <button
          onClick={() => setShowPDFModal(true)}
          className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-extrabold text-sm flex items-center justify-center space-x-2 shadow-xl glow-red transition-all"
        >
          <Download className="w-4 h-4" />
          <span>View & Download Ticket (PDF)</span>
        </button>

        <Link
          to="/my-bookings"
          className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-gray-800 hover:bg-gray-700 text-gray-200 font-bold text-sm flex items-center justify-center space-x-2 border border-gray-700"
        >
          <Ticket className="w-4 h-4 text-amber-500" />
          <span>My Booking History</span>
        </Link>
      </div>

      {/* Ticket PDF Modal */}
      {showPDFModal && (
        <TicketPDFModal
          booking={bookingData}
          onClose={() => setShowPDFModal(false)}
        />
      )}

    </div>
  );
}
