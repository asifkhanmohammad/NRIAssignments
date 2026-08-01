const db = require('../config/db');

// Create Payment Order (Sandbox simulation)
exports.createOrder = async (req, res) => {
  try {
    const { amount, currency = 'USD' } = req.body;
    if (!amount) {
      return res.status(400).json({ message: 'Amount is required' });
    }

    const orderId = `order_${Date.now()}_${Math.random().toString(36).substring(7)}`;

    res.json({
      success: true,
      orderId,
      amount: parseFloat(amount),
      currency,
      keyId: 'rzp_test_sandbox_movie_booking_key_123',
      message: 'Razorpay Sandbox order created successfully'
    });
  } catch (err) {
    res.status(500).json({ message: 'Failed to create payment order' });
  }
};

// Verify Payment
exports.verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, bookingId } = req.body;

    // Simulate verification success
    const transactionId = razorpay_payment_id || `TXN_${Date.now()}`;

    if (bookingId) {
      await db.query(
        'UPDATE Payments SET PaymentStatus = ?, TransactionID = ? WHERE BookingID = ?',
        ['Success', transactionId, bookingId]
      );
    }

    res.json({
      success: true,
      message: 'Payment verified successfully!',
      transactionId
    });
  } catch (err) {
    res.status(500).json({ message: 'Payment verification failed' });
  }
};

// Payment History
exports.getPaymentHistory = async (req, res) => {
  try {
    const sql = `
      SELECT p.*, b.UserID, u.Name as UserName, u.Email as UserEmail, b.TotalAmount, m.Title as MovieTitle
      FROM Payments p
      JOIN Bookings b ON p.BookingID = b.BookingID
      JOIN Users u ON b.UserID = u.UserID
      JOIN Shows s ON b.ShowID = s.ShowID
      JOIN Movies m ON s.MovieID = m.MovieID
      ORDER BY p.PaymentDate DESC
    `;
    const [payments] = await db.query(sql);
    res.json(payments);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch payment history' });
  }
};
