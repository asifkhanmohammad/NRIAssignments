import React, { useState, useEffect } from 'react';
import api from '../services/api';
import TicketPDFModal from '../components/TicketPDFModal';
import { Ticket, Calendar, MapPin, Clock, Download, XCircle, ShieldCheck, Film } from 'lucide-react';

export default function BookingHistory() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBookingForPDF, setSelectedBookingForPDF] = useState(null);

  useEffect(() => {
    fetchBookingsHistory();
  }, []);

  const fetchBookingsHistory = async () => {
    setLoading(true);
    try {
      const res = await api.get('/bookings/history');
      setBookings(res.data || []);
    } catch (err) {
      console.error('Failed to load booking history');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this ticket booking?')) return;
    try {
      await api.delete(`/bookings/${bookingId}`);
      fetchBookingsHistory();
    } catch (err) {
      alert('Failed to cancel booking.');
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-8 pb-20">
      
      <div className="flex items-center space-x-3">
        <div className="w-11 h-11 rounded-2xl bg-red-600/20 border border-red-500/40 flex items-center justify-center text-red-500">
          <Ticket className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-3xl font-black text-white">My Booking History</h1>
          <p className="text-xs text-gray-400">View past ticket purchases, download PDF passes or manage bookings</p>
        </div>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map(n => (
            <div key={n} className="h-40 bg-[#131b2e] rounded-3xl animate-pulse border border-gray-800" />
          ))}
        </div>
      ) : bookings.length > 0 ? (
        <div className="space-y-6">
          {bookings.map(b => {
            const isCancelled = b.Status === 'Cancelled';
            const seatNumbers = b.seats ? b.seats.map(s => s.SeatNumber).join(', ') : 'Seats';

            return (
              <div key={b.BookingID} className="glass-card p-6 rounded-3xl border border-gray-800 space-y-4 shadow-xl">
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-800 pb-4 gap-3">
                  <div className="flex items-center space-x-3">
                    <span className="text-xs font-mono text-gray-400">Booking ID: <strong className="text-white">#{b.BookingID}</strong></span>
                    <span className="text-xs text-gray-500">•</span>
                    <span className="text-xs text-gray-400">{new Date(b.BookingDate).toLocaleDateString()}</span>
                  </div>

                  <div className="flex items-center space-x-3">
                    <span className={`px-3 py-1 rounded-xl text-xs font-bold ${
                      isCancelled
                        ? 'bg-red-950/80 text-red-400 border border-red-800'
                        : 'bg-emerald-950/80 text-emerald-400 border border-emerald-800'
                    }`}>
                      {b.Status}
                    </span>
                    <span className="text-lg font-black text-white">${b.TotalAmount}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                  
                  {/* Poster Thumbnail */}
                  <div className="flex items-center space-x-4 md:col-span-3">
                    <img
                      src={b.Poster || 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=800'}
                      alt={b.MovieTitle}
                      className="w-16 h-24 object-cover rounded-xl border border-gray-700 flex-shrink-0"
                    />

                    <div className="space-y-1">
                      <h3 className="text-lg font-bold text-white">{b.MovieTitle}</h3>
                      <p className="text-xs text-gray-300 flex items-center">
                        <MapPin className="w-3.5 h-3.5 text-red-500 mr-1" />
                        {b.TheatreName} ({b.CityName}) • {b.ScreenName}
                      </p>
                      <p className="text-xs text-gray-400 flex items-center space-x-3">
                        <span className="flex items-center"><Calendar className="w-3.5 h-3.5 text-blue-400 mr-1" /> {b.ShowDate}</span>
                        <span className="flex items-center"><Clock className="w-3.5 h-3.5 text-purple-400 mr-1" /> {b.StartTime}</span>
                      </p>
                      <div className="pt-1 text-xs text-amber-400 font-bold">
                        Seats: {seatNumbers}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-row md:flex-col items-center justify-end gap-2 pt-2 md:pt-0">
                    {!isCancelled && (
                      <>
                        <button
                          onClick={() => setSelectedBookingForPDF(b)}
                          className="w-full py-2.5 px-4 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold flex items-center justify-center space-x-1.5 transition-all glow-red"
                        >
                          <Download className="w-4 h-4" />
                          <span>Download Ticket</span>
                        </button>

                        <button
                          onClick={() => handleCancelBooking(b.BookingID)}
                          className="w-full py-2 px-4 rounded-xl bg-gray-800/80 hover:bg-red-950/60 text-gray-400 hover:text-red-400 text-xs font-semibold flex items-center justify-center space-x-1 border border-gray-700 transition-colors"
                        >
                          <XCircle className="w-4 h-4" />
                          <span>Cancel Ticket</span>
                        </button>
                      </>
                    )}
                  </div>

                </div>

              </div>
            );
          })}
        </div>
      ) : (
        <div className="glass-card p-16 rounded-3xl text-center space-y-3 border border-gray-800">
          <Film className="w-14 h-14 text-gray-600 mx-auto" />
          <h3 className="text-xl font-bold text-white">No Tickets Booked Yet</h3>
          <p className="text-gray-400 text-xs max-w-sm mx-auto">
            You haven't purchased any movie tickets. Browse movies to book your show!
          </p>
        </div>
      )}

      {/* Ticket PDF Modal */}
      {selectedBookingForPDF && (
        <TicketPDFModal
          booking={selectedBookingForPDF}
          onClose={() => setSelectedBookingForPDF(null)}
        />
      )}

    </div>
  );
}
