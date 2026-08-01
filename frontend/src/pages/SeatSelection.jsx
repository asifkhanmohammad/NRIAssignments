import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { BookingContext } from '../context/BookingContext';
import SeatLayout from '../components/SeatLayout';
import { ArrowLeft, Clock, ShoppingBag, MapPin, Ticket } from 'lucide-react';

export default function SeatSelection() {
  const { showId } = useParams();
  const navigate = useNavigate();
  const { selectedShow, setSelectedShow, selectedSeats, setSelectedSeats } = useContext(BookingContext);

  const [seats, setSeats] = useState([]);
  const [showInfo, setShowInfo] = useState(selectedShow);
  const [loading, setLoading] = useState(true);
  const [timerSeconds, setTimerSeconds] = useState(600); // 10 minutes timer lock

  useEffect(() => {
    fetchSeatsAndShowDetails();
    // Timer countdown
    const interval = setInterval(() => {
      setTimerSeconds(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [showId]);

  const fetchSeatsAndShowDetails = async () => {
    setLoading(true);
    try {
      if (!showInfo) {
        const showRes = await api.get(`/shows/${showId}`);
        setShowInfo(showRes.data);
        setSelectedShow(showRes.data);
      }

      const seatsRes = await api.get(`/seats/show/${showId}`);
      setSeats(seatsRes.data || []);
    } catch (err) {
      console.error('Failed to load seat layout');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleSeat = (seat) => {
    const isAlreadySelected = selectedSeats.some(s => s.SeatID === seat.SeatID);
    if (isAlreadySelected) {
      setSelectedSeats(selectedSeats.filter(s => s.SeatID !== seat.SeatID));
    } else {
      if (selectedSeats.length >= 8) {
        alert('You can select a maximum of 8 seats per booking.');
        return;
      }
      setSelectedSeats([...selectedSeats, seat]);
    }
  };

  const totalAmount = selectedSeats.reduce((sum, seat) => sum + (parseFloat(seat.Price) || 0), 0);

  const minutes = Math.floor(timerSeconds / 60);
  const seconds = timerSeconds % 60;
  const formattedTime = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

  const handleProceedToCheckout = () => {
    if (selectedSeats.length === 0) return;
    navigate('/checkout');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 pb-32">
      
      {/* Header Info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 glass-card p-6 rounded-3xl border border-gray-800">
        <div className="space-y-1">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center space-x-1.5 text-xs font-bold text-gray-400 hover:text-white mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Movie Details</span>
          </button>
          <h1 className="text-2xl font-black text-white">
            {showInfo ? showInfo.MovieTitle : 'Select Seats'}
          </h1>
          <p className="text-xs text-gray-400 flex items-center">
            <MapPin className="w-3.5 h-3.5 mr-1 text-red-500" />
            {showInfo?.TheatreName} ({showInfo?.CityName}) • {showInfo?.ScreenName} • {showInfo?.ShowDate} at {showInfo?.StartTime}
          </p>
        </div>

        {/* Lock Timer */}
        <div className="flex items-center space-x-3 bg-red-950/40 border border-red-800/60 px-4 py-2.5 rounded-2xl">
          <Clock className="w-5 h-5 text-red-500 animate-pulse" />
          <div>
            <div className="text-[10px] text-red-300 font-bold uppercase tracking-wider">Seats Lock Timer</div>
            <div className="text-lg font-black text-white font-mono">{formattedTime}</div>
          </div>
        </div>
      </div>

      {/* 2D Interactive Seat Chart */}
      {loading ? (
        <div className="h-96 bg-[#131b2e] rounded-3xl animate-pulse flex items-center justify-center text-gray-500">
          Loading cinema seating chart...
        </div>
      ) : (
        <SeatLayout
          seats={seats}
          selectedSeatIds={selectedSeats.map(s => s.SeatID)}
          onToggleSeat={handleToggleSeat}
        />
      )}

      {/* Fixed Sticky Bottom Bar for Mobile & Desktop */}
      <div className="fixed bottom-0 left-0 right-0 z-40 glass-nav border-t border-gray-800 py-4 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Selected Seat Details */}
          <div className="flex items-center space-x-4 w-full sm:w-auto">
            <div className="w-10 h-10 rounded-xl bg-red-600/20 border border-red-500/40 flex items-center justify-center text-red-500">
              <Ticket className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-gray-400">
                Selected Seats ({selectedSeats.length}):
              </div>
              <div className="text-sm font-black text-amber-400 flex flex-wrap gap-1 mt-0.5">
                {selectedSeats.length > 0
                  ? selectedSeats.map(s => s.SeatNumber).join(', ')
                  : 'No seats chosen yet'}
              </div>
            </div>
          </div>

          {/* Total Price & Checkout Action */}
          <div className="flex items-center space-x-6 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 border-gray-800 pt-3 sm:pt-0">
            <div>
              <div className="text-[10px] uppercase font-bold text-gray-400">Total Price</div>
              <div className="text-2xl font-black text-white">${totalAmount.toFixed(2)}</div>
            </div>

            <button
              disabled={selectedSeats.length === 0}
              onClick={handleProceedToCheckout}
              className={`px-8 py-3.5 rounded-2xl font-extrabold text-sm flex items-center space-x-2 transition-all shadow-xl ${
                selectedSeats.length > 0
                  ? 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white glow-red transform hover:-translate-y-0.5'
                  : 'bg-gray-800 text-gray-500 cursor-not-allowed border border-gray-700'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Proceed to Checkout</span>
            </button>
          </div>

        </div>
      </div>

    </div>
  );
}
