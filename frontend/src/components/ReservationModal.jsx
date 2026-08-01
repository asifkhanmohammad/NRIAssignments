import React, { useState } from 'react';
import { useReservation } from '../context/ReservationContext';
import { useAuth } from '../context/AuthContext';
import { createReservation } from '../services/api';
import Swal from 'sweetalert2';
import { X, Calendar, Clock, Users, MessageSquare, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ReservationModal = () => {
  const { isModalOpen, closeReservationModal, selectedTable } = useReservation();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState('19:00');
  const [guests, setGuests] = useState(selectedTable ? selectedTable.capacity : 2);
  const [specialRequest, setSpecialRequest] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!isModalOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      closeReservationModal();
      Swal.fire({
        icon: 'warning',
        title: 'Authentication Required',
        text: 'Please log in to make a table reservation.',
        confirmButtonColor: '#f59e0b',
        background: '#0f172a',
        color: '#f8fafc'
      });
      navigate('/login');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        table_id: selectedTable ? selectedTable.table_id : null,
        reservation_date: date,
        reservation_time: time,
        number_of_people: parseInt(guests),
        special_request: specialRequest
      };

      const { data } = await createReservation(payload);

      if (data.success) {
        closeReservationModal();
        Swal.fire({
          icon: 'success',
          title: 'Reservation Booked!',
          text: `Table reserved for ${date} at ${time}. Confirmation email has been dispatched.`,
          confirmButtonColor: '#f59e0b',
          background: '#0f172a',
          color: '#f8fafc'
        });
        navigate('/my-reservations');
      }
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: 'error',
        title: 'Booking Failed',
        text: err.response?.data?.message || 'Failed to complete reservation. Please try another time slot.',
        confirmButtonColor: '#ef4444',
        background: '#0f172a',
        color: '#f8fafc'
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="glass-panel w-full max-w-lg rounded-3xl border border-slate-800 shadow-2xl p-6 sm:p-8 relative">
        
        {/* Close Button */}
        <button
          onClick={closeReservationModal}
          className="absolute top-6 right-6 p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="mb-6">
          <span className="text-xs uppercase font-semibold tracking-wider text-amber-400">
            Table Booking Engine
          </span>
          <h2 className="text-2xl font-bold font-serif text-slate-100 mt-1">
            {selectedTable ? `Reserve ${selectedTable.table_number}` : 'Book Your Table'}
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            {selectedTable
              ? `Max Capacity: ${selectedTable.capacity} Guests`
              : 'Auto-assign optimal table for your party size'}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-300 mb-1">
              Reservation Date
            </label>
            <div className="relative">
              <input
                type="date"
                min={new Date().toISOString().split('T')[0]}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-slate-100 text-sm focus:outline-none focus:border-amber-400"
              />
              <Calendar className="w-4 h-4 text-amber-400 absolute right-4 top-3.5 pointer-events-none" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-300 mb-1">
              Time Slot
            </label>
            <div className="relative">
              <select
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-slate-100 text-sm focus:outline-none focus:border-amber-400"
              >
                <option value="11:30">11:30 AM (Lunch)</option>
                <option value="12:30">12:30 PM (Lunch)</option>
                <option value="13:30">01:30 PM (Lunch)</option>
                <option value="18:00">06:00 PM (Dinner)</option>
                <option value="19:00">07:00 PM (Dinner Prime)</option>
                <option value="20:00">08:00 PM (Dinner Prime)</option>
                <option value="21:00">09:00 PM (Late Dinner)</option>
              </select>
              <Clock className="w-4 h-4 text-amber-400 absolute right-4 top-3.5 pointer-events-none" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-300 mb-1">
              Number of Guests
            </label>
            <div className="relative">
              <input
                type="number"
                min="1"
                max={selectedTable ? selectedTable.capacity : 12}
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                required
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-slate-100 text-sm focus:outline-none focus:border-amber-400"
              />
              <Users className="w-4 h-4 text-amber-400 absolute right-4 top-3.5 pointer-events-none" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-300 mb-1">
              Special Requests (Optional)
            </label>
            <textarea
              rows="3"
              placeholder="e.g., Anniversary celebration, high chair, window view..."
              value={specialRequest}
              onChange={(e) => setSpecialRequest(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-slate-100 text-sm focus:outline-none focus:border-amber-400 resize-none"
            ></textarea>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 rounded-xl gold-gradient-bg text-slate-950 font-bold text-sm shadow-lg shadow-amber-500/20 hover:opacity-95 transition flex items-center justify-center space-x-2"
            >
              {submitting ? (
                <span>Confirming Booking...</span>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Confirm Reservation</span>
                </>
              )}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default ReservationModal;
