import React, { useEffect, useState } from 'react';
import { fetchReservations, updateReservationStatus, downloadReceiptBlob } from '../services/api';
import Loader from '../components/Loader';
import Swal from 'sweetalert2';
import { Calendar, Clock, Users, FileText, XCircle, CheckCircle2, AlertCircle } from 'lucide-react';

const MyReservations = () => {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMyReservations();
  }, []);

  const loadMyReservations = async () => {
    setLoading(true);
    try {
      const { data } = await fetchReservations();
      if (data.success) {
        setReservations(data.reservations);
      }
    } catch (error) {
      console.error('Failed to fetch reservations:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (id) => {
    const result = await Swal.fire({
      title: 'Cancel Reservation?',
      text: 'Are you sure you want to cancel this booking?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#475569',
      confirmButtonText: 'Yes, Cancel Booking',
      background: '#0f172a',
      color: '#f8fafc'
    });

    if (result.isConfirmed) {
      try {
        const { data } = await updateReservationStatus(id, 'cancelled');
        if (data.success) {
          Swal.fire({
            icon: 'success',
            title: 'Cancelled',
            text: 'Your reservation has been cancelled.',
            confirmButtonColor: '#f59e0b',
            background: '#0f172a',
            color: '#f8fafc'
          });
          loadMyReservations();
        }
      } catch (err) {
        Swal.fire({
          icon: 'error',
          title: 'Cancellation Failed',
          text: err.response?.data?.message || 'Failed to cancel reservation',
          background: '#0f172a',
          color: '#f8fafc'
        });
      }
    }
  };

  const handleDownloadReceipt = async (id) => {
    try {
      const response = await downloadReceiptBlob(id);
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `reservation-receipt-#${id}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error('Download Receipt Error:', error);
      Swal.fire({
        icon: 'error',
        title: 'Download Failed',
        text: 'Could not download receipt PDF.',
        background: '#0f172a',
        color: '#f8fafc'
      });
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'confirmed':
        return (
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
            Confirmed
          </span>
        );
      case 'completed':
        return (
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-sky-500/10 text-sky-400 border border-sky-500/30">
            Completed
          </span>
        );
      case 'cancelled':
        return (
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/30">
            Cancelled
          </span>
        );
      default:
        return (
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/30">
            Pending
          </span>
        );
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      
      <div>
        <span className="text-xs uppercase font-semibold text-amber-400 tracking-wider">
          Guest History
        </span>
        <h1 className="text-3xl font-bold font-serif text-slate-100 mt-1">My Reservations</h1>
        <p className="text-slate-400 text-sm">View details, download receipts with QR codes, or manage your table bookings.</p>
      </div>

      {loading ? (
        <Loader text="Loading your reservations..." />
      ) : reservations.length > 0 ? (
        <div className="space-y-4">
          {reservations.map((res) => (
            <div
              key={res.reservation_id}
              className="glass-card rounded-2xl p-6 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:border-slate-700 transition"
            >
              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <span className="font-serif font-bold text-lg text-slate-100">
                    Booking #{res.reservation_id}
                  </span>
                  {getStatusBadge(res.status)}
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
                  <div className="flex items-center space-x-1.5">
                    <Calendar className="w-4 h-4 text-amber-400" />
                    <span>{res.reservation_date}</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <Clock className="w-4 h-4 text-amber-400" />
                    <span>{res.reservation_time}</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <Users className="w-4 h-4 text-amber-400" />
                    <span>{res.number_of_people} Guests</span>
                  </div>
                  <div className="text-slate-300 font-medium">
                    Table: {res.table_number || `Table #${res.table_id}`}
                  </div>
                </div>

                {res.special_request && (
                  <p className="text-xs text-slate-400 italic">
                    Special Request: "{res.special_request}"
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-3 w-full md:w-auto">
                <button
                  onClick={() => handleDownloadReceipt(res.reservation_id)}
                  className="flex-1 md:flex-none px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 hover:bg-slate-700 text-xs font-semibold transition flex items-center justify-center space-x-1.5"
                >
                  <FileText className="w-4 h-4 text-amber-400" />
                  <span>PDF Receipt</span>
                </button>

                {res.status !== 'cancelled' && res.status !== 'completed' && (
                  <button
                    onClick={() => handleCancel(res.reservation_id)}
                    className="flex-1 md:flex-none px-4 py-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 hover:bg-rose-500/20 text-xs font-semibold transition flex items-center justify-center space-x-1.5"
                  >
                    <XCircle className="w-4 h-4" />
                    <span>Cancel</span>
                  </button>
                )}
              </div>

            </div>
          ))}
        </div>
      ) : (
        <div className="glass-panel rounded-3xl p-12 text-center max-w-md mx-auto space-y-4">
          <Calendar className="w-12 h-12 text-amber-400/50 mx-auto" />
          <h3 className="text-xl font-bold font-serif text-slate-200">No Reservations Yet</h3>
          <p className="text-slate-400 text-xs">You haven't booked any tables. Browse our restaurant availability to make your first reservation!</p>
        </div>
      )}

    </div>
  );
};

export default MyReservations;
