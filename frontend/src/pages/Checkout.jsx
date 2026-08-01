import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookingContext } from '../context/BookingContext';
import { AuthContext } from '../context/AuthContext';
import { ShieldCheck, Ticket, CreditCard, Tag, ArrowLeft, User, Mail, Phone } from 'lucide-react';

export default function Checkout() {
  const navigate = useNavigate();
  const { selectedShow, selectedSeats } = useContext(BookingContext);
  const { user } = useContext(AuthContext);

  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');

  if (!selectedShow || selectedSeats.length === 0) {
    return (
      <div className="max-w-md mx-auto my-20 p-8 glass-card rounded-3xl text-center space-y-4 border border-gray-800">
        <Ticket className="w-12 h-12 text-red-500 mx-auto" />
        <h2 className="text-xl font-bold text-white">No Seats Selected</h2>
        <p className="text-xs text-gray-400">Your checkout session expired or no seats were selected.</p>
        <button
          onClick={() => navigate('/')}
          className="px-6 py-2.5 rounded-xl bg-red-600 text-white font-bold text-xs"
        >
          Return to Movies
        </button>
      </div>
    );
  }

  const subtotal = selectedSeats.reduce((sum, s) => sum + (parseFloat(s.Price) || 0), 0);
  const convenienceFee = parseFloat((subtotal * 0.10).toFixed(2)); // 10% fee
  const finalTotal = Math.max(0, subtotal + convenienceFee - discount);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'CINEPASS20') {
      const discountVal = parseFloat((subtotal * 0.20).toFixed(2));
      setDiscount(discountVal);
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoError('Invalid coupon code. Try "CINEPASS20"');
    }
  };

  const handleProceedToPayment = () => {
    // Navigate to payment page with checkout state
    navigate('/payment', {
      state: {
        totalAmount: finalTotal,
        subtotal,
        convenienceFee,
        discount
      }
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-8 pb-20">
      
      {/* Back button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center space-x-2 text-sm font-semibold text-gray-400 hover:text-white"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Seat Selection</span>
      </button>

      <div className="text-center md:text-left">
        <h1 className="text-3xl font-black text-white">Booking Checkout</h1>
        <p className="text-xs text-gray-400 mt-1">Review your tickets and proceed to secure payment</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Left Column: Order Summary & Seats */}
        <div className="md:col-span-2 space-y-6">
          
          {/* Movie & Show Info Card */}
          <div className="glass-card p-6 rounded-3xl border border-gray-800 space-y-4">
            <div className="flex items-start space-x-4">
              <img
                src={selectedShow.Poster || 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800'}
                alt={selectedShow.MovieTitle}
                className="w-20 h-28 object-cover rounded-xl border border-gray-700 shadow-md flex-shrink-0"
              />
              <div className="space-y-1">
                <span className="px-2.5 py-0.5 rounded-md bg-red-950 text-red-400 border border-red-800 text-[10px] font-extrabold uppercase">
                  IMAX 2D
                </span>
                <h3 className="text-xl font-bold text-white">{selectedShow.MovieTitle}</h3>
                <p className="text-xs text-gray-300 font-medium">
                  {selectedShow.TheatreName} ({selectedShow.CityName})
                </p>
                <p className="text-xs text-gray-400">
                  {selectedShow.ShowDate} • {selectedShow.StartTime} • {selectedShow.ScreenName}
                </p>
              </div>
            </div>

            {/* Allocated Seats Chips */}
            <div className="pt-4 border-t border-gray-800">
              <div className="text-xs text-gray-400 mb-2">Allocated Seats ({selectedSeats.length}):</div>
              <div className="flex flex-wrap gap-2">
                {selectedSeats.map(s => (
                  <span
                    key={s.SeatID}
                    className="px-3 py-1 rounded-xl bg-amber-950/60 border border-amber-500/40 text-amber-300 text-xs font-bold flex items-center space-x-1"
                  >
                    <Ticket className="w-3 h-3" />
                    <span>{s.SeatNumber} ({s.SeatType}) - ${s.Price}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* User Contact Details */}
          <div className="glass-card p-6 rounded-3xl border border-gray-800 space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider flex items-center">
              <User className="w-4 h-4 text-red-500 mr-2" />
              Ticket Recipient Information
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="bg-[#0b0f19] p-3 rounded-xl border border-gray-800">
                <span className="text-gray-500 block">NAME</span>
                <span className="font-semibold text-white">{user?.name || 'Guest User'}</span>
              </div>

              <div className="bg-[#0b0f19] p-3 rounded-xl border border-gray-800">
                <span className="text-gray-500 block">EMAIL FOR TICKET</span>
                <span className="font-semibold text-white truncate">{user?.email || 'guest@example.com'}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Billing Breakdown & Payment Action */}
        <div className="space-y-6">
          
          <div className="glass-card p-6 rounded-3xl border border-gray-800 space-y-5">
            <h4 className="text-base font-bold text-white border-b border-gray-800 pb-3">
              Payment Breakdown
            </h4>

            <div className="space-y-3 text-xs text-gray-300">
              <div className="flex justify-between">
                <span>Tickets Subtotal ({selectedSeats.length})</span>
                <span className="font-semibold text-white">${subtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between">
                <span>Convenience & Booking Fee</span>
                <span className="font-semibold text-white">${convenienceFee.toFixed(2)}</span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between text-emerald-400 font-bold">
                  <span>Promo Discount (20%)</span>
                  <span>-${discount.toFixed(2)}</span>
                </div>
              )}

              <div className="border-t border-gray-800 pt-3 flex justify-between text-base font-black text-white">
                <span>Total Amount</span>
                <span className="text-red-500">${finalTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Promo Code Form */}
            <form onSubmit={handleApplyPromo} className="pt-2 space-y-2">
              <div className="flex items-center space-x-2">
                <div className="relative flex-1">
                  <input
                    type="text"
                    placeholder="Coupon (e.g. CINEPASS20)"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="w-full bg-[#0b0f19] border border-gray-700/80 rounded-xl px-3 py-2 text-xs text-white uppercase focus:outline-none focus:border-red-500"
                  />
                  <Tag className="w-3.5 h-3.5 text-gray-400 absolute right-3 top-2.5" />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-white text-xs font-bold"
                >
                  Apply
                </button>
              </div>
              {promoApplied && <p className="text-[11px] text-emerald-400 font-semibold">20% Promo discount applied!</p>}
              {promoError && <p className="text-[11px] text-red-400 font-semibold">{promoError}</p>}
            </form>

            <button
              onClick={handleProceedToPayment}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-extrabold text-sm flex items-center justify-center space-x-2 shadow-xl glow-red transition-all transform hover:-translate-y-0.5"
            >
              <CreditCard className="w-4 h-4" />
              <span>Pay ${finalTotal.toFixed(2)}</span>
            </button>

            <div className="flex items-center justify-center space-x-2 text-[10px] text-gray-400 pt-2">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>Razorpay & Stripe Sandbox Protection</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
