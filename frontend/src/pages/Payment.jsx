import React, { useState, useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { BookingContext } from '../context/BookingContext';
import { CreditCard, QrCode, Building2, Wallet, ShieldCheck, Lock, Loader2 } from 'lucide-react';

export default function Payment() {
  const location = useLocation();
  const navigate = useNavigate();
  const { selectedShow, selectedSeats, clearBooking } = useContext(BookingContext);

  const { totalAmount = 30.00 } = location.state || {};

  const [paymentMethod, setPaymentMethod] = useState('Razorpay (UPI / Card)');
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8892');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvc, setCardCvc] = useState('789');
  const [upiId, setUpiId] = useState('user@okaxis');
  const [processing, setProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  if (!selectedShow || selectedSeats.length === 0) {
    navigate('/');
    return null;
  }

  const handlePayNow = async (e) => {
    e.preventDefault();
    setProcessing(true);
    setErrorMessage('');

    try {
      // 1. Simulate Order creation
      await api.post('/payments/create-order', { amount: totalAmount });

      // 2. Simulate short gateway delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // 3. Create Booking in Backend
      const seatIds = selectedSeats.map(s => s.SeatID);
      const res = await api.post('/bookings', {
        showId: selectedShow.ShowID,
        seatIds,
        totalAmount,
        paymentMethod,
        transactionId: `TXN_${Date.now()}_${Math.floor(Math.random() * 100000)}`
      });

      const { bookingId, transactionId } = res.data;

      // 4. Verify Payment Log
      await api.post('/payments/verify', {
        bookingId,
        razorpay_payment_id: transactionId
      });

      // Navigate to success page
      navigate('/booking-success', {
        state: {
          bookingId,
          transactionId,
          show: selectedShow,
          seats: selectedSeats,
          totalAmount
        }
      });

      clearBooking();
    } catch (err) {
      console.error('Payment failure:', err);
      setErrorMessage(err.response?.data?.message || 'Payment processing failed. Please try again.');
      setProcessing(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-12 space-y-6">
      
      {/* Sandbox Header Banner */}
      <div className="glass-card p-6 rounded-3xl border border-gray-800 space-y-4 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 bg-gradient-to-l from-red-600 to-amber-500 text-white text-[10px] font-extrabold uppercase px-4 py-1 rounded-bl-xl shadow-md">
          Razorpay & Stripe Sandbox
        </div>

        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-red-600/20 border border-red-500/40 flex items-center justify-center text-red-500">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-black text-white">Secure Checkout Payment</h2>
            <p className="text-xs text-gray-400">Total Payable: <span className="text-white font-bold text-sm">${totalAmount.toFixed(2)}</span></p>
          </div>
        </div>

        {errorMessage && (
          <div className="p-3 bg-red-950/80 border border-red-800 text-red-300 text-xs rounded-xl">
            {errorMessage}
          </div>
        )}

        {/* Payment Method Selector */}
        <div className="space-y-3 pt-2">
          <label className="text-xs font-bold text-gray-300 uppercase tracking-wider block">
            Select Payment Method
          </label>

          <div className="grid grid-cols-2 gap-3">
            
            <button
              type="button"
              onClick={() => setPaymentMethod('Razorpay (UPI / Card)')}
              className={`p-3 rounded-2xl border text-xs font-bold flex flex-col items-center justify-center space-y-1.5 transition-all ${
                paymentMethod.includes('UPI')
                  ? 'bg-red-950/40 border-red-500 text-white shadow-md shadow-red-950'
                  : 'bg-[#0b0f19] border-gray-800 text-gray-400 hover:border-gray-700'
              }`}
            >
              <QrCode className="w-5 h-5 text-red-500" />
              <span>UPI / Instant QR</span>
            </button>

            <button
              type="button"
              onClick={() => setPaymentMethod('Stripe (Card)')}
              className={`p-3 rounded-2xl border text-xs font-bold flex flex-col items-center justify-center space-y-1.5 transition-all ${
                paymentMethod.includes('Card')
                  ? 'bg-red-950/40 border-red-500 text-white shadow-md shadow-red-950'
                  : 'bg-[#0b0f19] border-gray-800 text-gray-400 hover:border-gray-700'
              }`}
            >
              <CreditCard className="w-5 h-5 text-amber-500" />
              <span>Credit / Debit Card</span>
            </button>

          </div>
        </div>

        {/* Form Inputs */}
        <form onSubmit={handlePayNow} className="space-y-4 pt-2">
          {paymentMethod.includes('Card') ? (
            <div className="space-y-3">
              <div>
                <label className="text-[11px] text-gray-400 font-semibold block mb-1">CARD NUMBER</label>
                <input
                  type="text"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  className="w-full bg-[#0b0f19] border border-gray-700/80 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-red-500 font-mono"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] text-gray-400 font-semibold block mb-1">EXPIRY</label>
                  <input
                    type="text"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    className="w-full bg-[#0b0f19] border border-gray-700/80 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-red-500 font-mono"
                    required
                  />
                </div>
                <div>
                  <label className="text-[11px] text-gray-400 font-semibold block mb-1">CVC / CVV</label>
                  <input
                    type="password"
                    value={cardCvc}
                    onChange={(e) => setCardCvc(e.target.value)}
                    className="w-full bg-[#0b0f19] border border-gray-700/80 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-red-500 font-mono"
                    required
                  />
                </div>
              </div>
            </div>
          ) : (
            <div>
              <label className="text-[11px] text-gray-400 font-semibold block mb-1">UPI VIRTUAL ADDRESS / PHONE</label>
              <input
                type="text"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                className="w-full bg-[#0b0f19] border border-gray-700/80 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-red-500 font-mono"
                required
              />
            </div>
          )}

          <button
            type="submit"
            disabled={processing}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-extrabold text-sm flex items-center justify-center space-x-2 shadow-xl glow-red transition-all transform hover:-translate-y-0.5"
          >
            {processing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Processing Payment...</span>
              </>
            ) : (
              <>
                <ShieldCheck className="w-5 h-5" />
                <span>Confirm & Pay ${totalAmount.toFixed(2)}</span>
              </>
            )}
          </button>
        </form>

        <div className="text-center text-[10px] text-gray-500 flex items-center justify-center space-x-1 pt-2 border-t border-gray-800">
          <ShieldCheck className="w-3 h-3 text-emerald-500" />
          <span>Demo Sandbox Environment • No Real Charge Made</span>
        </div>

      </div>

    </div>
  );
}
